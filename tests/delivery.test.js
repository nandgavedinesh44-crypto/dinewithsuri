import test from 'node:test';
import assert from 'node:assert/strict';
import {centre,distanceKm,validPoint} from '../src/delivery.js';
import {catalog} from '../src/catalog.js';
import {localizedName,localizedDescription} from '../src/menu-language.js';
test('COCSIT delivery radius accepts 6.99 km and rejects 7.01 km',()=>{
 assert.equal(distanceKm(...centre),0);
 assert.ok(distanceKm(centre[0]+6.99/111.1949266,centre[1])<7);
 assert.ok(distanceKm(centre[0]+7.01/111.1949266,centre[1])>7);
 assert.ok(distanceKm(18.5,76.6)>7);
});
test('invalid coordinates cannot pass delivery validation',()=>{
 for(const p of [[NaN,76],['18',76],[91,76],[18,181],[null,null],[Infinity,76]])assert.equal(validPoint(...p),false);
 assert.equal(validPoint(...centre),true);
});
test('all dishes have regional names and descriptions without changing portion sizes',()=>{
 for(const item of catalog){
  for(const lang of ['mr','hi']){
   assert.notEqual(localizedName(item,lang),item.name);
   assert.notEqual(localizedDescription(item,lang),item.desc);
  }
  if(item.name.includes('Dum Biryani - Handi'))assert.ok(item.portion.startsWith('350g'));
  if(item.name.includes('Dum Biryani - Half'))assert.ok(item.portion.startsWith('250g'));
  if(item.name.includes('Dum Biryani - Jumbo'))assert.ok(item.portion.startsWith('450g'));
 }
});
