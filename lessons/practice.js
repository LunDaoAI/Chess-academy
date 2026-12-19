import {lessons} from './data.js';
const $=id=>document.getElementById(id);
try {
const {Chess}=await import('https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js');
const glyph={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟︎'};
const promoIcons={"q": "<svg width=\"44\" height=\"44\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 0a56 56 0 1 1 0 112A56 56 0 1 1 256 0zM134.1 143.8c3.3-13 15-23.8 30.2-23.8c12.3 0 22.6 7.2 27.7 17c12 23.2 36.2 39 64 39s52-15.8 64-39c5.1-9.8 15.4-17 27.7-17c15.3 0 27 10.8 30.2 23.8c7 27.8 32.2 48.3 62.1 48.3c10.8 0 21-2.7 29.8-7.4c8.4-4.4 18.9-4.5 27.6 .9c13 8 17.1 25 9.2 38L399.7 400 384 400l-40.4 0-175.1 0L128 400l-15.7 0L5.4 223.6c-7.9-13-3.8-30 9.2-38c8.7-5.3 19.2-5.3 27.6-.9c8.9 4.7 19 7.4 29.8 7.4c29.9 0 55.1-20.5 62.1-48.3zM256 224s0 0 0 0s0 0 0 0s0 0 0 0zM112 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L86.6 512C74.1 512 64 501.9 64 489.4c0-6 2.4-11.8 6.6-16L112 432z\"/></svg>", "r": "<svg width=\"44\" height=\"44\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><path d=\"M32 192L32 48c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 144c0 10.1-4.7 19.6-12.8 25.6L352 256l16 144L80 400 96 256 44.8 217.6C36.7 211.6 32 202.1 32 192zm176 96l32 0c8.8 0 16-7.2 16-16l0-48c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 48c0 8.8 7.2 16 16 16zM22.6 473.4L64 432l320 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L38.6 512C26.1 512 16 501.9 16 489.4c0-6 2.4-11.8 6.6-16z\"/></svg>", "b": "<svg width=\"44\" height=\"44\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 512\"><path d=\"M128 0C110.3 0 96 14.3 96 32c0 16.1 11.9 29.4 27.4 31.7C78.4 106.8 8 190 8 288c0 47.4 30.8 72.3 56 84.7L64 400l192 0 0-27.3c25.2-12.5 56-37.4 56-84.7c0-37.3-10.2-72.4-25.3-104.1l-99.4 99.4c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6L270.8 154.6c-23.2-38.1-51.8-69.5-74.2-90.9C212.1 61.4 224 48.1 224 32c0-17.7-14.3-32-32-32L128 0zM48 432L6.6 473.4c-4.2 4.2-6.6 10-6.6 16C0 501.9 10.1 512 22.6 512l274.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L272 432 48 432z\"/></svg>", "n": "<svg width=\"44\" height=\"44\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><path d=\"M96 48L82.7 61.3C70.7 73.3 64 89.5 64 106.5l0 132.4c0 10.7 5.3 20.7 14.2 26.6l10.6 7c14.3 9.6 32.7 10.7 48.1 3l3.2-1.6c2.6-1.3 5-2.8 7.3-4.5l49.4-37c6.6-5 15.7-5 22.3 0c10.2 7.7 9.9 23.1-.7 30.3L90.4 350C73.9 361.3 64 380 64 400l320 0 28.9-159c2.1-11.3 3.1-22.8 3.1-34.3l0-14.7C416 86 330 0 224 0L83.8 0C72.9 0 64 8.9 64 19.8c0 7.5 4.2 14.3 10.9 17.7L96 48zm24 68a20 20 0 1 1 40 0 20 20 0 1 1 -40 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l370.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L384 432 64 432 22.6 473.4z\"/></svg>"};
const files='abcdefgh', values={p:1,n:3,b:3,r:5,q:9,k:0};
function fen(p){return Array.from({length:8},(_,r)=>{let s='',n=0;for(const f of files){let x=p[f+(8-r)];if(x){if(n)s+=n;n=0;s+=x}else n++}return s+(n||'')}).join('/')+' w - - 0 1'}
const tasks=[];
function add(l,i,p,goal,kind,extra={}){tasks.push({id:l+'-'+i,l,level:Math.floor(i/5)+1,fen:typeof p==='string'?p:fen(p),goal,kind,...extra})}
const curated = [
[
[{a8:'k',c6:'K',b6:'Q'},'Мат ферзём: ограничь короля.','tb'],
[{h8:'k',f6:'K',a2:'R'},'Мат ладьёй: оттесни короля к краю.','tb'],
[{e8:'k',e4:'K',b2:'R',g2:'R'},'Линейный мат двумя ладьями.','tb'],
[{h8:'k',f5:'K',b3:'B',c3:'B'},'Мат двумя разноцветными слонами.','tb'],
[{a8:'k',c5:'K',d4:'B',e4:'N'},'Мат слоном и конём: найди нужный угол.','tb']
],[
[{a8:'k',h2:'K',e5:'P'},'Правило квадрата: успеет ли король?','tb'],
[{e8:'k',e6:'K',e5:'P'},'Ключевые поля и поддержка пешки.','tb'],
[{a8:'k',c6:'K',a6:'P'},'Крайняя пешка: избегай пата.','tb'],
[{e6:'k',e4:'K',d4:'P'},'Оппозиция: маневрируй королём.','tb'],
[{h8:'k',a1:'K',b7:'P'},'Превращение проходной пешки.','tb']
],[
[{h8:'k',a1:'K',a5:'P',b5:'P',a7:'p'},'Связанные пешки против блокирующей.','tb'],
[{e8:'k',e4:'K',d5:'P',f5:'P',e6:'p'},'Разнесённые проходные: отвлеки короля.','tb'],
[{h8:'k',f4:'K',g5:'P',h5:'P',h7:'p'},'Пешечный прорыв на краю.','tb'],
[{a8:'k',d4:'K',c4:'P',c5:'P',c7:'p'},'Сдвоенные пешки: активность короля.','tb'],
[{h8:'k',b3:'K',a4:'P',g5:'P',h6:'p'},'Игра на двух флангах.','tb']
],[
[{a1:'K',h8:'k',d4:'N',f5:'q',b5:'p'},'Конь: возьми самую ценную доступную фигуру.','capture'],
[{a1:'K',h8:'k',c3:'B',f6:'r',b4:'p'},'Слон: сравни доступные взятия.','capture'],
[{a1:'K',h7:'k',d4:'Q',d7:'r',g4:'b'},'Ферзь: выбери более ценную цель.','capture'],
[{a1:'K',h8:'k',e4:'P',d5:'n',f5:'r'},'Пешка: сравни ценность двух целей.','capture'],
[{a1:'K',h8:'k',c3:'R',c6:'b',f3:'q'},'Ладья: сравни доступные взятия.','capture']
],[],[
[{a8:'k',c6:'K',b6:'Q'},'Найди мат в один ход.','mate'],
[{h8:'k',a1:'K',g7:'p',h7:'p',a2:'R',b1:'R'},'Найди линейный мат.','mate'],
[{h8:'k',f7:'K',g6:'Q'},'Найди мат ферзём.','mate'],
[{h8:'k',a1:'K',g7:'p',h7:'p',e1:'R'},'Найди мат по последней горизонтали.','mate'],
[{a1:'K',h8:'k',d4:'N',f5:'q',b5:'p'},'Найди выигрыш ферзя.','capture']
]];
for(let i=0;i<25;i++){
 let f=files[i%5+1], h=files[(i%5)+2], k=files[(i%5)+3], rank=2+Math.floor(i/5);
 // Endgames: online tablebase determines the actual result, not a scripted move.
 let pieces=[{a8:'k',c6:'K',[f+'5']:'Q'},{a8:'k',c6:'K',[f+'4']:'R'},{a8:'k',c6:'K',[f+'4']:'B',[h+'4']:'B'},{a8:'k',c6:'K',[f+'4']:'B',[h+'4']:'N'},{a8:'k',c6:'K',[f+'3']:'B',[h+'3']:'N'}][Math.floor(i/5)];
 add(0,i,pieces,'Реализуй выигрыш до мата.','tb');
 add(1,i,{a8:'k',[f+rank]:'P',[h+(rank+1)]:'K'},'Сохрани исходный результат пешечного окончания.','tb');
 add(2,i,{a8:'k',[f+rank]:'P',[h+rank]:'P',[k+'7']:'p',[h+(rank+1)]:'K'},'Разыграй две пешки против одной, сохраняя исходный результат.','tb');
 // One-move objective: maximize immediate net material capture, not an engine evaluation.
 let p={a1:'K',h8:'k',[f+'2']:'R',[f+'5']:['p','n','b','r','q'][Math.floor(i/5)],[h+'3']:'P'};
 add(3,i,p,'Возьми доступную фигуру максимальной ценности за один ход.','capture');
 const openings=['e4 e5','d4 d5','c4 e5','Nf3 d5','e4 c5'];
 const tails=['',' Nf3 Nc6',' Nf3 Nc6 Bc4 Nf6',' Nf3 Nc6 Bc4 Nf6 d3 d6',' Nf3 Nc6 Bc4 Nf6 d3 d6 O-O Be7'];
 let g=new Chess();let seq=(openings[i%5]+tails[Math.floor(i/5)]).trim().split(' ');for(const m of seq){try{g.move(m)}catch{break}}if(g.turn()==='b')g.undo();
 add(4,i,g.fen(),'Сделай легальный ход развития коня или слона с исходного поля либо рокировку.','develop');
 // Tactical checks, exact one-ply objective; distinct placements.
 let q={a1:'K',h8:'k',[f+rank]:'Q',[h+'2']:'R'};
 add(5,i,q,'Найди шах. Если есть мат в один ход, необходимо дать мат.','check');
}
for(const [l,group] of curated.entries()) for(const [i,[p,goal,kind]] of group.entries()){const x=tasks.find(x=>x.l===l&&x.id===l+'-'+i);Object.assign(x,{fen:fen(p),goal,kind,id:l+'-new-'+i});}

const revised=[["a8:k c6:K c7:Q", "h8:k f7:K a7:R", "a8:k c7:K b5:R h2:R", "h8:k f7:K d3:B c3:B", "a8:k c7:K c6:N e4:B", "e8:k e5:K a3:Q", "d8:k d5:K h2:R", "g8:k e6:K a2:R h3:R", "e8:k e4:K c3:B f3:B", "h8:k f6:K d5:B e5:N", "a7:k e4:K h1:Q", "h6:k d3:K a1:R", "d6:k a1:K b2:R g3:R", "d8:k d3:K b2:B e2:B", "a8:k d4:K f1:B g2:N", "e5:k a1:K h2:Q", "d5:k h1:K a2:R", "e5:k a1:K b1:R h2:R", "e5:k a1:K c1:B f1:B", "e5:k a1:K c1:B b1:N"], ["a8:k c7:K b6:P", "h8:k f7:K h6:P", "a1:K h8:k d7:P", "e8:k d6:K e6:P", "h8:k a2:K a6:P", "e6:k e4:K f4:P", "c7:k c5:K b5:P", "h8:k f6:K g6:P", "a8:k b6:K a5:P", "d8:k e5:K d5:P", "a8:k h1:K c2:P", "h7:k a1:K b2:P", "d7:k d5:K e3:P", "f8:k e4:K f3:P", "b8:k d4:K c4:P", "h8:k a1:K c2:P", "a8:k h1:K h2:P", "e7:k e5:K d2:P", "c8:k c4:K b3:P", "g7:k e3:K f2:P"], ["h8:k a1:K b6:P c5:P a7:p", "a8:k h1:K f6:P h5:P g7:p", "e8:k e4:K d6:P d5:P e7:p", "h8:k f5:K g6:P h4:P h7:p", "a8:k c5:K a4:P b4:P b7:p", "d8:k d4:K c5:P e5:P d7:p", "h8:k a2:K a5:P f5:P g6:p", "a8:k e4:K c4:P c3:P b6:p", "f8:k f4:K e5:P g5:P f7:p", "h8:k g4:K f4:P h4:P g7:p", "a8:k h2:K b5:P g5:P h6:p", "h8:k a3:K a4:P b4:P b6:p", "e8:k c4:K d4:P f4:P e6:p", "b8:k f4:K a5:P e5:P a7:p", "g8:k d3:K c3:P h4:P h6:p", "e8:k a1:K b2:P h2:P e7:p", "h8:k c2:K c3:P d3:P d6:p", "a8:k f2:K f3:P f4:P g6:p", "d8:k h2:K a4:P h4:P a6:p", "f8:k b2:K b3:P g3:P f6:p"]];
for(let l=0;l<3;l++) for(let j=0;j<20;j++){const x=tasks.find(x=>x.id===l+"-"+(j+5));const p=Object.fromEntries(revised[l][j].split(" ").map(s=>s.split(":")));Object.assign(x,{fen:fen(p),id:l+"-042-"+(j+5)});}
let g, t,sel=null,bad=null,busy=false,epoch=0,done=false,exam=null,hints=0,base=null,solved={};try{solved=JSON.parse(localStorage.getItem('academy04')||'{}')}catch{}
function save(){try{localStorage.setItem('academy04',JSON.stringify(solved))}catch{}}
function opts(id,arr){$(id).replaceChildren(...arr.map(([v,s])=>new Option(s,v)))}
opts('lesson',lessons.map((l,i)=>[i,l.title]));opts('level',Array.from({length:5},(_,i)=>[i+1,'Уровень '+(i+1)]));$('lesson').value=String(Math.max(0,Math.min(5,Number(new URLSearchParams(location.search).get('lesson'))||0)));
function list(){opts('task',tasks.filter(x=>x.l==+$('lesson').value&&x.level==+$('level').value).map((x,i)=>[x.id,'Задача '+(i+1)]));load()}
function render(){const legal=g.moves({verbose:true});$('board').replaceChildren();g.board().forEach((row,r)=>row.forEach((p,c)=>{let sq=files[c]+(8-r),b=document.createElement('button');b.style.background=(r+c)%2?'#b58863':'#f0d9b5';b.className=(p?.color||'')+(sel===sq?' sel':'')+(bad===sq?' bad':'')+(legal.some(m=>m.from===sel&&m.to===sq)?' target':'');b.textContent=p?glyph[p.color+p.type]:'';b.setAttribute('aria-label',sq);if(c===0){let a=document.createElement('small');a.textContent=8-r;b.append(a)}if(r===7){let a=document.createElement('em');a.textContent=files[c];b.append(a)}b.onclick=()=>click(sq);$('board').append(b)}));$('moves').textContent=g.history().join(' ');$('progress').textContent='Решено: '+tasks.filter(x=>x.l===t.l&&solved[x.id]).length+'/25'+(exam?' · Экзамен '+(exam.n+1)+'/5':'');$('status').textContent=done?'Задача завершена':busy?'Проверка…':g.turn()==='w'?'Ход белых':'Ход чёрных';}
function localGood(){let ms=g.moves({verbose:true});if(t.kind==='capture'){let max=Math.max(0,...ms.map(m=>values[m.captured]||0));return max?ms.filter(m=>values[m.captured]===max):[]}if(t.kind==='develop')return ms.filter(m=>m.san.startsWith('O-O')||(['n','b'].includes(m.piece)&&m.from[1]==='1'&&!m.captured));if(t.kind==='mate')return ms.filter(m=>m.san.endsWith('#'));if(t.kind==='check'){let mates=ms.filter(m=>m.san.endsWith('#'));return mates.length?mates:ms.filter(m=>m.san.endsWith('+'))}return []}
async function table(){let r=await fetch('https://tablebase.lichess.ovh/standard?fen='+encodeURIComponent(g.fen()),{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Таблица недоступна');return r.json()}
const score=c=>({win:2,'cursed-win':1,draw:0,'blessed-loss':-1,loss:-2})[c];
async function load(){let e=++epoch;t=tasks.find(x=>x.id===$('task').value);sel=bad=null;done=false;busy=false;hints=0;base=null;$('feedback').textContent='';$('goal').textContent=t.goal;try{g=new Chess(t.fen);if(g.isGameOver())throw Error('Исходная позиция завершена');render();if(t.kind==='tb'){busy=true;render();let d=await table();if(e!==epoch)return;base=score(d.category);if(base===undefined||base<0)throw Error('Позиция не подходит для задачи на выигрыш или ничью');$('goal').textContent=t.goal+' Цель: '+(base===0?'ничья':'выигрыш');}else if(!localGood().length)throw Error('Нет подходящего решения');}catch(err){if(e!==epoch)return;done=true;$('feedback').textContent='Задача недоступна: '+err.message}finally{if(e===epoch){busy=false;if(g)render()}}}
function finish(){done=true;if(!exam||!exam.failed){solved[t.id]=true;save()}$('feedback').textContent='Цель выполнена!';if(exam){if(!exam.failed)exam.correct++;exam.failed=false;}}
function wrong(s,msg){bad=s;sel=null;if(exam)exam.failed=true;$('feedback').textContent=msg;render()}
async function play(m){if(busy||done)return;let e=epoch;bad=null;sel=null;if(t.kind!=='tb'){if(!localGood().some(x=>x.from===m.from&&x.to===m.to&&x.promotion===m.promotion)){wrong(m.to,'Ход легален, но не выполняет указанную цель.');return}g.move(m);finish();render();return}busy=true;render();let before=g.fen();try{g.move(m);if(g.isCheckmate()){finish();return}if(g.isDraw()){if(base===0)finish();else{g.undo();wrong(m.to,'Выигрыш упущен: ничья.')}return}let d=await table();if(e!==epoch)return;if(-score(d.category)<base){g.undo();wrong(m.to,'Этот ход ухудшает теоретический результат.');return}let reply=d.moves[0];if(!reply)throw Error('Нет ответа таблицы');g.move({from:reply.uci.slice(0,2),to:reply.uci.slice(2,4),promotion:reply.uci[4]});if(g.isGameOver()){if(base===0&&g.isDraw())finish();else if(g.isCheckmate()){$('feedback').textContent='Мат белым';done=true}else done=true}else $('feedback').textContent='Результат сохранён. Ответ: '+reply.san;}catch(err){if(e!==epoch)return;while(g.fen()!==before&&g.history().length)g.undo();$('feedback').textContent='Проверка недоступна, ход отменён: '+err.message}finally{if(e===epoch){busy=false;render()}}}
function click(s){if(busy||done)return;let p=g.get(s);if(p?.color===g.turn()){sel=s;bad=null;render();return}let ms=g.moves({verbose:true}).filter(m=>m.from===sel&&m.to===s);if(ms.length===1)play(ms[0]);else if(ms.length>1){$('choices').replaceChildren(...ms.map(m=>{let b=document.createElement('button');b.innerHTML=promoIcons[m.promotion];b.setAttribute('aria-label',({q:'Ферзь',r:'Ладья',b:'Слон',n:'Конь'})[m.promotion]);b.title=b.getAttribute('aria-label');b.style.cssText='font:44px Segoe UI Symbol,DejaVu Sans,serif;min-width:55px;background:#b58863;color:'+(g.turn()==='w'?'#fff':'#111')+';text-shadow:0 0 2px #333';b.onclick=()=>{$('promo').close();play(m)};return b}));$('promo').showModal()}else wrong(s,'Нелегальный ход.');}
$('hint').onclick=async()=>{if(exam||busy||done)return;let e=epoch;hints++;try{let m;if(t.kind==='tb'){busy=true;render();let d=await table();if(e!==epoch)return;let u=d.moves[0].uci;m={from:u.slice(0,2),to:u.slice(2,4),san:d.moves[0].san}}else m=localGood()[0];$('feedback').textContent=hints===1?t.goal:hints===2?'Посмотри на поле '+m.from:'Один из ходов: '+m.san;}catch(err){$('feedback').textContent=err.message}finally{if(e===epoch){busy=false;render()}}};
function endExam(){if(exam){$('feedback').textContent='Экзамен: '+exam.correct+'/5';exam=null;$('hint').disabled=false;$('exam').textContent='Начать экзамен (5 задач)';render()}}
$('next').onclick=()=>{if(busy)return;if(exam){if(!done)return;if(++exam.n===5){endExam();return}}$('task').selectedIndex=($('task').selectedIndex+1)%$('task').options.length;load()};$('exam').onclick=()=>{if(exam){endExam();return}exam={n:0,correct:0,failed:false};$('hint').disabled=true;$('exam').textContent='Завершить экзамен';$('task').selectedIndex=0;load()};$('reset').onclick=()=>{if(!exam)load()};for(const id of ['lesson','level','task'])$(id).onchange=()=>{if(exam)endExam();id==='task'?load():list()};list();
}catch(e){$('status').textContent='Ошибка загрузки: '+e.message}
