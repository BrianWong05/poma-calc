// Run with node scripts/build-gear-scan-data.cjs > data/gear-scan-data.js
// The scanner's name list and pattern bank as a script, so the page also
// works when opened via file://, where fetch cannot read the JSON files.
const data=['skill-gear-names','gear-patterns'].map(key=>require('../data/'+key+'.json'));
process.stdout.write('window.gearScanData='+JSON.stringify(data).replaceAll('<','\\u003c')+';\n');
