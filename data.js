'use strict';
const RaiaData=(()=>{
  const key='raia.centro.v1';
  const positions=['Goleiro','Zagueiro','Lateral','Volante','Meia','Atacante'];
  const categories=['Sub-15','Sub-17','Sub-20','Adulto'];
  const roles=['Preparador físico','Nutricionista','Psicólogo'];
  const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
  function day(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
  function shift(iso,delta){const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+delta);return day(d)}
  const demoNames=['Rafael Monteiro','Thiago Lemos','Caio Nunes','Mateus Prado','Lucas Andrade','Diego Farias'];
  const demoNumbers=[1,4,2,5,10,9];
  function initial(){
    const players=positions.map((position,i)=>({
      id:'p'+(i+1),name:demoNames[i],
      number:demoNumbers[i],position,category:'Adulto',birth:'',sex:'',foot:'',goal:'',photo:'assets/face-'+(i+1)+'.jpg'
    }));
    return {version:1,revision:0,players,sessions:[],evals:[],plans:{},follow:[],notes:[],events:[]};
  }
  function read(){
    const raw=localStorage.getItem(key);
    const s=raw?JSON.parse(raw):initial();
    if(s.version!==1||!Array.isArray(s.players)||!Array.isArray(s.sessions))throw Error('Formato de dados incompatível.');
    if(!s.rosterEdition){
      s.players.forEach(player=>{
        const i=demoNames.findIndex((_,index)=>player.id==='p'+(index+1));
        if(i>=0&&player.name==='Atleta '+String(i+1).padStart(2,'0')&&!player.photo){
          player.name=demoNames[i];
          player.photo='assets/face-'+(i+1)+'.jpg';
        }
      });
      s.rosterEdition=1;
      s.revision++;
      localStorage.setItem(key,JSON.stringify(s));
    }
    return s;
  }
  function save(current,mutate){const prev=localStorage.getItem(key);if(prev&&JSON.parse(prev).revision!==current.revision)throw Error('Os dados mudaram em outra aba. Feche o formulário e tente novamente.');const next=structuredClone(current);mutate(next);next.revision++;localStorage.setItem(key,JSON.stringify(next));return next}
  const asc=(a,b)=>a.date.localeCompare(b.date);
  function stats(s,id,ref=day()){
    const list=s.sessions.filter(x=>x.playerId===id&&x.date<=ref).sort(asc),last=list.at(-1),since=days=>list.filter(x=>x.date>=shift(ref,1-days));
    const sum=a=>a.reduce((v,x)=>v+x.rpe*x.minutes,0),week=since(7),month=since(28),load=week.length?sum(week):null,chronic=sum(month)/4,validBaseline=list.length&&list[0].date<=shift(ref,-21);
    const assessment=s.evals.filter(v=>v.playerId===id&&v.date<=ref).sort(asc).at(-1);
    const metrics=Metrics.statusJogador({sessoes:list.map(x=>({data:x.date,minutos:x.minutes,pse:x.rpe,pesoAntes:x.pre,pesoDepois:x.post,bemEstar:x.parts||{fadiga:x.well,sono:0,dor:0,estresse:0,humor:0}}))});
    return {list,last,load:list.length?metrics.aguda:null,chronic:metrics.cronica,ratio:metrics.razao,well:metrics.bemEstar,assessment,status:({ok:'Liberado',sem:'Sem dados',atencao:'Atenção',risco:'Risco'})[metrics.nivel],delta:metrics.perda};
  }
  return {key,positions,categories,roles,uid,day,shift,read,save,stats};
})();
