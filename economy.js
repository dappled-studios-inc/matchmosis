/* Shared prototype economy. A single durable profile prevents duplicate clear rewards. */
(function(root){
'use strict';
const KEY='matchmosis.economy.v1';
const budgets=[4,6,6,7,6,7,8,7,9,6,10,9,10,10,9,8,9,9,10,8];
function create(storage){
 let profile={coins:900,cleared:[],level:0};
 try{const p=JSON.parse(storage.getItem(KEY));if(p&&Number.isSafeInteger(p.coins)&&p.coins>=0&&Array.isArray(p.cleared)&&p.cleared.every(n=>Number.isInteger(n)&&n>=0&&n<20)&&Number.isInteger(p.level)&&p.level>=0&&p.level<20)profile={coins:p.coins,cleared:[...new Set(p.cleared)],level:p.level};}catch(_){}
 function save(next){try{storage.setItem(KEY,JSON.stringify(next));}catch(_){throw Error('Unable to save. Enable browser storage and try again.');}profile=next;}
 return {get coins(){return profile.coins;},get level(){return profile.level;},clear(level){
 if(!Number.isInteger(level)||level<0||level>=20)throw Error('Invalid level');
 const fresh=!profile.cleared.includes(level),cleared=fresh?[...profile.cleared,level]:profile.cleared;
 const earned=fresh?((level===9||level===19?50:15)+(cleared.length%10===0?300:0)):0;
 save({...profile,cleared,coins:profile.coins+earned,level:(level+1)%20});return earned;
 },buyMoves(){if(profile.coins<900)return false;save({...profile,coins:profile.coins-900});return true;}};
}
const api={create,budgets};if(typeof module==='object'&&module.exports)module.exports=api;else root.MatchmosisEconomy=api;
})(globalThis);
