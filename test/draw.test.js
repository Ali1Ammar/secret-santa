import assert from 'node:assert/strict';
import { makeAssignment, makeToken } from '../src/draw.js';
import { parseDrawPayload } from '../src/index.js';

// A sample roster: 11 people across 3 households.
const sampleGroups = [
  ['Avery Stone', 'Blake Stone', 'Casey Stone', 'Drew Lane', 'Emery Lane'],
  ['Finley Reed', 'Gray Reed', 'Harper Reed', 'Indigo Reed'],
  ['Jules Park', 'Kai Park']
];

function flatten(groups) {
  return groups.flat();
}

function groupIndexes(groups) {
  const groupOf = [];
  groups.forEach((group, index) => group.forEach(() => groupOf.push(index)));
  return groupOf;
}

function verify(names, groupOf, keepApart, runs, label) {
  for (let run = 0; run < runs; run++) {
    const assignment = makeAssignment(names, groupOf, keepApart);
    assert.ok(assignment, `${label}: draw returned null`);

    const receivers = assignment.map((pair) => pair.receiver);
    assert.equal(assignment.length, names.length, `${label}: pair count`);
    assert.equal(new Set(receivers).size, names.length, `${label}: duplicate receiver`);

    assignment.forEach((pair) => {
      assert.notEqual(pair.giver, pair.receiver, `${label}: self match`);
      if (keepApart) {
        const giverIndex = names.indexOf(pair.giver);
        const receiverIndex = names.indexOf(pair.receiver);
        assert.notEqual(groupOf[giverIndex], groupOf[receiverIndex], `${label}: same household`);
      }
    });
  }
}

// The sample roster: 11 people across 3 households.
const names = flatten(sampleGroups);
const groupOf = groupIndexes(sampleGroups);
verify(names, groupOf, true, 5000, 'sample roster');
verify(names, groupOf, false, 1000, 'sample roster unrestricted');

// Tight but feasible splits.
const tenTen = [Array.from({ length: 10 }, (_, i) => `A${i}`), Array.from({ length: 10 }, (_, i) => `B${i}`)];
verify(flatten(tenTen), groupIndexes(tenTen), true, 1000, '10/10');

const thirtyThirty = [
  Array.from({ length: 30 }, (_, i) => `A${i}`),
  Array.from({ length: 30 }, (_, i) => `B${i}`)
];
verify(flatten(thirtyThirty), groupIndexes(thirtyThirty), true, 100, '30/30');

const threeTwenties = [0, 1, 2].map((g) => Array.from({ length: 20 }, (_, i) => `G${g}-${i}`));
verify(flatten(threeTwenties), groupIndexes(threeTwenties), true, 100, '20/20/20');

// Two people still get a clean swap.
const pair = ['A', 'B'];
const swap = makeAssignment(pair, [0, 1], false);
assert.deepEqual(swap, [
  { giver: 'A', receiver: 'B' },
  { giver: 'B', receiver: 'A' }
]);

// The same two in one household cannot be kept apart, so the caller falls back.
assert.equal(makeAssignment(pair, [0, 0], true), null);
assert.equal(makeAssignment(['A'], [0], false), null);

// Tokens are 128-bit hex.
const tokens = new Set();
for (let i = 0; i < 1000; i++) {
  const token = makeToken();
  assert.match(token, /^[a-f0-9]{32}$/);
  tokens.add(token);
}
assert.equal(tokens.size, 1000);

// Payload validation.
const valid = parseDrawPayload({ groups: sampleGroups, cap: 15000, avoid: true });
assert.equal(valid.error, undefined);
assert.equal(valid.names.length, 11);
assert.equal(valid.groups.length, 3);
assert.equal(valid.cap, 15000);
assert.equal(valid.avoid, true);

assert.match(parseDrawPayload({ groups: [['A', 'a'], ['B']], cap: 15000 }).error, /appears twice/);
assert.match(parseDrawPayload({ groups: [['A', 'B']], cap: 0 }).error, /gift cap/);
assert.match(parseDrawPayload({ groups: [['A']], cap: 15000 }).error, /two names/);
assert.equal(parseDrawPayload({ groups: [['A', 'B']], cap: 15000, avoid: false }).error, undefined);

const trimmed = parseDrawPayload({ groups: [['  Avery   Stone ', 'Drew Lane'], ['Kai Park']], cap: 15000 });
assert.equal(trimmed.names[0], 'Avery Stone');
assert.equal(trimmed.groups.length, 2);

const tooMany = parseDrawPayload({
  groups: [Array.from({ length: 61 }, (_, i) => `Person ${i}`)],
  cap: 15000
});
assert.match(tooMany.error, /up to 60/);

console.log('All draw and validation tests passed.');
