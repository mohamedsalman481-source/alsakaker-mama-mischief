/* Mama Mischief: original procedural score and comic effects.
 * All sound is synthesized locally. No recordings, borrowed themes, speech,
 * network requests, worklets, third-party libraries or copyright samples.
 * Original composition and SFX: CC0. See AUDIO-CREDITS.md. */
const major=[0,2,4,5,7,9,11],dorian=[0,2,3,5,7,9,10],mix=[0,2,4,5,7,9,10],minor=[0,2,3,5,7,8,11];
const SCORES=[
 {name:'The Biscuit Blueprint',ar:'خطة البسكوت',bpm:94,root:60,scale:major,voice:'pizz',swing:.16,chords:[0,3,1,4,0,5,3,4],motifs:[[0,null,2,4,null,3,2,null],[1,null,3,5,4,null,2,null],[0,2,null,4,6,5,null,3],[4,null,2,null,1,2,0,null]]},
 {name:'Sneakers on Tiles',ar:'خطوات على البلاط',bpm:104,root:62,scale:dorian,voice:'wood',swing:.08,chords:[0,0,3,6,0,2,5,4],motifs:[[0,3,null,4,2,null,0,2],[4,null,3,1,null,2,4,null],[5,4,2,null,3,null,1,0],[2,null,1,3,null,1,0,null]]},
 {name:'Remote Control Tango',ar:'تانجو الريموت',bpm:108,root:65,scale:minor,voice:'reed',swing:0,chords:[0,4,0,3,5,1,4,0],motifs:[[0,null,null,4,3,2,null,1],[2,null,4,null,6,5,4,null],[3,null,2,0,null,1,2,4],[1,0,null,6,-1,null,0,null]]},
 {name:'Laundry Foxtrot',ar:'فوكستروت الغسيل',bpm:112,root:57,scale:mix,voice:'keys',swing:.21,chords:[0,3,0,4,5,3,1,4],motifs:[[2,4,null,5,4,null,2,0],[3,null,5,6,5,3,null,1],[2,null,4,7,null,6,4,null],[1,3,null,4,2,1,0,null]]},
 {name:'Balcony Tiptoe',ar:'خطوات البلكونة',bpm:98,root:67,scale:major,voice:'flute',swing:.04,chords:[0,5,3,0,2,5,3,4],motifs:[[4,null,7,null,6,4,null,2],[5,7,null,9,7,null,5,null],[3,null,5,null,4,2,0,null],[2,4,null,1,null,2,0,null]]},
 {name:'Birthday Detour',ar:'تحويلة عيد الميلاد',bpm:120,root:60,scale:major,voice:'bell',swing:.09,chords:[0,1,4,0,5,3,4,0],motifs:[[0,4,2,null,7,null,6,4],[1,null,3,5,null,4,2,1],[4,6,null,7,9,7,null,4],[2,4,1,null,2,null,0,null]]},
 {name:'The Great Cushion Caper',ar:'خطة المخدة الكبيرة',bpm:126,root:64,scale:dorian,voice:'pizz',swing:.12,chords:[0,6,3,4,0,2,5,4],motifs:[[0,2,3,null,4,2,null,0],[6,null,4,3,1,null,2,4],[5,7,6,4,null,3,1,null],[2,null,4,1,3,null,0,null]]},
 {name:"Mama's Last Laugh",ar:'الضحكة الأخيرة لماما',bpm:132,root:62,scale:minor,voice:'marimba',swing:.03,chords:[0,5,3,4,0,6,4,0],motifs:[[0,4,null,7,6,4,2,null],[5,7,9,null,7,5,4,null],[3,null,5,7,6,4,null,2],[4,2,1,4,null,2,0,null]]}
];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,Number.isFinite(Number(n))?Number(n):a));
const hz=n=>440*2**((n-69)/12);
const pitch=(s,d,root=s.root)=>root+s.scale[((d%7)+7)%7]+Math.floor(d/7)*12;
export const MISCHIEF_THEMES=SCORES.map(({name,ar,bpm,voice})=>({name,ar,bpm,voice,bars:16}));
const EFFECTS=new Set(['step','take','combine','setup','prank','combo','spotted','hide','decoy','caught','win','lose','click']);
export class MischiefAudio{
 constructor(){this.context=null;this.master=null;this.music=null;this.effects=null;this.duck=null;this.noise=null;this.voices=new Set();this.fxTimes=new Map();this.timer=null;this.stage=0;this.step=0;this.nextTime=0;this.playing=false;this.muted=false;this.volume=.3;this.tension=0;this.tensionTarget=0;this._unlockPromise=null;this.disposed=false;}
 _create(){if(this.disposed)return false;if(this.context)return true;const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return false;const c=this.context=new C();this.master=c.createGain();this.music=c.createGain();this.effects=c.createGain();this.duck=c.createGain();this.master.gain.value=this.muted?0:this.volume;this.music.gain.value=.69;this.effects.gain.value=.86;this.duck.gain.value=1;const comp=c.createDynamicsCompressor();comp.threshold.value=-13;comp.knee.value=15;comp.ratio.value=4.5;comp.attack.value=.004;comp.release.value=.14;this.music.connect(this.duck);this.duck.connect(this.master);this.effects.connect(this.master);this.master.connect(comp);comp.connect(c.destination);this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=this.noise.getChannelData(0);let seed=20261205;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)|0;a[i]=(seed>>>0)/2147483648-1;}return true;}
 async unlock(){try{if(!this._create())return false;const c=this.context;if(c.state!=='running'){if(!this._unlockPromise)this._unlockPromise=Promise.resolve(c.resume()).finally(()=>{this._unlockPromise=null;});await this._unlockPromise;}if(this.disposed||this.context!==c||c.state!=='running')return false;if(this.playing&&!this.timer)this._start();return true;}catch{this._unlockPromise=null;return false;}}
 play(index=0){if(this.disposed)return;const n=Math.floor(clamp(index,0,7));if(n!==this.stage||!this.playing){this._stopTimer();this._stopVoices('music');this.step=0;this.tension=this.tensionTarget=0;}this.stage=n;this.playing=true;if(this.context?.state==='running'&&!this.timer)this._start();}
 setTension(value=0){this.tensionTarget=clamp(value,0,1);}
 get effectiveBpm(){return SCORES[this.stage].bpm*(1+this.tension*.24);}
 pause(){this.playing=false;this._stopTimer();this._stopVoices();}
 resume(){if(this.disposed)return Promise.resolve(false);this.playing=true;return this.unlock();}
 setMuted(value){this.muted=Boolean(value);this._master();}
 setVolume(value){this.volume=clamp(value,0,1);this._master();}
 _master(){if(!this.context||!this.master)return;const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t);this.master.gain.setTargetAtTime(this.muted?0:this.volume,t,.025);}
 _start(){if(this.timer||!this.playing||this.context?.state!=='running')return;this.nextTime=this.context.currentTime+.03;this._schedule();this.timer=setInterval(()=>this._schedule(),25);}
 _stopTimer(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;}
 _schedule(){if(!this.playing||this.context?.state!=='running')return;const s=SCORES[this.stage],c=this.context;this.tension+=(this.tensionTarget-this.tension)*.095;const tick=60/this.effectiveBpm/4;if(this.nextTime<c.currentTime-.12)this.nextTime=c.currentTime+.025;while(this.nextTime<c.currentTime+.12){const sub=this.step%16;this._score(s,this.step,this.nextTime+(sub%4===2?s.swing*tick:0),tick);this.nextTime+=tick;this.step=(this.step+1)%256;}}
 _score(s,step,t,tick){const bar=Math.floor(step/16),sub=step%16,chord=s.chords[bar%8],motif=s.motifs[bar%4],answer=bar>=8;let d=motif[Math.floor(sub/2)];if(sub%2===0&&d!==null&&d!==undefined){if(answer&&bar%4!==3&&sub===0)d+=2;if(answer&&bar%4===3&&sub===14)d=0;this._note(pitch(s,d),t,tick*(s.voice==='flute'||s.voice==='reed'?2.2:1.45),.14,s.voice,'music',(bar%2?-.12:.12));}
  // A spare, walking bass and offbeat dyads preserve space for comic effects.
  if(sub===0||sub===8)this._note(pitch(s,chord+(sub===8?4:0),s.root-24),t,tick*2.7,.14,'bass','music',-.1);
  if((this.stage===1||this.stage===3||this.stage===6)&&(sub===4||sub===12))this._note(pitch(s,chord+(sub===4?2:6),s.root-24),t,tick*2.1,.09,'bass','music',-.1);
  const comps=this.stage===2?[6,12]:this.stage===4?[4,10]:[4,12];if(comps.includes(sub))for(const n of [2,4])this._note(pitch(s,chord+n,s.root-12),t,tick*1.8,.037,'keys','music',.18);
  const kickPatterns=[[0,8],[0,6,10],[0,6,8],[0,7,10],[0,10],[0,6,8,14],[0,3,8,11],[0,6,8,14]];
  if(kickPatterns[this.stage].includes(sub))this._percussion(t,'thud',.075+this.tension*.025);
  const wood=this.stage===2?[4,11,12]:this.stage===4?[6,14]:[4,12];if(wood.includes(sub))this._percussion(t,this.stage%3===0?'wood':'brush',.04);
  if(sub%4===2||this.stage>=5&&sub%2===0)this._percussion(t,'tick',.014);
  if(this.tension>.25&&sub%2===1)this._percussion(t,'tick',.012+this.tension*.012);
  if(this.tension>.55&&sub%4===0)this._note(pitch(s,chord+(sub===8?1:0),s.root-12),t,tick*.8,.042,'pizz','music',.25);
  if(bar%8===7&&sub===15)this._percussion(t,'wood',.055);
 }
 _track(source,nodes,t,end,channel){if(this.voices.size>=64){if(channel==='fx'){const old=[...this.voices].find(v=>v.channel==='music');if(old)this._disposeVoice(old,true);}if(this.voices.size>=64){for(const n of nodes)try{n.disconnect();}catch{}return false;}}const voice={source,nodes,channel};this.voices.add(voice);source.onended=()=>this._disposeVoice(voice,false);try{source.start(t);source.stop(end);}catch{this._disposeVoice(voice,true);return false;}return true;}
 _disposeVoice(v,stop){if(!this.voices.has(v))return;this.voices.delete(v);v.source.onended=null;if(stop)try{v.source.stop();}catch{}for(const n of v.nodes)try{n.disconnect();}catch{}}
 _stopVoices(channel){for(const v of [...this.voices])if(!channel||v.channel===channel)this._disposeVoice(v,true);}
 _route(node,channel,pan=0){if(pan&&this.context.createStereoPanner){const p=this.context.createStereoPanner();p.pan.value=pan;node.connect(p);p.connect(channel==='music'?this.music:this.effects);return p;}node.connect(channel==='music'?this.music:this.effects);return null;}
 _note(midi,t,duration,volume,kind='pizz',channel='fx',pan=0){if(!this.context)return;const c=this.context,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter(),freq=hz(midi);let tail=.09,attack=.004,cutoff=3200;o.type=['pizz','bass','reed','wood'].includes(kind)?'triangle':'sine';if(kind==='bass'){cutoff=480;tail=.07;}if(kind==='pizz'){cutoff=2350;o.frequency.setValueAtTime(freq*1.012,t);o.frequency.exponentialRampToValueAtTime(freq,t+.025);}else o.frequency.setValueAtTime(freq,t);if(kind==='flute'||kind==='reed'){attack=.025;tail=.09;cutoff=kind==='reed'?1250:2400;}if(kind==='bell'){tail=.29;volume*=.72;}if(kind==='wood'){tail=.045;duration*=.7;cutoff=1800;}f.type='lowpass';f.frequency.setValueAtTime(cutoff,t);if(kind==='pizz'||kind==='keys')f.frequency.exponentialRampToValueAtTime(650,t+Math.max(.05,duration));const length=Math.max(.035,duration);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+attack);g.gain.exponentialRampToValueAtTime(Math.max(.00015,volume*(kind==='flute'||kind==='reed'?.55:.14)),t+Math.max(attack+.01,length));g.gain.exponentialRampToValueAtTime(.0001,t+length+tail);o.connect(f);f.connect(g);const p=this._route(g,channel,pan);this._track(o,[o,f,g,...(p?[p]:[])],t,t+length+tail+.02,channel);if(kind==='bell'||kind==='marimba')this._sweep(freq*(kind==='bell'?2.002:4.012),freq*(kind==='bell'?2:4),t,Math.min(.18,length),volume*.18,'sine',channel);}
 _sweep(from,to,t,length,volume,type='sine',channel='fx'){if(!this.context)return;const c=this.context,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(Math.max(24,from),t);o.frequency.exponentialRampToValueAtTime(Math.max(24,to),t+length);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+length);o.connect(g);this._route(g,channel);this._track(o,[o,g],t,t+length+.02,channel);}
 _noise(t,length,volume,cutoff=1800,type='highpass',channel='fx'){if(!this.context||!this.noise)return;const c=this.context,o=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();o.buffer=this.noise;f.type=type;f.frequency.value=cutoff;f.Q.value=type==='bandpass'?2:.7;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.012,length));o.connect(f);f.connect(g);this._route(g,channel);this._track(o,[o,f,g],t,t+length+.02,channel);}
 _percussion(t,kind,volume){if(kind==='thud')this._sweep(110,56,t,.09,volume,'sine','music');else if(kind==='wood')this._sweep(870,630,t,.045,volume,'triangle','music');else this._noise(t,kind==='brush'?.075:.023,volume,kind==='brush'?2100:6200,'highpass','music');}
 _duck(length=.18){if(!this.context||!this.duck)return;const t=this.context.currentTime;this.duck.gain.cancelScheduledValues(t);this.duck.gain.setValueAtTime(.43,t);this.duck.gain.setTargetAtTime(1,t+length,.09);}
 fx(name){if(!EFFECTS.has(name)||!this.context||this.context.state!=='running'||this.muted||this.disposed)return false;const t=this.context.currentTime,gap=name==='step'?.12:name==='take'?.04:.09;if(t-(this.fxTimes.get(name)??-99)<gap)return false;this.fxTimes.set(name,t);const at=t+.003,notes=(a,step=.07,kind='bell',v=.13)=>a.forEach((n,i)=>this._note(n,at+i*step,i===a.length-1?.18:.07,v,kind));
  if(name==='step'){this._noise(at,.035,.034,650,'lowpass');this._sweep(155,110,at,.035,.025,'sine');}
  if(name==='click')this._note(82,at,.035,.07,'wood');
  if(name==='take')notes([82,89],.045,'pizz',.12);
  if(name==='combine'){notes([72,79,84,91],.065,'marimba');this._noise(at+.1,.14,.035,3300,'bandpass');}
  if(name==='setup'){this._noise(at,.09,.06,1500,'bandpass');this._note(74,at+.07,.06,.08,'wood');}
  if(name==='prank'){this._duck(.24);this._sweep(210,780,at,.1,.16,'triangle');this._sweep(780,190,at+.1,.25,.13,'sine');notes([84,88,91],.08,'marimba',.09);}
  if(name==='combo'){this._duck(.25);notes([76,79,83,88,95],.06,'bell',.15);}
  if(name==='spotted'){this._duck(.32);notes([74,75,86],.1,'reed',.17);this._noise(at,.09,.055,2600,'bandpass');}
  if(name==='hide'){this._noise(at,.16,.04,980,'lowpass');this._sweep(470,180,at,.15,.08,'sine');}
  if(name==='decoy'){notes([84,79,86,81],.075,'wood',.13);}
  if(name==='caught'){this._duck(.4);this._sweep(300,90,at,.28,.17,'triangle');notes([67,63,60],.12,'reed',.15);this._noise(at+.04,.12,.065,700,'lowpass');}
  if(name==='win'){this._duck(.4);notes([72,76,79,84,79,88,91],.09,'bell',.15);this._noise(at+.3,.13,.035,5400,'highpass');}
  if(name==='lose'){this._duck(.4);notes([72,69,65,60],.15,'reed',.12);this._sweep(210,80,at+.45,.23,.08,'triangle');}
  return true;
 }
 async dispose(){if(this.disposed)return;this.pause();this.disposed=true;const c=this.context;this.context=this.master=this.music=this.effects=this.duck=this.noise=null;if(c&&c.state!=='closed')try{await c.close();}catch{}}
}
export default MischiefAudio;
