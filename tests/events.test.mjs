import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getEventState, splitDuration, formatClock } from "../lib/events.mjs";

const config = JSON.parse(readFileSync(new URL("../config/events.json", import.meta.url)));
const date = (y,m,d,h=0,min=0,s=0) => new Date(y,m-1,d,h,min,s);
const state = (id, ...parts) => getEventState(id, date(...parts), config);

test("Christmas decoration and annual reset", () => {
  assert.equal(state("christmas",2026,12,16,23,59,59).decorated,false);
  assert.equal(state("christmas",2026,12,17).decorated,true);
  assert.equal(state("christmas",2026,12,23).showClock,false);
  assert.equal(state("christmas",2026,12,24,15,59,59).showClock,false);
  assert.equal(state("christmas",2026,12,24,16).showClock,true);
  assert.equal(state("christmas",2026,12,25,23,59,59).showClock,true);
  assert.equal(state("christmas",2026,12,24,16).remaining,8*60*60*1000);
  assert.equal(state("christmas",2026,12,25).remaining,0);
  assert.equal(state("christmas",2026,12,25,23,59,59).remaining,0);
  const next = state("christmas",2026,12,26);
  assert.equal(next.target.getFullYear(),2027);
  assert.equal(next.decorated,false);
  assert.equal(next.showClock,false);
  assert.ok(state("christmas",2027,1,1).remaining > 0);
});

test("New Year clock, fireworks and reset", () => {
  assert.equal(state("new-year",2026,12,31,15,59,59).showClock,false);
  assert.equal(state("new-year",2026,12,31,16).showClock,true);
  assert.equal(state("new-year",2027,1,1).remaining,0);
  assert.equal(state("new-year",2027,1,1).fireworks,true);
  assert.equal(state("new-year",2027,1,1,0,1).fireworks,true);
  assert.equal(state("new-year",2027,1,1,0,4,59).fireworks,true);
  assert.equal(state("new-year",2027,1,1,0,5).fireworks,false);
  assert.equal(state("new-year",2027,1,1,7,59,59).showClock,true);
  const next = state("new-year",2027,1,1,8);
  assert.equal(next.showClock,false);
  assert.equal(next.target.getFullYear(),2028);
  assert.ok(next.remaining > 0);
});

test("duration and local clock formatting", () => {
  assert.deepEqual(splitDuration(90061000),[1,1,1,1]);
  assert.deepEqual(splitDuration(-1),[0,0,0,0]);
  assert.equal(formatClock(date(2027,1,1,3,4,5)),"03:04:05");
});
