async function fresh(u,client){
 const seed=token();
 u.fairV1={seed,client:client||token().slice(0,16),nonce:(u.fairV1?.nonce||0)+1,commitment:await digest(seed)}
}
function fairView(u){
 const f=u.fairV1;
 return {next:f?{client:f.client,commitment:f.commitment,nonce:f.nonce}:null,proofs:u.roundProofs||[]}
}
async function instant(u,b){
 if(!u.fairV1)await fresh(u);
 const input={game:b.game,choice:b.choice,target:b.target,amount:b.amount},proof=u.fairV1;
 if(b.game==='Cases'&&typeof b.choice==='string'&&b.choice.startsWith('custom_'))input.custom=customCases(u).find(c=>c.id===b.choice);
 const result=await replay(input,proof);
 const [draw,mult]=result;
 u.roundProofs=[{input,proof,draw,mult},...(u.roundProofs||[])].slice(0,10);
 await fresh(u,proof.client);
 return result
}
async function replay(input,proof){
 const {seed,client,nonce}=proof;
 check(await digest(seed)===proof.commitment,'Commitment mismatch');
 const material=await sub.digest('SHA-256',enc(JSON.stringify(['spade-instant-v1',seed,client,nonce])));
 const key=await sub.importKey('raw',material,'AES-CTR',false,['encrypt']);
 for(let size=2048;size<=2097152;size*=4){
  const data=new DataView(await sub.encrypt({name:'AES-CTR',counter:new Uint8Array(16),length:64},key,new Uint8Array(size)));
  let cursor=0;
  const end=new Error('Continue stream');
  try{return settle(input,()=>{if(cursor>=size)throw end;const n=data.getUint32(cursor);cursor+=4;return n/4294967296})}
  catch(e){if(e!==end)throw e}
 }
 check(false,'Round size exceeded')
}
      const PROFILE_THEMES = [
        { id: 'default', name: 'Obsidian Matte', price: 0, bg: '#191c21', border: '#2b3038', accent: '#e6334b', chipBg: '#21252b', desc: 'Clean default casino dark.' },
        { id: 'crimson_velvet', name: 'Crimson Velvet', price: 250, bg: '#1f1518', border: '#4c232c', accent: '#e6334b', chipBg: '#2d181e', desc: 'Deep matte crimson top rail.' },
        { id: 'emerald_felt', name: 'Emerald Felt', price: 250, bg: '#131d19', border: '#214437', accent: '#49dda1', chipBg: '#172a23', desc: 'High-stakes table felt tone.' },
        { id: 'royal_gold', name: 'Royal Gold', price: 500, bg: '#1d1a13', border: '#4a3d20', accent: '#d4a64a', chipBg: '#2a2417', desc: 'Brushed brass VIP trim.' },
        { id: 'arctic_slate', name: 'Arctic Slate', price: 350, bg: '#141a21', border: '#263a4f', accent: '#7dd3fc', chipBg: '#1a2735', desc: 'Cool slate blue highlight.' },
        { id: 'amethyst_dusk', name: 'Amethyst Dusk', price: 400, bg: '#1a1621', border: '#3d2c54', accent: '#c084fc', chipBg: '#261d34', desc: 'Muted violet velvet finish.' },
        { id: 'carbon_bronze', name: 'Carbon Bronze', price: 600, bg: '#1b1714', border: '#4d3525', accent: '#e08b55', chipBg: '#282019', desc: 'Warm smoked bronze accent.' },
      ];

      const PROFILE_FRAMES = [
        { id: 'none', name: 'Standard', price: 0, cls: 'pf-frame-none', desc: 'Subtle matte outline.' },
        { id: 'crimson_edge', name: 'Crimson Edge', price: 150, cls: 'pf-frame-crimson_edge', desc: 'Sharp 3px crimson border.' },
        { id: 'emerald_ring', name: 'Emerald Ring', price: 150, cls: 'pf-frame-emerald_ring', desc: 'Clean table-green rim.' },
        { id: 'frost_double', name: 'Frost Double', price: 300, cls: 'pf-frame-frost_double', desc: 'Layered steel-blue frame.' },
        { id: 'gilded_frame', name: 'Gilded Edge', price: 450, cls: 'pf-frame-gilded_frame', desc: 'Double-lined gold finish.' },
        { id: 'obsidian_pulse', name: 'Pulse Rim', price: 750, cls: 'pf-frame-obsidian_pulse', desc: 'Gentle emerald breathing rim.' },
        { id: 'platinum_hex', name: 'Platinum Crown', price: 1200, cls: 'pf-frame-platinum_hex', desc: 'Crisp high-tier platinum.' },
      ];

      const PROFILE_BADGES = [
        { id: 'spade_ace', name: 'Ace of Spades', price: 100, color: '#e5e7eb', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9.5 6.5 4 9.7 4 14a4 4 0 0 0 7 2.6V20H8v2h8v-2h-3v-3.4A4 4 0 0 0 20 14c0-4.3-5.5-7.5-8-12z"/></svg>', desc: 'Classic Spade house pin.' },
        { id: 'lucky_seven', name: 'Lucky Seven', price: 200, color: '#49dda1', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5h12l-7 14"/></svg>', desc: 'For sharp streaks.' },
        { id: 'diamond_cut', name: 'Diamond Cut', price: 350, color: '#7dd3fc', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 12l8 10 8-10L12 2z"/></svg>', desc: 'Faceted gem pin.' },
        { id: 'flame_streak', name: 'Hot Streak', price: 400, color: '#fb923c', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.7 3.4 4.5 5.4 4.5 10a4.5 4.5 0 0 1-9 0c0-1.6.6-3.1 1.6-4.2-.1 1.3.4 2.3 1.2 2.7C9.6 7.9 10.6 4.8 12 2z"/></svg>', desc: 'Warm table runner pin.' },
        { id: 'moon_rider', name: 'Moon Rider', price: 600, color: '#c084fc', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>', desc: 'Crash multiplier hunter.' },
        { id: 'high_roller', name: 'High Roller', price: 750, color: '#e6334b', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>', desc: 'Serious chip action.' },
        { id: 'og_shield', name: 'OG Shield', price: 1000, color: '#94a3b8', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V5l8-3z"/></svg>', desc: 'Early room regular.' },
        { id: 'crown_vip', name: 'Crown VIP', price: 1500, color: '#d4a64a', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 7l4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7z"/></svg>', desc: 'Top-table crown pin.' },
        { id: 'whale_pin', name: 'Whale', price: 2500, color: '#38bdf8', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 14c0-3.3 3.6-6 9-6 3.5 0 6.3 1 7.8 2.6L22 9v5c-1 2.8-4.7 5-10 5-5.4 0-9-2.2-9-5z"/></svg>', desc: 'Deep bankroll flex.' },
        { id: 'vault_king', name: 'Vault King', price: 5000, color: '#f59e0b', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 9v6M9 12h6"/></svg>', desc: 'Ultimate Spade prestige.' },
      ];
const vanity=[...PROFILE_THEMES,...PROFILE_FRAMES,...PROFILE_BADGES];
function styleOf(u){
 const w=u.equipped||{},owned=['default','none',...(Array.isArray(u.ownedCosmetics)?u.ownedCosmetics:[])];
 return {theme:PROFILE_THEMES.find(t=>t.id===w.theme&&owned.includes(t.id))||PROFILE_THEMES[0],
 ring:(PROFILE_FRAMES.find(t=>t.id===w.frame&&owned.includes(t.id))||PROFILE_FRAMES[0]).cls,
 badges:PROFILE_BADGES.filter(t=>owned.includes(t.id)&&Array.isArray(w.badges)&&w.badges.includes(t.id)).slice(0,3).map(t=>t.name),
 tag:String(u.crewTag||'').slice(0,5),crew:String(u.crewName||'').slice(0,24)}
}
function identity(u){
 return {offer:u.offer?{to:u.offer.to,key:u.offer.key,name:u.offer.item.name}:null,pendingTrade:!!u.purchase,owned:Array.isArray(u.ownedCosmetics)?u.ownedCosmetics:[],party:u.partyCode||'',vip:getVipTier(u),custom:customCases(u)}
}
function customCases(u){
 if(!Array.isArray(u.customCases))return [];
 return u.customCases.flatMap(c=>{
  if(!Array.isArray(c?.items)||c.items.length<2||c.items.length>25)return [];
  const items=c.items.map(i=>({name:String(i?.name||'').slice(0,32),val:i?.val,w:i?.w}));
  if(!items.every(i=>Number.isInteger(i.w)&&i.w>=1&&i.w<=10000&&Number.isFinite(i.val)&&cash(i.val)===i.val&&i.val>=.01&&i.val<=100000))return [];
  const price=cash(items.reduce((a,i)=>a+i.val*i.w,0)/items.reduce((a,i)=>a+i.w,0)/.99);
  return price>=1?[{id:String(c.id),name:String(c.name).slice(0,32),items,price}]:[]
 })
}
async function potSync(env,u){
 const path='meta/progressiveJackpot';
 for(let i=0;i<3;i++){
  const r=await db(env,path),p=r.data||{amount:100};
  check(Number.isFinite(p.amount)&&p.amount>=0,'Jackpot under review');
  p.seen||={};p.earned||={};
  const waiting=(u.potQueue||[]).filter(x=>x.seq>(p.seen[u.uid]||0));
  if(!waiting.length)return p;
  for(const x of waiting){
   p.amount=cash(p.amount+Math.max(.01,cash(x.bet*.0025)));
   if(x.mult>=100&&p.amount>=100){
    p.earned[u.uid]=cash((p.earned[u.uid]||0)+p.amount);
    p.winners=[{user:u.uid,amount:p.amount,ts:x.ts},...(p.winners||[])].slice(0,10);p.amount=100
   }
   p.seen[u.uid]=x.seq
  }
  try{await db(env,path,p,r.etag);return p}catch(e){if(e.status!==409||i===2)throw e}
 }
}
async function flushPot(env,u){
 const p=await potSync(env,u);
 u.potQueue=[];
 const total=p.earned[u.uid]||0;
 if(total>(u.potPaid||0)){u.balance=cash(u.balance+total-(u.potPaid||0));u.potPaid=total}
}
async function sharedDraw(env,kind,num){
 const k=await sub.importKey('raw',enc(env.PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const raw=await sub.sign('HMAC',k,enc(JSON.stringify(['spade-shared-v1',kind,num])));
 const r=new DataView(raw).getUint32(0)/4294967296;
 return kind==='crash'?Math.min(100,Math.max(1,Math.floor(99/(1-r))/100)):Math.floor(37*r)
}
const flight=t=>Math.floor(100*Math.pow(1.18,Math.max(0,Math.min(10,(t-5000)/1000))*1.35))/100;
function liveDebit(u,n,settings,now){
 amount(n);const date=new Date(now).toISOString().slice(0,10);
 if(u.dailyLossDay!==date){u.dailyLossDay=date;u.dailyStartProfit=u.profit||0}
 check(!u.hand&&!settings.maintenance&&!(u.cooldownUntil>now)&&!(settings.maxBet>0&&n>settings.maxBet)&&!(u.personalMaxBet>0&&n>u.personalMaxBet)&&!(u.personalDailyLoss>0&&(u.dailyStartProfit||0)-(u.profit||0)+n>u.personalDailyLoss),'Play limit, maintenance or unfinished hand');
 check(u.balance>=n,'Insufficient balance');u.balance=cash(u.balance-n);u.profit=cash((u.profit||0)-n)
}
function finishLive(u,game,bet,mult,draw,now){
 const payout=cash(bet*mult);
 u.profit=cash((u.profit||0)+payout);u.balance=cash(u.balance+payout);
 u.wagered=cash((u.wagered||0)+bet);u.betsCount=(u.betsCount||0)+1;
 u.winsCount=(u.winsCount||0)+Number(payout>bet);u.biggestWin=Math.max(u.biggestWin||0,payout);
 u.lastRound={game,draw,bet,mult,payout,ts:now};
 u.history=[u.lastRound,...(u.history||[])].slice(0,20);progress(u,bet)
}
function refund(u,n){u.balance=cash(u.balance+n);u.profit=cash((u.profit||0)+n)}
function liveView(u){
 return {rounds:Object.fromEntries(Object.entries(u.liveBets||{}).map(([k,x])=>[k,{amount:x.amount,end:x.end,color:x.color}])),hosting:u.hostBattle?.key,joining:u.joinBattle?.key,tickets:Object.keys(u.markets||{}),serverTime:Date.now()}
}
async function playLive(env,b,u,now){
 const id=u.uid,op=b.op,kind=b.kind;
 if(op==='post'||op==='settle'){
  check(role(u)!=='member'&&u.twoFactorEnabled,'Staff with 2FA required',403);
  const path='community/markets',r=await db(env,path),markets=r.data||{};
  if(op==='post'){
   check(typeof b.title==='string'&&b.title.trim()&&b.title.length<=100&&Number.isInteger(b.minutes)&&b.minutes>=1&&b.minutes<=10080);
   for(const k of ['yes','no'])check(amount(b[k])>=1.1&&b[k]<=100);
   const key=crypto.randomUUID();
   markets[key]={key,title:b.title,yes:b.yes,no:b.no,by:id,close:now+b.minutes*60000}
  }else{
   const m=Object.hasOwn(markets,b.key)&&markets[b.key];
   check(m&&!m.result&&m.close<=now&&['yes','no','void'].includes(b.result),'Wait for betting to close');
   m.result=b.result;m.settledBy=id;m.settledAt=now
  }
  await db(env,path,markets,r.etag);return
 }
 if(op==='collect'){
  const bet=u.liveBets?.[kind];
  check(['crash','roulette'].includes(kind)&&bet,'No open bet');
  let mult=0;
  if(kind==='roulette'){
   check(now>=bet.end,'Wheel still open');
   const color=!bet.draw?'green':[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(bet.draw)?'red':'black';
   if(color===bet.color)mult=color==='green'?36.63:2.035
  }else{
   check(now>=bet.end-10000,'Flight has not started');
   const value=flight(now-bet.end+15000);
   check(value>1,'Wait for 1.01×');
   if(bet.draw>=value)mult=value
  }
  finishLive(u,kind==='crash'?'Shared Crash':'Shared Roulette',bet.amount,mult,kind==='crash'&&now<bet.end&&mult?'Collected':bet.draw,now);
  delete u.liveBets[kind];return
 }
 if(op==='cancel'){
  check(u.hostBattle?.key===b.key,'Battle no longer open');refund(u,u.hostBattle.amount);delete u.hostBattle;return
 }
 if(op==='resolve'){
  // A join is debited before competing for a host. The host receipt survives a lost response.
  const t=u.joinBattle;check(t,'No pending battle');
  const host=await read(env,t.host),h=host.data;check(h?.uid===t.host);
  let receipt=h.battleReceipts?.[t.key];
  if(!receipt&&h.hostBattle?.key===t.key&&h.hostBattle.amount===t.amount&&now<h.hostBattle.end&&!h.banned){
   receipt={player:id,token:t.token,win:random()<.5};
   h.battleReceipts||={};h.battleReceipts[t.key]=receipt;delete h.hostBattle;
   finishLive(h,'Live battle',t.amount,receipt.win?0:1.98,id,now);
   h.version=(h.version||0)+1;await save(env,t.host,host)
  }
  if(receipt?.token===t.token&&receipt.player===id)finishLive(u,'Live battle',t.amount,receipt.win?1.98:0,t.host,now);
  else refund(u,t.amount);
  delete u.joinBattle;return
 }
 if(op==='prop'||op==='redeem'){
  check(typeof b.key==='string'&&/^[0-9a-f-]{36}$/.test(b.key));
  const m=(await db(env,'community/markets/'+b.key)).data;
  check(m?.key===b.key,'Market unavailable');
  if(op==='redeem'){
   const t=u.markets?.[m.key];check(t&&m.result,'Not settled');
   if(m.result==='void')refund(u,25);else finishLive(u,'Prop',25,m.result===t.side?t.odds:0,m.title,now);
   delete u.markets[m.key];return
  }
  check(now<m.close&&!m.result&&!u.markets?.[m.key]&&['yes','no'].includes(b.side),'Market closed or already joined');
  liveDebit(u,25,(await db(env,'meta/settings')).data||{},now);
  u.markets||={};u.markets[m.key]={side:b.side,odds:m[b.side]};return
 }
 const settings=(await db(env,'meta/settings')).data||{};
 if(op==='host'){
  check(!u.hostBattle&&b.amount>=5&&typeof b.title==='string'&&b.title.length<=24);
  liveDebit(u,b.amount,settings,now);u.hostBattle={title:b.title,amount:b.amount,end:now+1800000,key:crypto.randomUUID()};return
 }
 if(op==='join'){
  const host=uidOf(b.host);check(host!==id&&!u.joinBattle);
  const h=(await read(env,host)).data;
  check(!h?.banned&&h?.hostBattle?.key===b.key&&h.hostBattle.end>now&&h.hostBattle.amount===b.amount,'Battle unavailable');
  liveDebit(u,b.amount,settings,now);
  u.joinBattle={host,key:b.key,token:crypto.randomUUID(),amount:b.amount};return
 }
 check(op==='enter'&&['crash','roulette'].includes(kind)&&!u.liveBets?.[kind]&&b.amount>=1,'Round already joined or stake below $1');
 const duration=kind==='crash'?15000:20000,num=Math.floor(now/duration);
 check(num===b.num&&now%duration<(kind==='crash'?5000:20000)&&u.playedRounds?.[kind]!==num,'Betting closed');
 if(kind==='roulette')check(['green','red','black'].includes(b.color));
 liveDebit(u,b.amount,settings,now);u.playedRounds||={};u.playedRounds[kind]=num;
 u.liveBets||={};u.liveBets[kind]={amount:b.amount,end:(num+1)*duration,color:kind==='roulette'?b.color:null,draw:await sharedDraw(env,kind,num)}
}

    const SHOP_SKINS = [
      { name: 'Fade Karambit',    val: 420.00,  r: 'legendary', icon: 'sword' },
      { name: 'Crimson Butterfly',val: 680.00,  r: 'legendary', icon: 'sword' },
      { name: 'Obsidian Watch',   val: 120.00,  r: 'rare',      icon: 'watch' },
      { name: 'Neon Sniper',      val: 240.00,  r: 'epic',      icon: 'crosshair' },
      { name: 'Gold Chain',       val: 950.00,  r: 'legendary', icon: 'gem' },
      { name: 'Carbon Gloves',    val: 310.00,  r: 'epic',      icon: 'hand' },
      { name: 'Royal Crown',      val: 2400.00, r: 'legendary', icon: 'crown' },
      { name: 'Silver Bullion',   val: 45.00,   r: 'uncommon',  icon: 'box' },
      { name: 'Retro Runners',    val: 18.00,   r: 'common',    icon: 'footprints' },
    ];
      const QUEST_DEFS = [
        { id: 'd_wager250', period: 'Daily', label: 'Wager $250 across any game', goal: 250, reward: 20, key: 'wager' },
        { id: 'd_bets25', period: 'Daily', label: 'Place 25 bets', goal: 25, reward: 15, key: 'bets' },
        { id: 'd_hit5x', period: 'Daily', label: 'Hit a 5×+ multiplier win', goal: 1, reward: 25, key: 'hit5x' },
        { id: 'w_wager2500', period: 'Weekly', label: 'Wager $2,500 this week', goal: 2500, reward: 120, key: 'wager' },
        { id: 'w_hit20x', period: 'Weekly', label: 'Hit a 20×+ multiplier win', goal: 1, reward: 150, key: 'hit20x' }
      ];

      function dayKey() { const d = new Date(); return `${d.getUTCFullYear()}-${d.getUTCMonth()+1}-${d.getUTCDate()}`; }
      function weekKey() { const d = new Date(); return `${d.getUTCFullYear()}-W${Math.ceil((((d - new Date(Date.UTC(d.getUTCFullYear(),0,1)))/86400000)+1)/7)}`; }
function quests(u){
 const prev=u.quests||{};
 return {day:dayKey(),week:weekKey(),daily:prev.day===dayKey()?prev.daily||{}:{},weekly:prev.week===weekKey()?prev.weekly||{}:{}}
}
function bonuses(u){
 const q=quests(u),now=Date.now(),loss=u.dailyLossDay===new Date(now).toISOString().slice(0,10)?(u.dailyStartProfit||0)-(u.profit||0):0;
 const list=QUEST_DEFS.map(x=>{
  const part=q[x.period.toLowerCase()],progress=part[x.key]||0;
  return {...x,progress,claimed:!!part.claimed?.[x.id],ready:progress>=x.goal&&!part.claimed?.[x.id]}
 });
 list.push({id:'boost',label:'Weekly boost',ready:u.lastBoostWeek!==weekKey(),reward:Math.max(5,cash((u.wagered||0)*.0025+Math.max(0,-(u.profit||0))*.03))},
 {id:'rescue',label:'Daily lossback · 5% after $25',ready:loss>=25&&now-(u.lastLossbackAt||0)>=DAY,reward:Math.max(0,Math.min(250,cash(loss*.05)))});
 return [...list,...milestones(u)]
}
const photo=p=>typeof p==='string'&&p.length<=50000&&/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/]+=*$/.test(p)?p:'';
const friends=u=>Array.isArray(u.following)?u.following.filter(x=>typeof x==='string'):[];
function player(u){
 return {weekly:u.weekly?.week===weekKey()?u.weekly.sum:0,style:styleOf(u),id:u.uid,name:String(u.username||u.uid),bio:String(u.bio||'').slice(0,160),pfp:photo(u.pfp),level:u.level||1,role:role(u),rank:u.rankExpiresAt>Date.now()?u.rank:'none',wagered:u.wagered||0,biggest:u.biggestWin||0,rounds:u.betsCount||0,wins:u.winsCount||0,profit:u.profit||0,frame:u.profileColor||'#585c64',badge:String(u.displayItem||'')}
}
function extras(u){
 return {...identity(u),live:liveView(u),profile:player(u),following:friends(u),shop:SHOP_SKINS,bag:Object.values(u.inventory||{}).filter(Boolean).map(x=>({name:String(x.name),val:x.val,locked:!!x.locked})),bonuses:bonuses(u),streak:u.dailyStreak||0}
}
async function community(env,id,u,now,b){
 check((await env.AUTH_LIMIT.limit({key:'community:'+id})).success,'Try again shortly',429);
 const directory=b.action==='directory';
 if(directory)check(id===OWNER&&u.twoFactorEnabled,'Owner only',403);
 const [users,chat,settings,online]=await Promise.all(['users','community/chat','meta/settings','community/presence'].map(path=>db(env,path)));
 const rows=Object.values(users.data||{}).filter(x=>x?.uid&&x.credential);
 if(directory)return reply({rows:rows.map(x=>({...player(x),balance:x.balance,vault:x.vault||0,staked:(x.stakes||[]).reduce((n,v)=>n+v.amount,0),twoFA:!!x.twoFactorEnabled,banned:!!x.banned,audit:Object.values(x.audit||{}).map(v=>[v.ts,v.by,v.action,v.delta])}))});
 if(now-(online.data?.[id]||0)>45000){
  const path='community/presence/'+id,p=await db(env,path);
  await db(env,path,now,p.etag)
 }
 const people=rows.filter(x=>!x.banned);
 const pot=await potSync(env,u);
 const party=u.partyCode&&/^[A-Z0-9]{4,12}$/.test(u.partyCode)?Object.values((await db(env,'community/groups/'+u.partyCode)).data||{}).map(m=>({id:m.id,text:m.text,ts:m.ts})):[];
 const races=Object.entries((await db(env,'community/races')).data||{}).filter(([w,r])=>!u.racePrizes?.[w]&&r.winners?.some(x=>x.id===id)).map(([w])=>w);
 return reply({races,offers:people.filter(x=>x.offer?.to===id).map(x=>({seller:x.uid,name:x.offer.item.name,price:x.offer.price,key:x.offer.key})),pot:{amount:pot.amount,winners:(pot.winners||[]).map(x=>({user:x.user,amount:x.amount})),due:cash((pot.earned[id]||0)-(u.potPaid||0))},party,members:people.filter(x=>u.partyCode&&x.partyCode===u.partyCode).map(x=>x.uid),battles:people.filter(x=>x.hostBattle?.end>now).map(x=>({host:x.uid,...x.hostBattle})),markets:Object.values((await db(env,'community/markets')).data||{}).filter(x=>!x.result||u.markets?.[x.key]),events:await eventList(env,u,now),
 tips:rows.flatMap(x=>Object.entries(x.outgoing||{}).filter(([k,t])=>t.to===id&&!u.received?.[k]).map(([key,t])=>({from:x.uid,key,n:t.n}))),
 refs:rows.filter(x=>x.refPaid&&x.referredBy===id&&!u.refClaims?.[x.uid]).map(x=>x.uid),
 people:people.map(x=>({...player(x),online:x.uid===id||now-online.data?.[x.uid]<100000,mutual:friends(x).includes(id)})),
 bets:people.flatMap(x=>(x.history||[]).map(r=>({id:x.uid,game:r.game,ts:r.ts,bet:r.bet,mult:r.mult,payout:r.payout}))).sort((a,b)=>b.ts-a.ts).slice(0,50),
 chat:Object.values(chat.data||{}).map(m=>({id:m.id,text:m.text,ts:m.ts})),notice:String(settings.data?.notice||'')})
}
function milestones(u){
 const state={...u,gameStats:u.gameStats||{},inventory:Object.values(u.inventory||{}).filter(Boolean)};
    const ACHIEVEMENTS = [
      { id: 'first_win', name: 'First Win', desc: 'Score your first winning bet', reward: 25, xp: 50, get: () => state.winsCount, goal: 1 },
      { id: 'hit_100x', name: '100× Club', desc: 'Hit a 100×+ multiplier on any game', reward: 250, xp: 300, get: () => Math.max(0, ...Object.values(state.gameStats || {}).map(g => g.bestMult || 0)), goal: 100 },
      { id: 'open_25', name: 'Case Collector', desc: 'Open 25 total cases', reward: 120, xp: 200, get: () => state.casesOpened || 0, goal: 25 },
      { id: 'lvl_10', name: 'VIP Level 10', desc: 'Reach Account Level 10', reward: 200, xp: 250, get: () => state.level || 1, goal: 10 },
      { id: 'vault_5k', name: 'Vault Keeper', desc: 'Store $5,000+ in your Vault', reward: 100, xp: 150, get: () => state.vault || 0, goal: 5000 },
      { id: 'wager_10k', name: 'High Roller', desc: 'Wager $10,000 lifetime', reward: 300, xp: 400, get: () => state.wagered || 0, goal: 10000 },
      { id: 'bets_100', name: 'Regular', desc: 'Place 100 total bets', reward: 75, xp: 120, get: () => state.betsCount || 0, goal: 100 },
      { id: 'inv_1k', name: 'Curator', desc: 'Hold $1,000+ inventory value', reward: 150, xp: 200, get: () => (state.inventory || []).reduce((a, b) => a + b.val, 0), goal: 1000 },
    ];
    const MISSIONS = [
      { id: 'wager250', title: 'Volume Builder', desc: 'Wager $250 total',         goal: 250, reward: 75,  xp: 120, get: () => state.wagered },
      { id: 'win5',     title: 'Momentum',       desc: 'Win 5 rounds',             goal: 5,   reward: 50,  xp: 100, get: () => state.winsCount },
      { id: 'case1',    title: 'Case Unboxer',   desc: 'Open 1 Case',              goal: 1,   reward: 40,  xp: 80,  get: () => state.casesOpened },
      { id: 'slot10',   title: 'Spinner',        desc: 'Spin Slots 10 times',      goal: 10,  reward: 60,  xp: 100, get: () => (state.gameStats['Crimson Vault']?.bets || 0) },
    ];
       const ACH_LIST = [

        { id: 'mult_10', name: 'Sharp Eye', desc: 'Hit a 10× multiplier', reward: 20, xp: 50, max: 10, get: s => bestMultOf(s) },

        { id: 'bets_1000', name: 'Grinder', desc: 'Place 1,000 total bets', reward: 150, xp: 300, max: 1000, get: s => Number(s.betsCount || 0) },
        { id: 'wag_1k', name: 'High Action', desc: 'Wager $1,000 total', reward: 30, xp: 100, max: 1000, get: s => Number(s.wagered || 0) },

        { id: 'cases_10', name: '10 cases', desc: 'Open 10 cases', reward: 40, xp: 100, max: 10, get: s => Number(s.casesOpened || 0) },
      ];

      function bestMultOf(s) {
        const gs = s && s.gameStats && typeof s.gameStats === 'object' ? s.gameStats : {};
        return Object.values(gs).reduce((m, r) => Math.max(m, Number(r?.bestMult || 0)), 0);
      }
return [...MISSIONS,...ACHIEVEMENTS,...ACH_LIST.map(x=>({...x,goal:x.max,get:()=>x.get(u)}))].map(x=>{
  const field=x.title?'claimedMissions':'achievements',progress=x.get()||0,claimed=!!u[field]?.[x.id];
  return {field,progress,id:x.id,goal:x.goal,reward:x.reward,xp:x.xp,label:(x.title||x.name)+' · '+x.desc,claimed,ready:!claimed&&progress>=x.goal}
 })
}
async function eventList(env,u,now){
 const out=[];
 for(const name of ['autoEvent','activeRain']){
  const path='meta/'+name,r=await db(env,path);
  let v=r.data;
  if(name==='autoEvent'&&(!v||now-Number(v.id||0)>=1800000)){
   v={id:String(now),type:'drop',perClaim:2,maxClaims:5,expiresAt:now+600000};
   try{await db(env,path,v,r.etag)}catch{continue}
  }
  if(v?.type==='drop'&&v.expiresAt>now&&!u.dropReceipts?.[v.id]&&(v.reserved?.[u.uid]||Object.keys(v.reserved||{}).length<5))out.push({id:v.id,name,amount:v.perClaim,expires:v.expiresAt})
 }
 return out
}

const RANK_TIERS = {
  god:    { rank: "god",    minAmount: 40, bonus: 100000 },
  legend: { rank: "legend", minAmount: 15, bonus: 35000 },
  vip:    { rank: "vip",    minAmount: 5,  bonus: 10000 },
};

// Cash bundle bonus tiers (highest match wins; capped at $300)
const BUNDLE_BONUSES = [
  { min: 300, mult: 1.25 }, // +25% ($375,000)
  { min: 100, mult: 1.20 }, // +20% ($120,000)
  { min: 50,  mult: 1.15 }, // +15% ($57,500)
  { min: 15,  mult: 1.10 }, // +10% ($16,500)
  { min: 5,   mult: 1.05 }, // +5%  ($5,250)
  { min: 1,   mult: 1.00 }, // Base ($1,000)
];
    function simpleHash(str) {
      let h1 = 0xdeadbeef ^ str.length, h2 = 0x41c6ce57 ^ str.length;
      for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
      }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0') +
             ((h1 ^ h2) >>> 0).toString(16).padStart(8, '0') + ((h1 + h2) >>> 0).toString(16).padStart(8, '0');
    }
    function getVipTier(state) {
      const l = state.level || 1;
      if (l >= 50) return { name: 'Obsidian', rate: 0.025, reload: 150, color: '#49dda1' };
      if (l >= 30) return { name: 'Diamond', rate: 0.02, reload: 100, color: '#38bdf8' };
      if (l >= 20) return { name: 'Platinum', rate: 0.015, reload: 50, color: '#e2e8f0' };
      if (l >= 12) return { name: 'Gold', rate: 0.01, reload: 25, color: '#f59e0b' };
      if (l >= 5)  return { name: 'Silver', rate: 0.0075, reload: 15, color: '#94a3b8' };
      return { name: 'Bronze', rate: 0.005, reload: 10, color: '#cd7f32' };
    }
    const RISK_CFG = {
      none:   { label: 'No Risk',     cls: 'text-win border-win/40 bg-win/10',         winProb: 1.00, minLoss: 0.00,  maxLoss: 0.00,  minGain: 0.03, maxGain: 0.03, fixed: true  },
      low:    { label: 'Low Risk',    cls: 'text-sky-400 border-sky-400/40 bg-sky-500/10', winProb: 0.85, minLoss: 0.01, maxLoss: 0.05, minGain: 0.01, maxGain: 0.12, fixed: false },
      medium: { label: 'Medium Risk', cls: 'text-amber-400 border-amber-400/40 bg-amber-500/10', winProb: 0.62, minLoss: 0.05, maxLoss: 0.20, minGain: 0.05, maxGain: 0.40, fixed: false },
      high:   { label: 'High Risk',   cls: 'text-crimson border-crimson/40 bg-crimson/10', winProb: 0.45, minLoss: 0.15, maxLoss: 0.55, minGain: 0.15, maxGain: 1.30, fixed: false },
    };
    const TERM_MULT = { 1: 1.0, 3: 1.35, 7: 1.85, 30: 3.0 };
    function settleStakeOutcome(stake) {
      const rc = RISK_CFG[stake.risk] || RISK_CFG.none;
      const tm = TERM_MULT[stake.termDays] || 1;
      const principal = Number(stake.amount || 0);
      if (rc.fixed) {
        const pct = rc.maxGain * tm;
        return Math.round(principal * (1 + pct) * 100) / 100;
      }
      const win = random() < rc.winProb;
      if (win) {
        const pct = (rc.minGain + random() * (rc.maxGain - rc.minGain)) * tm;
        return Math.round(principal * (1 + pct) * 100) / 100;
      } else {
        const lossPct = Math.min(0.85, (rc.minLoss + random() * (rc.maxLoss - rc.minLoss)) * (1 + (tm - 1) * 0.25));
        return Math.round(principal * (1 - lossPct) * 100) / 100;
      }
    }
    const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    function genBase32(len = 32) {
      const buf = new Uint8Array(len);
      crypto.getRandomValues(buf);
      let out = '';
      for (let i = 0; i < len; i++) out += B32[buf[i] % 32];
      return out;
    }
    function b32ToBytes(str) {
      const clean = String(str || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
      let bits = 0, val = 0;
      const out = [];
      for (let i = 0; i < clean.length; i++) {
        val = (val << 5) | B32.indexOf(clean[i]);
        bits += 5;
        if (bits >= 8) {
          out.push((val >>> (bits - 8)) & 0xff);
          bits -= 8;
        }
      }
      return new Uint8Array(out);
    }
    async function totpCode(secret, stepOffset = 0) {
      const keyBytes = b32ToBytes(secret);
      const counter = Math.floor(Date.now() / 1000 / 30) + stepOffset;
      const buf = new ArrayBuffer(8);
      const dv = new DataView(buf);
      dv.setUint32(4, counter >>> 0, false);
      dv.setUint32(0, Math.floor(counter / 0x100000000), false);
      const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
      const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, buf));
      const off = sig[sig.length - 1] & 0x0f;
      const bin = ((sig[off] & 0x7f) << 24) | ((sig[off+1] & 0xff) << 16) | ((sig[off+2] & 0xff) << 8) | (sig[off+3] & 0xff);
      return String(bin % 1000000).padStart(6, '0');
    }

const OWNER="aussie09",DAY=86400000,enc=s=>new TextEncoder().encode(s),sub=crypto.subtle;
const random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32;
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
const token=()=>b64(crypto.getRandomValues(new Uint8Array(32)));
const digest=async s=>b64(await sub.digest('SHA-256',enc(s)));
const check=(ok,message='Invalid request',status=400)=>{if(!ok)throw Response.json({error:message},{status})};
const uidOf=s=>{check(typeof s==='string'&&/^[a-z0-9_]{2,20}$/i.test(s)&&!Object.hasOwn(Object.prototype,s)&&s!=='__proto__','Use your login ID');return s.toLowerCase()};
const cash=n=>Math.round(n*100)/100;
function amount(n){check(typeof n==='number'&&n>0&&cash(n)===n&&n<=1e7,'Invalid amount');return n}
async function hash(password,salt,env){
 const base=await sub.importKey('raw',enc(env.PEPPER+'\0'+password),'PBKDF2',false,['deriveBits']);
 return b64(await sub.deriveBits({name:'PBKDF2',salt:enc(salt),iterations:100000,hash:'SHA-256'},base,256))
}
let cached;
const stages=new WeakMap();
function mark(env,stage){stages.set(env,stage)}
async function oauth(env){
 if(cached?.until>Date.now()&&cached.key===env.FIREBASE_SERVICE_ACCOUNT)return cached.token;
 mark(env,'service_account_json');
 const raw=env.FIREBASE_SERVICE_ACCOUNT;
 let sa=typeof raw==='string'?JSON.parse(raw.trim()):raw;
 if(typeof sa==='string')sa=JSON.parse(sa);
 check(typeof sa?.client_email==='string'&&sa.client_email.includes('@')&&typeof sa.private_key==='string','Invalid service account configuration',503);
 const now=Math.floor(Date.now()/1000);
 mark(env,'private_key');
 const key=await sub.importKey('pkcs8',Uint8Array.from(atob(sa.private_key.replaceAll('\\n','\n').replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0)),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
 const endpoint='https://oauth2.googleapis.com/token';
 const head=[{alg:'RS256',typ:'JWT'},{iss:sa.client_email,scope:'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email',aud:endpoint,iat:now,exp:now+3600}].map(x=>b64(enc(JSON.stringify(x)))).join('.');
 const assertion=head+'.'+b64(await sub.sign('RSASSA-PKCS1-v1_5',key,enc(head)));
 mark(env,'google_token_request');
 const r=await fetch(endpoint,{redirect:'manual',method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})});
 mark(env,'google_token_'+r.status);
 const data=await r.json();
 if(!r.ok&&['invalid_grant','invalid_client','invalid_scope'].includes(data?.error))mark(env,'google_'+data.error);
 check(r.ok&&data.access_token,'Firebase authentication failed',503);
 cached={key:env.FIREBASE_SERVICE_ACCOUNT,token:data.access_token,until:Date.now()+3300000};return cached.token
}
// Verify the entire deployed rules tree once per incoming request.
// A child grant can override a false root rule, so false roots alone are insufficient.
const verifiedRequests=new WeakSet();
async function requirePrivateDatabase(env,base,headers){
 if(verifiedRequests.has(env))return;
 const message='Maintenance: database privacy could not be verified';
 let doc;
 try{
  mark(env,'rules_request');
  const res=await fetch(base+'/.settings/rules.json',{headers:{...headers,'Cache-Control':'no-store'},redirect:'manual'});
  if(!res.ok){mark(env,'rules_http_'+res.status);check(false,message,503)}
  mark(env,'rules_format');
  doc=await res.json()
 }catch{check(false,message,503)}
 mark(env,'rules_not_locked');
 const rules=doc?.rules;
 const disabled=value=>value===false||value==='false';
 check(rules&&Object.keys(doc).length===1&&Object.keys(rules).length===2&&
       disabled(rules['.read'])&&disabled(rules['.write']),message,503);
 verifiedRequests.add(env)
}
async function databaseHeaders(env){
 mark(env,'database_url_or_room');
 const base=env.FB_URL;
 check(/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)?\.(?:firebaseio\.com|firebasedatabase\.app)$/.test(base)&&env.ROOM==='YOUR23578','Check database configuration',503);
 const headers={Authorization:'Bearer '+await oauth(env)};
 await requirePrivateDatabase(env,base,headers);
 return headers
}
async function db(env,path,value,etag){
 const base=env.FB_URL,headers=await databaseHeaders(env);
 const opts={headers,redirect:'manual'};
 if(value===undefined)headers['X-Firebase-ETag']='true';
 else{check(etag,'Missing version',503);headers['if-match']=etag;headers['Content-Type']='application/json';opts.method='PUT';opts.body=JSON.stringify(value)}
 const r=await fetch(base+'/rooms/'+env.ROOM+'/'+path+'.json',opts);
 check(r.ok,r.status===412?'Data changed. Refresh before retrying.':'Database unavailable',r.status===412?409:503);
 return {data:await r.json(),etag:r.headers.get('etag')}
}
const read=(env,id)=>db(env,'users/'+id);
async function save(env,id,row){
 const u=row.data;check(Number.isSafeInteger(Math.round(u.balance*100))&&u.balance>=0,'Insufficient funds');
 await db(env,'users/'+id,u,row.etag)
}
function role(u){return u.uid===OWNER?'owner':u.role==='staff'?'staff':'member'}
function progress(u,n){
 let level=u.level??1,xp=u.xp??0;
 check(Number.isSafeInteger(level)&&level>0&&level<=1000000&&Number.isFinite(xp)&&xp>=0&&xp<1e9,'Review account progression');
 xp+=Math.round(n);
 while(xp>=250*level){xp-=250*level;level++}
 u.level=level;u.xp=xp
}
function checkAccount(u){
 const valid=n=>Number.isFinite(n)&&Math.abs(n)<=Number.MAX_SAFE_INTEGER/100;
 check(valid(u.balance)&&u.balance>=0&&valid(u.vault??0)&&(u.vault??0)>=0&&
  ['wagered','profit','rakeback','biggestWin','betsCount','winsCount','version','dailyStreak','level','xp'].every(k=>valid(u[k]??0))&&
  (!u.history||Array.isArray(u.history))&&(!u.stakes||(Array.isArray(u.stakes)&&u.stakes.every(st=>st&&valid(st.amount)&&st.amount>0&&Number.isFinite(st.unlockAt)&&Object.hasOwn(RISK_CFG,st.risk))))&&
  Math.abs(u.fractionalCent??0)<=0.500001,'Account records require review',409)
}
function view(u,env){
 const {uid,username,balance,vault=0,stakes=[],wagered=0,profit=0,rakeback=0,rankStartedAt,rankExpiresAt}=u;
 checkAccount(u);
 return {fair:fairView(u),...extras(u),purchases:billingEnabled(env),receipts:Object.values(u.payments||{}).filter(p=>Number.isFinite(p?.ts)&&Number.isFinite(p.amount)&&Number.isFinite(p.credits)).sort((a,b)=>b.ts-a.ts).slice(0,8).map(({ts,amount,credits,kind})=>({ts,amount,credits,kind:kind==='Subscription'?'Membership':'Credits'})),level:u.level||1,xp:u.xp||0,biggestWin:u.biggestWin||0,items:Object.keys(u.inventory||{}).length,
 dailyAt:(u.lastDailyAt||0)+DAY,hourlyAt:(u.lastHourlyAt||0)+3600000,history:u.history||[],wins:u.winsCount||0,count:u.betsCount||0,hand:showHand(u.hand),lastRound:u.lastRound,personalMaxBet:u.personalMaxBet||0,personalDailyLoss:u.personalDailyLoss||0,version:u.version||0,uid,username,balance,vault,stakes,wagered,profit,rakeback,rank:rankExpiresAt>Date.now()?u.rank:'none',rankStartedAt,rankExpiresAt,role:role(u),mustEnroll:!!u.mustEnroll,twoFA:!!u.twoFactorEnabled}
}
function reply(data,cookie){
 const headers={'Cache-Control':'no-store'};
 if(cookie!==undefined)headers['Set-Cookie']='__Host-spade='+cookie+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age='+(cookie?28800:0);
 return Response.json(data,{headers})
}
async function factor(u,code,secret=u.twoFactorSecret){
 check(secret&&typeof code==='string','Authenticator code required',401);
 for(const i of [0,-1,1]){
  const tick=Math.floor(Date.now()/30000)+i;
  if(code===await totpCode(secret,i)&&tick>(u.usedTick||0)){u.usedTick=tick;return}
 }
 check(false,'Invalid or already used code',401)
}
function transferable(env,id,u){
 return env.TRANSFERS==='enabled'&&id!==OWNER&&u?.uid===id&&role(u)==='member'&&!u.isAdmin&&!u.banned&&!u.credential&&typeof u.pinHash==='string'&&u.pinHash.length>0
}
const transferHash=(env,id,code)=>digest(JSON.stringify([env.PEPPER,'transfer-v1',id,code]));
async function sessionProof(env,id,key,expires){
 const signingKey=await sub.importKey('raw',enc(env.PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return b64(await sub.sign('HMAC',signingKey,enc(JSON.stringify(['session-v1',id,key,expires]))))
}
async function login(env,b,request){
 const id=uidOf(b.uid),p=b.password;
 check(typeof p==='string'&&p.length<=128&&p.length,'Enter password');
 for(const k of ['account:'+id,'ip:'+request.headers.get('CF-Connecting-IP')]){
  check((await env.AUTH_LIMIT.limit({key:k})).success,'Wait one minute',429)
 }
 const row=await read(env,id);
 let u=row.data;
 if(b.action==='register'){
  check(!u&&id!==OWNER&&env.REGISTRATION==='open','Registration unavailable',403);
  check(p.length>=12,'Use at least 12 characters');
  u=row.data={uid:id,username:b.uid,balance:100,role:'member',createdAt:Date.now()}
  if(b.ref&&b.ref!==id&&/^[a-z0-9_]{2,20}$/.test(b.ref)&&!Object.hasOwn(Object.prototype,b.ref)){
   const ref=(await read(env,b.ref)).data;
   if(ref?.credential&&!ref.banned)u.referredBy=b.ref
  }
 }else if(b.action==='transfer'&&id!==OWNER&&u?.recovery?.expires>Date.now()&&u.credential&&!u.banned){
  check(p.length>=12&&typeof b.ticket==='string'&&b.ticket!==p&&u.recovery.hash===await transferHash(env,id,b.ticket),'Invalid or expired recovery code',403);
  if(u.twoFactorEnabled)await factor(u,b.code);
  delete u.recovery;delete u.credential;delete u.pending;u.version=(u.version||0)+1
 }else if(b.action==='transfer'){
  check(p.length>=12,'Use at least 12 characters');
  if(id===OWNER){
   // Only the Worker-hosted form can submit the temporary owner secret.
   const secret=env.OWNER_TRANSFER_CODE;
   check(request.headers.get('Origin')===new URL(request.url).origin&&
     env.TRANSFERS==='enabled'&&u?.uid===OWNER&&!u.banned&&!u.credential&&
     !u.ownerTransferredAt&&typeof u.pinHash==='string'&&u.pinHash.length>0&&
     typeof secret==='string'&&/^[A-Za-z0-9_-]{32,128}$/.test(secret)&&
     secret!==env.PEPPER&&secret!==env.KOFI_TOKEN&&
     typeof b.ticket==='string'&&b.ticket.length===secret.length&&
     await transferHash(env,id,b.ticket)===await transferHash(env,id,secret),
     'Owner transfer unavailable',403);
   check(p!==secret,'Choose a separate password');
   u.ownerTransferredAt=Date.now()
  }else{
  check(transferable(env,id,u)&&u.transfer?.expires>Date.now()&&typeof b.ticket==='string'&&
    /^[A-Za-z0-9_-]{43}$/.test(b.ticket)&&u.transfer.hash===await transferHash(env,id,b.ticket),'Invalid or expired transfer',403);
  }
  if(u.twoFactorEnabled)await factor(u,b.code);
  check(!u.hand&&!u.pendingRounds,'Resolve unfinished play before transfer',409);
  // Require fresh enrollment after verifying the previous factor.
  if(u.twoFactorEnabled){delete u.twoFactorSecret;delete u.usedTick;u.twoFactorEnabled=false;u.mustEnroll=true}
  delete u.transfer;delete u.pending;delete u.twoFactorBackupHashes;
  u.version=(u.version||0)+1
 }else{
  const valid=u?.credential&&await hash(p,u.credential.salt,env)===u.credential.hash;
  check(valid&&u?.uid===id&&!u.banned,'Invalid credentials',401);
  if(u.twoFactorEnabled)await factor(u,b.code);
 }
 if(!u.credential){const salt=token();u.credential={salt,hash:await hash(p,salt,env)};delete u.pinHash}
 checkAccount(u);
 if(!u.fairV1)await fresh(u);const key=token(),expires=Date.now()+28800000;u.session={hash:await sessionProof(env,id,key,expires),expires};
 await save(env,id,row);
 // Only issue a tab credential after authentication, never from an existing cookie.
 if(request.headers.get('Origin')===SITE&&b.tabFallback===true&&
    !/(?:^|; *)__Host-spadeProbe=1(?:;|$)/.test(request.headers.get('Cookie')||'')){
  return reply({...view(u,env),tabCredential:id+'.'+key})
 }
 return reply(view(u,env),id+'.'+key)
}
function configured(env){return typeof env.KOFI_TOKEN==='string'&&env.KOFI_TOKEN.trim().length>=16}
function billingEnabled(env){return env.PAYMENTS==='enabled'&&configured(env)&&env.CURRENCY==='USD'&&Date.parse(env.PAYMENTS_FROM)<=Date.now()}
async function verifiedEvent(req,env){
 check(configured(env),'Missing payment configuration',503);
 const body=await req.arrayBuffer();
 check(body.byteLength<=65536,'Request too large',413);
 let d;
 try{d=JSON.parse((await new Response(body,{headers:{'Content-Type':req.headers.get('Content-Type')}}).formData()).get('data'))}
 catch{check(false,'Invalid payment format',400)}
 check(d?.verification_token===env.KOFI_TOKEN,'Invalid payment',403);
 return d
}
async function connection(req,env){
 const path='integrationChecks/kofi';
 const limit=await env.AUTH_LIMIT.limit({key:'connection:'+req.headers.get('CF-Connecting-IP')});
 check(limit.success,'Try again later',429);
 if(req.method==='POST'){
  check(env.PAYMENTS!=='enabled','Check disabled during live billing',409);
  await verifiedEvent(req,env);
  const row=await db(env,path),ts=Date.now();
  await db(env,path,{ts,proof:await sessionProof(env,'kofi-check',env.KOFI_TOKEN,ts)},row.etag);
  return reply({verified:true,credited:false})
 }
 check(req.method==='GET','GET or POST required',405);
 const {data}=await db(env,path);
 const verified=!!(configured(env)&&Number.isFinite(data?.ts)&&data.proof===await sessionProof(env,'kofi-check',env.KOFI_TOKEN,data.ts));
 return reply({verified,testedAt:verified?new Date(data.ts).toISOString():null,serverTime:new Date().toISOString(),payments:billingEnabled(env)})
}
async function webhook(req,env){
 check(billingEnabled(env),'Payments disabled',503);
 const d=await verifiedEvent(req,env);
 check(['Subscription','Donation'].includes(d.type)&&/^\d+(?:\.\d{1,2})?$/.test(String(d.amount)),'Unsupported payment');
 check(d.currency===env.CURRENCY&&typeof d.kofi_transaction_id==='string'&&d.kofi_transaction_id.trim(),'Payment requires review');
 const eventTime=Date.parse(d.timestamp),cutoff=Date.parse(env.PAYMENTS_FROM);
 check(Number.isFinite(eventTime)&&Number.isFinite(cutoff)&&eventTime>=cutoff&&eventTime<=Date.now()+300000,'Payment date requires review',409);
 const id=uidOf(String(d.message||'').trim()),row=await read(env,id),u=row.data;
 check(u?.uid===id,'Unknown account',404);checkAccount(u);
 const key=await digest(d.kofi_transaction_id.trim());
 const n=amount(Number(d.amount)),now=Date.now();
 let credits;
 if(d.is_subscription_payment===true||d.type==='Subscription'){
  const tier=RANK_TIERS[String(d.tier_name).trim().toLowerCase()];
  check(tier&&n>=tier.minAmount,'Check membership');
  // Delayed deliveries still credit once, but cannot replace a later rank decision.
  const lastRank=u.rankUpdatedAt??Object.values(u.payments||{}).reduce((t,p)=>p?.tier?Math.max(t,p.eventTime||0):t,0);
  if(eventTime>=lastRank){
   u.rank=tier.rank;u.rankUpdatedAt=eventTime;u.rankStartedAt ||= now;
   u.rankExpiresAt=Math.max(u.rankExpiresAt||0,now+32*DAY)
  }
  credits=tier.bonus
 }else{
  check(d.type==='Donation'&&n>=1,'Unsupported payment');
  credits=Math.round(Math.min(n,300)*1000*BUNDLE_BONUSES.find(t=>n>=t.min).mult)
 }
 const path='paymentKeys/'+key,res=await db(env,path);
 const signature=await digest(JSON.stringify([id,n,d.currency,d.type,d.is_subscription_payment===true,d.tier_name]));
 if(res.data)check(res.data.signature===signature,'Payment requires review',409);
 else await db(env,path,{signature,id,ts:now},res.etag);
 if(u.payments?.[key])return reply({duplicate:true});
 check(!u.banned&&u.credential&&!u.pinHash,'Account requires review',409);
 u.version=(u.version||0)+1;
 u.payments ||= {};u.payments[key]={credits,amount:n,ts:now,eventTime,currency:d.currency,kind:d.type,tier:d.tier_name||null};u.balance=cash(u.balance+credits);
 await save(env,id,row);return reply({ok:true})
}


const stepsGames={Mines:24,Tower:8,Pump:10,'Chicken Cross':6};
function stepProbability(game,choice,i){
 if(game==='Mines'){
  const mines=Number(choice);
  check(Number.isInteger(mines)&&mines>=1&&mines+i<25);
  return (25-mines-i)/(25-i)
 }
 if(game==='Pump')return 1-Math.min(.85,.14+i*.045);
 const p=(game==='Tower'?{easy:.75,medium:2/3,hard:.5,extreme:1/3}:{easy:.8,medium:.64,hard:.45})[choice];
 check(typeof choice==='string'&&typeof p==='number');return p
}
function advance(u,b,n){
 if(!u.hand){
  check(typeof b.choice==='string'||b.game==='Pump');
  stepProbability(b.game,b.choice,0);
  const max=b.game==='Mines'?25-Number(b.choice):stepsGames[b.game];
  u.hand={game:b.game,bet:n,max,choice:b.choice||'normal',step:0,chance:1,mult:0,kind:'steps'};
  return
 }
 const h=u.hand;
 if(b.move==='Collect'){
  check(h.step>0);return ['Collected after '+h.step+' steps',h.mult]
 }
 check(b.move==='Pick'&&h.step<h.max);
 const i=h.step,p=stepProbability(h.game,h.choice,i);
 if(h.game==='Mines'){
  h.picks ||= [];
  check(Number.isInteger(b.cell)&&b.cell>=0&&b.cell<25&&!h.picks.includes(b.cell),'Choose an unopened tile');
  h.picks.push(b.cell)
 }
 if(random()>=p)return [h.game==='Mines'?'Mine on tile '+(b.cell+1):'Lost on step '+(i+1),0];
 h.step++;h.chance*=p;h.mult=.99/h.chance;
 if(h.step===h.max)return ['Completed '+h.max+' steps',h.mult]
}

function settle(b,random){
 const r=random(), choice=b.choice,t=b.target;
 switch(b.game){
 case 'Crimson Vault':{
 let paidLines,grid,winning,freeSpins=0,i=0,sum=0;
      const SYMS = [
        { id: '7',   label: '7',   color: '#e23744', w: 5,  pays: { 3: 3.1,  4: 12.4, 5: 62   } },
        { id: 'D',   label: '◆',   color: '#38bdf8', w: 8,  pays: { 3: 1.89, 4: 7.44, 5: 31   } },
        { id: 'B',   label: 'BAR', color: '#f59e0b', w: 11, pays: { 3: 1.24, 4: 4.96, 5: 18.6 } },
        { id: 'C',   label: 'Cherries',   color: '#ec4899', w: 14, pays: { 3: 0.93, 4: 3.1,  5: 9.3  } },
        { id: 'A',   label: 'A',   color: '#e5e7eb', w: 18, pays: { 3: 0.5,  4: 1.55, 5: 4.96 } },
        { id: 'K',   label: 'K',   color: '#a4a8b8', w: 20, pays: { 3: 0.37, 4: 1.24, 5: 3.72 } },
        { id: 'Q',   label: 'Q',   color: '#6d7182', w: 22, pays: { 3: 0.31, 4: 0.93, 5: 3.1  } },
        { id: 'W',   label: 'W',   color: '#e23744', w: 4,  pays: { 3: 4.96, 4: 21.7, 5: 93   }, wild: true },
        { id: 'S',   label: '★',   color: '#f59e0b', w: 2,  pays: {}, scatter: true },
      ];
      const byId = Object.fromEntries(SYMS.map(s => [s.id, s]));
      const totalW = SYMS.reduce((a, b) => a + b.w, 0);

      // 20 standard 5×3 paylines (row index per reel 0..4)
      const LINES = [
        [1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],
        [0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0],
        [2,1,1,1,2],[1,0,1,0,1],[1,2,1,2,1],[0,1,0,1,0],[2,1,2,1,2],
        [1,1,0,1,1],[1,1,2,1,1],[0,0,2,0,0],[2,2,0,2,2],[0,2,2,2,0],
      ];

      function pickSym() {
        let r = random() * totalW;
        for (const s of SYMS) { r -= s.w; if (r <= 0) return s.id; }
        return 'Q';
      }
      function evaluate(isFS) {
        paidLines=[];
        const winSet = new Set();
        const hitLabels = [];
        let totalMult = 0;

        LINES.forEach((line, idx) => {
          const syms = line.map((r, c) => grid[c][r]);
          if (syms[0] === 'S') return;
          let target = syms[0];
          if (target === 'W') {
            const firstNonWild = syms.find(x => x !== 'W' && x !== 'S');
            target = firstNonWild || 'W';
          }
          let count = 0;
          for (let c = 0; c < 5; c++) {
            if (syms[c] === target || syms[c] === 'W') count++;
            else break;
          }
          const pay = byId[target].pays[count];
          if (pay && pay > 0) {
            totalMult += pay;
            hitLabels.push(`L${idx + 1}: ${count}×${byId[target].label} (${pay}×)`);
            for (let c = 0; c < count; c++) winSet.add(`${c},${line[c]}`);
            paidLines.push(line.slice(0,count).map((y,x)=>[x,y]));
          }
        });

        // Scatters anywhere
        let scatCount = 0;
        const scatCoords = [];
        for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++) {
          if (grid[c][r] === 'S') { scatCount++; scatCoords.push(`${c},${r}`); }
        }
        let triggeredFS = false;
        if (scatCount >= 3) {
          freeSpins += 10;
          triggeredFS = true;
          scatCoords.forEach(k => winSet.add(k));
        }

        if (isFS) totalMult *= 2;
        return { winSet, hitLabels, totalMult, triggeredFS };
      }

 do{
  if(i)freeSpins--;
  grid=Array.from({length:5},()=>Array.from({length:3},pickSym));
  const evaluation=evaluate(i>0);winning=evaluation.winSet;sum+=evaluation.totalMult;check(++i<1000)
 }while(freeSpins);
 return [i===1?'Final reels':i+' spins · Final reels',sum,{columns:5,cells:Array.from({length:15},(_,j)=>grid[j%5][Math.floor(j/5)]),hits:[...winning].map(k=>{const [c,r]=k.split(',').map(Number);return r*5+c})}]
 }
 case 'Magma Hold':{
      const SYMS = [
        { k: 'ember', l: 'Ember', v: 0.4, c: '#f97316', bg: '#221410' },
        { k: 'ruby',  l: 'Ruby',  v: 0.8, c: '#e23744', bg: '#241216' },
        { k: 'coin',  l: 'Coin',  v: 1.4, c: '#f59e0b', bg: '#241c10' },
        { k: 'vault', l: 'Crown', v: 3.0, c: '#fde68a', bg: '#261f12' },
        { k: 'bar',   l: 'Obsid', v: 0.25, c: '#94a3b8', bg: '#16181f' },
      ];
      function makeOrb(bet) {
        const r = random();
        if (r < 0.002) return { orb: true, label: 'MAJOR', mult: 150, val: bet * 150, jp: true };
        if (r < 0.009) return { orb: true, label: 'MINOR', mult: 50, val: bet * 50, jp: true };
        if (r < 0.040) return { orb: true, label: 'MINI', mult: 20, val: bet * 20, jp: true };
        const pool = [1, 1, 2, 2, 2, 3, 4, 5, 8, 12];
        const m = pool[Math.floor(random() * pool.length)];
        return { orb: true, label: m + '×', mult: m, val: bet * m, jp: false };
      }

 const grid=Array.from({length:15},()=>random()<.03871756484?makeOrb(1):SYMS[Math.floor(random()*SYMS.length)]);
 const locked=grid.map(c=>c.orb?c:null);
 if(locked.filter(Boolean).length>=3){
  let respins=3;
  while(respins&&!locked.every(Boolean)){
   let hit=false;
   for(let i=0;i<15;i++)if(!locked[i]&&random()<.05671509706){locked[i]=makeOrb(1);hit=true}
   respins=hit?3:respins-1
  }
  return [locked.filter(Boolean).length+' orbs',locked.reduce((s,c)=>s+(c?.val||0),0)+(locked.every(Boolean)?1000:0),{columns:5,cells:locked.map(c=>c?.label||'–'),hits:locked.flatMap((c,i)=>c?[i]:[])}]
 }
 let win=0;
 for(let i=0;i<15;i+=5)if(!grid[i].orb&&grid[i].k===grid[i+1].k&&grid[i].k===grid[i+2].k)win+=grid[i].v*2;
 return ['Final reels',win,{columns:5,cells:grid.map(c=>c.label||c.l),hits:[0,5,10].flatMap(j=>!grid[j].orb&&grid[j].k===grid[j+1].k&&grid[j].k===grid[j+2].k?[j,j+1,j+2]:[])}]
 }
 case 'Olympus Vault':{
 const tumbles=[];
      const SYMS = [
        { id: 'CR', label: '♛', col: '#f59e0b', w: 5,  p8: 0.36,  p10: 0.90,  p12: 1.80 },
        { id: 'GM', label: '◆', col: '#e23744', w: 8,  p8: 0.144, p10: 0.36,  p12: 0.90 },
        { id: 'CH', label: '▲', col: '#8b5cf6', w: 11, p8: 0.09,  p10: 0.216, p12: 0.54 },
        { id: 'RG', label: '●', col: '#38bdf8', w: 14, p8: 0.054, p10: 0.144, p12: 0.36 },
        { id: 'H1', label: '♣', col: '#22c55e', w: 18, p8: 0.029, p10: 0.065, p12: 0.18 },
        { id: 'H2', label: '♠', col: '#a4a8b8', w: 20, p8: 0.018, p10: 0.043, p12: 0.108 },
        { id: 'H3', label: '♥', col: '#ec4899', w: 22, p8: 0.014, p10: 0.036, p12: 0.09 },
        { id: 'SC', label: '★', col: '#facc15', w: 2,  scatter: true },
      ];
      const byId = Object.fromEntries(SYMS.map(x => [x.id, x]));
      const totalW = SYMS.reduce((a, b) => a + b.w, 0);
      const COLS = 6, ROWS = 5;
      const ORBS = [2, 3, 5, 10, 15, 25, 50, 100];

      function randSym(allowOrb = true, bonusOdds = false) {
        if (allowOrb && random() < (bonusOdds ? 0.056 : 0.012)) {
          const val = ORBS[Math.floor(Math.pow(random(), 2.6) * ORBS.length)];
          return { id: 'ORB', label: val + '×', col: '#22c55e', mult: val };
        }
        let r = random() * totalW;
        for (const s of SYMS) { r -= s.w; if (r <= 0) return { ...s }; }
        return { ...SYMS[6] };
      }

 let freeSpins=0,cumMult=0,board,sum=0,i=0;
 do{
 const isFree=i>0,isBuy=false;if(isFree)freeSpins--;
        board = Array.from({ length: COLS }, () => Array.from({ length: ROWS }, () => randSym(true, isFree || isBuy)));
        let spinBaseMult = 0;
        let spinOrbs = 0;
        let scattersFound = 0;
        for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (board[c][r].scatter) scattersFound++;
        if (!isBuy && scattersFound >= 4) {
          freeSpins += 10;
}
        for (let tumble = 0; tumble < 8; tumble++) {
          const counts = {};
          for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
            const id = board[c][r].id;
            if (id === 'ORB' || id === 'SC') continue;
            counts[id] = (counts[id] || []);
            counts[id].push([c, r]);
          }
          const winCoords = [];
          let stepMult = 0;
          Object.entries(counts).forEach(([id, coords]) => {
            if (coords.length >= 8) {
              const sObj = byId[id];
              const pay = coords.length >= 12 ? sObj.p12 : coords.length >= 10 ? sObj.p10 : sObj.p8;
              stepMult += pay;
              winCoords.push(...coords);
            }
          });
          if (!winCoords.length) break;
          if(tumbles.length<5)tumbles.push({cells:Array.from({length:30},(_,j)=>board[j%6][Math.floor(j/6)].label),hits:winCoords.map(([x,y])=>y*6+x)});

          const winSet = new Set(winCoords.map(([c,r]) => `${c},${r}`));
          spinBaseMult += stepMult;
          for (let c = 0; c < COLS; c++) {
            const kept = [];
            for (let r = ROWS - 1; r >= 0; r--) {
              if (!winSet.has(`${c},${r}`)) kept.push(board[c][r]);
            }
            while (kept.length < ROWS) kept.push(randSym(true, isFree || isBuy));
            for (let r = ROWS - 1, k = 0; r >= 0; r--, k++) board[c][r] = kept[k];
          }
}
        // Collect multiplier orbs on grid
        for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
          if (board[c][r].id === 'ORB') spinOrbs += board[c][r].mult;
        }
        let appliedMult = 1;
        if (spinBaseMult > 0) {
          if (isFree || isBuy) {
            cumMult += spinOrbs;
            appliedMult = Math.max(1, cumMult);
          } else {
            appliedMult = Math.max(1, spinOrbs);
          }
        }
        // Separate scales include retriggers and the paid 65x bonus opener.
        const payScale = isBuy || isFree ? 0.99647003 : 1.16023345;
        const totalMult = spinBaseMult * appliedMult * payScale;

 sum+=totalMult;check(++i<1000)
 }while(freeSpins);
 return [i===1?'Final grid':i+' spins · Final grid',sum,{columns:6,tumbles,cells:Array.from({length:30},(_,j)=>board[j%6][Math.floor(j/6)].label)}]
 }
 case 'Cases':
 case 'Case Battles':{
      const SPADE_CASES = [
        { id: 'street', name: 'Street Case', price: 5, items: [
          { name: 'Canvas Cap', val: 1.06, w: 44, r: 'common', icon: 'shield' },
          { name: 'Graphic Tee', val: 2.27, w: 28, r: 'common', icon: 'shirt' },
          { name: 'Retro Runners', val: 6.02, w: 16, r: 'uncommon', icon: 'footprints' },
          { name: 'Tech Jacket', val: 13.46, w: 8, r: 'rare', icon: 'zap' },
          { name: 'Limited Hoodie', val: 31.89, w: 3, r: 'epic', icon: 'sparkles' },
          { name: 'Obsidian Watch', val: 85.03, w: 1, r: 'legendary', icon: 'watch' },
        ]},
        { id: 'cyber', name: 'Cyber Case', price: 25, items: [
          { name: 'Keycap Set', val: 4.61, w: 42, r: 'common', icon: 'keyboard' },
          { name: 'Wireless Mouse', val: 10.54, w: 28, r: 'common', icon: 'mouse' },
          { name: 'DAC Amp', val: 25.03, w: 17, r: 'uncommon', icon: 'headphones' },
          { name: 'OLED Monitor', val: 62.57, w: 8, r: 'rare', icon: 'monitor' },
          { name: 'Custom GPU', val: 158.06, w: 4, r: 'epic', icon: 'cpu' },
          { name: 'Full Rig Bundle', val: 428.09, w: 1, r: 'legendary', icon: 'laptop' },
        ]},
        { id: 'vault', name: 'Gold Vault', price: 100, items: [
          { name: 'Silver Bar', val: 18.85, w: 44, r: 'common', icon: 'box' },
          { name: 'Signet Ring', val: 43.75, w: 27, r: 'uncommon', icon: 'circle' },
          { name: 'Chronograph', val: 104.34, w: 16, r: 'rare', icon: 'clock' },
          { name: 'Bullion Coin', val: 255.80, w: 8, r: 'epic', icon: 'coins' },
          { name: 'Diamond Chain', val: 639.49, w: 4, r: 'epic', icon: 'gem' },
          { name: 'Royal Crown', val: 1615.56, w: 1, r: 'legendary', icon: 'crown' },
        ]},
        { id: 'roller', name: 'High Roller', price: 250, items: [
          { name: 'Carbon Case', val: 47.29, w: 45, r: 'common', icon: 'briefcase' },
          { name: 'Pro Camera', val: 107.19, w: 26, r: 'uncommon', icon: 'camera' },
          { name: 'Swiss Diver', val: 264.81, w: 16, r: 'rare', icon: 'compass' },
          { name: 'Gold Reserve', val: 617.88, w: 8, r: 'epic', icon: 'award' },
          { name: 'Hypercar Key', val: 1639.28, w: 4, r: 'legendary', icon: 'key' },
          { name: 'Apex Trophy', val: 4098.20, w: 1, r: 'legendary', icon: 'trophy' },
        ]},
      ];

 const box=b.custom||SPADE_CASES.find(c=>c.id===choice);
 check(box&&b.amount===box.price,'Match the case price');
 function pick(){
 let x=random()*box.items.reduce((a,c)=>a+c.w,0);
 return box.items.find(c=>(x-=c.w)<0)
 }
 const a=pick();
 if(b.game==='Cases')return [a.name,a.val/box.price];
 const bot=pick(),won=a.val>bot.val||(a.val===bot.val&&r<.5);
 return [a.name+' vs computer · '+bot.name,won?(a.val+bot.val)/box.price:0]
 }
 case 'Upgrader':{
 check(Number.isFinite(t)&&t>=1.01&&t<=1000);
 return r<.99/t?['Upgraded',t]:['Miss',0]
 }
 case 'Trade-Up':return ['Cash exchange',.4+Math.pow(r,2.8/.59-1)*2.8];
 case 'Jackpot':{
 const pot=b.amount+Array.from({length:3},()=>cash(b.amount*(.4+random()*1.4))).reduce((a,b)=>a+b,0);
 return ['3 computer opponents · Pot $'+cash(pot),r*pot<b.amount?.99*pot/b.amount:0]
 }

 case 'Coinflip':{
  check(['heads','tails'].includes(choice));const face=r<.5?'heads':'tails';
  return [face,choice===face?1.98:0]
 }
 case 'Roulette':{
  check(['red','black','green'].includes(choice));const n=Math.floor(15*r),color=n===0?'green':n%2?'red':'black';
  return [n+' '+color,color===choice?(n===0?14.85:2.121):0]
 }
 case 'Dice':{
  check(['over','under'].includes(choice)&&amount(t)>=1&&t<=99);
  const roll=Math.floor(r*10001)/100,over=choice==='over';
  return [roll,(over?roll>t:roll<t)?99/((over?100-t:t)*10000/10001):0,{threshold:t,over}]
 }
 case 'Limbo':{
  check(amount(t)>=1.01&&t<=1000);
  const draw=Math.max(1,Math.min(10000,Math.floor(99/(1-r))/100));
  return [draw,draw>=t?t:0]
 }

 case 'Plinko':{
      const M = {
        8:  { low:[5.62,2.1,1.1,1,0.5,1,1.1,2.1,5.62], medium:[13.12,3,1.3,0.7,0.4,0.7,1.3,3,13.12], high:[28.92,4,1.5,0.3,0.2,0.3,1.5,4,28.92] },
        12: { low:[10.42,3,1.6,1.4,1.1,1,0.5,1,1.1,1.4,1.6,3,10.42], medium:[33.22,11,4,2,1.1,0.6,0.3,0.6,1.1,2,4,11,33.22], high:[168.64,23.97,8.09,2,0.7,0.2,0.2,0.2,0.7,2,8.09,23.97,168.64] },
        16: { low:[16.42,9,2,1.4,1.4,1.2,1.1,1,0.5,1,1.1,1.2,1.4,1.4,2,9,16.42], medium:[113.82,41,10,5,3,1.5,1,0.5,0.3,0.5,1,1.5,3,5,10,41,113.82], high:[1006.04,130.03,26.01,9,4,2,0.2,0.2,0.2,0.2,0.2,2,4,9,26.01,130.03,1006.04] },
      };
  check([8,12,16].includes(t)&&['low','medium','high'].includes(choice))
  const path=Array.from({length:t},()=>random()<.5?0:1),slot=path.reduce((a,b)=>a+b);
  return ['Slot '+slot,M[t][choice][slot],{path}]
 }
 case 'Keno':{
      const PT = {
        low: {1:[0.7,1.86],2:[0,2,3.83],3:[0,1.1,1.38,26.11],4:[0,0,2.2,7.91,90.17],5:[0,0,1.5,4.2,13.01,302.28],6:[0,0,1.1,2,6.2,99.99,698.83],7:[0,0,1.1,1.6,3.5,15.01,226.63,700.43],8:[0,0,1.1,1.5,2,5.5,39,100,728.57],9:[0,0,1.1,1.3,1.7,2.5,7.49,46.56,249.83,999.3],10:[0,0,1.1,1.2,1.3,1.8,3.85,13.03,50.12,250.61,1002.43]},
        medium: {1:[0.4,2.76],2:[0,1.81,5.09],3:[0,0,2.8,50.01],4:[0,0,1.7,10.02,100.6],5:[0,0,1.4,4,14.01,391.21],6:[0,0,0,3.01,9.02,180.3,697.52],7:[0,0,0,2,7,30.01,400.15,842.36],8:[0,0,0,2,4,11.01,67.05,412.19,900.69],9:[0,0,0,2,2.5,5,15.01,102.87,500.29,1000.59],10:[0,0,0,1.6,2,4,7,26.45,100.03,500.13,1000.26]},
        high: {1:[0,3.96],2:[0,0,17.16],3:[0,0,0,81.51],4:[0,0,0,10.01,259.24],5:[0,0,0,4.51,48.05,449.57],6:[0,0,0,0,11,350,710.22],7:[0,0,0,0,7,90.03,400.15,824.09],8:[0,0,0,0,5,20.01,270.12,603.27,900.39],9:[0,0,0,0,4,11,56.02,500.18,852.4,1000.36],10:[0,0,0,0,3.5,8,13,62.99,496.65,799.93,999.92]},
      };
  check(Number.isInteger(t)&&t>=1&&t<=10&&['low','medium','high'].includes(choice));
  const keys=new Set();while(keys.size<10)keys.add(1+Math.floor(random()*40));
  const hits=[...keys].filter(k=>k<=t).length;
  return [[...keys].join(' ')+' · '+hits+' matches',PT[choice][t][hits]]
 }
 case 'Wheel':{
      const tbl = (n, r) => r === 'low' ? Array.from({ length: n }, (_, i) => [1.5,1.5,1.2,1.2,1.2,1.1,1.1,1.1,0,0][i % 10]) : r === 'high' ? Array.from({ length: n }, (_, i) => i === 0 ? Math.min(49.5, n * 0.99) : 0) : Array.from({ length: n }, (_, i) => [0,1.5,0,1.7,0,2,0,1.5,0,3.2][i % 10]);
  check([10,20,30,40].includes(t)&&['low','medium','high'].includes(choice));
  const i=Math.floor(t*r);return ['Segment '+(i+1),tbl(t,choice)[i],{count:t}]
 }
 case 'Baccarat':{
  const side=choice;check(['banker','player','tie'].includes(side))
      const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
      const SUITS = [{s:'♠',r:false},{s:'♥',r:true},{s:'♦',r:true},{s:'♣',r:false}];      const draw = () => {
        const rank = RANKS[Math.floor(random() * 13)];
        const val = rank === 'A' ? 1 : (['10','J','Q','K'].includes(rank) ? 0 : +rank);
        return { rank, suit: SUITS[Math.floor(random() * 4)], val };
      };
      const score = h => h.reduce((a, c) => a + c.val, 0) % 10;        const pH = [draw(), draw()], bH = [draw(), draw()];
        let ps = score(pH), bs = score(bH);
        if (ps < 8 && bs < 8) {
          let p3 = null;
          if (ps <= 5) { p3 = draw(); pH.push(p3); ps = score(pH); }
          if (p3 === null) { if (bs <= 5) { bH.push(draw()); bs = score(bH); } }
          else {
            const v = p3.val;
            if (bs <= 2 || (bs === 3 && v !== 8) || (bs === 4 && v >= 2 && v <= 7) || (bs === 5 && v >= 4 && v <= 7) || (bs === 6 && (v === 6 || v === 7))) {
              bH.push(draw()); bs = score(bH);
            }
          }
        }        const outcome = ps > bs ? 'player' : bs > ps ? 'banker' : 'tie';        let mult = 0;
        if (outcome === side) mult = side === 'player' ? 2.005 : side === 'banker' ? 1.951 : 10.375;
        else if (outcome === 'tie') mult = 1; // push on tie
  return ['Player '+ps+' · Banker '+bs,mult,{rows:[pH,bH].map(h=>h.map(c=>c.rank+c.suit.s))}]
 }
 case 'Dragon Tiger':{
  const pick=choice;check(['dragon','tiger','tie'].includes(pick))
        const dVal = Math.floor(random() * 13);
        const tVal = Math.floor(random() * 13);        const winner = dVal > tVal ? 'dragon' : tVal > dVal ? 'tiger' : 'tie';
        let mult = 0;
        if (pick === winner) mult = winner === 'tie' ? 12.87 : 2.062;
        else if (winner === 'tie' && pick !== 'tie') mult = 0.5;
  return ['Dragon '+(dVal+1)+' · Tiger '+(tVal+1),mult]
 }
 case 'Diamonds':{
      const GEMS = [
        { n: 'Ruby', c: '#e23744' }, { n: 'Emerald', c: '#22c55e' }, { n: 'Sapphire', c: '#38bdf8' },
        { n: 'Amber', c: '#f59e0b' }, { n: 'Amethyst', c: '#8b5cf6' }, { n: 'Pink', c: '#ec4899' }, { n: 'Silver', c: '#e5e7eb' },
      ];        const roll = Array.from({ length: 5 }, () => GEMS[Math.floor(random() * GEMS.length)]);
        const cnt = {}; roll.forEach(g => cnt[g.n] = (cnt[g.n] || 0) + 1);
        const freqs = Object.values(cnt).sort((a,b) => b - a);
        let label = 'No Match', mult = 0;
        if (freqs[0] === 5) { label = '5 of a Kind'; mult = 67; }
        else if (freqs[0] === 4) { label = '4 of a Kind'; mult = 5; }
        else if (freqs[0] === 3 && freqs[1] === 2) { label = 'Full House'; mult = 4; }
        else if (freqs[0] === 3) { label = '3 of a Kind'; mult = 3; }
        else if (freqs[0] === 2 && freqs[1] === 2) { label = 'Two Pair'; mult = 2; }
        else if (freqs[0] === 2) { label = 'One Pair'; mult = 0.1; }
  return [roll.map(g=>g.n).join(' ')+' · '+label,mult]
 }
 case 'Crash':case 'Slide':{
  check(amount(t)>=1.01&&t<=100);
  const draw=Math.min(b.game==='Slide'?200:100,Math.max(1,Math.floor(99/(1-r))/100));
  return [draw,draw>=t?t:0]
 }
 case 'Mines':case 'Tower':case 'Chicken Cross':case 'Pump':{
  check(Number.isInteger(t)&&t>=1&&t<=({Mines:24,Tower:8,'Chicken Cross':6,Pump:10})[b.game]);
  let chance=1;
  for(let i=0;i<t;i++){
    const p=stepProbability(b.game,choice,i);chance*=p;
    if(random()>=p)return ['Lost on step '+(i+1),0]
  }
  return ['Collected after '+t+' steps',.99/chance]
 }
 default:check(false,'Game unavailable')
 }
}
const SITE='https://gamble.sparklecat.dev';
async function websiteApi(req,env){
 const origin=req.headers.get('Origin');
 const cross=origin===SITE;
 check(cross||origin===new URL(req.url).origin,'Origin rejected',403);
 const headers={'Vary':'Origin','Cache-Control':'no-store'};
 if(cross){
  headers['Access-Control-Allow-Origin']=SITE;
  headers['Access-Control-Allow-Credentials']='true';
 }
 if(req.method==='OPTIONS'){
  check(req.headers.get('Access-Control-Request-Method')==='POST','POST required',405);
  return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':cross?'Content-Type, Authorization':'Content-Type'}})
 }
 let res;
 try{
  check(req.method==='POST','POST required',405);
  check(Number(req.headers.get('Content-Length')||0)<=65536,'Request too large',413);
  res=await api(req,env)
 }catch(e){res=e instanceof Response?e:Response.json({error:'Request failed. Refresh before retrying.'},{status:500})}
 for(const [key,value] of Object.entries(headers))res.headers.set(key,value);
 const cookie=res.headers.get('Set-Cookie');
 if(cross&&cookie)res.headers.set('Set-Cookie',cookie.replace('SameSite=Strict','SameSite=None; Partitioned'));
 return res
}
async function api(req,env){
 check(req.headers.get('Content-Type')==='application/json','Origin rejected',403);
 check(env.PEPPER?.length>=32,'Missing server configuration',503);
 let b;
 try{b=await req.json()}catch{check(false,'Invalid JSON')}
 check(b&&typeof b.action==='string');
 const a=b.action;
 const fromSite=req.headers.get('Origin')===SITE;
 if(fromSite&&a==='cookieProbe'){
  const response=reply({ok:true});
  response.headers.set('Set-Cookie','__Host-spadeProbe=1; Path=/; Secure; HttpOnly; SameSite=None; Partitioned; Max-Age=60');
  return response
 }
 if(['register','login','transfer'].includes(a))return login(env,b,req);
 const bearer=req.headers.get('Authorization');
 if(bearer)check(fromSite&&/^Bearer [a-z0-9_]{2,20}\.[\w-]{43}$/.test(bearer),'Sign in again',401);
 const match=/(?:^|; )__Host-spade=([a-z0-9_]+)\.([\w-]{43})(?:;|$)/.exec(bearer?'__Host-spade='+bearer.slice(7):req.headers.get('Cookie')||'');
 if(!match&&a==='session')return reply({anonymous:true});
 check(match,'Sign in',401);
 const id=uidOf(match[1]),row=await read(env,id),u=row.data,now=Date.now();
 const active=u?.uid===id&&!u.banned&&u.session?.expires>now&&u.session.hash===await sessionProof(env,id,match[2],u.session.expires);
 if(a==='session')return active?reply(view(u,env)):reply({anonymous:true},'');
 check(active,'Sign in again',401);
 if(['password','enable','setup','promo','withdraw','admin'].includes(a))check((await env.AUTH_LIMIT.limit({key:'secure:'+id})).success,'Wait one minute',429);
 if(u.mustEnroll)check(['setup','enable','me','logout'].includes(a),'Set up a new authenticator first',403);
 if(a==='clock'){
 const n=Math.floor(now/15000),point=await sharedDraw(env,'crash',n);
 return reply({now,last:await sharedDraw(env,'crash',n-1),wheel:await sharedDraw(env,'roulette',Math.floor(now/20000)-1),bust:now%15000>=5000&&flight(now%15000)>point?point:null})
 }
 if(a==='community'||a==='directory')return community(env,id,u,now,b);
 if(a==='me')return reply(view(u,env));
 if(a==='logout'){delete u.session;await save(env,id,row);return reply({},'')}
 check(b.version===(u.version||0),'Refresh to see the latest account state',409);
 let result;
 const perk={owner:[3,50,.01],god:[3,50,.01],legend:[2,20,.005],vip:[1.5,10,.0025]}[id===OWNER?'owner':view(u,env).rank]||[1,5,0];
 const debit=n=>{check(n<=u.balance,'Insufficient balance');u.balance=cash(u.balance-n)};
 const credit=n=>{u.balance=cash(u.balance+n)};
 if(a==='trade'){
  const bag=Object.values(u.inventory||{}).filter(Boolean);
  if(b.op==='offer'){
   const to=uidOf(b.to);check(to!==id&&(await read(env,to)).data?.credential,'Unknown player');
   check(!u.offer&&Number.isInteger(b.slot)&&bag[b.slot]&&!bag[b.slot].locked&&!(u.cooldownUntil>now),'Unlock item or cancel your existing offer');
   const item=bag.splice(b.slot,1)[0];amount(item.val);
   u.offer={key:crypto.randomUUID(),to,item,price:b.price===0?0:amount(b.price)};u.inventory=bag;
   if(u.displayItem===item.name)delete u.displayItem
  }else if(b.op==='cancel'){
   check(u.offer&&b.key===u.offer.key,'Offer no longer available');
   u.inventory=[...bag,u.offer.item];delete u.offer
  }else if(b.op==='accept'){
   const seller=uidOf(b.seller),v=(await read(env,seller)).data;
   check(!v?.banned&&v?.offer?.to===id&&v.offer.key===b.key&&v.offer.price===b.price&&!u.purchase&&bag.length<200,'Offer changed');
   debit(b.price);u.purchase={key:b.key,seller,price:b.price,token:crypto.randomUUID()}
  }else{
   check(b.op==='complete'&&u.purchase);
   const t=u.purchase,r=await read(env,t.seller),v=r.data;check(v?.uid===t.seller);
   let receipt=v.soldItems?.[t.key];
   if(!receipt&&!v.banned&&v.offer?.key===t.key&&v.offer.to===id&&v.offer.price===t.price){
    receipt={token:t.token,to:id,item:v.offer.item};v.soldItems||={};v.soldItems[t.key]=receipt;delete v.offer;
    v.balance=cash(v.balance+t.price);v.version=(v.version||0)+1;await save(env,t.seller,r)
   }
   if(receipt?.to===id&&receipt.token===t.token)u.inventory=[...bag,receipt.item];
   else credit(t.price);
   delete u.purchase
  }
 }else if(a==='race'){
  const week=b.close?weekKey():b.week;check(typeof week==='string'&&/^\d{4}-W\d{1,2}$/.test(week));const path='community/races/'+week,r=await db(env,path);
  if(b.close){
   check(id===OWNER&&u.twoFactorEnabled,'Owner only',403);check(!r.data,'Weekly race already paid');
   const scores=Object.values((await db(env,'users')).data||{}).filter(x=>x?.uid&&x.credential&&!x.banned&&x.weekly?.week===week&&x.weekly.sum>0).sort((a,b)=>b.weekly.sum-a.weekly.sum).slice(0,3);
   check(scores.length,'No wagers this week');
   await db(env,path,{ts:now,by:id,winners:scores.map((x,i)=>({id:x.uid,prize:[1000,500,250][i]}))},r.etag)
  }else{
   const win=r.data?.winners?.find(x=>x.id===id);check(win&&!u.racePrizes?.[week],'No unclaimed prize');
   u.racePrizes||={};u.racePrizes[week]=true;credit(amount(win.prize))
  }
 }else if(a==='password'){
  check(typeof b.old==='string'&&await hash(b.old,u.credential.salt,env)===u.credential.hash&&typeof b.next==='string'&&b.next.length>=12&&b.next.length<=128,'Check password or length');
  const salt=token();u.credential={salt,hash:await hash(b.next,salt,env)};delete u.recovery
 }else
 if(a==='jackpot'){await flushPot(env,u)}
 else if(a==='custom'){
  const item={id:'custom_'+crypto.randomUUID(),name:b.title,items:b.items};
  check(Array.isArray(b.items)&&customCases({customCases:[item]}).length===1,'Invalid items or price below $1');
  u.customCases||=[];check(u.customCases.length<25,'Case limit reached');u.customCases.push(customCases({customCases:[item]})[0])
 }else if(a==='party'){
  if(b.create)u.partyCode=crypto.randomUUID().slice(0,8).toUpperCase();
  else{check(typeof b.party==='string'&&(!b.party||/^[A-Z0-9]{4,12}$/.test(b.party)));u.partyCode=b.party}
 }else if(a==='crew'){
  check(typeof b.tag==='string'&&/^[A-Z0-9]{0,5}$/.test(b.tag)&&typeof b.name==='string'&&b.name.length<=24);u.crewTag=b.tag;u.crewName=b.name
 }else if(a==='cosmetic'){
  const x=vanity.find(z=>z.id===b.key);check(x);
  u.ownedCosmetics||=['default','none'];u.equipped||={};
  if(!u.ownedCosmetics.includes(x.id)){debit(x.price);u.ownedCosmetics.push(x.id)}
  if(x.cls)u.equipped.frame=x.id;
  else if(x.bg)u.equipped.theme=x.id;
  else{
   const old=u.equipped.badges||[];
   u.equipped.badges=old.includes(x.id)?old.filter(k=>k!==x.id):[x.id,...old].slice(0,3)
  }
 }else
 if(a==='rotate'){check(typeof b.client==='string'&&b.client.length<=48);await fresh(u,b.client)}else if(a==='live'){await playLive(env,b,u,now)}else
 if(a==='rain'){
  check(role(u)!=='member'&&u.twoFactorEnabled,'Staff with 2FA required',403);
  const path='meta/activeRain',r=await db(env,path);
  check(amount(b.amount)>=5&&!(r.data?.expiresAt>now),'Minimum $5 or rain already active');
  await db(env,path,{id:'rain'+now,type:'drop',by:id,perClaim:Math.floor(b.amount*20)/100,expiresAt:now+900000},r.etag);
  return reply(view(u,env))
 }else if(a==='drop'){
  check(['autoEvent','activeRain'].includes(b.name));
  const path='meta/'+b.name,r=await db(env,path),v=r.data;
  check(v?.type==='drop'&&v.id===b.key&&v.expiresAt>now&&!u.dropReceipts?.[v.id],'Drop unavailable');
  v.reserved||={};
  if(!v.reserved[id]){
   check(Object.keys(v.reserved).length<5,'Drop complete');
   v.reserved[id]=true;await db(env,path,v,r.etag)
  }
  u.dropReceipts||={};u.dropReceipts[v.id]=now;credit(amount(v.perClaim))
 }else if(a==='tip'){
  const to=uidOf(b.to),target=(await read(env,to)).data;
  check(to!==id&&target?.credential&&!target.banned&&!(u.cooldownUntil>now),'Recipient unavailable');
  check((await env.AUTH_LIMIT.limit({key:'tip:'+id})).success,'Wait one minute',429);
  const n=amount(b.amount);debit(n);
  u.outgoing||={};u.outgoing[crypto.randomUUID()]={to,n,ts:now}
 }else if(a==='receive'){
  const from=uidOf(b.from);check(typeof b.key==='string'&&/^[a-f0-9-]{36}$/.test(b.key));
  const t=(await read(env,from)).data?.outgoing?.[b.key];
  check(t?.to===id&&!u.received?.[b.key],'Tip unavailable');
  u.received||={};u.received[b.key]=now;credit(amount(t.n))
 }else if(a==='referral'){
  const other=uidOf(b.from),v=(await read(env,other)).data;
  check(v?.referredBy===id&&v.refPaid&&!u.refClaims?.[other],'Referral unavailable');
  u.refClaims||={};u.refClaims[other]=true;credit(25)
 }else
 if(a==='profile'){
  check(typeof b.bio==='string'&&b.bio.length<=160);
  u.bio=b.bio;
  if(b.photo!==undefined){check(b.photo===''||photo(b.photo),'Invalid photo');u.pfp=b.photo}
  if(/^#[\da-f]{6}$/i.test(b.color))u.profileColor=b.color
 }else if(a==='follow'){
  const other=uidOf(b.person);check(other!==id);
  const f=friends(u);check(f.length<100||f.includes(other));
  u.following=f.includes(other)?f.filter(x=>x!==other):[...f,other]
 }else if(a==='chat'){
  check(!b.party||u.partyCode&&b.party===u.partyCode&&/^[A-Z0-9]{4,12}$/.test(u.partyCode),'Party changed');check(typeof b.text==='string'&&b.text.trim()&&b.text.length<=300&&!(u.mutedUntil>now),'Chat unavailable');
  check((await env.AUTH_LIMIT.limit({key:'chat:'+id})).success,'Slow down',429);
  const path=b.party&&u.partyCode&&/^[A-Z0-9]{4,12}$/.test(u.partyCode)?'community/groups/'+u.partyCode:'community/chat',r=await db(env,path);
  await db(env,path,[...Object.values(r.data||{}).slice(-49),{id,text:b.text.trim(),ts:now}],r.etag);
  return reply(view(u,env))
 }else if(a==='bonus'){
  const x=bonuses(u).find(v=>v.id===b.key);check(x?.ready,'Reward unavailable');
  if(x.field){u[x.field]||={};u[x.field][x.id]=true;progress(u,x.xp)}
  else if(b.key==='rescue')u.lastLossbackAt=now;
  else if(b.key==='boost')u.lastBoostWeek=weekKey();
  else{u.quests=quests(u);const p=u.quests[x.period.toLowerCase()];p.claimed||={};p.claimed[x.id]=true}
  credit(amount(x.reward))
 }else if(a==='item'){
  const bag=Object.values(u.inventory||{}).filter(Boolean);
  check(Number.isInteger(b.slot)&&b.slot>=0);
  if(b.op==='buy'){
   const item=SHOP_SKINS[b.slot];check(item&&bag.length<200,'Inventory full');debit(item.val);bag.push({...item})
  }else{
   const item=bag[b.slot];check(item);
   if(b.op==='lock')item.locked=!item.locked;
   else if(b.op==='wear')u.displayItem=item.name;
   else{check(b.op==='sell'&&!item.locked);credit(amount(item.val));bag.splice(b.slot,1);if(u.displayItem===item.name)delete u.displayItem}
  }
  u.inventory=bag
 }else if(a==='configure'){
  check(id===OWNER&&u.twoFactorEnabled,'Owner only',403);
  const promo=b.promo;
  check(!promo||(/^[A-Z0-9_-]{3,32}$/.test(promo)&&promo!=='__PROTO__'));
  const path=promo?'promos/'+promo:'meta/settings',r=await db(env,path);
  if(promo){
   check(!r.data&&Number.isInteger(b.uses)&&b.uses>=1&&b.uses<=1000,'Code exists or invalid');
   await db(env,path,{amt:amount(b.amount),usesLeft:b.uses,expiresAt:now+DAY,by:id},r.etag)
  }else{
   const v=r.data||{};
   if(b.maintenance!==undefined)v.maintenance=b.maintenance===true;
   if(b.cap!==undefined)v.maxBet=b.cap===0?0:amount(b.cap);
   if(typeof b.notice==='string')v.notice=b.notice.slice(0,200);
   v.updatedAt=now;v.updatedBy=id;await db(env,path,v,r.etag)
  }
  return reply(view(u,env))
 }else
 if(a==='bet'||a==='stake'||a==='move'){
  const moving=a==='move';
  let fromItems=false;
  if(a==='bet'&&Array.isArray(b.slots)&&b.slots.length){
   check(['Upgrader','Trade-Up'].includes(b.game)&&b.slots.length<=10&&new Set(b.slots).size===b.slots.length&&(b.game!=='Trade-Up'||b.slots.length>=3),'Invalid item selection');
   const bag=Object.values(u.inventory||{}).filter(Boolean);
   let sum=0;
   for(const i of b.slots){check(Number.isInteger(i)&&bag[i]&&!bag[i].locked,'Item unavailable');sum+=amount(bag[i].val)}
   check(cash(sum)===b.amount,'Inventory changed');fromItems=true;
   u.inventory=bag.filter((x,i)=>!b.slots.includes(i));credit(b.amount);
   if(!u.inventory.some(x=>x.name===u.displayItem))delete u.displayItem
  }
  check(moving===!!u.hand,'Finish the active hand first');
  if(moving)b.game=u.hand.game;
  const doubling=moving&&b.move==='Double';
  let n=moving?u.hand.bet:amount(b.amount);
  if(!moving||doubling){
  const settings=(await db(env,'meta/settings')).data||{};
  if(u.dailyLossDay!==new Date(now).toISOString().slice(0,10)){
   u.dailyLossDay=new Date(now).toISOString().slice(0,10);u.dailyStartProfit=u.profit||0
  }
  check(!settings.maintenance&&!(u.cooldownUntil>now)&&!(settings.maxBet>0&&n>settings.maxBet)&&!(u.personalMaxBet>0&&n>u.personalMaxBet)&&
    !(u.personalDailyLoss>0&&(u.dailyStartProfit||0)-(u.profit||0)+n>u.personalDailyLoss),'Play limit or maintenance');
  if(doubling)check((!settings.maxBet||2*n<=settings.maxBet)&&(!u.personalMaxBet||2*n<=u.personalMaxBet)&&(!u.personalDailyLoss||(u.dailyStartProfit||0)-(u.profit||0)+2*n<=u.personalDailyLoss),'Double exceeds limit');
  debit(n);
  if(doubling)n*=2;
  }
  if(a==='stake'){
   u.stakes ||= [];
   check(n>=10&&u.stakes.length<12&&typeof b.risk==='string'&&Object.hasOwn(RISK_CFG,b.risk)&&[1,3,7,30].includes(b.days),'Check amount, risk and term');
   u.stakes.push({id:crypto.randomUUID(),amount:n,risk:b.risk,termDays:b.days,startAt:now,unlockAt:now+b.days*DAY})
  }else{
   const sequence=moving?u.hand.kind==='steps':Object.hasOwn(stepsGames,b.game)&&b.manual===true;
   const outcome=sequence?advance(u,b,n):['Blackjack','HiLo','Video Poker'].includes(b.game)?cards(u,b,n):await instant(u,b);
   if(!outcome){
    u.version=(u.version||0)+1;await save(env,id,row);return reply(view(u,env))
   }
   delete u.hand;
   const [draw,mult,board]=outcome;
   check(Number.isFinite(mult)&&mult>=0);
   const raw=n*mult*100+(u.fractionalCent||0),payout=mult?Math.round(raw)/100:0;
   u.fractionalCent=raw-Math.round(payout*100);
   const kept=!!(payout&&(fromItems||b.game==='Cases'&&b.keep===true));
   if(kept){
    const bag=Object.values(u.inventory||{}).filter(Boolean);
    check(bag.length<200&&payout<=1e7,'Inventory or item value limit');
    u.inventory=[{name:b.game==='Cases'?String(draw):b.game+' '+mult.toFixed(2)+'×',val:payout,uid:crypto.randomUUID(),r:'rare'},...bag]
   }else credit(payout);
   if(u.weekly?.week!==weekKey())u.weekly={week:weekKey(),sum:0};
   u.weekly.sum=cash(u.weekly.sum+n);u.wagered=cash((u.wagered||0)+n);u.profit=cash((u.profit||0)+payout-n);
   u.betsCount=(u.betsCount||0)+1;u.winsCount=(u.winsCount||0)+(payout>n?1:0);
   u.biggestWin=Math.max(u.biggestWin||0,payout);
   u.rakeback=(u.rakeback||0)+n*(getVipTier(u).rate+perk[2]);
   progress(u,n);
   if(u.referredBy&&!u.refPaid&&u.wagered>=100){u.refPaid=true;credit(25)}
   if(b.game==='Cases')u.casesOpened=(u.casesOpened||0)+1;
   if((u.potQueue||[]).length>=12)await flushPot(env,u);
   u.potQueue||=[];u.potQueue.push({seq:u.betsCount,bet:n,mult,ts:now});
   u.gameStats||={};const gs=u.gameStats[b.game]||={};gs.bets=(gs.bets||0)+1;gs.bestMult=Math.max(gs.bestMult||0,mult);
   const q=u.quests=quests(u);
   for(const p of [q.daily,q.weekly]){p.wager=cash((p.wager||0)+n);p.bets=(p.bets||0)+1}
   if(mult>=5)q.daily.hit5x=1;if(mult>=20)q.weekly.hit20x=1;
   result=u.lastRound={draw,mult,payout,kept,bet:n,game:b.game,ts:now};
   u.history=[{...result},...(u.history||[])].slice(0,20);
   if(board)result.board=board
  }
 }else if(a==='redeemStake'){
  const st=u.stakes?.find(x=>x.id===b.id);check(st,'Stake unavailable');
  check(st.unlockAt<=now||b.early===true,'Confirm 5% early exit fee');
  credit(st.unlockAt<=now?settleStakeOutcome(st):cash(st.amount*.95));
  u.stakes=u.stakes.filter(s=>s.id!==st.id)
 }else if(a==='daily'||a==='hourly'){
  const daily=a==='daily',field=daily?'lastDailyAt':'lastHourlyAt';
  check(now-(u[field]||0)>=(daily?DAY:3600000),'Already claimed');
  const i=(u.dailyStreak||0)%7;
  credit(daily?[25,35,50,65,85,110,150][i]*perk[0]:perk[1]);
  u[field]=now;if(daily)u.dailyStreak=i+1
 }else if(a==='rakeback'){
  const n=Math.floor((u.rakeback||0)*100)/100;check(n>0,'Nothing to claim');u.rakeback-=n;credit(n)
 }else if(a==='deposit'||a==='withdraw'){
  const n=amount(b.amount);
  if(a==='deposit'){debit(n);u.vault=cash((u.vault||0)+n)}
  else{
   check(n<=u.vault,'Insufficient vault funds');
   check(!u.vaultPinHash||simpleHash(String(b.pin||''))===u.vaultPinHash,'Vault PIN required',403);
   u.vault=cash(u.vault-n);credit(n)
  }
 }else if(a==='setup'){
  check(!u.twoFactorEnabled);u.pending={key:genBase32(),expires:now+600000};result=u.pending.key
 }else if(a==='enable'){
  check(!u.twoFactorEnabled&&u.pending?.expires>now);
  await factor(u,b.code,u.pending.key);u.twoFactorEnabled=true;u.twoFactorSecret=u.pending.key;delete u.mustEnroll;delete u.pending
 }else if(a==='promo'){
  check(typeof b.promo==='string'&&/^[A-Z0-9_-]{3,32}$/.test(b.promo)&&b.promo!=='__PROTO__');
  // Reserving a claim and then recording its receipt makes an interrupted claim resumable.
  const path='promos/'+b.promo,rec=await db(env,path),promo=rec.data;
  check(promo,'Code unavailable');
  const key=await digest(b.promo);
  check(!u.redemptions?.[key],'Already claimed');
  promo.reservations ||= {};
  if(!Object.hasOwn(promo.reservations,id)){
   check(promo.usesLeft>0&&promo.expiresAt>now&&!Object.hasOwn(promo.claimed||{},id),'Code expired or unavailable');
   promo.usesLeft--;promo.reservations[id]=amount(promo.amt);
   await db(env,path,promo,rec.etag)
  }
  credit(amount(promo.reservations[id]));u.redemptions ||= {};u.redemptions[key]=now;
 }else if(a==='limits'){
  for(const k of ['personalMaxBet','personalDailyLoss'])u[k]=b[k]===0?0:amount(b[k]);
  if(b.pause===true)u.cooldownUntil=Math.max(now+3600000,u.cooldownUntil||0)
 }else if(a==='admin'){
  check(role(u)!=='member'&&u.twoFactorEnabled,'Staff with 2FA required',403);
  const target=uidOf(b.targetId);check(target!==id&&target!==OWNER);
  const other=await read(env,target),v=other.data;check(v?.uid===target,'Unknown account');
  if(b.task==='review'){
   check(id===OWNER,'Owner only',403);checkAccount(v);
   const tips=(await db(env,'tips/'+target)).data;
   return reply({...view(u,env),review:{uid:target,balance:v.balance,vault:v.vault||0,level:v.level||1,xp:v.xp||0,
    rank:v.rankExpiresAt>now?v.rank:'none',role:role(v),stakes:(v.stakes||[]).reduce((t,x)=>cash(t+x.amount),0),
    items:Object.keys(v.inventory||{}).length,receipts:Object.keys(v.payments||{}).length,
    tips:Object.keys(tips||{}).length,eligible:!!transferable(env,target,v),
    revision:await digest(JSON.stringify([target,other.etag]))}})
  }
  let ticket;
  if(b.task==='issueTransfer'){
   check(id===OWNER&&transferable(env,target,v),'Transfer unavailable',403);
   check(other.etag&&b.review===await digest(JSON.stringify([target,other.etag])),'Review the current account before issuing a code',409);
   checkAccount(v);check(!v.hand&&!v.pendingRounds,'Resolve unfinished play first',409);
   ticket=token();v.transfer={hash:await transferHash(env,target,ticket),expires:now+15*60000}
  }else if(b.task==='reset'&&id===OWNER){
   check(v.credential&&!v.banned,'Account unavailable');ticket=token();v.recovery={hash:await transferHash(env,target,ticket),expires:now+900000}
  }else if(b.task==='set'&&id===OWNER){
   check(!v.hand&&!v.joinBattle&&!v.purchase,'Resolve outstanding play first');v.balance=b.delta===0?0:amount(b.delta)
  }else if(b.task==='rename'&&id===OWNER){
   check(typeof b.alias==='string'&&/^[a-z0-9_]{2,20}$/i.test(b.alias),'Use letters, numbers and underscores');v.username=b.alias
  }else if(b.task==='archive'&&id===OWNER){v.archived=true;v.banned=true;delete v.recovery}
  else if(b.task==='restore'&&id===OWNER){delete v.archived;v.banned=false}
  else if(b.task==='ban')v.banned=true;
  else if(b.task==='unban'){check(!v.archived,'Archived account');v.banned=false;}
  else if(b.task==='mute'){check(!b.delta||Number.isInteger(b.delta)&&b.delta>=1&&b.delta<=10080);v.mutedUntil=now+(b.delta||60)*60000;}
  else if(b.task==='unmute')v.mutedUntil=0;
  else if(b.task==='staff'&&id===OWNER)v.role=v.role==='staff'?'member':'staff';
  else if(b.task==='level'&&id===OWNER){check(Number.isInteger(b.delta)&&b.delta>=1&&b.delta<=10000);v.level=b.delta;v.xp=0}
  else if(b.task==='adjust'&&id===OWNER){
   check(Number.isFinite(b.delta));amount(Math.abs(b.delta));v.balance=cash(v.balance+b.delta)
  }
  else if(b.task==='clear2fa'&&id===OWNER){delete v.twoFactorSecret;delete v.twoFactorBackupHashes;delete v.pending;delete v.usedTick;v.twoFactorEnabled=false}
  else if(b.task==='rank'&&id===OWNER&&Object.hasOwn(RANK_TIERS,b.rank)){
   v.rank=b.rank;v.rankUpdatedAt=now;v.rankStartedAt ||= now;v.rankExpiresAt=now+32*DAY
  }else check(false,'Action unavailable',403);
  check(typeof b.requestId==='string'&&/^[a-f0-9-]{36}$/.test(b.requestId),'Missing operation ID');
  check(!v.audit?.[b.requestId],'Already applied',409);
  v.version=(v.version||0)+1;
  delete v.session;v.audit ||= {};v.audit[b.requestId]={by:id,action:b.task,delta:b.task==='adjust'?b.delta:0,ts:now};
  await save(env,target,other);return reply({...view(u,env),ticket})
 }else check(false,'Unknown action');
 u.version=(u.version||0)+1;
 await save(env,id,row);return reply({...view(u,env),result})
}
export default {async fetch(req,bindings){
 const env=Object.create(bindings,{ROOM:{value:bindings.ROOM??'YOUR23578'},CURRENCY:{value:bindings.CURRENCY??'USD'},FB_URL:{value:String(bindings.FB_URL||'').trim().replace(/\/$/,'')}});
 const path=new URL(req.url).pathname;
 const formPost=req.method==='POST'&&/^(application\/x-www-form-urlencoded|multipart\/form-data)(;|$)/i.test(req.headers.get('content-type')||'');
 const payment=path==='/kofi'||(formPost&&path!=='/api');
 try{
  if(path==='/status'&&req.method==='GET'){
   try{
    mark(env,'rate_limit_binding');
    check(typeof env.AUTH_LIMIT?.limit==='function');
    const ok=await env.AUTH_LIMIT.limit({key:'status:'+req.headers.get('CF-Connecting-IP')});
    if(!ok?.success)return Response.json({firebase:'unverified',step:'retry_in_60_seconds'},{status:429,headers:{'Cache-Control':'no-store','Retry-After':'60'}});
    mark(env,'pepper_length');check(typeof env.PEPPER==='string'&&env.PEPPER.length>=32);
    mark(env,'service_account_missing');check(env.FIREBASE_SERVICE_ACCOUNT);
    mark(env,'database_url_missing');check(env.FB_URL);
    await databaseHeaders(env);
    return reply({firebase:'locked',accountDataRead:false,build:'spade-1.3',registration:env.REGISTRATION==='open',transfers:env.TRANSFERS==='enabled',payments:billingEnabled(env)})
   }catch{return Response.json({firebase:'unverified',build:'spade-1.3',step:stages.get(env)||'configuration'},{status:503,headers:{'Cache-Control':'no-store'}})}
  }
  if(path==='/api')return await websiteApi(req,env);
  if(path==='/kofi/check')return await connection(req,env);
  if(payment){
   check(Number(req.headers.get('Content-Length')||0)<=65536,'Request too large',413);
   check(req.method==='POST','POST required',405);
   return await webhook(req,env)
  }
  if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
  if(path==='/')return Response.redirect(SITE+'/',302);
  return new Response('Not found',{status:404})
 }catch(e){return e instanceof Response?e:Response.json({error:'Request failed. Check account state before retrying.'},{status:500})}
}}


      const RANKS = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
      const SUITS = [{s:'♠',r:false},{s:'♥',r:true},{s:'♦',r:true},{s:'♣',r:false}];
      function makeDeck() {
        const d = [];
        for (const r of RANKS) for (const s of SUITS) d.push({ r, s, v: RANKS.indexOf(r) + 2 });
        for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
        return d;
      }
      function evalHand(h) {
        const vs = h.map(c => c.v).sort((a,b) => a - b);
        const suits = new Set(h.map(c => c.s.s));
        const isFlush = suits.size === 1;
        const isStraight = vs.every((v, i) => i === 0 || v === vs[i-1] + 1) || JSON.stringify(vs) === '[2,3,4,5,14]';
        const cnt = {};
        vs.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
        const freqs = Object.values(cnt).sort((a,b) => b - a);
        if (isFlush && isStraight && vs[0] === 10) return ['Royal Flush', 800];
        if (isFlush && isStraight) return ['Straight Flush', 50];
        if (freqs[0] === 4) return ['4 of a Kind', 22.7];
        if (freqs[0] === 3 && freqs[1] === 2) return ['Full House', 9];
        if (isFlush) return ['Flush', 6];
        if (isStraight) return ['Straight', 4];
        if (freqs[0] === 3) return ['3 of a Kind', 3];
        if (freqs[0] === 2 && freqs[1] === 2) return ['Two Pair', 2];
        const highPair = Object.entries(cnt).some(([v, c]) => c === 2 && +v >= 11);
        if (highPair) return ['Jacks or Better', 1];
        return ['No Hand', 0];
      }

function showHand(h){
 if(h?.kind==='steps')return {kind:'steps',game:h.game,bet:h.bet,step:h.step,max:h.max,mult:h.mult,picks:h.picks||[]};
 if(!h)return null;
 return {game:h.game,bet:h.bet,cards:h.cards.map(face),dealer:h.dealer&&face(h.dealer[0]),mult:h.mult}
}
const face=c=>c.r+c.s.s;
function cards(u,b,bet){
 const draw=()=>{const v=1+Math.floor(random()*13);return {v,r:v===1?'A':v>10?'JQK'[v-11]:String(v),s:SUITS[Math.floor(random()*4)]}};
 const start=!u.hand;
 if(start){
  if(b.game==='Video Poker'){
   const deck=makeDeck();u.hand={game:b.game,bet,cards:deck.splice(0,5),deck};return
  }
  if(b.game==='HiLo'){u.hand={game:b.game,bet,cards:[draw()],mult:1};return}
  u.hand={game:b.game,bet,cards:[draw(),draw()],dealer:[draw(),draw()]}
 }
 const h=u.hand,p=h.cards,d=h.dealer,m=b.move;
 if(h.game==='Video Poker'){
  check(m==='Draw'&&Array.isArray(b.hold)&&b.hold.length<=5&&b.hold.every(i=>Number.isInteger(i)&&i>=0&&i<5));
  const final=p.map((c,i)=>b.hold.includes(i)?c:h.deck.pop());
  const [label,mult]=evalHand(final);return [label,mult,{rows:[final.map(face)]}]
 }
 if(h.game==='HiLo'){
  if(m==='Collect'){check(h.mult>1);return [face(p[0]),h.mult]}
  check(['Higher','Lower'].includes(m)&&h.mult<100000);
  const v=p[0].v,c=draw(),hi=m==='Higher',prob=(hi?(v===1?12:14-v):(v===13?12:v))/13;
  if(!(hi?(v===1?c.v>v:c.v>=v):(v===13?c.v<v:c.v<=v)))return [face(p[0])+' → '+face(c),0];
  h.mult*=(h.mult===1?.99:1)/prob;p[0]=c;return
 }
 function score(cs){const n=cs.reduce((a,c)=>a+Math.min(c.v,10),0);return n<=11&&cs.some(c=>c.v===1)?n+10:n}
 const end=mult=>['You '+score(p)+' · Dealer '+score(d)+(score(p)>21?' · Bust':''),mult,{rows:[p.map(face),d.map(face)]}];
 if(start){
  if(score(d)===21)return end(score(p)===21?1:0);
  if(score(p)===21)return end(2.5);
  return
 }
 check(m==='Hit'||m==='Stand'||(m==='Double'&&p.length===2));
 if(m!=='Stand')p.push(draw());
 if(score(p)>21)return end(0);
 if(m==='Hit'&&score(p)<21)return;
 while(score(d)<17)d.push(draw());
 return end(score(d)>21||score(p)>score(d)?2:score(p)===score(d)?1:0)
}


// END SPADE API 13-TAB
