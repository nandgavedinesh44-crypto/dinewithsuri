import { getUser } from '@netlify/identity';
import { eq, and, desc } from 'drizzle-orm';
import { database } from '../../db/index.js';
import { profiles, orders, feedback } from '../../db/schema.js';
import { catalog } from '../../src/catalog.js';
import { distanceKm, validPoint } from '../../src/delivery.js';

export default async (req: Request) => {
  const reply = (data: unknown, status=200) => Response.json(data, {status, headers:{'Cache-Control':'no-store'}});
  try {
    if (!['GET','POST','PUT','PATCH'].includes(req.method)) return reply({error:'Method not allowed'},405);
    if (req.method !== 'GET' && req.headers.get('origin') !== new URL(req.url).origin) return reply({error:'Invalid request origin'},403);
    const user = await getUser();
    if (!user) return reply({error:'Please sign in to continue.'},401);
    const db = database();
    const resource = new URL(req.url).searchParams.get('resource');
    if (req.method === 'GET') {
      if (resource === 'profile') return reply((await db.select().from(profiles).where(eq(profiles.userId,user.id)))[0] ?? null);
      if (resource !== 'orders') return reply({error:'Not found'},404);
      const rows = await db.select().from(orders).where(eq(orders.userId,user.id)).orderBy(desc(orders.createdAt)).limit(100);
      const reviews = await db.select().from(feedback).where(eq(feedback.userId,user.id));
      return reply(rows.map(order=>({...order,feedback:reviews.find(review=>review.orderId===order.id)??null})));
    }
    const b = await req.json();
    const clean = (v: unknown, max: number) => typeof v==='string' ? v.trim().slice(0,max) : '';
    if (resource === 'profile' && req.method === 'PUT') {
      if (b.clear) { await db.delete(profiles).where(eq(profiles.userId,user.id)); return reply({ok:true}); }
      const data = {userId:user.id,name:clean(b.name,100),phone:clean(b.phone,20),address:clean(b.address,500),area:clean(b.area,100),lat:b.lat,lng:b.lng};
      if (!data.name || !/^[6-9]\d{9}$/.test(data.phone) || !data.address || !validPoint(data.lat,data.lng)) return reply({error:'Check your delivery details.'},400);
      await db.insert(profiles).values(data).onConflictDoUpdate({target:profiles.userId,set:data});
      return reply({ok:true});
    }
    if (resource === 'orders' && req.method === 'POST') {
      if (!validPoint(b.lat,b.lng) || distanceKm(b.lat,b.lng)>7) return reply({error:'Delivery is available only within 7 km of COCSIT College.'},400);
      const name=clean(b.name,100), phone=clean(b.phone,20), address=clean(b.address,500), area=clean(b.area,100);
      if (!name || !/^[6-9]\d{9}$/.test(phone) || !address || !area || !['COD','UPI'].includes(b.payment)) return reply({error:'Check your name, mobile, address and payment method.'},400);
      if (!Array.isArray(b.items) || !b.items.length || b.items.length>60) return reply({error:'Invalid cart'},400);
      const seen=new Set();
      const items=b.items.map((i:any)=>{
        const item=catalog.find(c=>c.id===i.id);
        if (!item || seen.has(i.id) || !Number.isInteger(i.qty) || i.qty<1 || i.qty>50) throw new Error('Invalid cart');
        seen.add(i.id); return {id:item.id,name:item.name,price:item.price,portion:item.portion,qty:i.qty};
      });
      const subtotal=items.reduce((n:number,i:any)=>n+i.price*i.qty,0), deliveryCharge=subtotal<500?50:0;
      const [order]=await db.insert(orders).values({id:'DWS-'+crypto.randomUUID(),userId:user.id,name,phone,address,area,lat:b.lat,lng:b.lng,items,payment:b.payment,subtotal,deliveryCharge,grandTotal:subtotal+deliveryCharge}).returning();
      return reply(order,201);
    }
    if (resource === 'feedback' && req.method === 'POST') {
      const id=clean(b.orderId,100);
      const [order]=await db.select().from(orders).where(and(eq(orders.id,id),eq(orders.userId,user.id)));
      if (!order || order.status!=='delivered') return reply({error:'Feedback is available after your order is delivered.'},400);
      if (!Number.isInteger(b.rating) || b.rating<1 || b.rating>5 || typeof b.comment!=='string' || b.comment.length>1000) return reply({error:'Choose a rating from 1 to 5 and keep feedback under 1,000 characters.'},400);
      await db.insert(feedback).values({orderId:id,userId:user.id,rating:b.rating,comment:clean(b.comment,1000)}).onConflictDoUpdate({target:feedback.orderId,set:{rating:b.rating,comment:clean(b.comment,1000)}});
      return reply({ok:true});
    }
    return reply({error:'Not found'},404);
  } catch (e) {
    return reply({error: e instanceof Error && e.message==='Invalid cart' ? 'Invalid cart' : 'Unable to complete this request. Please try again.'},400);
  }
};
