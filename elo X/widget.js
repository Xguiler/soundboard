(()=>{
'use strict';
const IMAGE_BASE='https://xguiler.github.io/soundboard/elo%20X/imagens/';
const ADMIN='xguiler';
const START_RANK='prata-1';
const ranks=['ferro-1','ferro-2','ferro-3','bronze-1','bronze-2','bronze-3','prata-1','prata-2','prata-3','ouro-1','ouro-2','ouro-3','platina-1','platina-2','platina-3','diamante-1','diamante-2','diamante-3','ascendente-1','ascendente-2','ascendente-3','imortal-1','imortal-2','imortal-3','radiante-1'];
const tierNames={ferro:'FERRO',bronze:'BRONZE',prata:'PRATA',ouro:'OURO',platina:'PLATINA',diamante:'DIAMANTE',ascendente:'ASCENDENTE',imortal:'IMORTAL',radiante:'RADIANTE'};
const roman=['I','II','III'];
const badge=document.getElementById('elo-x-badge');
const smoke=document.getElementById('elo-x-smoke');
const fill=document.getElementById('elo-x-progress-fill');
const status=document.getElementById('elo-x-status');
if(!badge||!fill||!status){console.error('[Elo X] Elementos do widget não encontrados.');return;}
let rankIndex=ranks.indexOf(START_RANK),points=0,transitionToken=0;
const imageUrl=key=>IMAGE_BASE+key+'.png';
function render(){
 fill.style.width=points+'%';
 const parts=ranks[rankIndex].split('-');
 status.textContent=tierNames[parts[0]]+(parts[0]==='radiante'?'':' '+roman[Number(parts[1])-1])+' 🍁 '+points+'/100';
}
function animateRankChange(){
 const token=++transitionToken;
 badge.classList.add('changing');
 if(smoke){smoke.classList.remove('burst');void smoke.offsetWidth;smoke.classList.add('burst');}
 setTimeout(()=>{if(token!==transitionToken)return;badge.src=imageUrl(ranks[rankIndex]);badge.classList.remove('changing');},320);
}
function addPoints(amount){
 if(!Number.isFinite(amount)||amount===0)return;
 const old=rankIndex;
 let p=points+amount;
 while(p>=100&&rankIndex<ranks.length-1){p-=100;rankIndex++;}
 while(p<0&&rankIndex>0){rankIndex--;p+=100;}
 if(rankIndex===ranks.length-1)p=Math.min(99,p);
 if(rankIndex===0)p=Math.max(0,p);
 points=Math.max(0,Math.min(99,p));
 if(old!==rankIndex)animateRankChange();
 render();
 console.log('[Elo X] Pontuação atualizada:',ranks[rankIndex],points+'/100');
}
function onMessage(data){
 if(!data)return;
 const tags=data.tags||{};
 const rawNick=data.nick||data.username||data.userName||data.displayName||tags.username||data.user?.name||data.user?.login||'';
 const nick=String(rawNick).replace(/^@/,'').trim().toLowerCase();
 const rawText=data.text||data.message||data.body||'';
 const msg=String(rawText).trim();
 console.log('[Elo X] Mensagem recebida:',{nick,msg});
 if(nick!==ADMIN)return;
 const m=msg.match(/^!elo\s+([+-])\s*(\d+)$/i);
 if(m)addPoints(Number(m[2])*(m[1]==='-'?-1:1));
}
window.addEventListener('onEventReceived',e=>{
 const d=e.detail||{};
 if(d.listener!=='message')return;
 const ev=d.event||{};
 const payloads=[ev.data,ev, d.data, d].filter(Boolean);
 payloads.forEach(onMessage);
});
window.eloXTest=cmd=>{
 const m=String(cmd).trim().match(/^!elo\s+([+-])\s*(\d+)$/i);
 if(m)addPoints(Number(m[2])*(m[1]==='-'?-1:1));
};
badge.src=imageUrl(ranks[rankIndex]);
render();
})();