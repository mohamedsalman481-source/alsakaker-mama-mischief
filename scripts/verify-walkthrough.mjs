// Integration verifier: plans timing windows with cloned deterministic simulations.
// Uses the real movement, vision, collection, crafting, arming and escape commands.
// No item grants, disabled AI, modified clocks, teleports or forced success.
import {MischiefGame} from '../core.js';import {RECIPES,STATIONS} from '../data.js';
const step=(g,s)=>{for(let i=0;i<Math.ceil(s*60)&&g.state==='playing';i++){g.step(1/60);g.drain();}};
const clone=g=>Object.assign(new MischiefGame(),structuredClone(g));
function perform(g,op,{hide=true,limit=45}={}){const catches=g.catches;if(!op(g))return false;let hiding=false;for(let i=0;i<limit*60&&g.state==='playing';i++){g.step(1/60);g.drain();if(g.catches!==catches)return false;const h=g.hero;if(!h.order&&!h.action&&!h.transit){if(!hide||h.hidden)return true;if(!hiding){g.order('hide');hiding=true;}else return h.hidden;}}return g.won;}
function joint(g,id,alarm=false){if(alarm&&!g.decoy())return false;const p=g.pranks.find(p=>p.id===id),s=STATIONS[p.target],catches=g.catches;if(!g.order('go',s[2],g.active,s[3])||!g.order('go',s[2],g.other.id,Math.min(.9,s[3]+.16)))return false;let phase='walk';for(let n=0;n<55*60&&g.state==='playing';n++){g.step(1/60);g.drain();if(g.catches!==catches)return false;const a=g.hero,b=g.other;if(phase==='walk'&&[a,b].every(h=>!h.order&&!h.transit&&!h.action)){if(!g.order('setup',id))return false;phase='setup';}if(phase==='setup'&&p.state==='armed'){g.order('hide');phase='hide';}if(phase==='hide'&&a.hidden&&b.hidden)return true;}return false;}
function timed(g,op,opts={}){for(let wait=0;wait<=75;wait++){const sim=clone(g);step(sim,wait);if(opts.joint?joint(sim,opts.joint,opts.alarm):perform(sim,op,opts)){step(g,wait);if(!(opts.joint?joint(g,opts.joint,opts.alarm):perform(g,op,opts)))throw Error('Forecast diverged');return true;}}return false;}
function collect(g,kind,needed){if(g.hero.bag.filter(i=>i.kind===kind).length>=needed)return true;const src=g.supplies.find(s=>s.items.includes(kind)&&g.path(g.hero.room,s.room)!==null),drop=g.drops.find(d=>d.kind===kind&&g.path(g.hero.room,d.room)!==null);if(!src&&!drop)return false;return timed(g,x=>x.order(src?'search':'take',(src||drop).id));}
function keepOnly(g,parts){const want={};for(const p of parts)want[p]=(want[p]||0)+1;for(const i of [...g.hero.bag]){if(want[i.kind])want[i.kind]--;else g.drop(i.uid);}}
export function walkthrough(stage=0){const g=new MischiefGame();g.start(stage,73);g.drain();
 if(g.level.edges.some(e=>e.key)){const src=g.supplies.find(s=>s.items.includes('key'));if(!timed(g,x=>x.order('search',src.id)))throw Error('key timing');keepOnly(g,[]);}
 for(const p of g.pranks){const parts=RECIPES[p.tool].parts;keepOnly(g,parts);for(const kind of new Set(parts)){for(let i=0;i<8&&g.hero.bag.filter(x=>x.kind===kind).length<parts.filter(x=>x===kind).length;i++){if(!collect(g,kind,parts.filter(x=>x===kind).length))throw Error('cannot collect '+kind);keepOnly(g,parts);}}
  const ids=[];for(const kind of parts){const it=g.hero.bag.find(i=>i.kind===kind&&!ids.includes(i.uid));if(!it)throw Error('missing '+kind);ids.push(it.uid);}if(!timed(g,x=>x.combine(ids)))throw Error('craft timing '+p.id);
  if(p.after){for(let i=0;i<120&&g.pranks.find(x=>x.id===p.after).state!=='done';i++)step(g,1);}
  let armed=timed(g,x=>x.order('setup',p.id),p.buddy?{joint:p.id}:{});if(!armed&&p.buddy&&collect(g,'clock',1))armed=timed(g,()=>true,{joint:p.id,alarm:true});if(!armed)throw Error('setup timing '+p.id+' at '+Math.round(g.elapsed));
 }
 for(let i=0;i<150&&g.done<g.pranks.length&&g.state==='playing';i++)step(g,1);
 if(!timed(g,x=>x.order('exit'),{hide:false,limit:55}))throw Error('exit timing');if(!g.won)throw Error('episode did not win');return{stage:stage+1,seconds:Math.round(g.elapsed),pranks:g.done,catches:g.catches,stars:g.stars,score:g.score};
}
if(process.argv[1]===new URL(import.meta.url).pathname){for(const stage of [0,1,2,3,4,5,6,7]){try{console.log(JSON.stringify(walkthrough(stage)));}catch(e){console.error(JSON.stringify({stage:stage+1,error:e.message}));process.exitCode=1;}}}
