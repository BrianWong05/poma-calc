// Compact lookup for the calculator, including when opened via file://.
const names=require('../data/skill-gear-names.json');
const labels={};
for(const [id,x] of Object.entries({...names.tags,...names.skills}))
  labels[id]=x['zh-TW'];
console.log('const gearLabels = '+JSON.stringify(labels,null,2)+';');
