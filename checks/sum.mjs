import fs from 'fs';
const harness=new Set(['document-title','page-has-heading-one','landmark-one-main','region']);
for (const s of process.argv.slice(2)) {
  let j; try { j=JSON.parse(fs.readFileSync(`/tmp/gates-${s}.json`)); } catch { console.log(s,'NO JSON'); continue; }
  for (const [fl,r] of Object.entries(j.flavours)) {
    const ovf=Object.entries(r.overflow||{}).filter(([k,v])=>v>0).map(([k,v])=>k.split('/')[1]+'@'+k.split('@')[1]+'='+v);
    const axe=(r.axe?.violations||[]).filter(v=>!harness.has(v.id)).map(v=>v.id+'('+v.n+')');
    console.log(s.padEnd(20),fl.padEnd(7),'err',(r.errors||[]).length,'ovf',ovf.join(' ')||'0','axe',axe.join(' ')||'ok','leak',r.leak?.ok,'rm-err',r.reducedMotion?.errorsAfter, r.exerciseError?'EXERR '+r.exerciseError:'', r.kb?.error?'KBERR '+String(r.kb.error).slice(0,120):'');
    if ((r.errors||[]).length) console.log('   ', JSON.stringify(r.errors).slice(0,300));
  }
}
