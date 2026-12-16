const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tower = require('../data/pasio-towers');
const portraits = require('../data/tower-portraits');

const files = new Set();
for (const [type, floors] of Object.entries(tower.types)) {
  floors.forEach((key, i) => {
    for (const pos of ['left', 'center', 'right']) {
      const pair = portraits[key]?.[pos];
      assert.equal(pair?.length, 2, `${type} ${i + 1} ${pos}`);
      pair.forEach(id => files.add(id));
    }
  });
}
for (const id of files) {
  const file = path.join(__dirname, '../data/foes', id + '.png');
  assert.equal(fs.readFileSync(file).subarray(1, 4).toString(), 'PNG', id);
}
console.log(`Verified ${files.size} tower portraits across ${Object.values(tower.types).flat().length} floors`);
