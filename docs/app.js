const foods=[
['番茄','个',1,'#fff0e9','<path fill="#e44232" d="M41 20C-1 6-4 72 42 73C86 74 86 6 41 20"/><ellipse cx="36" cy="43" rx="29" ry="26" fill="#ff644c"/><path fill="#308345" d="M41 21L39 7L45 5L45 19L62 12L52 23L64 30L44 26L32 35L34 25L17 27L29 20L23 14Z"/><path d="M17 41q1-6 7-8" fill="none" stroke="#ffb899" stroke-width="5"/>'],
['鸡蛋','个',1,'#fff4d9','<path fill="#bf713b" d="M52 9C33 9 11 64 46 68C91 72 71 9 52 9"/><ellipse cx="54" cy="38" rx="18" ry="26" fill="#e49d5c"/><path fill="#efb778" d="M36 16C19 10-10 66 24 73C58 80 55 23 36 16"/><path d="M34 16C19 11-8 62 24 67C51 73 54 23 34 16" fill="#ffda9d"/><path d="M18 45q1-8 9-15" fill="none" stroke="#fff3c8" stroke-width="5"/>'],
['小白菜','棵',1,'#eaf7dd','<path fill="#268251" d="M28 64Q-1 48 14 35Q5 8 28 14Q51 1 46 38Q49 10 63 18Q82 20 70 39Q77 58 45 59Z"/><path fill="#80c343" d="M28 53Q12 29 26 23Q19 5 39 8Q55 0 58 17Q75 28 48 46Z"/><path fill="#e2efac" d="M20 32Q33 56 41 47L48 18Q49 45 45 54Q57 44 63 35Q55 69 35 74Q15 71 20 32"/><path fill="#fffde6" d="M26 68Q24 61 32 48L38 30Q33 58 41 71Q30 77 26 68"/>'],
['土豆','个',3,'#fcf2df','<path fill="#c88c46" d="M8 53Q-1 29 26 20Q55-5 72 25Q87 57 39 68Q14 75 8 53"/><path fill="#efbe70" d="M7 50Q-1 29 26 20Q54-4 70 25Q75 48 39 60Q17 67 7 50"/><path d="M14 40Q16 32 29 27" fill="none" stroke="#ffdf9c" stroke-width="5"/><path stroke="#b0793f" stroke-width="4" d="M25 48l2 1m24-26h2m-7 19-1 1m15-9h1"/>'],
['牛奶','盒',1,'#eaf4ff','<path fill="#fff" stroke="#a8ceeb" stroke-width="2" d="M14 26L28 10H62L68 25V69L53 74H14Z"/><path fill="#78b3ea" d="M14 26L28 10H62L53 26ZM53 26L68 25V69L53 74Z"/><path fill="#367bc2" d="M28 4H62V12H28ZM14 63L53 63V74H14ZM14 38H53V56H14Z"/><path d="M33 32C14 52 27 59 33 59S52 52 33 32" fill="#f6fcff"/><path fill="#beddf3" d="M54 26L62 11L68 26Z"/>'],
['鸡胸肉','克',2,'#ffede9','<path d="M6 58C12 36 30 6 56 10C80 13 81 37 65 51C51 63 6 79 6 58" fill="#d9786c"/><path d="M6 55C12 32 30 3 56 9C76 13 77 30 60 45C42 60 4 73 6 55" fill="#ffa99c"/><path d="M17 44Q35 16 53 17M33 37L24 48M51 28L36 44" fill="none" stroke="#ffdad0" stroke-width="5"/>'],
['黄瓜','根',1,'#e9f6e7','<path fill="#206d41" d="M13 48L49 10C67-5 86 18 67 36L31 70Q2 77 13 48"/><path d="M15 46L50 10Q63 1 69 13L26 60Z" fill="#56a745"/><path d="M24 53L60 16" stroke="#a7d762" stroke-width="4"/><ellipse cx="22" cy="59" rx="15" ry="14" fill="#a7d74e"/><circle cx="22" cy="59" r="11" fill="#ecf3ad"/><path d="M21 53v3m-5 6 3-1m7 2-1-3" stroke="#91b95a" stroke-width="3"/>'],
['胡萝卜','根',1,'#fff0dd','<path fill="#32814d" d="M50 27Q37 3 52 4Q60 4 56 19Q66-3 73 8L61 22Q81 13 78 25L57 31Z"/><path d="M8 75Q3 68 31 24Q42 8 58 24Q72 36 57 46Q12 79 8 75" fill="#ec6a22"/><path d="M8 73Q3 68 31 24Q42 8 54 23Q57 36 8 73" fill="#ff9d32"/><path d="M31 26l9 7M22 42l6 5M44 54l-5-6" stroke="#de5a1e" stroke-width="4"/>'],
['豆腐','块',1,'#fff6db','<path d="M6 28L48 10L75 22V52L33 71L6 59Z" fill="#efce87"/><path d="M6 28L48 10L75 22L33 42Z" fill="#fffefa" stroke="#f5dcaa" stroke-width="2"/><path d="M6 28L33 42V71L6 59Z" fill="#ffeab6"/><path d="M15 42v1m8 9v1m20-4v2m19-10v1" stroke="#d7ab66" stroke-width="4"/>'],
['大米','斤',3,'#eef1fb','<path d="M8 38Q6 22 19 22Q25 8 41 13Q64 10 72 38Z" stroke="#d6dced" fill="#fff" stroke-width="2"/><path fill="#407cba" d="M5 35H75Q70 60 54 65V71H26V65Q8 58 5 35"/><path d="M7 39H72Q60 64 35 62Q10 57 7 39" fill="#82b8ea"/><path d="M20 33l4-4m10-8 4 2m8 7 4-2m7-6 3 2" stroke="#dde0e8" stroke-width="4"/>'],
['香菇','朵',1,'#f8eee6','<path d="M38 30Q33 48 16 57Q10 67 28 72Q45 69 52 42Z" fill="#e4bb8d"/><path d="M36 37Q32 51 16 57Q12 64 23 67Q31 67 44 42Z" fill="#fff0c6"/><path d="M14 25C10 12 44-1 64 18Q84 39 64 55Q36 53 14 25" fill="#94532f"/><path d="M14 25Q42 18 64 55Q25 59 14 25" fill="#f1d2ad"/><path d="M33 10L48 22L63 23L51 27L49 37L44 25L28 23L41 20Z" fill="#ffe3b6"/>']
]
const art=(i)=>'<svg class="food" viewBox="0 0 80 80" stroke-linecap="round" aria-hidden="true">'+(foods[i]?.[4]||'<path fill="#65ae55" d="M37 40Q-1 36 8 9Q43 9 37 40M41 37Q41 3 76 5Q75 38 41 37"/><path d="M39 69V37" stroke="#388047" stroke-width="6"/><path fill="#e7ab4b" d="M7 42H73Q68 72 40 72T7 42"/>')+'</svg>'
'use strict';
const $=s=>document.querySelector(s), panel=$('#panel'),input=$('#query'),order=$('#order'),key='cailanji.github.local.v1'
const paths={book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',box:'M3 7h18v14H3zM2 3h20v4H2zm7 9h6',history:'M3 4v6h6M3 10a9 9 0 1 1 2 8m7-11v6l3 2',database:'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0',plus:'M5 12h14M12 5v14',search:'M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0m-2 6 6 6',sort:'M3 6h18M3 12h13M3 18h8',shield:'M12 2l9 4v6q-1 7-9 10Q4 19 3 12V6zM8 12l3 3 5-6',date:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',cold:'M5 3h14v18H5zM5 11h14M8 7v1m0 6v2',frozen:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l4-1-1-4m10 0-1 4 4 1M4 13l4 1-1 4m10 0-1-4 4-1',sun:'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',bolt:'M13 2L4 14h7l-1 8 10-13h-8z',x:'M5 5l14 14M5 19 19 5',edit:'M4 16L16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',copy:'M8 8h13v13H8zM4 16H3V3h13v1'}
const icon=n=>'<svg class="i" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
$('#data').setAttribute('aria-label','数据管理')
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const places=['全部','冷藏','冷冻','常温'],units=['个','克','千克','斤','袋','盒','瓶','包','把','棵','根','块','片','只','颗','份','碗','箱','毫升','升','罐','朵','枚','条','杯','瓣','头','张','桶','两','支','盘']
const day=()=>{let d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const diff=(a,b)=>(Date.parse(a)-Date.parse(b))/86400000
const plus=(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10)
const good=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&d>='1900-01-01'&&isFinite(Date.parse(d))&&plus(d,0)===d
const validQty=q=>Number.isFinite(q)&&q>=.001&&q<=9999999&&Math.round(q*1000)/1000===q
function valid(a){
return Array.isArray(a)&&a.length<=10000&&a.every(x=>x&&typeof x.id==='string'&&/^[a-zA-Z0-9-]{1,70}$/.test(x.id)&&typeof x.name==='string'&&x.name.trim()&&x.name.length<=32&&validQty(x.qty)&&units.includes(x.unit)&&[1,2,3].includes(x.place)&&good(x.date)&&(!x.end?x.end==='':good(x.end)&&x.end>=x.date)&&(!x.done?x.done==='':good(x.done)&&x.done>=x.date))&&new Set(a.map(x=>x.id)).size===a.length}
let list=[],raw=null,mode=false,place=0,filter=0,now=day(),timer,unavailable=false
function warning(t){$('#notice').hidden=!t;$('#notice').textContent=t}
function load(){
try{let str=localStorage.getItem(key),a=unpack(str);list=a.items;menus=a.menus;raw=str;warning('');unavailable=false}
catch{unavailable=true;warning('无法读取本地库存。请允许浏览器存储，或使用正常浏览窗口。原数据不会被覆盖。')}}
function fail(msg){if(panel.open)panel.querySelector('.bad').textContent=msg;else toast(msg)}
function toast(msg,fn){
clearTimeout(timer);let el=$('#toast');el.textContent=msg
if(fn){let b=document.createElement('button');b.textContent='撤销';b.onclick=()=>{el.textContent='';fn()};el.append(b)}
timer=setTimeout(()=>el.textContent='',fn?7000:3200)}
async function commit(a,msg,undo=false,reset=false,nextMenus=menus){
if(saving)return;
if(unavailable||!valid(a)||!validMenus(nextMenus))return fail('无法保存，请检查数据和浏览器存储权限。')
let old=list,oldMenus=menus
if(account){if(!(await saveCloud(a,nextMenus)))return;list=a}
else try{if(localStorage.getItem(key)!==raw){load();panel.close();render();return toast('其他窗口修改了库存，请核对后重试')}
let str=JSON.stringify({items:a,menus:nextMenus});localStorage.setItem(key,str);raw=str;list=a}
catch{return fail('保存失败，请检查浏览器空间或存储权限。')}
menus=nextMenus;panel.close();if(reset){mode=false;filter=0;place=0;input.value=''}render();toast(msg,undo?()=>{if(list===a&&menus===nextMenus)commit(old,'已撤销',false,false,oldMenus);else toast('数据有更新，已取消撤销')}:null);return true}
const opts=(a,v)=>a.map(x=>'<option '+(x===v?'selected':'')+'>'+x+'</option>').join('')
const when=x=>x.end?diff(x.end,now):Infinity
const age=x=>diff(x.done||now,x.date)
const label=x=>age(x)===0?(x.done?'当天用完':'今天入库'):(x.done?'存放了 ':'已放 ')+age(x)+' 天'
function badge(x){let n=when(x);return x.done?'用完于 '+x.done:n===Infinity?'未设提醒':n<0?'已过提醒日 '+(-n)+' 天':n===0?'今天提醒':n<=3?n+' 天后提醒':x.end.slice(5).replace('-','/')+' 提醒'}
const bubble=i=>'<span class="bubble" style="--bg:'+(foods[i]?.[3]||'#e6f5df')+'">'+art(i)+'</span>'
function card(x){
let i=foods.findIndex(f=>x.name.includes(f[0])),n=when(x)
return '<article class="card" data-id="'+x.id+'"><div class="row">'+bubble(i)+'<div><h3>'+esc(x.name)+'</h3><span class="amount">'+(mode?'最后用完 ':'剩余 ')+x.qty+' '+x.unit+'</span></div>'+(mode?'':'<button class="edit push" aria-label="编辑'+esc(x.name)+'" data-action="edit">'+icon('edit')+'</button>')+'</div><div class="meta">'+places[x.place]+'　·　'+x.date+' 入库</div><div class="row"><b>'+label(x)+'</b><span class="badge push '+(mode?'':n<0?'late':n<=3?'warn':'')+'">'+badge(x)+'</span></div><div class="row">'+(mode?'<button data-action="remove">删除记录</button><button class="push use" data-action="restore">恢复库存</button>':'<button data-action="finish">用完了</button><button class="push use" data-action="use">用掉一些</button>')+'</div></article>'}
function render(){
if(menuMode)return drawShelf()
now=day();let d=new Date(),active=list.filter(x=>!x.done),soon=x=>when(x)>=0&&when(x)<=3
$('#date').innerHTML=icon('date')+ (d.getMonth()+1)+'月'+d.getDate()+'日　星期'+'日一二三四五六'[d.getDay()]
$('h1').textContent=mode?'用完记录':'我的食材库'
$('#stock').className=mode?'':'on';$('#history').className=mode?'on':''
let hist=list.filter(x=>x.done),stats=mode?[[hist.length,'用完批次'],[hist.filter(x=>x.done===now).length,'今天用完'],[hist.filter(x=>x.done.slice(0,7)===now.slice(0,7)).length,'本月用完']]:[[active.length,'库存批次'],[active.filter(soon).length,'3 天内提醒'],[active.filter(x=>when(x)<0).length,'已过提醒日']]
$('#stats').innerHTML=stats.map(([v,t],i)=>'<button data-filter="'+i+'" class="'+(i&&filter===i?'hot':'')+'"><strong>'+v+'</strong><span>'+t+'</span></button>').join('')
$('#places').innerHTML=places.map((t,i)=>'<button data-place="'+i+'" class="'+(place===i?'on':'')+'">'+icon(['grid','cold','frozen','sun'][i])+t+'</button>').join('')
let a=(mode?hist:active).filter(x=>(!place||x.place===place)&&x.name.toLowerCase().includes(input.value.trim().toLowerCase())&&(!filter||(mode?(filter===1?x.done===now:x.done.slice(0,7)===now.slice(0,7)):filter===1?soon(x):when(x)<0)))
let sort=mode?['最近用完','存放最久','名称排序']:['存放最久','最近入库','提醒优先','名称排序']
if(order.options[0]?.text!==sort[0])order.innerHTML=opts(sort,sort[0])
a.sort((x,y)=>{switch(order.value){case '提醒优先':return when(x)-when(y)||age(y)-age(x);case '名称排序':return x.name.localeCompare(y.name,'zh');case '最近用完':return diff(y.done,x.done);case '最近入库':return diff(y.date,x.date);default:return age(y)-age(x)}})
let filtered=!!(filter||place||input.value.trim())
$('#sub').innerHTML=(a.length||filtered)?'<div class="head"><h2>'+(filter?stats[filter][1]:mode?'用完的食材':'在库食材')+' · '+a.length+'</h2>'+(filtered?'<button class="copy" data-action="clear">清除筛选</button>':mode?'':'<button class="copy" data-action="copy">'+icon('copy')+'复制食材清单</button>')+'</div>':''
$('#list').innerHTML=a.length?a.map(card).join(''):mode||filtered?'<div class="empty">'+(filtered?'没有符合条件的食材': '还没有用完的食材。标记「用完了」后会显示在这里。')+'</div>':''
$('#quick').innerHTML=mode||input.value.trim()||filter?'':'<div class="head"><h2>'+icon('bolt')+'快速添加</h2><small>'+(active.length?'同名食材分批记录':'点选食材，记下第一笔库存')+'</small></div><div class="grid">'+foods.map(([name],i)=>'<button class="tile" data-food="'+i+'">'+bubble(i)+name+icon('plus')+'</button>').join('')+'<button class="tile last" data-food="-1"><span class="bubble">'+icon('plus')+'</span>其他食材</button></div>'}
function modal(title,body,save){
panel.scrollTop=0;panel.innerHTML='<div class="head"><h2 id="modalTitle">'+title+'</h2><button class="close" aria-label="关闭" data-action="cancel">'+icon('x')+'</button></div><form>'+body+'<p class="bad" role="alert"></p></form>'
panel.querySelector('form').onsubmit=e=>{e.preventDefault();save?.(Object.fromEntries(new FormData(e.target)))}
if(!panel.open)panel.showModal()}
const act=(a,t,c='ghost')=>'<button type="button" class="'+c+'" data-action="'+a+'">'+t+'</button>'
const submit=t=>'<button class="primary grow" type="submit">'+t+'</button>'
const quantity=(v,m=9999999)=>'<input type="number" inputmode="decimal" name="qty" min="0.001" max="'+m+'" step="0.001" required value="'+v+'">'
let current,imported
function editor(x=null,i=-1){
current=x;let f=foods[i],u=x?.unit||f?.[1]||'个',p=x?.place||place||f?.[2]||1
modal(x?'编辑食材':'添加食材','<label>食材名称<input name="name" required maxlength="32" autocomplete="off" placeholder="例如，青椒" value="'+esc(x?.name||f?.[0]||'')+'"></label><div class="pair"><label>剩余数量'+quantity(x?.qty??(u==='克'?250:1))+'</label><label>单位<select name="unit">'+opts(units,u)+'</select></label></div><div class="pair"><label>存放位置<select name="place">'+opts(places.slice(1),places[p])+'</select></label><label>入库日期<input name="date" type="date" min="1900-01-01" required max="'+day()+'" value="'+(x?.date||day())+'"></label></div><div class="chips"><button type="button" data-ago="0">今天</button><button type="button" data-ago="1">昨天</button><button type="button" data-ago="2">前天</button><button type="button" data-ago="3">3 天前</button></div><label>提醒日期（可选）<input name="end" type="date" value="'+(x?.end||'')+'"></label><div class="chips">'+[1,3,7].map(n=>'<button type="button" data-days="'+n+'">'+n+' 天后</button>').join('')+'<button type="button" data-days="0">不提醒</button></div><p class="hint">提醒仅在网页内显示，用于安排先后顺序，不代表保质期。</p><div class="row">'+(x?act('remove','删除','danger'):act('cancel','取消'))+submit(x?'保存修改':'确认添加')+'</div>',v=>{
v.qty=Number(v.qty);v.name=v.name.trim();v.place=places.indexOf(v.place)
if(!v.name)return fail('请填写食材名称。')
if(v.end&&v.end<v.date)return fail('提醒日期不能早于入库日期。')
let y={...v,id:x?.id||crypto.randomUUID(),done:''}
commit(x?list.map(t=>t===x?y:t):[y,...list],x?'修改已保存':v.name+' 已入库',true,!x)})
if(f)panel.querySelector('[name=qty]').select()}
function finish(x){commit([{...x,done:day()},...list.filter(t=>t!==x)],x.name+' 已移至用完记录',true)}
function use(x){current=x;modal('用掉一些','<p>'+esc(x.name)+' · 还剩 '+x.qty+' '+x.unit+'</p><label>本次用量（'+x.unit+'）'+quantity('',x.qty)+'</label><div class="chips">'+(x.qty>1?'<button type="button" data-qty="1">用掉 1 '+x.unit+'</button>':'')+(validQty(x.qty/2)?'<button type="button" data-qty="'+x.qty/2+'">用掉一半</button>':'')+'<button type="button" data-qty="'+x.qty+'">全部用完</button></div><p id="left"></p>'+submit('确认扣减'),v=>{
let qty=Math.round((x.qty-Number(v.qty))*1000)/1000
if(!qty)return finish(x)
commit(list.map(t=>t===x?{...x,qty}:t),x.name+' 还剩 '+qty+' '+x.unit,true)})
panel.querySelector('[name=qty]').oninput=function(){ $('#left').textContent=this.value&&this.validity.valid?'扣减后剩余 '+Math.round((x.qty-this.value)*1000)/1000+' '+x.unit:''}}

function manage(){modal('数据管理','<p>'+(account?'当前使用云端库存。可从旧版导入 JSON 备份，或合并此设备上的本机库存。':'当前使用本机库存。登录后可选择合并到云端，或从旧版导入 JSON 备份。')+'</p>'+(account?act('mergeLocal','合并本机库存'):act('account','登录同步'))+act('export','导出备份（JSON）','primary')+act('import','导入备份')+act('copy','复制食材清单')+'<p>备份包含食材、用完记录和已收藏的菜单。</p>')}

function backup(){
if(unavailable||(account&&!ready))return fail('库存读取失败，无法创建有效备份。')
let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify({app:'cailanji',version:2,items:list,menus},null,2)],{type:'application/json'}));link.download='菜篮记-'+day()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
$('#upload').onchange=async function(){
let file=this.files[0];if(!file)return;this.value=''
try{if(file.size>10000000)throw Error()
let obj=JSON.parse(await file.text())
if(obj.app!=='cailanji'||![1,2].includes(obj.version)||!valid(obj.items)||obj.items.some(x=>x.date>day()||x.done>day())||(obj.version===2&&!validMenus(obj.menus)))throw Error()
imported={items:obj.items,menus:obj.version===2?obj.menus:[]}
const details=obj.version===2?'替换会覆盖当前库存和菜单。':'旧版备份只替换库存，保留现有菜单。'
modal('导入到'+(account?'云端':'本机')+'库存','<p>备份含 '+obj.items.length+' 条食材记录和 '+imported.menus.length+' 份菜单。合并只添加新批次和新菜单。'+details+'</p>'+act('mergeFile','合并新批次','primary')+act('export','先导出当前数据')+'<div class="row">'+act('cancel','取消')+submit('确认替换')+'</div>',()=>commit(imported.items,'备份已恢复',true,true,obj.version===2?imported.menus:menus))}

catch{fail('无法读取这份备份，请选择菜篮记导出的有效 JSON 文件。')}}
function reset(m=mode){mode=m;enterShelf(false);place=filter=0;input.value='';render()}
$('#stock').onclick=()=>reset(false)
$('#history').onclick=()=>reset(true)
$('#data').onclick=manage;$('#add').onclick=()=>editor();$('#backup').onclick=backup
input.oninput=render;order.onchange=render
document.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b)return
let d=b.dataset,x=list.find(t=>t.id===b.closest('[data-id]')?.dataset.id)||current
if(d.food!==undefined)return editor(null,+d.food)
if(d.ago!==undefined){panel.querySelector('[name=date]').value=plus(day(),-Number(d.ago));return}if(d.days!==undefined){panel.querySelector('[name=end]').value=+d.days?plus(day(),+d.days):'';return}
if(d.qty){let q=panel.querySelector('[name=qty]');q.value=d.qty;q.oninput();return}
if(d.place!==undefined){place=+d.place;render();return}
if(d.filter!==undefined){filter=filter===+d.filter?0:+d.filter;place=0;input.value='';render();return}
switch(d.action){
case 'mergeFile':merge(imported);break
case 'mergeLocal':mergeLocal();break
case 'account':openAccount();break
case 'clear':reset();break
case 'edit':editor(x);break
case 'cancel':panel.close();break
case 'use':use(x);break
case 'finish':finish(x);break
case 'restore':commit(list.map(t=>t===x?{...t,done:''}:t),'已恢复 '+x.qty+' '+x.unit+' 到库存',true,true);break
case 'remove':modal('删除记录','<p>确认删除 '+esc(x.name)+'（'+x.date+' 入库）的这条记录？</p><div class="row">'+act('cancel','取消')+submit('确认删除')+'</div>',()=>commit(list.filter(t=>t!==x),'记录已删除',true));break
case 'copy':copyList();break
case 'export':backup();break
case 'import':$('#upload').click();break
}})
window.addEventListener('storage',e=>{if(!account&&(e.key===key||!e.key)){panel.close();load();render();toast('库存已在其他窗口更新')}})
function refresh(){if(day()!==now)render()}
setInterval(refresh,30000);document.addEventListener('visibilitychange',refresh);
import { AuthClient } from './auth.js'
import { projectUrl, publishableKey } from './settings.js'

const site='https://zero1572.github.io/cailanji/'
const authKey='cailanji.auth.v1'
const hadRecovery=location.hash.includes('type=recovery')
const auth = new AuthClient({
  url:projectUrl+'/auth/v1',headers:{apikey:publishableKey},storageKey:authKey,
  persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'
})
let account=null, revision=null, ready=false, saving=false, epoch=0, loading=false, fault=false
const toggle=$('#account')
function status(label,problem=false){
  fault=problem
  $('#sync').textContent=label
  toggle.setAttribute('aria-label',label)
  toggle.classList.toggle('signed',!!account)
  toggle.classList.toggle('problem',problem)
  $('#where').textContent=account?(problem?'同步异常，检查网络后重试':'当前使用云端库存'):'仅保存在此浏览器'
}
function unpack(str){
  const value=JSON.parse(str??'[]')
  const doc=Array.isArray(value)?{items:value,menus:[]}:value
  if(!valid(doc.items)||!validMenus(doc.menus))throw Error('format')
  return doc
}
function localRows(){return unpack(localStorage.getItem(key))}
function delta(rows){
  const ids=new Set(list.map(x=>x.id))
  return {items:rows.items.filter(x=>!ids.has(x.id)),menus:additions(menus,rows.menus)}
}
function merge(rows){
  const fresh=delta(rows)
  if(!fresh.items.length&&!fresh.menus.length)return fail('没有新批次或新菜单，现有数据已保留。')
  const msg='已合并 '+fresh.items.length+' 条记录'+(fresh.menus.length?'和 '+fresh.menus.length+' 份菜单':'')
  commit([...fresh.items,...list],msg,true,true,[...fresh.menus,...menus])
}
function mergeLocal(){
  try{
    const rows=localRows(),fresh=delta(rows)
    if(!fresh.items.length&&!fresh.menus.length)return fail('本机没有新的食材或菜单。旧版数据请从备份文件导入。')
    modal('合并本机库存','<p>将 '+fresh.items.length+' 条食材记录和 '+fresh.menus.length+' 份新菜单上传到 <strong class="email">'+esc(account.email)+'</strong>，同一批次或菜单保留云端版本。本机原数据也会保留。</p><div class="row">'+act('cancel','暂不合并')+submit('确认合并')+'</div>',()=>merge(rows))
  }catch{fail('本机库存读取失败，请使用备份文件。')}
}
const table=projectUrl+'/rest/v1/cailanji_inventory'
async function request(user,query,method='GET',payload){
  const {data,error}=await auth.getSession()
  if(error||data.session?.user.id!==user.id)throw Error('session')
  const headers={apikey:publishableKey,Authorization:'Bearer '+data.session.access_token}
  if(payload)Object.assign(headers,{'Content-Type':'application/json',Prefer:'return=representation'})
  const response=await fetch(table+'?'+query,{method,headers,body:payload?JSON.stringify(payload):undefined,cache:'no-store',signal:AbortSignal.timeout(15000)})
  if(response.status===409)return []
  if(!response.ok)throw Error(String(response.status))
  return await response.json()
}
// Older views can never overwrite a newer revision. A first insert races on owner_id.
async function saveCloud(items,menus){
  if(!ready)return fail('还未读取云端库存，请点击同步状态重试。')
  const user=account, next=crypto.randomUUID(),version=revision
  ++epoch;loading=false;saving=true
  status('保存中')
  $('main').inert=true; $('header').inert=true;panel.inert=true
  let conflict=false
  try{
    const rows=version
      ? await request(user,'select=revision&owner_id=eq.'+user.id+'&revision=eq.'+version,'PATCH',{items,menus,revision:next})
      : await request(user,'select=revision','POST',{owner_id:user.id,items,menus,revision:next})
    if(account!==user)return false
    if(rows[0]?.revision!==next){conflict=true;return false}
    revision=next;warning('');status('已同步');return true
  }catch{
    if(account===user){
      status('同步异常',true)
      warning('未确认云端保存结果，请检查网络并重新同步后核对数量。')
      fail('未能确认保存，检查网络后可重试。')
    }
    return false
  }finally{
    saving=false; $('main').inert=false;$('header').inert=false;panel.inert=false
    if(conflict){panel.close();ready=false;await pull(true);toast('其他设备已修改库存，本次操作未生效。请核对再试。')}
  }
}
async function pull(force=false,offer=false){
  if(!account||saving||loading||(!force&&(document.hidden||panel.open)))return
  const user=account, seq=++epoch
  loading=true
  if(force)status('同步中')
  try{
    const where='&owner_id=eq.'+user.id
    let rows=await request(user,'select='+(ready&&!force?'revision':'revision,items,menus')+where)
    if(seq!==epoch||account!==user)return
    if(ready&&!force&&rows[0]?.revision!==revision)rows=await request(user,'select=revision,items,menus'+where)
    if(seq!==epoch||account!==user)return
    if(panel.open&&ready&&!force)return
    const row=rows[0],changed=!ready||(row?.revision??null)!==revision
    if(changed){
      if(row&&(!valid(row.items)||!validMenus(row.menus)||!row.revision))throw Error('format')
      list=row?.items||[];menus=row?.menus||[];revision=row?.revision??null;ready=true;unavailable=false;render()
    }
    warning('');status('已同步')
    if(!force&&changed)toast('已更新其他设备上的修改')
    if(offer&&!panel.open){
      try{const fresh=delta(localRows());if(fresh.items.length||fresh.menus.length)mergeLocal()}catch{}
    }
  }catch{
    if(seq===epoch&&account===user){
      status('同步异常',true)
      warning(ready?'云端连接中断，当前显示上次同步的库存。请检查网络后重试。':'未能加载云端库存，请点击「同步异常」重试。此时不会覆盖云端数据。')
    }
  }finally{if(seq===epoch)loading=false}
}
function clearView(){
  ++epoch;loading=false;revision=null;ready=false;list=[];menus=[];raw=null;current=null;imported=null;unavailable=false
  panel.close();panel.innerHTML='';clearTimeout(timer);$('#toast').textContent='';warning('');reset(false)
}
async function switchUser(user,offer=false){
  if((user?.id??null)===(account?.id??null)&&initialized)return
  initialized=true;account=user||null;clearView()
  if(!account){load();render();status('登录同步');return}
  await pull(true,offer)
}
function openAccount(){
  if(!account)return authWindow()
  modal('云端账号','<p class="email">'+esc(account.email)+'</p><p class="footnote">'+(fault?'上次同步未完成。':'登录后，修改会自动保存到云端。')+' 在另一台设备登录同一账号即可查看。退出后会显示这台设备独立的本机库存。</p>'+act('resync','立即同步','primary')+(ready?act('mergeLocal','合并本机库存'):'')+act('signout','退出登录'))
}
function errorText(e){
  if(e?.status===429)return '邮件或登录请求过于频繁，请稍后再试。'
  if(e?.code==='email_not_confirmed')return '请先点击邮箱中的确认链接。'
  if(e?.code==='invalid_credentials')return '邮箱或密码不正确。首次使用请先注册菜篮记。'
  if(e?.code==='weak_password')return '密码强度不足，请改用更长的独立密码。'
  if(e?.code==='user_already_exists')return '此邮箱已注册，请直接登录。'
  return '请求失败，请检查网络和邮箱。内置邮件仅发给该 Supabase 项目的团队成员。'
}
function authWindow(kind='login'){
  const register=kind==='register',forgot=kind==='forgot',recover=kind==='recover'
  const title={login:'登录菜篮记',register:'注册菜篮记',forgot:'找回密码',recover:'设置新密码'}[kind]
  const intro=register?'请用 Supabase 项目成员邮箱注册，另设一个菜篮记密码。验证邮件可能在垃圾箱里。':forgot?'输入注册邮箱，点击收到的邮件链接设置新密码。':recover?'请输入新的菜篮记密码。':'登录后即可在手机和电脑上同步库存。首次使用请先注册。'
  modal(title,'<p class="footnote">'+intro+'</p>'+
    (recover?'':'<label>邮箱<input required name="email" type="email" autocomplete="username" maxlength="254" placeholder="你的邮箱"></label>')+
    (forgot?'':'<label>'+(recover?'新密码':'菜篮记密码')+'<input required type="password" name="password" minlength="'+(kind==='login'?1:8)+'" autocomplete="'+(kind==='login'?'current-password':'new-password')+'" placeholder="'+(kind==='login'?'输入密码':'至少 8 位，请勿复用其他账号密码')+'"></label>')+
    submit(register?'注册并发送验证邮件':forgot?'发送重置邮件':recover?'保存新密码':'登录')+
    (recover?'':kind==='login'?'<div class="row">'+act('register','首次使用，注册账号','textlink')+act('forgot','忘记密码','textlink push')+'</div>':act('login','返回登录','textlink')),async v=>{
      const form=panel.querySelector('form')
      if(form.ariaBusy==='true')return
      form.ariaBusy='true';form.querySelector('[type=submit]').disabled=true
      try{
        const result=register?await auth.signUp({...v,options:{emailRedirectTo:site}}):
          forgot?await auth.resetPasswordForEmail(v.email,{redirectTo:site}):
          recover?await auth.updateUser({password:v.password}):await auth.signInWithPassword(v)
        if(result.error)throw result.error
        if(form!==panel.querySelector('form'))return
        if(forgot||(register&&!result.data.session)){
          modal('请查收邮件','<p>请在邮箱中打开'+(forgot?'重置':'注册确认')+'链接，完成后返回菜篮记。如果已注册，请直接登录。邮件发送有频率限制。</p>'+act('login','返回登录','primary'));return
        }
        panel.close();if(recover)toast('新密码已保存')
        else await switchUser(result.data.session.user,true)
      }catch(e){if(panel.open&&form===panel.querySelector('form'))fail(errorText(e))}
      finally{form.ariaBusy='false';form.querySelector('[type=submit]').disabled=false}
    })
}
toggle.onclick=openAccount
panel.addEventListener('cancel',e=>{if(saving)e.preventDefault()})
panel.addEventListener('click',async e=>{
  const action=e.target.closest('button')?.dataset.action
  if(['register','forgot','login'].includes(action))return authWindow(action)
  if(action==='resync'){panel.close();await pull(true)}
  if(action==='signout'){
    try{
      const {error}=await auth.signOut({scope:'local'})
      if(error)throw error
      await switchUser(null)
    }catch{fail('退出未完成，请检查网络后重试。')}
  }
})
let initialized=false
auth.onAuthStateChange((event,session)=>{
  if(event==='INITIAL_SESSION')return
  setTimeout(async()=>{
    if(event==='SIGNED_OUT')return switchUser(null)
    if(event==='SIGNED_IN'||event==='PASSWORD_RECOVERY'){
      await switchUser(session?.user,event!=='PASSWORD_RECOVERY')
      if(event==='PASSWORD_RECOVERY')authWindow('recover')
    }
  },0)
})
async function start(){
  try{
    const {data,error}=await auth.getSession()
    if(error)throw error
    await switchUser(data.session?.user,!hadRecovery)
    if(hadRecovery&&account)authWindow('recover')
    if(location.hash.includes('error=')){warning('邮件链接无效或已过期，请重新申请。');history.replaceState(null,'',location.pathname)}
  }catch{await switchUser(null);warning('暂时无法恢复登录，当前使用本机库存。')}
}
window.addEventListener('focus',()=>pull())
document.addEventListener('visibilitychange',()=>pull())
window.addEventListener('online',()=>pull())
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

// Menus use the same private, versioned store as the inventory.
import {prompt as mealPrompt,formatMenu,parseMenu,validMenus,additions,sample} from './menu.js'
let menuMode=false, menus=[], selected='', step=-1, menuFilter=''
const shelf=$('#shelf')
function enterShelf(show,id=''){
  menuMode=show;selected=id;step=-1;menuFilter=''
  $('#pantry').hidden=show;shelf.hidden=!show
  $('#menus').classList.toggle('on',show)
  $('#add').hidden=show;$('#importMenu').hidden=!show
  $('#stock').classList.toggle('on',!show&&!mode)
  $('#history').classList.toggle('on',!show&&mode)
}
function showShelf(id=''){
  enterShelf(true,id);render();window.scrollTo(0,0)
}
function drawShelf(){
  const x=menus.find(m=>m.id===selected)
  if(x){
    shelf.innerHTML='<div class="shelfTop">'+act('returnShelf','全部菜单')+'<div class="row">'+act('copyRecipe','复制菜单')+act('editRecipe','编辑')+act('dropRecipe','删除','danger')+'</div></div>'+
      '<article class="paper">'+recipeBody(x,step)+'</article>'
    return
  }
  selected='';step=-1
  shelf.innerHTML='<div class="shelfTop"><h1>我的菜单 <small>'+menus.length+' 份</small></h1>'+
    '<label class="search">'+icon('search')+'<input id="findMenu" type="search" aria-label="搜菜名或食材" placeholder="搜菜名或食材" value="'+esc(menuFilter)+'"></label></div>'+
    '<div class="invite"><div><strong>用家里的食材，换一份新菜单</strong><p>复制库存发给做饭教练，再把喜欢的菜单粘贴回来。</p></div>'+
    act('copy','复制食材清单','ghost')+'</div><section id="recipes" aria-label="收藏的菜单"></section>'
  $('#findMenu').oninput=e=>{menuFilter=e.target.value;drawTiles()}
  drawTiles()
}
function drawTiles(){
  const results=menus.filter(x=>[x.title,...x.food,...x.flavor].join(' ').toLowerCase().includes(menuFilter.trim().toLowerCase()))
  $('#recipes').innerHTML=results.map(x=>{
    const idx=foods.findIndex(f=>(x.title+' '+x.food.join(' ')).includes(f[0]))
    return '<button class="recipeTile" data-recipe="'+x.id+'"><span class="row">'+bubble(idx)+
      '<span><b>'+esc(x.title)+'</b><small>'+esc(x.servings)+' · '+esc(x.time)+'</small></span></span>'+
      '<span class="ingredients">'+esc(x.food.join('、'))+'</span><span class="recipeBottom"><span>'+x.steps.length+' 步</span><span>'+x.saved+' 收藏</span></span></button>'
  }).join('')||(menus.length?'<div class="empty">没有找到相关菜单，换个词试试。</div>':
    '<div class="empty">'+icon('book')+'<h2>在这里收藏第一份菜单</h2><p>粘贴后先预览，确认保存才会加入。不会扣减库存。</p><div class="shelfButtons">'+act('example','查看示例')+act('pasteRecipe','粘贴菜单','primary')+'</div></div>')
}
function recipeBody(x,at=-2){
  const ul=values=>'<ul>'+values.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'
  const title='<h2>'+esc(x.title)+'</h2><div class="facts">'+[x.servings,x.time,x.tools].map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>'
  const mise='<div class="mise"><div><h3>食材</h3>'+ul(x.food)+'</div>'+(x.flavor.length?'<div><h3>调料</h3>'+ul(x.flavor)+'</div>':'')+'</div>'
  const tip=x.tip?'<aside><strong>好吃的诀窍</strong><p>'+esc(x.tip)+'</p></aside>':''
  const full='<div class="stepTitle"><h3>做法</h3>'+(at===-1?act('cook','一步步做','primary'):'')+'</div><ol>'+x.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'
  if(at<0)return title+mise+full+tip
  return title+'<div class="guided"><strong>第 '+(at+1)+' 步 / 共 '+x.steps.length+' 步</strong><p>'+esc(x.steps[at])+'</p><div class="row">'+
    (at?act('prevStep','上一步'):'')+act('fullRecipe','全部步骤')+
    act('nextStep',at===x.steps.length-1?'完成':'下一步','primary grow')+'</div></div>'+mise+tip
}
function importRecipe(value='',editing=null){
  modal(editing?'编辑菜单':'导入菜单','<p>粘贴完整菜单或含菜单标记的回复。可直接在这里修改。</p>'+
    '<textarea id="recipeText" aria-label="菜单文本" name="body" placeholder="【菜篮记菜单】&#10;菜名：…&#10;份量：…&#10;用时：…&#10;食材：…" required>'+esc(value)+'</textarea>'+
    '<div class="row">'+(editing?act('cancel','取消'):act('example','查看示例'))+submit('预览菜单')+'</div>',v=>{
      try{previewRecipe(parseMenu(v.body),v.body,editing)}
      catch(err){fail(err.message)}
    })
  panel.scrollTop=0
  if(!value)$('#recipeText').focus()
}
function previewRecipe(recipe,source,editing=null,isSample=false){
  const duplicate=menus.find(m=>m.id!==editing?.id&&formatMenu(m)===formatMenu(recipe))
  const controls=duplicate?'<p>这份菜单已经收藏过了。</p>'+act('openExisting','查看已收藏的菜单','primary'):
    '<p>将保存到'+(account?'当前账号，可跨设备查看。':'当前浏览器，登录后可合并到云端。')+'不会扣减库存。</p>'
  modal(isSample?'示例菜单':'菜单预览','<article class="preview">'+recipeBody(recipe)+'</article>'+controls+
    '<div class="row">'+act('backEdit','返回编辑')+(duplicate?'':submit(editing?'保存修改':'保存菜单'))+'</div>',async()=>{
      if(duplicate)return
      const entry={...recipe,id:editing?.id||crypto.randomUUID(),saved:editing?.saved||day()}
      const updated=editing?menus.map(t=>t.id===entry.id?entry:t):[entry,...menus]
      if(await commit(list,editing?'菜单已更新':'已加入我的菜单',true,false,updated))showShelf(entry.id)
    })
  panel.scrollTop=0
  panel.querySelector('[data-action=backEdit]').onclick=()=>importRecipe(source,editing)
  if(duplicate)panel.querySelector('[data-action=openExisting]').onclick=()=>{panel.close();showShelf(duplicate.id)}
}
function copyBox(title,intro,label,content,msg){
  modal(title,'<p>'+intro+'</p><textarea readonly aria-label="'+label+'">'+esc(content)+'</textarea>'+submit('复制到剪贴板'),async()=>{
    const box=panel.querySelector('textarea');box.select()
    try{await navigator.clipboard.writeText(box.value)}
    catch{try{if(!document.execCommand('copy'))throw Error()}catch{return fail('请手动复制选中的内容。')}}
    panel.close();toast(msg)
  })
}
function copyList(){
  const lines=list.filter(x=>!x.done).sort((x,y)=>age(y)-age(x))
    .map(x=>x.name.replace(/[\r\n]/g,' ')+' '+x.qty+x.unit+'，'+places[x.place]+'，'+label(x)+(x.end?'，'+badge(x):''))
  if(!lines.length)return fail('还没有食材，先添加一笔库存吧。')
  copyBox('复制食材清单','已附上你的厨具、用餐偏好和菜单格式。发给做饭教练后，复制回复中的菜单，在「我的菜单」里导入。','食材清单',
    mealPrompt+'\n\n我的实际库存（'+day()+'）\n'+lines.join('\n'),'已复制库存和菜单要求')
}
$('#menus').onclick=()=>showShelf()
$('#importMenu').onclick=()=>importRecipe()
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.recipe)return showShelf(b.dataset.recipe)
  const action=b.dataset.action
  if(action==='pasteRecipe')return importRecipe()
  if(action==='example')return previewRecipe(parseMenu(sample),sample,null,true)
  if(action==='returnShelf')return showShelf()
  const x=menus.find(m=>m.id===selected);if(!x)return
  if(action==='copyRecipe')return copyBox('复制菜单','可粘贴给做饭教练继续调整，或在另一台设备导入。','菜单文本',formatMenu(x),'菜单已复制')
  if(action==='editRecipe')return importRecipe(formatMenu(x),x)
  if(action==='dropRecipe')return modal('删除菜单','<p>从收藏中删除「'+esc(x.title)+'」？食材库存会保留。</p><div class="row">'+act('cancel','取消')+submit('确认删除')+'</div>',async()=>{
    if(await commit(list,'已删除菜单',true,false,menus.filter(t=>t.id!==x.id)))showShelf()
  })
  if(action==='cook')step=0
  else if(action==='prevStep')step=Math.max(0,step-1)
  else if(action==='fullRecipe')step=-1
  else if(action==='nextStep'){
    step++
    if(step>=x.steps.length){step=-1;toast('做好了！可在食材库存里记录实际用量。')}
  }else return
  drawShelf();window.scrollTo(0,0)
})
setInterval(()=>pull(),15000)
start()
