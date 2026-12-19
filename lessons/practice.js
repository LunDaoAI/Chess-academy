import {lessons} from './data.js';
const $=id=>document.getElementById(id);
try {
const {Chess}=await import('https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js');
const glyph={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟︎'};
const files='abcdefgh', values={p:1,n:3,b:3,r:5,q:9,k:0};
function fen(p){return Array.from({length:8},(_,r)=>{let s='',n=0;for(const f of files){let x=p[f+(8-r)];if(x){if(n)s+=n;n=0;s+=x}else n++}return s+(n||'')}).join('/')+' w - - 0 1'}
const tasks=[];
function add(l,i,p,goal,kind,extra={}){tasks.push({id:l+'-'+i,l,level:Math.floor(i/5)+1,fen:typeof p==='string'?p:fen(p),goal,kind,...extra})}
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
let g, t,sel=null,bad=null,busy=false,epoch=0,done=false,exam=null,hints=0,base=null,solved={};try{solved=JSON.parse(localStorage.getItem('academy04')||'{}')}catch{}
function save(){try{localStorage.setItem('academy04',JSON.stringify(solved))}catch{}}
function opts(id,arr){$(id).replaceChildren(...arr.map(([v,s])=>new Option(s,v)))}
opts('lesson',lessons.map((l,i)=>[i,l.title]));opts('level',Array.from({length:5},(_,i)=>[i+1,'Уровень '+(i+1)]));$('lesson').value=String(Math.max(0,Math.min(5,Number(new URLSearchParams(location.search).get('lesson'))||0)));
function list(){opts('task',tasks.filter(x=>x.l==+$('lesson').value&&x.level==+$('level').value).map((x,i)=>[x.id,'Задача '+(i+1)]));load()}
function render(){const legal=g.moves({verbose:true});$('board').replaceChildren();g.board().forEach((row,r)=>row.forEach((p,c)=>{let sq=files[c]+(8-r),b=document.createElement('button');b.style.background=(r+c)%2?'#b58863':'#f0d9b5';b.className=(p?.color||'')+(sel===sq?' sel':'')+(bad===sq?' bad':'')+(legal.some(m=>m.from===sel&&m.to===sq)?' target':'');b.textContent=p?glyph[p.color+p.type]:'';b.setAttribute('aria-label',sq);if(c===0){let a=document.createElement('small');a.textContent=8-r;b.append(a)}if(r===7){let a=document.createElement('em');a.textContent=files[c];b.append(a)}b.onclick=()=>click(sq);$('board').append(b)}));$('moves').textContent=g.history().join(' ');$('progress').textContent='Решено: '+tasks.filter(x=>x.l===t.l&&solved[x.id]).length+'/25'+(exam?' · Экзамен '+(exam.n+1)+'/5':'');$('status').textContent=done?'Задача завершена':busy?'Проверка…':g.turn()==='w'?'Ход белых':'Ход чёрных';}
function localGood(){let ms=g.moves({verbose:true});if(t.kind==='capture'){let max=Math.max(0,...ms.map(m=>values[m.captured]||0));return max?ms.filter(m=>values[m.captured]===max):[]}if(t.kind==='develop')return ms.filter(m=>m.san.startsWith('O-O')||(['n','b'].includes(m.piece)&&m.from[1]==='1'&&!m.captured));if(t.kind==='check'){let mates=ms.filter(m=>m.san.endsWith('#'));return mates.length?mates:ms.filter(m=>m.san.endsWith('+'))}return []}
async function table(){let r=await fetch('https://tablebase.lichess.ovh/standard?fen='+encodeURIComponent(g.fen()),{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Таблица недоступна');return r.json()}
const score=c=>({win:2,'cursed-win':1,draw:0,'blessed-loss':-1,loss:-2})[c];
async function load(){let e=++epoch;t=tasks.find(x=>x.id===$('task').value);sel=bad=null;done=false;busy=false;hints=0;base=null;$('feedback').textContent='';$('goal').textContent=t.goal;try{g=new Chess(t.fen);if(g.isGameOver())throw Error('Исходная позиция завершена');render();if(t.kind==='tb'){busy=true;render();let d=await table();if(e!==epoch)return;base=score(d.category);if(base===undefined||base<0)throw Error('Позиция не подходит для задачи на выигрыш или ничью');$('goal').textContent=t.goal+' Цель: '+(base===0?'ничья':'выигрыш');}else if(!localGood().length)throw Error('Нет подходящего решения');}catch(err){if(e!==epoch)return;done=true;$('feedback').textContent='Задача недоступна: '+err.message}finally{if(e===epoch){busy=false;if(g)render()}}}
function finish(){done=true;if(!exam||!exam.failed){solved[t.id]=true;save()}$('feedback').textContent='Цель выполнена!';if(exam){if(!exam.failed)exam.correct++;exam.failed=false;}}
function wrong(s,msg){bad=s;sel=null;if(exam)exam.failed=true;$('feedback').textContent=msg;render()}
async function play(m){if(busy||done)return;let e=epoch;bad=null;sel=null;if(t.kind!=='tb'){if(!localGood().some(x=>x.from===m.from&&x.to===m.to&&x.promotion===m.promotion)){wrong(m.to,'Ход легален, но не выполняет указанную цель.');return}g.move(m);finish();render();return}busy=true;render();let before=g.fen();try{g.move(m);if(g.isCheckmate()){finish();return}if(g.isDraw()){if(base===0)finish();else{g.undo();wrong(m.to,'Выигрыш упущен: ничья.')}return}let d=await table();if(e!==epoch)return;if(-score(d.category)<base){g.undo();wrong(m.to,'Этот ход ухудшает теоретический результат.');return}let reply=d.moves[0];if(!reply)throw Error('Нет ответа таблицы');g.move({from:reply.uci.slice(0,2),to:reply.uci.slice(2,4),promotion:reply.uci[4]});if(g.isGameOver()){if(base===0&&g.isDraw())finish();else if(g.isCheckmate()){$('feedback').textContent='Мат белым';done=true}else done=true}else $('feedback').textContent='Результат сохранён. Ответ: '+reply.san;}catch(err){if(e!==epoch)return;while(g.fen()!==before&&g.history().length)g.undo();$('feedback').textContent='Проверка недоступна, ход отменён: '+err.message}finally{if(e===epoch){busy=false;render()}}}
function click(s){if(busy||done)return;let p=g.get(s);if(p?.color===g.turn()){sel=s;bad=null;render();return}let ms=g.moves({verbose:true}).filter(m=>m.from===sel&&m.to===s);if(ms.length===1)play(ms[0]);else if(ms.length>1){$('choices').replaceChildren(...ms.map(m=>{let b=document.createElement('button');b.textContent=m.promotion;b.onclick=()=>{$('promo').close();play(m)};return b}));$('promo').showModal()}else wrong(s,'Нелегальный ход.');}
$('hint').onclick=async()=>{if(exam||busy||done)return;let e=epoch;hints++;try{let m;if(t.kind==='tb'){busy=true;render();let d=await table();if(e!==epoch)return;let u=d.moves[0].uci;m={from:u.slice(0,2),to:u.slice(2,4),san:d.moves[0].san}}else m=localGood()[0];$('feedback').textContent=hints===1?t.goal:hints===2?'Посмотри на поле '+m.from:'Один из ходов: '+m.san;}catch(err){$('feedback').textContent=err.message}finally{if(e===epoch){busy=false;render()}}};
function endExam(){if(exam){$('feedback').textContent='Экзамен: '+exam.correct+'/5';exam=null;$('hint').disabled=false;$('exam').textContent='Начать экзамен (5 задач)';render()}}
$('next').onclick=()=>{if(busy)return;if(exam){if(!done)return;if(++exam.n===5){endExam();return}}$('task').selectedIndex=($('task').selectedIndex+1)%$('task').options.length;load()};$('exam').onclick=()=>{if(exam){endExam();return}exam={n:0,correct:0,failed:false};$('hint').disabled=true;$('exam').textContent='Завершить экзамен';$('task').selectedIndex=0;load()};$('reset').onclick=()=>{if(!exam)load()};for(const id of ['lesson','level','task'])$(id).onchange=()=>{if(exam)endExam();id==='task'?load():list()};list();
}catch(e){$('status').textContent='Ошибка загрузки: '+e.message}
