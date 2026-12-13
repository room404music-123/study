(() => {
'use strict';
const KEY='studyRoomRecords_v1', POMO_KEY='studyRoomPomodoro_v1';
const mount=document.getElementById('studyToolsMount'); if(!mount)return;
const style=document.createElement('style');
style.textContent=".tools-wrap{display:grid;gap:16px;margin:0 0 18px}.tools-panel{background:var(--white);border:1px solid var(--line);border-radius:22px;box-shadow:var(--shadow);padding:20px}.tools-kicker{font:10px 'DM Mono',monospace;letter-spacing:.16em;color:var(--accent)}.tools-title{font-size:19px;font-weight:700;margin:5px 0 4px}.tools-sub{font-size:11px;color:var(--muted);line-height:1.8;margin:0}.pomo-box{margin-top:16px;background:#f7f3ee;border-radius:17px;padding:16px}.pomo-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.pomo-phase{font-size:11px;font-weight:700;letter-spacing:.08em}.pomo-round{font:10px 'DM Mono',monospace;color:var(--muted)}.pomo-clock{text-align:center;font:500 clamp(36px,9vw,50px)/1.25 'DM Mono',monospace;letter-spacing:-.05em;margin:10px 0 12px;font-variant-numeric:tabular-nums}.pomo-controls{display:flex;gap:8px}.pomo-controls .btn{flex:1;min-width:0;padding:11px 8px;font-size:11px}.pomo-settings{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:13px}.pomo-settings label,.record-field label{display:block;font-size:10px;color:var(--muted);margin-bottom:5px}.pomo-settings input,.record-field input,.record-field select{width:100%;min-width:0;border:1px solid var(--line);border-radius:9px;background:#fffdfa;padding:9px 8px;font:12px 'DM Mono',monospace;color:var(--ink)}.subject-row{margin-top:13px}.subject-row label{display:block;font-size:10px;color:var(--muted);margin-bottom:5px}.subject-row input{width:100%;border:1px solid var(--line);border-radius:9px;background:#fffdfa;padding:10px 11px;font:12px 'Zen Kaku Gothic New',sans-serif}.tools-heading{display:flex;justify-content:space-between;align-items:end;gap:10px;margin-bottom:15px}.tools-heading h2{font-size:18px;margin:4px 0 0}.tools-heading span{font:10px 'DM Mono',monospace;color:var(--muted)}.record-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.record-stat{padding:12px 10px;border-radius:13px;background:#f7f3ee;min-width:0}.record-stat small{display:block;font-size:9px;color:var(--muted)}.record-stat strong{display:block;font:500 clamp(16px,4vw,21px) 'DM Mono',monospace;margin-top:5px;white-space:nowrap}.chart-card{border:1px solid var(--line);border-radius:15px;padding:14px;margin-top:11px}.chart-title{font-size:12px;font-weight:700;margin-bottom:12px}.week-chart{height:145px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px;align-items:end}.week-col{height:100%;display:flex;flex-direction:column;justify-content:end;align-items:center;gap:6px;min-width:0}.week-value{font:9px 'DM Mono',monospace;color:var(--muted);height:12px;white-space:nowrap}.week-track{height:105px;width:min(100%,28px);display:flex;flex-direction:column;justify-content:end;overflow:hidden;border-radius:7px;background:#f1ede8}.week-segment{width:100%;min-height:0}.week-day{font-size:9px;color:var(--muted)}.chart-legend{display:flex;flex-wrap:wrap;gap:12px;margin-top:12px}.legend-item{display:flex;align-items:center;gap:5px;font-size:9px;color:var(--muted)}.legend-dot{width:7px;height:7px;border-radius:50%}.chart-split{display:grid;grid-template-columns:116px 1fr;align-items:center;gap:15px}.donut{width:112px;height:112px;border-radius:50%;position:relative;display:grid;place-items:center;background:#eee8e0}.donut:after{content:'';position:absolute;inset:17px;border-radius:50%;background:var(--white)}.donut-label{position:relative;z-index:1;text-align:center;font:500 16px 'DM Mono',monospace}.donut-label small{display:block;font:9px 'Zen Kaku Gothic New',sans-serif;color:var(--muted);margin-top:2px}.breakdown{display:grid;gap:9px}.break-row{display:flex;justify-content:space-between;gap:8px;font-size:10px}.break-row strong{font:11px 'DM Mono',monospace}.subject-bars{display:grid;gap:10px}.subject-line{display:grid;grid-template-columns:58px 1fr 42px;gap:8px;align-items:center;font-size:10px}.subject-track{height:8px;border-radius:20px;background:#f0ebe5;overflow:hidden}.subject-fill{height:100%;border-radius:20px;background:var(--accent)}.subject-time{text-align:right;font:10px 'DM Mono',monospace;color:var(--muted)}.heatmap{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.heat-cell{aspect-ratio:1;border-radius:5px;background:#f0ebe5}.heat-cell[data-level='1']{background:#ead4cd}.heat-cell[data-level='2']{background:#d9aaa0}.heat-cell[data-level='3']{background:#c47e73}.heat-cell[data-level='4']{background:#96584f}.heat-cell.today{outline:2px solid var(--ink);outline-offset:1px}.record-form{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:14px}.record-field.full{grid-column:1/-1}.record-field input,.record-field select{font-family:'Zen Kaku Gothic New',sans-serif}.record-submit{grid-column:1/-1;width:100%;border:0;border-radius:11px;background:var(--ink);color:white;padding:12px;font-size:12px;font-weight:700}.record-list{display:grid;gap:8px;margin-top:13px}.record-item{display:flex;align-items:center;gap:10px;padding:11px 12px;background:#f8f5f1;border-radius:12px}.record-mark{width:7px;height:31px;border-radius:5px;flex:none;background:#b66d62}.record-mark.cram{background:#718779}.record-mark.other{background:#c9b7a4}.record-main{flex:1;min-width:0}.record-main strong{display:block;font-size:11px}.record-main small{display:block;color:var(--muted);font-size:9px;margin-top:3px}.record-duration{font:11px 'DM Mono',monospace;white-space:nowrap}.record-delete{border:0;background:transparent;color:#a49c93;padding:5px;font-size:15px}.empty-records{padding:18px 10px;text-align:center;color:var(--muted);font-size:11px;background:#f8f5f1;border-radius:12px}.record-tabs{display:flex;gap:7px;margin:14px 0 2px}.record-tab{flex:1;border:1px solid var(--line);border-radius:10px;background:#fffdfa;color:var(--muted);padding:9px 6px;font-size:10px}.record-tab.active{background:var(--ink);color:#fff;border-color:var(--ink)}.record-note{font-size:9px;color:var(--muted);line-height:1.7;margin-top:10px}@media(max-width:390px){.chart-split{grid-template-columns:96px 1fr;gap:9px}.donut{width:92px;height:92px}.donut:after{inset:14px}.pomo-settings{gap:5px}.record-summary{gap:6px}.record-stat{padding:10px 7px}}";
document.head.appendChild(style);const gardenStyle=document.createElement('style');gardenStyle.textContent=".garden-panel{background:linear-gradient(145deg,#fffdfa,#f4eee9)}.garden-hero{display:flex;justify-content:space-between;align-items:center;gap:12px}.garden-count{font:11px 'DM Mono',monospace;color:var(--muted)}.garden-progress{height:9px;border-radius:20px;background:#eee7df;overflow:hidden;margin:12px 0 7px}.garden-progress>i{display:block;height:100%;background:linear-gradient(90deg,#9caa8d,#c68a9a);border-radius:20px}.garden-meta{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:var(--muted)}.garden-flower{font-size:45px;text-align:center;margin:13px 0 8px}.garden-empty{padding:16px;border-radius:14px;background:#f7f3ee;text-align:center;color:var(--muted);font-size:11px;line-height:1.8}.garden-seeds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:13px}.garden-seed{border:1px solid var(--line);border-radius:13px;background:#fffdfa;padding:11px;text-align:left;color:var(--ink)}.garden-seed:disabled{opacity:.45}.garden-seed.active{border-color:#b77c86;background:#f8eeef}.garden-seed strong,.garden-seed small{display:block}.garden-seed strong{font-size:12px}.garden-seed small{color:var(--muted);font-size:9px;margin-top:4px}.garden-seed span{display:block;font-size:22px;margin-bottom:4px}.garden-collection{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:13px}.garden-card{border:1px solid var(--line);border-radius:12px;background:#fffdfa;padding:10px 5px;text-align:center}.garden-card span{display:block;font-size:26px}.garden-card strong{display:block;font-size:10px;margin-top:5px}.garden-card small{font-size:8px;color:var(--muted)}.arcana-card{width:100%;max-width:230px;aspect-ratio:2/3;min-height:0;padding:7px;border-radius:12px;background:linear-gradient(145deg,#f4e8d9,#e5d9e9 55%,#c9d9d0);box-shadow:0 8px 18px #3e31451c;color:#51445a;border:1px solid #b8a6bb;justify-self:center}.arcana-frame{height:100%;border:1px solid #98839d;border-radius:8px;padding:9px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;position:relative;background:linear-gradient(180deg,#fffaf0a8,#f8f1e8a8)}.arcana-frame:before,.arcana-frame:after{content:'✧  ·  ✧';position:absolute;color:#a28a9f;font-size:11px;letter-spacing:.5em}.arcana-frame:before{top:27px}.arcana-frame:after{bottom:52px}.arcana-number{font:10px 'DM Mono',monospace;letter-spacing:.25em;color:#88728c}.arcana-art{width:100%;flex:1;min-height:0;margin:13px 0 12px;display:flex;align-items:center;justify-content:center;position:relative;background:radial-gradient(ellipse at center,#fff9e9 0%,#eee3e9 54%,#d9dce0 100%);border-radius:48% 48% 43% 43%;overflow:hidden}.arcana-art:before{content:'';position:absolute;width:78%;aspect-ratio:1;border:1px solid #b7a0ad;border-radius:50%;box-shadow:0 0 0 7px #ffffff38,0 0 0 8px #b7a0ad55}.arcana-art svg{position:relative;width:83%;height:83%;z-index:1}.arcana-title{font-family:'Zen Kaku Gothic New',sans-serif;font-size:17px;font-weight:700;letter-spacing:.15em;color:#51445a}.arcana-subtitle{font:8px 'DM Mono',monospace;letter-spacing:.22em;margin-top:3px;color:#8c748f}.arcana-caption{font-size:8px;letter-spacing:.08em;margin-top:6px;color:#796d79;text-align:center}.garden-collection{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:13px;align-items:start}.garden-collection .arcana-card{grid-column:1/-1}.garden-action{width:100%;border:0;border-radius:11px;background:#718779;color:white;padding:11px;font-size:11px;font-weight:700;margin-top:12px}.garden-choice{border:1px solid #c7a6ad;background:linear-gradient(145deg,#fbf2ef,#f2edf5)}.garden-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:14px}.garden-growth{background:linear-gradient(160deg,#f8f4ed,#edf1e9);border:1px solid #e3ded1}.garden-growth-heading{display:flex;justify-content:space-between;align-items:center;gap:8px}.garden-stage{font-size:10px;color:#718779;background:#fffdfa;border-radius:20px;padding:5px 10px}.garden-plant-art{height:230px;display:grid;place-items:center;margin:5px auto 10px;max-width:270px;width:100%;background:radial-gradient(ellipse at 50% 75%,#ffffffb8,#ffffff00 68%);border-radius:50%}.garden-plant-art svg{filter:drop-shadow(0 5px 3px #6c66501c)}.garden-choice{margin-bottom:12px}";document.head.appendChild(gardenStyle);
mount.innerHTML =
'<div class="tools-wrap">'+
'<section class="tools-panel"><div class="tools-kicker">POMODORO MODE</div><div class="tools-title">集中と休憩のリズム</div><p class="tools-sub">集中時間だけが自習時間に加算されます。休憩中はタイマーも自動で一時停止します。</p>'+
'<div class="subject-row"><label for="autoSubject">今回の教科（自動記録に反映）</label><input id="autoSubject" maxlength="20" placeholder="例：数学、英語、理科"></div>'+
'<div class="pomo-box"><div class="pomo-top"><span class="pomo-phase" id="pomoPhase">FOCUS / 集中</span><span class="pomo-round" id="pomoRound">0 / 4 セット</span></div><div class="pomo-clock" id="pomoClock">25:00</div>'+
'<div class="pomo-controls"><button class="btn btn-primary" id="pomoStart">開始</button><button class="btn btn-secondary" id="pomoPause">一時停止</button><button class="btn btn-secondary" id="pomoStop">終了</button></div>'+
'<div class="pomo-settings"><div><label for="pomoFocus">集中（分）</label><input id="pomoFocus" type="number" min="1" max="180" value="25"></div><div><label for="pomoBreak">休憩（分）</label><input id="pomoBreak" type="number" min="1" max="60" value="5"></div><div><label for="pomoLong">長い休憩（分）</label><input id="pomoLong" type="number" min="1" max="90" value="15"></div></div>'+
'<div class="cycle-editor"><div class="cycle-editor-title">サイクルを管理</div><label for="pomoCycleSelect">使用するサイクル</label><select id="pomoCycleSelect"></select><div class="cycle-editor-grid"><div><label for="pomoCycleName">サイクル名</label><input id="pomoCycleName" maxlength="20" value="ポモドーロ"></div><div><label for="pomoRounds">集中セット数</label><input id="pomoRounds" type="number" min="1" max="12" value="4"></div></div><button class="cycle-add" type="button" id="pomoAddCycle">現在の設定を新しいサイクルとして追加</button><p class="cycle-hint">集中・短い休憩・長い休憩の時間とセット数を組み合わせて、自分用のサイクルを複数保存できます。</p></div></div></section>'+
'<section class="tools-panel"><div class="tools-heading"><div><div class="tools-kicker">STUDY RECORD</div><h2>勉強の記録</h2></div><span>YOUR HISTORY</span></div>'+
'<div class="record-summary"><div class="record-stat"><small>今日</small><strong id="sumToday">0分</strong></div><div class="record-stat"><small>今週</small><strong id="sumWeek">0時間</strong></div><div class="record-stat"><small>今月</small><strong id="sumMonth">0時間</strong></div></div>'+
'<div class="chart-card"><div class="chart-title">直近7日間の勉強時間</div><div class="week-chart" id="weekChart"></div><div class="chart-legend"><span class="legend-item"><i class="legend-dot" style="background:#b66d62"></i>自習</span><span class="legend-item"><i class="legend-dot" style="background:#718779"></i>塾</span><span class="legend-item"><i class="legend-dot" style="background:#c9b7a4"></i>その他</span></div></div>'+
'<div class="chart-card"><div class="chart-title">勉強時間の内訳</div><div class="chart-split"><div class="donut" id="categoryDonut"><div class="donut-label" id="donutTotal">0分<small>合計</small></div></div><div class="breakdown" id="categoryBreakdown"></div></div></div>'+
'<div class="chart-card"><div class="chart-title">教科別の勉強時間</div><div class="subject-bars" id="subjectChart"></div></div>'+
'<div class="chart-card"><div class="chart-title">30日間の勉強カレンダー</div><div class="heatmap" id="heatmap"></div><div class="record-note">色が濃い日ほど勉強時間が長いよ。</div></div>'+
'<div class="record-tabs"><button class="record-tab active" data-record-tab="all">すべて</button><button class="record-tab" data-record-tab="self">自習</button><button class="record-tab" data-record-tab="cram">塾・その他</button></div><div class="record-list" id="recordList"></div>'+
'<p class="record-note">タイマーで終了した自習は自動記録。塾などは下から追加できます。ストーリー解放に使う時間はタイマーの自習時間だけです。記録データの端末間同期はまだ未対応です。</p></section>'+
'<section class="tools-panel"><div class="tools-kicker">ADD A RECORD</div><div class="tools-title">勉強時間を追加</div><p class="tools-sub">塾や学校など、タイマーを使わなかった勉強を記録できます。</p>'+
'<form class="record-form" id="manualRecordForm"><div class="record-field"><label for="manualDate">日付</label><input id="manualDate" type="date" required></div><div class="record-field"><label for="manualCategory">種類</label><select id="manualCategory"><option value="cram">塾</option><option value="other">その他</option></select></div>'+
'<div class="record-field"><label for="manualMinutes">勉強時間（分）</label><input id="manualMinutes" type="number" min="1" max="1440" placeholder="例：90" required></div><div class="record-field"><label for="manualSubject">教科</label><input id="manualSubject" maxlength="20" placeholder="例：英語"></div>'+
'<div class="record-field full"><label for="manualMemo">メモ（任意）</label><input id="manualMemo" maxlength="60" placeholder="例：数学の二次関数"></div><button class="record-submit" type="submit">記録を追加する</button></form></section></div>';

mount.insertAdjacentHTML('beforeend',"<section class=\"tools-panel garden-panel\"><div class=\"tools-kicker\">LITTLE GARDEN</div><div class=\"garden-hero\"><div><div class=\"tools-title\">小さな植物園</div><p class=\"tools-sub\">自習・塾・その他の勉強記録を使って、好きな植物を育てよう。</p></div><span class=\"garden-count\" id=\"gardenBloomCount\">0 回開花</span></div><div id=\"gardenCurrent\"></div><div class=\"garden-seeds\" id=\"gardenSeeds\"></div><div class=\"chart-title\" style=\"margin-top:18px\">集めた花のカード</div><div class=\"garden-collection\" id=\"gardenCollection\"></div><p class=\"record-note\">植物が咲いたら次に育てる植物を選ぶ画面が表示されます。選ぶまでは成長が止まり、選んだ植物は0から育ちます。植物の変更もいつでもできます。</p></section>");

/* Four separate app screens */
const tabNav=document.createElement('nav');tabNav.className='study-tabs';tabNav.setAttribute('aria-label','メインメニュー');
const tabDefs=[['timer','タイマー','◷'],['records','勉強記録','▥'],['settings','サイクル設定','⚙'],['garden','植物園・カード','✿'],['story','ストーリー','▤']];
tabNav.innerHTML=tabDefs.map(([id,label,icon],n)=>'<button type="button" class="study-tab '+(n===0?'active':'')+'" data-screen="'+id+'"><span>'+icon+'</span><small>'+label+'</small></button>').join('');
const pages=document.createElement('div');pages.className='study-screens';
const pageMap={};tabDefs.forEach(([id])=>{const el=document.createElement('section');el.className='study-screen';el.dataset.page=id;el.hidden=id!=='timer';pages.appendChild(el);pageMap[id]=el;});
mount.parentNode.insertBefore(tabNav,mount);mount.appendChild(pages);
const timerPanel=document.querySelector('.timer-panel');if(timerPanel)pageMap.timer.appendChild(timerPanel);
const toolPanels=Array.from(mount.querySelectorAll('.tools-wrap > .tools-panel'));
const settingsPanel=toolPanels[0],recordsPanel=toolPanels[1],gardenPanel=mount.querySelector('.garden-panel'),storyPanel=document.querySelector('.story-panel');
if(settingsPanel)pageMap.settings.appendChild(settingsPanel);if(recordsPanel)pageMap.records.appendChild(recordsPanel);if(toolPanels[2])pageMap.records.appendChild(toolPanels[2]);if(gardenPanel)pageMap.garden.appendChild(gardenPanel);if(storyPanel)pageMap.story.appendChild(storyPanel);
const emptyToolsWrap=mount.querySelector('.tools-wrap');if(emptyToolsWrap&&!emptyToolsWrap.children.length)emptyToolsWrap.remove();
const syncPanel=document.querySelector('.sync-panel');if(syncPanel)pageMap.settings.appendChild(syncPanel);
const subjectRow=settingsPanel&&settingsPanel.querySelector('.subject-row');if(subjectRow&&timerPanel){const actions=timerPanel.querySelector('.actions');if(actions)actions.insertAdjacentElement('afterend',subjectRow);}
function showScreen(id){Object.entries(pageMap).forEach(([key,el])=>{el.hidden=key!==id;});tabNav.querySelectorAll('[data-screen]').forEach(b=>b.classList.toggle('active',b.dataset.screen===id));}
tabNav.addEventListener('click',e=>{const b=e.target.closest('[data-screen]');if(b)showScreen(b.dataset.screen);});
const tabStyle=document.createElement('style');tabStyle.textContent='.study-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:0 0 13px;padding:6px;background:#eee9e2;border-radius:15px;position:sticky;top:5px;z-index:20}.study-tab{border:0;border-radius:11px;background:transparent;color:var(--muted);padding:9px 3px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0}.study-tab>span{font-size:18px;line-height:1}.study-tab small{font-size:9px;white-space:nowrap}.study-tab.active{background:#fffdfa;color:var(--ink);box-shadow:0 2px 8px #0000000d}.study-screen[hidden]{display:none!important}.study-screen>.tools-panel,.study-screen>.timer-panel{margin-bottom:0}.study-screen>.tools-panel+.tools-panel{margin-top:12px}.cycle-editor{margin-top:14px;padding:13px;border:1px solid var(--line);border-radius:14px;background:#fffdfa}.cycle-editor-title{font-size:11px;font-weight:700;margin-bottom:9px}.cycle-editor select,.cycle-editor input{width:100%;min-width:0;border:1px solid var(--line);border-radius:9px;padding:9px;background:white;color:var(--ink);font:12px sans-serif}.cycle-editor-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}.cycle-editor label{display:block;font-size:9px;color:var(--muted);margin-bottom:4px}.cycle-add{width:100%;margin-top:10px;border:0;border-radius:10px;background:#718779;color:white;padding:11px;font-size:11px;font-weight:700}.cycle-hint{font-size:9px;color:var(--muted);line-height:1.6;margin-top:7px}@media(max-width:390px){.study-tabs{gap:2px;padding:4px}.study-tab{padding:8px 1px 7px}.study-tab small{font-size:8px}}';document.head.appendChild(tabStyle);

const $=id=>document.getElementById(id);
const localDate=(date=new Date())=>{const d=new Date(date.getTime()-date.getTimezoneOffset()*60000);return d.toISOString().slice(0,10);};
const dateFromKey=key=>new Date(key+'T12:00:00');
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let records=[];
try{const data=JSON.parse(localStorage.getItem(KEY)||'[]');records=Array.isArray(data)?data.filter(x=>x&&x.id&&x.date&&Number(x.seconds)>0):[];}catch(_){}
let currentTab='all';
const saveRecords=()=>localStorage.setItem(KEY,JSON.stringify(records));
const fmt=seconds=>{const mins=Math.floor(seconds/60),h=Math.floor(mins/60),m=mins%60;return h?(h+'時間'+(m?m+'分':'')):m+'分';};
const addRecord=r=>{records.push(r);records.sort((a,b)=>(b.date+String(b.createdAt||'')).localeCompare(a.date+String(a.createdAt||'')));saveRecords();renderRecords();};
const dayTotal=date=>records.filter(r=>r.date===date).reduce((s,r)=>s+r.seconds,0);
const weekDates=()=>Array.from({length:7},(_,i)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(6-i));return localDate(d);});
$('manualDate').value=localDate();
function renderRecords(){
 const now=new Date();now.setHours(12,0,0,0);const today=localDate(now),weekStart=new Date(now);weekStart.setDate(now.getDate()-6);
 const month=today.slice(0,7),week=records.filter(r=>dateFromKey(r.date)>=weekStart&&dateFromKey(r.date)<=now).reduce((s,r)=>s+r.seconds,0);
 $('sumToday').textContent=fmt(dayTotal(today));$('sumWeek').textContent=fmt(week);
 $('sumMonth').textContent=fmt(records.filter(r=>r.date.startsWith(month)).reduce((s,r)=>s+r.seconds,0));
 const days=weekDates(),vals=days.map(date=>({date,self:records.filter(r=>r.date===date&&r.type==='self').reduce((s,r)=>s+r.seconds,0),cram:records.filter(r=>r.date===date&&r.type==='cram').reduce((s,r)=>s+r.seconds,0),other:records.filter(r=>r.date===date&&r.type==='other').reduce((s,r)=>s+r.seconds,0)}));
 const max=Math.max(3600,...vals.map(v=>v.self+v.cram+v.other));
 $('weekChart').innerHTML=vals.map(v=>{const total=v.self+v.cram+v.other,h=total/max*105,oh=total?v.other/total*h:0,ch=total?v.cram/total*h:0,sh=total?v.self/total*h:0,label=['日','月','火','水','木','金','土'][dateFromKey(v.date).getDay()];return '<div class="week-col"><span class="week-value">'+(total?Math.round(total/3600*10)/10+'h':'')+'</span><div class="week-track" title="'+v.date+'：'+fmt(total)+'"><i class="week-segment" style="height:'+oh+'px;background:#c9b7a4"></i><i class="week-segment" style="height:'+ch+'px;background:#718779"></i><i class="week-segment" style="height:'+sh+'px;background:#b66d62"></i></div><span class="week-day">'+label+'</span></div>';}).join('');
 const sums={self:0,cram:0,other:0};records.forEach(r=>{if(sums[r.type]!==undefined)sums[r.type]+=r.seconds;});
 const total=sums.self+sums.cram+sums.other,p1=total?sums.self/total*360:0,p2=total?p1+sums.cram/total*360:0;
 $('categoryDonut').style.background=total?'conic-gradient(#b66d62 0deg '+p1+'deg,#718779 '+p1+'deg '+p2+'deg,#c9b7a4 '+p2+'deg 360deg)':'conic-gradient(#eee8e0 0deg 360deg)';
 $('donutTotal').innerHTML=fmt(total)+'<small>合計</small>';
 $('categoryBreakdown').innerHTML=[['自習',sums.self,'#b66d62'],['塾',sums.cram,'#718779'],['その他',sums.other,'#c9b7a4']].map(x=>'<div class="break-row"><span><i class="legend-dot" style="display:inline-block;background:'+x[2]+';margin-right:5px"></i>'+x[0]+'</span><strong>'+fmt(x[1])+'</strong></div>').join('');
 const subjects={};records.forEach(r=>{const k=(r.subject||'').trim()||'教科未設定';subjects[k]=(subjects[k]||0)+r.seconds;});
 const sorted=Object.entries(subjects).sort((a,b)=>b[1]-a[1]).slice(0,6),maxSubject=Math.max(1,...sorted.map(x=>x[1]));
 $('subjectChart').innerHTML=sorted.length?sorted.map(x=>'<div class="subject-line"><span>'+escapeHtml(x[0])+'</span><div class="subject-track"><div class="subject-fill" style="width:'+(x[1]/maxSubject*100)+'%"></div></div><span class="subject-time">'+fmt(x[1])+'</span></div>').join(''):'<div class="empty-records">記録が増えると教科別グラフが表示されます。</div>';
 const heatDates=Array.from({length:30},(_,i)=>{const d=new Date(now);d.setDate(now.getDate()-(29-i));return localDate(d);}),heatMax=Math.max(1,...heatDates.map(dayTotal));
 $('heatmap').innerHTML=heatDates.map(date=>{const sec=dayTotal(date),level=sec===0?0:Math.min(4,Math.ceil(sec/heatMax*4));return '<div class="heat-cell '+(date===today?'today':'')+'" data-level="'+level+'" title="'+date+'：'+fmt(sec)+'"></div>';}).join('');
 const filtered=records.filter(r=>currentTab==='all'||(currentTab==='self'?r.type==='self':r.type!=='self')).slice(0,20);
 $('recordList').innerHTML=filtered.length?filtered.map(r=>{const label=r.type==='self'?'自習':r.type==='cram'?'塾':'その他',cls=r.type==='cram'?'cram':r.type==='other'?'other':'';return '<div class="record-item"><i class="record-mark '+cls+'"></i><div class="record-main"><strong>'+escapeHtml(label)+(r.subject?' · '+escapeHtml(r.subject):'')+'</strong><small>'+r.date+(r.memo?' ／ '+escapeHtml(r.memo):'')+'</small></div><span class="record-duration">'+fmt(r.seconds)+'</span><button class="record-delete" data-delete="'+escapeHtml(r.id)+'" aria-label="記録を削除">×</button></div>';}).join(''):'<div class="empty-records">まだ記録がありません。タイマーで勉強を終えると、ここに自動で追加されます。</div>';
}
$('manualRecordForm').addEventListener('submit',e=>{e.preventDefault();const minutes=Number($('manualMinutes').value),date=$('manualDate').value;if(!date||!Number.isFinite(minutes)||minutes<1||minutes>1440)return;addRecord({id:'manual-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),type:$('manualCategory').value,date,seconds:Math.round(minutes*60),subject:$('manualSubject').value.trim(),memo:$('manualMemo').value.trim(),createdAt:Date.now()});$('manualMinutes').value='';$('manualMemo').value='';$('manualSubject').value='';});
$('recordList').addEventListener('click',e=>{const b=e.target.closest('[data-delete]');if(!b)return;records=records.filter(r=>String(r.id)!==b.dataset.delete);saveRecords();renderRecords();});
document.querySelectorAll('[data-record-tab]').forEach(b=>b.addEventListener('click',()=>{currentTab=b.dataset.recordTab;document.querySelectorAll('[data-record-tab]').forEach(x=>x.classList.toggle('active',x===b));renderRecords();}));
window.addEventListener('studyroom:session-finished',e=>{const seconds=Math.max(0,Number(e.detail&&e.detail.seconds)||0);if(!seconds)return;addRecord({id:'self-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),type:'self',date:localDate(),seconds,subject:$('autoSubject').value.trim(),memo:'タイマー記録',createdAt:Date.now()});});

// Pomodoro cycles: user can keep multiple named focus/break presets.
let phase='focus',running=false,deadline=0,remaining=1500,rounds=0,ticker=null;
let settings={focus:25,short:5,long:15,rounds:4,name:'ポモドーロ',id:'cycle-default'};
let cycles=[];
try{
 const saved=JSON.parse(localStorage.getItem(POMO_KEY)||'null');
 if(saved&&Array.isArray(saved.cycles)&&saved.cycles.length){cycles=saved.cycles;settings=cycles.find(c=>c.id===saved.activeId)||cycles[0];}
 else if(saved&&saved.focus){settings={...settings,...saved};cycles=[{...settings,id:'cycle-default',name:'ポモドーロ'}];}
}catch(_){}
if(!cycles.length)cycles=[{...settings}];
let activeCycleId=settings.id||cycles[0].id;
const safe=(id,def,max)=>Math.max(1,Math.min(max,Math.floor(Number($(id).value)||def)));
function writeCycleFields(c){$('pomoCycleName').value=c.name||'マイサイクル';$('pomoFocus').value=c.focus;$('pomoBreak').value=c.short;$('pomoLong').value=c.long;$('pomoRounds').value=c.rounds||4;}
function refreshCycleSelect(){$('pomoCycleSelect').innerHTML=cycles.map(c=>'<option value="'+escapeHtml(c.id)+'">'+escapeHtml(c.name)+'</option>').join('');$('pomoCycleSelect').value=activeCycleId;}
function readCycleFields(id){return {id,name:$('pomoCycleName').value.trim()||'マイサイクル',focus:safe('pomoFocus',25,180),short:safe('pomoBreak',5,60),long:safe('pomoLong',15,90),rounds:safe('pomoRounds',4,12)};}
function persist(){
 const updated=readCycleFields(activeCycleId),idx=cycles.findIndex(c=>c.id===activeCycleId);
 if(idx>=0)cycles[idx]=updated;else cycles.push(updated);
 settings=updated;localStorage.setItem(POMO_KEY,JSON.stringify({cycles,activeId:activeCycleId}));
 refreshCycleSelect();
}
function loadCycle(id){const c=cycles.find(x=>x.id===id);if(!c)return;activeCycleId=id;settings=c;writeCycleFields(c);refreshCycleSelect();if(!running&&phase==='focus'){remaining=settings.focus*60;show();}}
writeCycleFields(settings);refreshCycleSelect();
$('pomoCycleSelect').addEventListener('change',()=>{const nextId=$('pomoCycleSelect').value;persist();loadCycle(nextId);});
$('pomoAddCycle').addEventListener('click',()=>{persist();const clone={...readCycleFields(activeCycleId),id:'cycle-'+Date.now(),name:$('pomoCycleName').value.trim()||'新しいサイクル'};cycles.push(clone);activeCycleId=clone.id;settings=clone;localStorage.setItem(POMO_KEY,JSON.stringify({cycles,activeId:activeCycleId}));writeCycleFields(clone);refreshCycleSelect();if(!running&&phase==='focus'){remaining=settings.focus*60;show();}});
const duration=()=>phase==='focus'?settings.focus*60:phase==='long'?settings.long*60:settings.short*60;
const show=()=>{$('pomoClock').textContent=String(Math.floor(Math.max(0,Math.ceil(remaining))/60)).padStart(2,'0')+':'+String(Math.max(0,Math.ceil(remaining))%60).padStart(2,'0');$('pomoPhase').textContent=phase==='focus'?'FOCUS / 集中':phase==='long'?'LONG BREAK / 長い休憩':'BREAK / 休憩';$('pomoRound').textContent=rounds+' / '+settings.rounds+' セット';$('pomoStart').textContent=running?'実行中':'開始・再開';};
const stopTicker=()=>{if(ticker)clearInterval(ticker);ticker=null;};
function startTicker(){stopTicker();deadline=Date.now()+remaining*1000;ticker=setInterval(()=>{remaining=Math.max(0,(deadline-Date.now())/1000);show();if(remaining<=0)completePhase();},250);}
function completePhase(){stopTicker();running=false;if(phase==='focus'){window.studyRoomTimer.pause();rounds++;phase=rounds>=settings.rounds?'long':'break';}else{if(phase==='long')rounds=0;phase='focus';window.studyRoomTimer.start();}remaining=duration();show();running=true;startTicker();}
$('pomoStart').addEventListener('click',()=>{if(running)return;persist();if(remaining<=0)remaining=duration();running=true;if(phase==='focus')window.studyRoomTimer.start();show();startTicker();});
$('pomoPause').addEventListener('click',()=>{if(!running)return;remaining=Math.max(0,(deadline-Date.now())/1000);running=false;stopTicker();if(phase==='focus')window.studyRoomTimer.pause();show();});
$('pomoStop').addEventListener('click',()=>{const wasFocus=phase==='focus'&&running;running=false;stopTicker();if(wasFocus)window.studyRoomTimer.pause();window.studyRoomTimer.finish();phase='focus';rounds=0;remaining=settings.focus*60;show();});
['pomoFocus','pomoBreak','pomoLong','pomoRounds','pomoCycleName'].forEach(id=>$(id).addEventListener('change',()=>{if(!running){persist();if(phase==='focus'){remaining=settings.focus*60;show();}}}));
remaining=settings.focus*60;show();renderRecords();

// Garden: all saved study records (self-study, cram school, and other) feed plant growth.
const GARDEN_KEY='studyRoomGarden_v2';
const PLANTS=[
{id:'clover',name:'シロツメクサ',emoji:'☘️',time:30,level:'とても簡単',card:'小さな幸運'},
{id:'dandelion',name:'タンポポ',emoji:'🌼',time:90,level:'とても簡単',card:'まっすぐな心'},
{id:'daisy',name:'デイジー',emoji:'🌼',time:180,level:'簡単',card:'無垢な願い'},
{id:'cosmos',name:'コスモス',emoji:'🌸',time:480,level:'普通',card:'調和のひかり'},
{id:'rose',name:'薔薇',emoji:'🌹',time:900,level:'普通',card:'愛情のしるし'},
{id:'hydrangea',name:'紫陽花',emoji:'🪻',time:1500,level:'難しい',card:'移ろう想い'},
{id:'orchid',name:'胡蝶蘭',emoji:'🌺',time:2400,level:'とても難しい',card:'気品と祝福'}
];
const defaultGarden={selected:'clover',lastRecordTotal:0,progress:{},blooms:{},awaitingChoice:false,pendingSeconds:0};
let gardenState={...defaultGarden,progress:{},blooms:{}};
try{const saved=JSON.parse(localStorage.getItem(GARDEN_KEY)||'null');if(saved&&typeof saved==='object'){gardenState={...defaultGarden,...saved,progress:{...(saved.progress||{})},blooms:{...(saved.blooms||{})}};}}catch(_){}
if(!PLANTS.some(p=>p.id===gardenState.selected))gardenState.selected=PLANTS[0].id;
const saveGarden=()=>localStorage.setItem(GARDEN_KEY,JSON.stringify(gardenState));
const plantById=id=>PLANTS.find(p=>p.id===id)||PLANTS[0];
const allRecordedSeconds=()=>records.reduce((sum,r)=>sum+Math.max(0,Number(r.seconds)||0),0);
function growWithSeconds(seconds){
 let remaining=Math.max(0,Number(seconds)||0),guard=0;
 while(remaining>0&&!gardenState.awaitingChoice&&guard++<10000){
  const plant=plantById(gardenState.selected),need=plant.time*60;
  const current=Math.max(0,Number(gardenState.progress[plant.id])||0);
  const add=Math.min(remaining,Math.max(0,need-current));
  gardenState.progress[plant.id]=current+add;remaining-=add;
  if(gardenState.progress[plant.id]>=need){
   gardenState.progress[plant.id]=0;
   gardenState.blooms[plant.id]=(Number(gardenState.blooms[plant.id])||0)+1;
   gardenState.awaitingChoice=true;
   gardenState.pendingSeconds=remaining;
  }
 }
 saveGarden();
}
function applyNewStudyTime(){
 const nowTotal=allRecordedSeconds();
 const delta=Math.max(0,nowTotal-(Number(gardenState.lastRecordTotal)||0));
 gardenState.lastRecordTotal=nowTotal;
 if(gardenState.awaitingChoice)gardenState.pendingSeconds=(Number(gardenState.pendingSeconds)||0)+delta;
 else growWithSeconds(delta);
 saveGarden();
}
function renderGarden(){
 const current=$('gardenCurrent');if(!current)return;
 const selected=plantById(gardenState.selected),progress=Math.max(0,Number(gardenState.progress[selected.id])||0),need=selected.time*60;
 const blooms=PLANTS.reduce((n,p)=>n+(Number(gardenState.blooms[p.id])||0),0);
 const collected=PLANTS.filter(p=>(Number(gardenState.blooms[p.id])||0)>0);
 $('gardenBloomCount').textContent=blooms+' 回開花';
 const choiceScreen=gardenState.awaitingChoice?'<div class="pomo-box garden-choice"><div class="garden-flower">✿</div><div style="text-align:center;font-size:16px;font-weight:700">花が咲いたよ！</div><p class="tools-sub" style="text-align:center;margin-top:6px">次に育てる植物はどれにする？選んだ植物は成長度0からスタートするよ。</p><div class="garden-choice-grid">'+PLANTS.map(p=>'<button type="button" class="garden-seed" data-next-plant="'+p.id+'"><span>'+p.emoji+'</span><strong>'+p.name+'</strong><small>'+p.level+' · '+fmt(p.time*60)+'で開花</small></button>').join('')+'</div></div>':'';
 const ratio=Math.min(1,progress/need);
 const stage=ratio<.08?'種':ratio<.28?'発芽':ratio<.52?'双葉':ratio<.76?'葉が増えた':ratio<.94?'つぼみ':'開花までもう少し';
 const leafCount=ratio<.08?0:ratio<.28?1:ratio<.52?2:ratio<.76?4:6;
 const stemTop=ratio<.08?155:ratio<.28?128:ratio<.52?103:ratio<.76?77:55;
 const leaves=Array.from({length:leafCount},(_,i)=>{const y=145-i*15,side=i%2===0?-1:1;return '<path d="M90 '+y+' Q'+(90+side*8)+' '+(y-22)+' '+(90+side*34)+' '+(y-19)+' Q'+(90+side*30)+' '+(y+1)+' 90 '+y+'Z" fill="'+(i%2?'#a8bd91':'#7f9f83')+'" stroke="#66866d" stroke-width="1.5"/>';}).join('');
 const bloom=ratio>=.94?'<g transform="translate(90 '+(stemTop-5)+')">'+Array.from({length:8},(_,i)=>'<ellipse cx="0" cy="-15" rx="7" ry="13" transform="rotate('+(i*45)+')" fill="'+(selected.id==='rose'?'#d58c9b':selected.id==='cosmos'?'#d9a4b6':selected.id==='hydrangea'?'#9d9bc9':'#f1d58d')+'" stroke="#b78c9b" stroke-width="1"/>').join('')+'<circle r="8" fill="#d6b56f" stroke="#b18c57" stroke-width="1.5"/></g>':ratio>=.76?'<ellipse cx="90" cy="'+(stemTop-6)+'" rx="8" ry="13" fill="#a8b98a" stroke="#718c78" stroke-width="2"/>':'';
 const seed=ratio<.28?'<ellipse cx="90" cy="164" rx="9" ry="12" fill="#b89a72" stroke="#8d785e" stroke-width="2"/>':'';
 const plantArt='<svg viewBox="0 0 180 205" role="img" aria-label="'+escapeHtml(selected.name)+'の成長段階：'+stage+'" style="width:100%;height:100%;max-height:230px;overflow:visible"><defs><linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9e8dc"/></linearGradient></defs><ellipse cx="90" cy="176" rx="61" ry="12" fill="#bca58c" opacity=".35"/><path d="M25 166 Q90 153 155 166 L150 179 Q90 191 30 179Z" fill="#b99578"/><path d="M90 168 Q90 '+(stemTop+25)+' 90 '+stemTop+'" fill="none" stroke="#66866d" stroke-width="5" stroke-linecap="round"/>'+leaves+bloom+seed+'<path d="M35 45l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z M143 90l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#c6a96e" opacity=".8"/><circle cx="120" cy="35" r="2.5" fill="#c6a96e"/><circle cx="57" cy="83" r="2" fill="#c6a96e"/></svg>';
 current.innerHTML=choiceScreen+'<div class="pomo-box garden-growth"><div class="garden-growth-heading"><span class="tools-kicker">GROWING DAY BY DAY</span><span class="garden-stage">'+stage+'</span></div><div class="garden-plant-art">'+plantArt+'</div><div style="text-align:center;font-size:15px;font-weight:700">育てている植物：'+escapeHtml(selected.name)+'</div><div class="garden-progress"><i style="width:'+Math.min(100,progress/need*100)+'%"></i></div><div class="garden-meta"><span>'+fmt(progress)+' / '+fmt(need)+'</span><span>あと '+fmt(need-progress)+'</span></div><p class="record-note" style="text-align:center;margin-top:12px">勉強記録の合計 '+fmt(allRecordedSeconds())+' を反映中（自習・塾・その他）</p></div>';
 $('gardenCurrent').querySelectorAll('[data-next-plant]').forEach(button=>button.addEventListener('click',()=>{
  gardenState.selected=button.dataset.nextPlant;
  gardenState.awaitingChoice=false;
  const pending=Number(gardenState.pendingSeconds)||0;
  gardenState.pendingSeconds=0;
  saveGarden();
  growWithSeconds(pending);
  renderGarden();
 }));
 $('gardenSeeds').innerHTML=PLANTS.map(p=>{
  const active=p.id===selected.id,sec=Math.max(0,Number(gardenState.progress[p.id])||0),count=Number(gardenState.blooms[p.id])||0;
  return '<button type="button" class="garden-seed '+(active?'active':'')+'" data-plant="'+p.id+'" '+(gardenState.awaitingChoice?'disabled':'')+'><span>'+p.emoji+'</span><strong>'+p.name+'</strong><small>'+(active?'育成中 · ':'')+fmt(sec)+' / '+fmt(p.time*60)+' · '+count+'回開花</small></button>';
 }).join('');
 $('gardenSeeds').querySelectorAll('[data-plant]').forEach(button=>button.addEventListener('click',()=>{if(gardenState.awaitingChoice)return;gardenState.selected=button.dataset.plant;saveGarden();renderGarden();}));
 const starter='<article class="arcana-card"><div class="arcana-frame"><div class="arcana-number">0　—　THE FOOL</div><div class="arcana-art"><svg viewBox="0 0 180 210" role="img" aria-label="土から芽吹く小さな種"><defs><linearGradient id="seedGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4a56e"/><stop offset="1" stop-color="#8e7894"/></linearGradient></defs><path d="M90 166 C90 135 89 108 91 78" fill="none" stroke="#718c78" stroke-width="5" stroke-linecap="round"/><path d="M91 112 C59 112 46 91 50 73 C72 71 91 86 91 112Z" fill="#91ad91" stroke="#718c78" stroke-width="2"/><path d="M91 95 C91 65 113 48 137 53 C139 78 120 96 91 95Z" fill="#b1c6a4" stroke="#718c78" stroke-width="2"/><path d="M48 168 Q90 151 132 168" fill="none" stroke="#b18f70" stroke-width="3" stroke-linecap="round"/><path d="M59 174 Q90 163 121 174" fill="none" stroke="#c4a56e" stroke-width="1.5"/><ellipse cx="90" cy="153" rx="10" ry="14" fill="url(#seedGold)" transform="rotate(28 90 153)"/><path d="M90 164 Q82 178 73 184 M91 164 Q101 177 110 183" fill="none" stroke="#718c78" stroke-width="2" stroke-linecap="round"/><path d="M30 52 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4Z M146 117 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill="#c4a56e"/><circle cx="90" cy="35" r="3" fill="#c4a56e"/><circle cx="42" cy="125" r="2" fill="#c4a56e"/><circle cx="140" cy="35" r="2" fill="#c4a56e"/></svg></div><div><div class="arcana-title">はじまりの種</div><div class="arcana-subtitle">THE SEED</div><div class="arcana-caption">まだ何者でもない。だから、何にでもなれる。</div></div></div></article>';
 $('gardenCollection').innerHTML=starter+collected.map(p=>'<div class="garden-card"><span>'+p.emoji+'</span><strong>'+p.name+'</strong><small>'+p.card+' · '+(Number(gardenState.blooms[p.id])||0)+'回</small></div>').join('');
}
applyNewStudyTime();
let gardenShownTotal=allRecordedSeconds();
setInterval(()=>{const total=allRecordedSeconds();if(total!==gardenShownTotal){gardenShownTotal=total;applyNewStudyTime();renderGarden();}},1000);
renderGarden();
})();