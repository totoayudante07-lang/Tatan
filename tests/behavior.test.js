import test from 'node:test';import assert from 'node:assert/strict';import {createDog,act,update,bounds} from '../src/behavior.js';
const tick=(d,n,h=12,r=()=>.5)=>{for(let i=0;i<n;i++)update(d,.1,h,r)};
test('movement arrives and clamps',()=>{let d=createDog();act(d,'move',999,-10);tick(d,40);assert.equal(d.x,162);assert.equal(d.y,82);assert.equal(d.state,'idle')});
test('pet interrupts walk',()=>{let d=createDog();act(d,'ball');act(d,'pet');assert.equal(d.target,null);assert.equal(d.ball,null);assert.equal(d.state,'happy');tick(d,20);assert.equal(d.x,90)});
test('rest then call wakes',()=>{let d=createDog();act(d,'rest');tick(d,40);assert.equal(d.state,'sleep');act(d,'call');tick(d,50);assert.equal(d.state,'happy');assert.equal(d.y,175)});
test('ball arrival',()=>{let d=createDog();act(d,'ball');tick(d,30);assert.equal(d.state,'play');assert.deepEqual(d.ball,{x:145,y:155})});
test('night favors sleep',()=>{let d=createDog();tick(d,21,23,()=>.5);assert.equal(d.state,'sleep')});
test('long simulation stays within bounds',()=>{let d=createDog();for(let i=0;i<20000;i++){if(i%149===0)act(d,['call','pet','ball','rest','move'][i%5],i,-i);update(d,.1,i%24);assert.ok(d.x>=bounds.left&&d.x<=bounds.right&&d.y>=bounds.top&&d.y<=bounds.bottom);assert.ok(Number.isFinite(d.x+d.y))}});