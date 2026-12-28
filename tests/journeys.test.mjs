import {test} from 'node:test';
import assert from 'node:assert/strict';
import {journeys,previewJourney,journeyConfig} from '../lib/journeys.ts';
import {catalog} from '../lib/catalog.ts';
import {generate} from '../lib/planner.ts';
test('all curated journeys reference known destinations',()=>{
 for(const j of journeys)for(const id of [j.start,...j.places])assert.ok(catalog.some(d=>d.id===id));
});
test('composer and full trip planner produce identical configuration and budget',()=>{
 for(const j of journeys)for(const days of [2,5,14])for(const travelers of [1,3,12]){
  const p=previewJourney(j,days,travelers);
  assert.deepEqual(p,generate(journeyConfig(j,days,travelers),catalog));
  assert.equal(p.config.days,days);assert.equal(p.config.travelers,travelers);
  assert.equal(p.stops.length,days);assert.equal(p.stops[0].id,j.start);
 }
});
test('live estimate increases with days and group size',()=>{
 for(const j of journeys){
  assert.ok(previewJourney(j,6,2).estimate.total>previewJourney(j,5,2).estimate.total);
  assert.ok(previewJourney(j,5,3).estimate.total>previewJourney(j,5,2).estimate.total);
 }
});
