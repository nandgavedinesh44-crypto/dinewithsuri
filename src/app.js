import * as identity from '@netlify/identity';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './app.css';
import {centre,distanceKm} from './delivery.js';
import {translate,t} from './language.js';
import {localizedName,localizedDescription} from './menu-language.js';
import {catalog} from './catalog.js';
const $=id=>document.getElementById(id);
window.localMenuName=item=>localizedName(item,$('language').value);
let user=null, point=null, map, marker, currentOrders=[], busy=false, feedbackDirty=false;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(resource,method='GET',data){
  const response=await fetch('/.netlify/functions/store?resource='+resource,{method,credentials:'same-origin',headers: data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined});
  const body=await response.json(); if(!response.ok)throw new Error(body.error||t('requestError')); return body;
}
function message(id,text){$(id).textContent=text;}
function openAccount(){ $('accountModal').style.display='flex'; }
$('accountButton').onclick=openAccount;
function setPoint(lat,lng){
  point={lat,lng};
  const km=distanceKm(lat,lng);
  message('distanceMessage',`${km.toFixed(2)} km · ${t(km<=7?'inRange':'outRange')}`);
  if(map){if(marker)marker.remove(); marker=L.circleMarker([lat,lng],{radius:9,color:km<=7?'#228548':'#bd2335',fillOpacity:.8}).addTo(map);}
}
function initMap(){
  if(!map){map=L.map('deliveryMap').setView(centre,12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    L.circle(centre,{radius:7000,color:'#ba862d',fillOpacity:.08}).addTo(map);
    L.circleMarker(centre,{radius:5,color:'#ba862d'}).addTo(map).bindPopup('COCSIT College · Delivery centre');
    map.on('click',e=>setPoint(e.latlng.lat,e.latlng.lng)); if(point)setPoint(point.lat,point.lng);
  }setTimeout(()=>map.invalidateSize(),80);
}
const oldOpenCart=window.openCartModal;
window.openCartModal=()=>{oldOpenCart();initMap();};
$('locateButton').onclick=()=>{
  if(!navigator.geolocation){message('distanceMessage',t('locationError'));return;}
  message('distanceMessage',t('locating'));
  navigator.geolocation.getCurrentPosition(p=>{setPoint(p.coords.latitude,p.coords.longitude);map.setView([point.lat,point.lng],14);},()=>message('distanceMessage',t('locationError')),{enableHighAccuracy:true,timeout:15000});
};
async function syncAccount(){
  user=await identity.getUser();
  $('accountButton').textContent=user?t('account'):t('signIn');
  $('authForm').hidden=!!user; $('signout').hidden=!user;
  if(user){
    message('authMessage',user.email);
    try{const p=await api('profile');if(p){for(const [key,id] of Object.entries({name:'custName',phone:'custPhone',area:'custArea',address:'custAddress'}))$(id).value=p[key];if(p.lat!=null&&p.lng!=null)setPoint(p.lat,p.lng);}}catch(e){message('orderMessage',e.message);}
  }else {currentOrders=[];$('customerOrders').replaceChildren();for(const id of ['custName','custPhone','custAddress'])$(id).value='';point=null;if(marker)marker.remove();message('distanceMessage',t('choosePin'));message('orderMessage',t('loginOrders'));}
  await loadOrders();
}
async function authenticate(signup=false){
  if(!$('authForm').reportValidity())return;
  try{
    if(signup){const result=await identity.signup($('authEmail').value,$('authPassword').value);message('authMessage',result.emailVerified?t('signedIn'):t('checkEmail'));}
    else await identity.login($('authEmail').value,$('authPassword').value);
    $('authPassword').value='';await syncAccount();
  }catch(e){message('authMessage',e.message);}
}
$('authForm').onsubmit=e=>{e.preventDefault();authenticate();};
$('signup').onclick=()=>authenticate(true);
$('signout').onclick=async()=>{await identity.logout();await syncAccount();message('authMessage',t('signedOut'));};
$('recover').onclick=async()=>{if(!$('authEmail').reportValidity())return;try{await identity.requestPasswordRecovery($('authEmail').value);message('authMessage',t('checkEmail'));}catch(e){message('authMessage',e.message);}};
window.submitOrder=async()=>{
  if(busy)return;
  if(!Object.keys(cart).length){alert(t('emptyCart'));return;}
  if(!point||distanceKm(point.lat,point.lng)>7){message('distanceMessage',t(point?'outRange':'choosePin'));$('deliveryMap').scrollIntoView({block:'center'});return;}
  const data={name:$('custName').value.trim(),phone:$('custPhone').value.trim(),area:$('custArea').value,address:$('custAddress').value.trim(),payment:document.querySelector('[name="payMethod"]:checked').value,...point,items:Object.entries(cart).map(([id,qty])=>({id:Number(id),qty}))};
  if(!data.name||! /^[6-9]\d{9}$/.test(data.phone)||!data.address){message('distanceMessage','Please enter your name, valid 10-digit mobile number and full delivery address.');return;}
  const selected=Object.entries(cart).map(([id,qty])=>({...catalog.find(i=>i.id===Number(id)),qty}));
  const subtotal=selected.reduce((sum,i)=>sum+i.price*i.qty,0);
  const draft={...data,id:'WhatsApp order',items:selected,subtotal,deliveryCharge:subtotal<500?50:0,grandTotal:subtotal+(subtotal<500?50:0)};
  const handoff=whatsapp(draft);
  window.open(handoff,'_blank','noopener');
  message('distanceMessage','Send the prepared message in WhatsApp to request your order. The restaurant confirms availability, delivery and payment.');
  const retry=document.createElement('a');retry.href=handoff;retry.target='_blank';retry.rel='noopener';retry.className='btn-top';retry.textContent='Open WhatsApp again';$('distanceMessage').append(' ',retry);
  if(!user)return;
  busy=true;$('placeOrder').disabled=true;
  try{
    const order=await api('orders','POST',data);
    let profileError='';
    try{await api('profile','PUT',$('saveDetails').checked?data:{clear:true});}catch(e){profileError=t('saveFailed');}
    cart={};renderMenu();updateCartBar();closeModal('cartModal');
    await loadOrders();$('customerHub').scrollIntoView({behavior:'smooth'});
    message('orderMessage','Order draft saved. Send the message in WhatsApp for restaurant confirmation.'+(profileError?' '+profileError:''));
    // An explicit link avoids losing the WhatsApp handoff to browser popup blocking.
    const link=document.createElement('a');link.href=whatsapp(order);link.target='_blank';link.rel='noopener';link.className='btn-top';link.textContent=t('sendWhatsApp');$('orderMessage').append(' ',link);
  }catch(e){message('distanceMessage',e.message);}finally{busy=false;$('placeOrder').disabled=false;}
};
function whatsapp(o){
 const items=o.items.map(i=>`${i.name} (${i.portion}) × ${i.qty} = ₹${i.price*i.qty}`).join('\n');
 return 'https://wa.me/918530008437?text='+encodeURIComponent(`DINE WITH SURI\nOrder: ${o.id}\n${o.name}\nMobile: ${o.phone}\n${o.area}\n${o.address}\nLocation: https://maps.google.com/?q=${o.lat},${o.lng}\n${items}\nSubtotal: ₹${o.subtotal}\nDelivery: ₹${o.deliveryCharge}\nTotal: ₹${o.grandTotal}\nPayment: ${o.payment} (payment confirmation required)\nPlease confirm my order.`);
}
function card(o){
 return `<article class="order-card"><h3>${esc(o.id)}</h3><p>Saved order draft · ₹${o.grandTotal}</p><p>${o.items.map(i=>`${esc(localizedName(i,$('language').value))} (${esc(i.portion)}) × ${i.qty}`).join('<br>')}</p><a href="${esc(whatsapp(o))}" target="_blank" rel="noopener">${t('sendWhatsApp')}</a><p>Contact the restaurant on WhatsApp for confirmation, delivery updates and feedback.</p></article>`;
}
async function loadOrders(){
 if(!user)return;
 try{currentOrders=await api('orders');$('customerOrders').innerHTML=currentOrders.map(o=>card(o)).join('');message('orderMessage',currentOrders.length?'':t('noOrders'));
 }catch(e){message('orderMessage',e.message);}
}
$('refreshOrders').onclick=loadOrders;
$('customerOrders').oninput=()=>{feedbackDirty=true;};
$('customerOrders').onsubmit=async e=>{const f=e.target;if(!f.dataset.feedback)return;e.preventDefault();const button=f.querySelector('button');button.disabled=true;try{await api('feedback','POST',{orderId:f.dataset.feedback,rating:Number(f.rating.value),comment:f.comment.value});feedbackDirty=false;f.querySelector('[role=status]').textContent=t('feedbackSaved');}catch(err){f.querySelector('[role=status]').textContent=err.message;}finally{button.disabled=false;}};
window.openTrackerModal=()=>{window.open('https://wa.me/918530008437?text='+encodeURIComponent('Hello Dine with Suri, I need help with my order.'),'_blank','noopener');};
// Remove the previous simulated delivery progression and device-only order record.
try{localStorage.removeItem('dws_active_order');}catch{}
const originalRenderMenu=window.renderMenu;
window.renderMenu=()=>{
 originalRenderMenu();
 const lang=$('language').value;
 document.querySelectorAll('#menuContainer .menu-item-card').forEach(card=>{
   const name=card.querySelector('.item-title');const item=catalog.find(i=>i.name===name.textContent);
   if(item){name.textContent=localizedName(item,lang);card.querySelector('.item-desc').textContent=localizedDescription(item,lang);}
 });
 translate();
};
const originalRenderCart=window.renderCartModal;
window.renderCartModal=()=>{originalRenderCart();
 document.querySelectorAll('.cart-item-row').forEach(row=>{const name=row.firstElementChild.firstElementChild;const item=catalog.find(i=>i.name===name.textContent);if(item)name.textContent=localizedName(item,$('language').value);});
 translate();};
function languageChanged(){renderMenu();renderCartModal();translate();if(point)setPoint(point.lat,point.lng);if(user){$('accountButton').textContent=t('account');loadOrders();}}
$('language').onchange=()=>{try{localStorage.setItem('dws_language',$('language').value);}catch{}languageChanged();};
try{$('language').value=localStorage.getItem('dws_language')||'en';}catch{}
languageChanged();
try{
 const result=await identity.handleAuthCallback();
 if(result?.type==='recovery'||result?.type==='invite'){
   openAccount();$('authPassword').value='';$('authPassword').required=true;
   $('authForm').onsubmit=async e=>{e.preventDefault();if(!$('authForm').reportValidity())return;try{if(result.type==='invite')await identity.acceptInvite(result.token,$('authPassword').value);else await identity.updateUser({password:$('authPassword').value});location.href=location.pathname;}catch(err){message('authMessage',err.message);}};
   message('authMessage',t('newPassword'));
 }else await syncAccount();
}catch(e){message('authMessage',e.message);}
setInterval(()=>{if(user&&!feedbackDirty&&!document.hidden&&!document.querySelector('.feedback-form :focus'))loadOrders();},30000);

import './assistant.js';
