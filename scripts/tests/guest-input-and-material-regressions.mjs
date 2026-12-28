import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../../app.html', import.meta.url), 'utf8');
function source(name){
  const start = html.search(new RegExp(`(?:async )?function ${name}\\(`));
  assert.notEqual(start, -1, `Missing function ${name}`);
  const firstLine = html.slice(start,html.indexOf('\n',start));
  if(firstLine.trimEnd().endsWith('}')) return firstLine;
  const end = html.indexOf('\n}\n', start);
  assert.notEqual(end, -1);
  return html.slice(start, end + 3);
}
function context(functions, values = {}){
  const inputs = new Map();
  const alerts = [];
  const box = vm.createContext({
    document: {getElementById: id => inputs.get(id)},
    alert: message => alerts.push(message), ...values,
  });
  vm.runInContext(functions.map(source).join('\n'), box);
  const input = (id, value, extra = {}) => {
    const field = {value:String(value), validity:{badInput:false}, ...extra};
    inputs.set(id, field);
    return field;
  };
  return {box, inputs, input, alerts};
}

const duration = context(['readStudyDuration']);
for(const [h,m] of [[-1,61],[0,60],[24,0],[0,1.5],[0,0],['',''],['Infinity',1]]){
  duration.input('h',h); duration.input('m',m);
  assert.equal(duration.box.readStudyDuration('h','m'),null,`${h}h ${m}m must not save`);
}
for(const [h,m,total] of [[0,1,1],[1,30,90],[23,59,1439],['',5,5]]){
  duration.input('h',h); duration.input('m',m);
  assert.equal(duration.box.readStudyDuration('h','m').total,total);
}

let scoreWrites = 0;
const score = context(['addScoreRecord'],{
  EXAM_PRESETS:{custom:{subjects:[]}}, currentScoreTemplate:'custom', scoreRecords:[],
  allSelectedSubjects:()=>[{key:'s',name:'商業簿記',maxH:100}], selectedJobIds:[],
  MULTIPHASE_EXAMS:{}, saveScores:async()=>{scoreWrites++;},renderScoreTab:()=>{},updateScoreTotal:()=>{},
});
score.input('scoreExamName','テスト');score.input('scoreExamDate','2026-10-31');
score.input('scorePostToTl','',{checked:false});
for(const [points,max] of [[150,100],[-1,100],[1,0],[1,''],[1,-100]]){
  score.input('sscore_s',points);score.input('smax_s',max);
  await score.box.addScoreRecord();
  assert.equal(score.box.scoreRecords.length,0);
  assert.equal(scoreWrites,0);
  assert.equal(score.inputs.get('sscore_s').value,String(points),'Rejected input must be retained');
}
for(const [points,max] of [[0,100],[100,100],[150,200]]){
  score.input('scoreExamName','テスト');score.input('sscore_s',points);score.input('smax_s',max);
  await score.box.addScoreRecord();
  assert.equal(score.box.scoreRecords.at(-1).scores.s.score,points);
  assert.equal(score.box.scoreRecords.at(-1).scores.s.max,max);
}
assert.equal(scoreWrites,3);
score.box.EXAM_PRESETS.toeic={subjects:[{key:'s',name:'Listening',max:495}],detail:[{key:'p1',name:'Part1',max:6,section:'L'}]};
score.box.currentScoreTemplate='toeic';score.input('toeicDetailMode','',{checked:true});
for(const points of [-1,7,1.5]){
  score.input('scoreExamName','TOEICテスト');score.input('sscore_s',300);score.input('smax_s',495);score.input('sscore_p1',points);
  await score.box.addScoreRecord();assert.equal(scoreWrites,3);
}
score.input('sscore_p1',6);await score.box.addScoreRecord();assert.equal(scoreWrites,4);

const scoreLimits = context(['updateScoreTotal'],{
  EXAM_PRESETS:{custom:{subjects:[]}},currentScoreTemplate:'custom',
  allSelectedSubjects:()=>[{key:'s',maxH:100}],
});
const pointField=scoreLimits.input('sscore_s',150,{max:'100',removeAttribute(name){delete this[name];}});
const maxField=scoreLimits.input('smax_s',200);
scoreLimits.inputs.set('scoreTotalVal',{});
scoreLimits.box.updateScoreTotal();
assert.equal(pointField.max,'200','A custom maximum must update the native score limit');
assert.equal(scoreLimits.inputs.get('scoreTotalVal').textContent,'150 / 200');
maxField.value='80';scoreLimits.box.updateScoreTotal();
assert.equal(pointField.max,'80','Lowering the maximum must update the native limit too');
assert.equal(pointField.value,'150','Changing a limit must not silently rewrite the entered score');
for(const invalid of ['', '0', '-1']){
  maxField.value=invalid;scoreLimits.box.updateScoreTotal();
  assert.equal(pointField.max,undefined,'An invalid maximum must not leave a stale native limit');
  assert.equal(pointField.value,'150');
}

let studyWrites = 0;
const subjects = [{key:'s',name:'商業簿記'}];
const study = context(['readStudyDuration','addQuest','toFiniteNumber','sAmount','fmtSecs','renderQuickMaterialSelect','renderMobileQuestMaterials','getMaterialRank'],{
  char:{lastLoginDate:'2026-10-31',totalEXP:0},sessions:[],currentType:'study',
  timerStartedAt:null,currentUser:null,levelStudyMins:()=>0,computeLevel:()=>1,
  getTodayStr:()=> '2026-10-31',getReportSubjects:()=>subjects,allSelectedSubjects:()=>subjects,
  saveAll:async()=>{studyWrites++;},renderAll:()=>{},getTodayGoalMinsFor:()=>0,
  recoverHp:()=>{},autoPostToTimeline:()=>{},showSessionShareBanner:()=>{},checkWeeklyGoalMilestones:async()=>{},
  window:{innerWidth:1280},loadMaterials:()=>{},
  materials:[{id:'material-test',name:'教材テスト',subjectKey:'s'}],
  escHtml:value=>value,getTodayMins:()=>0,getThisWeekGoalHours:()=>0,CAT_COLORS:['#3498db'],
});
study.inputs.set('quickMaterialSelect',{style:{}});
study.inputs.set('quickMaterialList',{innerHTML:''});
study.inputs.set('mobileQuestMatList',{innerHTML:''});
const oldStudyRecord={date:'2026-10-31',subject:'s',type:'study',amount:1,amountSecs:71,material_id:'material-test'};
study.box.sessions.push(oldStudyRecord);
for(const [id,value] of Object.entries({questSubject:'s',questNote:'教材テスト',questDate:'2026-10-31',questAmountHour:-1,questAmountMin:61,timerMaterial:'material-test'})) study.input(id,value);
study.box.renderQuickMaterialSelect();
assert.match(study.inputs.get('quickMaterialList').innerHTML,/⏱1分11秒/);
assert.equal(await study.box.addQuest(),false);assert.equal(studyWrites,0);
assert.match(study.inputs.get('quickMaterialList').innerHTML,/⏱1分11秒/,'Rejected input must not change material totals');
study.input('questAmountHour',0);study.input('questAmountMin',2);
assert.equal(await study.box.addQuest(),true);assert.equal(studyWrites,1);
assert.equal(study.box.sessions[1].material_id,'material-test');
assert.equal(study.box.sessions[1].amount,2);
assert.match(study.inputs.get('quickMaterialList').innerHTML,/⏱3分11秒/,'Manual save must refresh the PC material card without reloading');
study.box.window.innerWidth=390;
study.box.renderMobileQuestMaterials();
assert.match(study.inputs.get('mobileQuestMatList').innerHTML,/⏱ 3分11秒/);
study.input('questAmountMin',1);
assert.equal(await study.box.addQuest(),true);assert.equal(studyWrites,2);
assert.match(study.inputs.get('mobileQuestMatList').innerHTML,/⏱ 4分11秒/,'Manual save must refresh the mobile material card too');
assert.equal(study.box.sessions.length,3,'Each valid save adds exactly one record');
assert.equal(study.box.sessions[0],oldStudyRecord,'Existing second-precision record must be retained');

// The TODAY strip sums the EXP saved in today's quest log, separately from minutes.
const todayStrip = context(['toFiniteNumber','sAmount','isStudyType','getTodayMins','renderMobileQuestMaterials'],{
  window:{innerWidth:390}, loadMaterials:()=>{}, materials:[],
  getTodayStr:()=> '2026-11-20', getThisWeekGoalHours:()=>0, sessions:[
    {date:'2026-11-20', type:'study', amount:1, amountSecs:63, exp:2},
    {date:'2026-11-19', type:'study', amount:10, exp:10},
  ],
});
for(const id of ['mobileQuestMatList','questTodayStrip','questTodayMinsDisp','questTodayExpDisp']){
  todayStrip.inputs.set(id,{style:{}});
}
todayStrip.box.renderMobileQuestMaterials();
assert.equal(todayStrip.inputs.get('questTodayMinsDisp').textContent,'1m');
assert.equal(todayStrip.inputs.get('questTodayExpDisp').textContent,'+2 EXP');
todayStrip.box.sessions.push({date:'2026-11-20',type:'study',amount:1,exp:1});
todayStrip.box.renderMobileQuestMaterials();
assert.equal(todayStrip.inputs.get('questTodayMinsDisp').textContent,'2m');
assert.equal(todayStrip.inputs.get('questTodayExpDisp').textContent,'+3 EXP');
todayStrip.box.sessions.push(
  {date:'2026-11-20',type:'exam',amount:10,exp:'4'},
  {date:'2026-11-20',type:'study',amount:5,exp:0},
  {date:'2026-11-20',type:'study',amount:5},
  {date:'2026-11-20',type:'study',amount:5,importPast:true,exp:99},
);
todayStrip.box.renderMobileQuestMaterials();
assert.equal(todayStrip.inputs.get('questTodayExpDisp').textContent,'+7 EXP');

const material = context(['toFiniteNumber','sAmount','fmtSecs','renderMaterials'],{
  loadMaterials:()=>{},materials:[{id:'a',name:'教材A',subjectKey:'s'}],
  sessions:[{material_id:'a',type:'study',amount:1,amountSecs:71},{material_id:'a',type:'study',amount:2},{material_id:'b',type:'study',amount:99}],
  allSelectedSubjects:()=>subjects,escHtml:value=>value,
});
material.inputs.set('materialCategoryList',{innerHTML:''});material.box.renderMaterials();
assert.match(material.inputs.get('materialCategoryList').innerHTML,/⏱ 3分11秒/);

class QuestStatsDate extends Date {
  constructor(...args){super(...(args.length?args:['2026-11-09T00:00:00Z']));}
}
const questStats = context(['toFiniteNumber','sAmount','studyMins','toLocalDateStr','renderQuestLogStats'],{
  Date:QuestStatsDate,getTodayStr:()=> '2026-11-09',
  sessions:[
    {date:'2026-11-09',type:'study',amount:0,amountSecs:37},
    ...[21,10,57,41].map(amountSecs=>({date:'2026-11-06',type:'study',amount:0,amountSecs})),
    {date:'2026-11-01',type:'calc',amount:999},
    {date:'2026-10-30',type:'exam',amount:120},
  ],
});
for(const id of ['qlToday','qlWeek','qlMonth','qlTotal']) questStats.inputs.set(id,{});
questStats.box.renderQuestLogStats();
assert.equal(questStats.inputs.get('qlToday').textContent,'1分','37 seconds rounds to one minute');
assert.equal(questStats.inputs.get('qlWeek').textContent,'1分','Previous week must not enter this Monday total');
assert.equal(questStats.inputs.get('qlMonth').textContent,'3分','Sum 166 seconds before rounding, not each legacy amount');
assert.equal(questStats.inputs.get('qlTotal').textContent,'2h','Existing whole-hour total stays compatible');
questStats.box.sessions.push({date:'2026-11-09',type:'exam',amount:2});
questStats.box.renderQuestLogStats();
assert.equal(questStats.inputs.get('qlToday').textContent,'3分','Legacy minute records remain included');
assert.equal(questStats.inputs.get('qlMonth').textContent,'5分');

for(const [done,goal,expected] of [[3,1,'残り: 0h57m'],[60,2,'残り: 1h'],[59.6,2,'達成済み: 1h'],[120,1,'✅ 達成！']]){
  const weekly = context(['renderWeeklyGoal'],{
    getWeekStart:()=> '2026-10-26',getWeekSunday:()=> '2026-11-01',isThisWeekGoalSet:()=>true,
    getThisWeekGoalHours:()=>goal,getWeekDailyMins:()=>[{mins:done}],renderWeekDailyBars:()=>{},
    weeklyGoalData:{},WG_MILESTONES:[],
  });
  weekly.inputs.set('wgLockedSub',{innerHTML:''});weekly.box.renderWeeklyGoal();
  assert.ok(weekly.inputs.get('wgLockedSub').innerHTML.includes(expected));
  assert.doesNotMatch(weekly.inputs.get('wgLockedSub').innerHTML,/h60m/);
}
const stopwatch = context(['syncMrecButtons'],{timerRunning:true,timerSeconds:0});
stopwatch.inputs.set('mrecStartSW',{});
stopwatch.inputs.set('mrecStopSW',{style:{}});
stopwatch.box.syncMrecButtons();
assert.equal(stopwatch.inputs.get('mrecStopSW').style.display,'','End button must be visible when starting at zero seconds');
stopwatch.box.timerRunning=false;stopwatch.box.timerSeconds=15;stopwatch.box.syncMrecButtons();
assert.equal(stopwatch.inputs.get('mrecStopSW').style.display,'','Paused sessions remain saveable');
stopwatch.box.timerSeconds=0;stopwatch.box.syncMrecButtons();
assert.equal(stopwatch.inputs.get('mrecStopSW').style.display,'none','Empty idle session has no end button');
class MidnightDate extends Date {
  constructor(...args){super(...(args.length?args:['2026-10-30T16:15:00Z']));}
}
const calendar = context(['toLocalDateStr','getTodayStr','initMrecUI'],{
  Date:MidnightDate,materials:[],timerRunning:false,timerSeconds:0,
  switchMrecTab:()=>{},updateMrecDisplay:()=>{},syncMrecButtons:()=>{},
});
calendar.inputs.set('mrecDate',{value:''});calendar.box.initMrecUI();
const localToday = new MidnightDate().getFullYear()+'-'+String(new MidnightDate().getMonth()+1).padStart(2,'0')+'-'+String(new MidnightDate().getDate()).padStart(2,'0');
assert.equal(calendar.inputs.get('mrecDate').value,localToday);
if(process.env.TZ==='Asia/Tokyo') assert.equal(localToday,'2026-10-31');

// Returning to the record screen at phone width must reopen the same stopwatch draft.
const phoneTimer = context(['switchTab','initMrecUI','switchMrecTab'], {
  window:{innerWidth:390}, timerRunning:true, timerSeconds:25, currentMrecTab:'manual',
  materials:[{id:'book', name:'教材A'}], allSelectedSubjects:()=>[],
  renderQuestLogStats:()=>{}, renderSessions:()=>{}, renderDeclCard:()=>{}, renderDuelCard:()=>{},
  checkNoMaterialBanner:()=>{}, renderTimerExamMini:()=>{}, unsubscribeTlRealtime:()=>{},
  updateMrecDisplay:()=>{}, syncMrecButtons:()=>{}, saveBgTimerState:()=>{},
});
phoneTimer.box.document.querySelectorAll=()=>[];
phoneTimer.input('timerMaterial','book');
phoneTimer.input('timerNote','PCで記入したメモ');
phoneTimer.input('mrecNoteSW','古い入力');
phoneTimer.inputs.set('mrecMatName',{});
function editStopwatchNote(id,value){
  const element=phoneTimer.inputs.get(id);
  element.value=value;
  const tag=html.match(new RegExp('<(?:input|textarea) [^>]*id="' + id + '"[^>]*>'))[0];
  const handler=tag.match(/oninput="([^"]+)"/)[1];
  vm.runInContext('(function(){' + handler + '})',phoneTimer.box).call(element);
}
for(const running of [true,false]){
  phoneTimer.box.timerRunning=running;
  phoneTimer.box.switchTab('quest');
  assert.equal(phoneTimer.box.currentMrecTab,'stopwatch');
  assert.equal(phoneTimer.inputs.get('mrecMatName').textContent,'教材A');
  assert.equal(phoneTimer.inputs.get('mrecNoteSW').value,'PCで記入したメモ');
}
editStopwatchNote('mrecNoteSW','スマホの変更');
assert.equal(phoneTimer.inputs.get('timerNote').value,'スマホの変更');
editStopwatchNote('mrecNoteSW','');
assert.equal(phoneTimer.inputs.get('timerNote').value,'');
editStopwatchNote('timerNote','PCからの変更');
assert.equal(phoneTimer.inputs.get('mrecNoteSW').value,'PCからの変更');
phoneTimer.inputs.get('timerMaterial').value='';
phoneTimer.box.switchTab('quest');
assert.equal(phoneTimer.inputs.get('mrecMatName').textContent,'教材未選択');

const recoveryMath = context(['getRecoveredTimerSeconds']);
assert.equal(recoveryMath.box.getRecoveredTimerSeconds({seconds:25,running:false,savedAt:1000},61000),25);
assert.equal(recoveryMath.box.getRecoveredTimerSeconds({seconds:25,running:true,savedAt:1000},11000),35);
assert.equal(recoveryMath.box.getRecoveredTimerSeconds({seconds:25,savedAt:1000},11000),35,'Legacy snapshots remain readable');
assert.equal(recoveryMath.box.getRecoveredTimerSeconds({seconds:25,running:true,savedAt:2000},1000),25);
assert.equal(recoveryMath.box.getRecoveredTimerSeconds({seconds:-1},1000),null);
assert.equal(recoveryMath.box.getRecoveredTimerSeconds(null,1000),null);
let recoveryNow=200000;
class RecoveryDate extends Date {static now(){return recoveryNow;}}
let storedTimer=JSON.stringify({seconds:25,running:false,savedAt:100000,startedAt:'2026-10-31T00:01:00Z',materialId:'a',subject:'s',note:'復元するメモ'});
const recovery = context(['toFiniteNumber','fmtSecs','getRecoveredTimerSeconds','saveBgTimerState','checkBgTimerRecovery','sessionExpLabel'],{
  Date:RecoveryDate,BG_TIMER_KEY:'timer',timerSeconds:0,timerRunning:false,timerStartedAt:null,
  timerGoalMins:0,bgTimerStartEpoch:null,bgTimerSecsAtHide:0,confirm:()=>true,
  updateTimerMaterial:()=>{},updateTimerDisplay:()=>{},syncMrecButtons:()=>{},
  localStorage:{getItem:()=>storedTimer,setItem:(_key,value)=>{storedTimer=value;},removeItem:()=>{storedTimer=null;}},
});
recovery.input('timerMaterial','');recovery.input('timerSubject','');recovery.input('timerNote','');
recovery.inputs.set('timerStartBtn',{classList:{remove:()=>{}},style:{}});
recovery.inputs.set('timerStopBtn',{style:{display:'none'}});
recovery.box.checkBgTimerRecovery();
assert.equal(recovery.box.timerSeconds,25,'Sub-minute progress must be recoverable');
assert.equal(recovery.inputs.get('timerStopBtn').style.display,'');
assert.equal(recovery.inputs.get('timerStartBtn').textContent,'▶ 再開');
assert.equal(recovery.inputs.get('timerMaterial').value,'a');
assert.equal(recovery.inputs.get('timerNote').value,'復元するメモ');
assert.equal(recovery.box.timerStartedAt,'2026-10-31T00:01:00Z');
assert.equal(JSON.parse(storedTimer).running,false);
recoveryNow+=900000;recovery.box.timerSeconds=0;recovery.box.checkBgTimerRecovery();
assert.equal(recovery.box.timerSeconds,25,'A second reload must not count paused time');
assert.equal(recovery.box.sessionExpLabel({importPast:true}),'引き継ぎ');
assert.equal(recovery.box.sessionExpLabel({exp:4}),'+4 EXP');
assert.ok(!recovery.box.sessionExpLabel({}).includes('undefined'));
// Report views must agree with the saved second-precision and legacy records.
const reportTimezone = process.env.TZ;
process.env.TZ = 'Asia/Tokyo';
class ReportDate extends Date {
  constructor(...args){super(...(args.length?args:['2026-11-15T21:00:00Z']));}
}
const reportSessions = [
  {date:'2026-11-16',type:'study',subject:'s',amount:1,amountSecs:71,startedAt:'2026-11-16T00:00:00Z'},
  {date:'2026-11-16',type:'study',subject:'s',amount:0,amountSecs:47,startedAt:'2026-11-16T01:15:00Z'},
  {date:'2026-11-16',type:'exam',subject:'s',amount:2},
  {date:'2026-11-16',type:'study',subject:'s',amount:10,amountSecs:0,startedAt:'2026-11-16T03:00:00Z'},
  {date:'2026-11-16',type:'calc',subject:'s',amount:999},
];
const reportSnapshot = JSON.stringify(reportSessions);
function reportElement(){
  return {style:{},children:[],attributes:{},textContent:'',innerHTML:'',
    appendChild(child){this.children.push(child);},setAttribute(key,value){this.attributes[key]=value;}};
}
const reportElements = new Map();
const chartConfigs = [];
const reports = context(['toFiniteNumber','sAmount','fmtSecs','toLocalDateStr','renderHeatmap','renderMonthChart','renderTimeBlock',
  'getPeriodChartDays','getLast7DaysData','getWeekMinsForDate','renderWeekBar'],{
  Date:ReportDate,sessions:reportSessions,tbCurrentDate:null,window:{innerWidth:1280},
  rptSelectedDay:'2026-11-16',rptDayBySubject:true,getSubjectChartColor:()=> '#123456',
  document:{getElementById:id=>reportElements.get(id),createElement:reportElement},
  isStudyType:s=>s.type==='study'||s.type==='exam',
  getReportSubjects:()=>[{key:'s',name:'商業簿記',color:'#123456'}],
  tbColor:()=> '#123456',tbName:()=> '商業簿記',rptChartInstances:{},
  Chart:class {constructor(_canvas,config){chartConfigs.push(config);} destroy(){}},
});
for(const id of ['heatmapWrap','heatmapMonthSummary','heatmapTotalLabel','rptMonthChart','tbDateLabel','tbNoData','tbGrid','tbHourLabels','tbSubjectList','tbTotalTime','tbScrollWrap']) reportElements.set(id,reportElement());
reports.box.renderHeatmap();
assert.equal(reportElements.get('heatmapTotalLabel').textContent,'合計 3分58秒','Heatmap must sum seconds before formatting and retain legacy minutes');
const descendants = element => [element,...element.children.flatMap(descendants)];
assert.ok(descendants(reportElements.get('heatmapWrap')).some(el=>el.attributes['data-tip']==='11/16  3分58秒'),'Daily heatmap tooltip must use the same total');
reports.box.renderMonthChart();
const monthChart = chartConfigs.at(-1);
assert.equal(monthChart.data.labels.at(-1),'11月');
assert.ok(Math.abs(monthChart.data.datasets[0].data.at(-1)-238/3600)<1e-12,'Early JST morning must stay in November, without rounding away short sessions');
assert.equal(monthChart.options.plugins.tooltip.callbacks.label({raw:238/3600,dataset:{label:'商業簿記'}}),'商業簿記: 3分58秒');
reports.box.renderTimeBlock('2026-11-16');
assert.equal(reportElements.get('tbTotalTime').textContent,'3分58秒');
assert.match(reportElements.get('tbSubjectList').innerHTML,/3分58秒/);
const paintedCells = descendants(reportElements.get('tbGrid')).filter(el=>el.title);
assert.ok(paintedCells.some(el=>el.title.includes('10:15〜10:20')),'A 47-second record must occupy its five-minute display slot');
assert.ok(paintedCells.some(el=>el.title.includes('21:00〜21:05')&&el.title.includes('推定')),'Legacy records without a start time remain visible');
assert.ok(!paintedCells.some(el=>el.title.includes('12:00〜12:05')),'Explicit zero seconds must not use a stale minute value');
assert.equal(JSON.stringify(reportSessions),reportSnapshot,'Report rendering must not rewrite saved records');
// A nonzero bar and its total must survive threshold rounding in every period.
for(const id of ['rptWeekChart','rptChartEmpty','rptBarLegend']) reportElements.set(id,reportElement());
for(const seconds of [0,1,12,17,18,59,60,3661]){
  reports.box.sessions=[{date:'2026-11-16',type:'study',subject:'s',amount:0,amountSecs:seconds}];
  for(const period of ['day','week','month','year']){
    reports.box.rptPeriod=period;
    reports.box.renderWeekBar();
    const chart=chartConfigs.at(-1);
    const dataset=chart.data.datasets[0];
    assert.equal(reportElements.get('rptChartEmpty').style.display,period==='day'&&seconds===0?'flex':'none');
    assert.equal(Math.round(Math.max(...dataset.data)*3600),seconds);
    if(!seconds) continue;
    assert.equal(dataset.label,'商業簿記');
    const dataIndex=dataset.data.findIndex(value=>value>0);
    const tooltip=chart.options.plugins.tooltip.callbacks;
    assert.ok(tooltip.label({raw:dataset.data[dataIndex],dataset,dataIndex}).includes(reports.box.fmtSecs(seconds)));
    if(period!=='day') assert.equal(tooltip.footer([{dataIndex}]),'合計：'+reports.box.fmtSecs(seconds));
    assert.ok(chart.options.scales.y.max>=seconds/3600);
  }
}
reports.box.sessions=[{date:'2026-11-16',type:'study',subject:'s',amount:2}];
reports.box.rptPeriod='day';
reports.box.renderWeekBar();
assert.equal(Math.round(chartConfigs.at(-1).data.datasets[0].data[0]*3600),120,'Legacy minutes stay visible in the period bar');
console.log('PASS: period report bars and tooltips retain second-precision and legacy records');
if(reportTimezone===undefined) delete process.env.TZ; else process.env.TZ=reportTimezone;
console.log('PASS: duration and score validation, custom score native limits, material seconds, quest period totals with sub-minute and legacy records, weekly remaining time, mobile end button, local date, paused/sub-minute timer recovery, imported record labels, and second-precision heatmap/monthly chart/timeblocks');

// Exercise the site's real loader without contacting the external tag service.
const analytics = readFileSync(new URL('../../site-analytics.js', import.meta.url), 'utf8');
const testTab = new Map([['unrelated', 'keep']]);
const tabStorage = {
  setItem: (key, value) => testTab.set(key, value),
  getItem: key => testTab.get(key),
  removeItem: key => testTab.delete(key),
};
function checkAnalytics(url, enabled, storage = tabStorage){
  const tags = [];
  const scope = {
    location: new URL(url), URLSearchParams, sessionStorage: storage,
    document: {
      createElement: () => ({}),
      querySelector: () => tags[0],
      head: {appendChild: script => tags.push(script)},
    },
  };
  scope.window = scope;
  vm.runInNewContext(analytics, scope);
  vm.runInNewContext(analytics, scope);
  scope.gtag('event', 'login', {method: 'guest'});
  assert.equal(tags.length, enabled ? 1 : 0, url);
  const calls = (scope.dataLayer || []).map(args => args[0]);
  assert.deepEqual(Array.from(calls), enabled ? ['js', 'config', 'event'] : [], url);
}
const production = 'https://study-quest.net';
checkAnalytics('http://127.0.0.1:8080/app.html', false);
checkAnalytics('https://study-quest.net.invalid/', false);
checkAnalytics('http://study-quest.net/', false);
checkAnalytics(production + '/', true);
checkAnalytics(production + '/?sq_test=1', false);
checkAnalytics(production + '/app-guide.html', false);
checkAnalytics(production + '/app.html?sq_test=0', true);
checkAnalytics(production + '/boki2-kogyo.html', true);
assert.deepEqual([...testTab], [['unrelated', 'keep']]);
const deniedStorage = new Proxy({}, {get(){ throw new Error('Blocked storage'); }});
checkAnalytics(production + '/?sq_test=1', false, deniedStorage);
checkAnalytics(production + '/?sq_test=0', true, deniedStorage);

const widgets = readFileSync(new URL('../../article-widgets.js', import.meta.url), 'utf8');
const articleGA = widgets.slice(widgets.indexOf('let pendingGA;'), widgets.indexOf('function trackScrollDepth('));
for(const state of ['normal', 'test', 'offline']){
  const scripts = [];
  const scope = vm.createContext({
    location: new URL(production + '/search.html' + (state === 'test' ? '?sq_test=1' : '')),
    URLSearchParams, sessionStorage: tabStorage,
    document: {createElement: () => ({}), querySelector: () => null, head: {appendChild: el => scripts.push(el)}},
  });
  scope.window = scope;
  vm.runInContext(articleGA, scope);
  scope.injectGA();
  scope._gaEvent('search_results_open', {});
  assert.equal(scope.dataLayer, undefined);
  if(state === 'offline') scripts[0].onerror();
  else {
    vm.runInContext(analytics, scope);
    scripts[0].onload();
  }
  scope._gaEvent('cta_click', {});
  assert.deepEqual(Array.from(scope.dataLayer || [], args => args[0] === 'event' ? args[1] : args[0]),
    state === 'normal' ? ['js', 'config', 'search_results_open', 'cta_click'] : [], state);
  assert.equal(vm.runInContext('pendingGA', scope), null);
}
assert.match(html, /\.npc-guide\.hidden\{[^}]*visibility:\s*hidden/, 'Hidden guide must not intercept the return button');
assert.match(html, /body:has\(#newsModal\.show\) :is\(#npcGuide,\s*#wakabaMei\)\{[^}]*visibility:\s*hidden/,
  'Both floating guides must stay out of the open news dialog');

const entryEvents = [];
const guestEntry = context(['continueAsGuest', 'enterDashboard'], {
  char: {name:'動作確認用ゲスト'}, isGuest:false, localStorage:{setItem(){}},
  initDashboard(){}, showScreen(){},
  gtag: (type, event, details) => entryEvents.push([type, event, details.method]),
});
guestEntry.box.continueAsGuest();
guestEntry.box.continueAsGuest(true);
assert.deepEqual(entryEvents, [['event','login','guest'], ['event','session_restore','guest']]);
assert.doesNotMatch(source('initDashboard'), /['"](?:login|session_restore)['"]/);
assert.match(html, /savedGuest === '1'.*continueAsGuest\(true\)/);
console.log('PASS: production analytics, tab-only test switch, blocked storage and guest session events');

// The streak mission must keep the same goal when today's first record is saved.
const missionDay = '2027-01-01';
const missionStore = new Map();
const daily = context(['dmSeededRng','toLocalDateStr','generateDailyMissions','checkMissionDone',
  'isStudyType','getDmAwarded','setDmAwarded','renderDailyMissions',
  'exportData','importData','restoreDailyMissionAwards'], {
  getTodayStr:()=>missionDay, allSelectedSubjects:()=>[], char:{gold:3}, sessions:[],
  DM_AWARDED_KEY:'sq2_dm_awarded_', localStorage:{
    getItem:key=>missionStore.get(key), setItem:(key,value)=>missionStore.set(key,value)
  },
  escHtml:String, saveAll(){}, updateGoldDisplay(){}
});
const dailyCard = daily.input('dailyMissionCard','');
const streakMission = () => daily.box.generateDailyMissions(missionDay).find(m=>m.id==='streak');
for(const [lastLoginDate,streak,target] of [[null,0,1],['2026-12-29',5,1],['2026-12-31',5,6]]){
  Object.assign(daily.box.char,{lastLoginDate,streak});
  assert.equal(streakMission().target,target);
  assert.equal(daily.box.checkMissionDone(streakMission(),[]),false);
  daily.box.renderDailyMissions();
  assert.equal(daily.box.char.gold,3);
}
Object.assign(daily.box.char,{lastLoginDate:missionDay,streak:6});
assert.equal(streakMission().target,6);
daily.box.sessions.push({type:'study',date:'2026-12-31',amount:10});
daily.box.renderDailyMissions();
assert.equal(daily.box.char.gold,3);
const timedStudy = {type:'study',date:missionDay,amount:0,amountSecs:15};
daily.box.sessions.push(timedStudy);
daily.box.renderDailyMissions();
assert.match(dailyCard.innerHTML,/連続記録を6日にする/);
assert.equal(daily.box.char.gold,13);
daily.box.renderDailyMissions();
daily.box.sessions.pop();
daily.box.renderDailyMissions();
assert.equal(daily.box.checkMissionDone(streakMission(),[]),false);
daily.box.sessions.push(timedStudy);
daily.box.renderDailyMissions();
assert.equal(daily.box.char.gold,13);
assert.deepEqual(Array.from(daily.box.getDmAwarded(missionDay)),['streak']);
console.log('PASS: daily streak target, dated study and single reward across renders');

// Restore the same JSON into a browser without the original daily reward keys.
let backupBlob;
const fileInput = {click(){}};
daily.box.document.createElement = tag => tag==='input' ? fileInput : {click(){}};
daily.box.char.name = '動作確認用ゲスト';
Object.assign(daily.box, {
  Blob, URL:{createObjectURL(blob){backupBlob = blob; return 'blob:test';}},
  selectedJobIds:['job'], selectedSubjectKeys:['s'], bosses:[], examGoals:[],
  confirm:()=>true, initDashboard:daily.box.renderDailyMissions, showScreen(){}
});
async function loadBackup(data){
  daily.box.importData();
  await fileInput.onchange({target:{files:[new Blob([JSON.stringify(data)])]}});
  assert.match(daily.alerts.at(-1),/インポート完了/);
  assert.equal(daily.box.char.gold,data.char.gold);
  daily.box.renderDailyMissions();
  assert.equal(daily.box.char.gold,data.char.gold);
}
daily.box.setDmAwarded(missionDay,['streak','subj_previous']);
daily.box.exportData();
const backup = JSON.parse(await backupBlob.text());
assert.deepEqual(backup.dailyMissionAwards,{date:missionDay,ids:['streak','subj_previous']});
missionStore.clear();
await loadBackup(backup);
assert.deepEqual(Array.from(daily.box.getDmAwarded(missionDay)),['streak','subj_previous']);

const legacy = {...backup, exportedAt:new Date(2027,0,1,0,30).toISOString()};
delete legacy.dailyMissionAwards;
missionStore.clear();
await loadBackup({...legacy,dailyMissionAwards:{date:missionDay,ids:'invalid'}});
assert.deepEqual(Array.from(daily.box.getDmAwarded(missionDay)),['streak']);
missionStore.clear();
await loadBackup(legacy);
assert.deepEqual(Array.from(daily.box.getDmAwarded(missionDay)),['streak']);
daily.box.sessions.push({type:'exam',date:missionDay,amount:120});
daily.box.renderDailyMissions();
assert.equal(daily.box.char.gold,13 + 15 + 25 + 30 + 50);
daily.box.exportData();
const complete = JSON.parse(await backupBlob.text());
assert.ok(complete.dailyMissionAwards.ids.includes('all_done_bonus'));
missionStore.clear();
await loadBackup(complete);
missionStore.clear();
await loadBackup({...legacy,char:complete.char,sessions:complete.sessions});
assert.ok(daily.box.getDmAwarded(missionDay).includes('all_done_bonus'));

missionStore.clear();
const yesterday = {...legacy, exportedAt:new Date(2026,11,31,23,30).toISOString(),
  sessions:legacy.sessions.filter(s=>s.date!==missionDay)};
await loadBackup({...yesterday,dailyMissionAwards:{date:'2026-12-31',ids:['streak']}});
await loadBackup(yesterday);
assert.equal(daily.box.getDmAwarded(missionDay).length,0);
daily.box.sessions.push(timedStudy);
daily.box.renderDailyMissions();
assert.equal(daily.box.char.gold,yesterday.char.gold+10);
console.log('PASS: JSON backup, same-day legacy rewards, all-done bonus and subsequent awards');
