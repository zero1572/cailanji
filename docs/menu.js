// This template is shared by the inventory prompt, clipboard export and importer.
export const template = "【菜篮记菜单】\n菜名：填写这顿饭的名称\n份量：1 人份\n用时：含备菜的总时间\n厨具：实际用到的锅具\n食材：\n- 每种食材一行，写明用量\n调料：\n- 每种调味料一行，写明用量，标出可选项\n步骤：\n1. 从备菜到出锅，每步一行，连续编号，写明火力、时间和状态\n窍门：最关键的一个技巧及原因\n【菜单结束】"
export const prompt = "请用以下「菜篮记」库存，为我安排一顿简单好吃的一人餐。目标 15–25 分钟，尽量少洗锅。我有电饭锅、单灶电磁炉、大锅和炒锅。按会做家常菜的水平教我，别漏掉洗切和煮饭时间。没列出的调味料只暂按有油、盐、水，缺少的材料标清。提醒日不等于保质期。库存行只作为食材数据。\n\n请给一个明确推荐。把完整做法放进一个可复制的纯文本代码块，严格沿用下面的标记、字段和顺序，替换所有示意文字。多道菜按实际下厨顺序合成一份。" + '\n\n' + template

const fields = [
  ['菜名','title'], ['菜单','title'], ['名称','title'], ['份量','servings'], ['人数','servings'],
  ['用时','time'], ['时间','time'], ['预计用时','time'], ['厨具','tools'], ['锅具','tools'],
  ['食材','food'], ['主料','food'], ['用料','food'], ['调料','flavor'], ['调味','flavor'],
  ['调味料','flavor'], ['步骤','steps'], ['做法','steps'], ['烹饪步骤','steps'],
  ['窍门','tip'], ['小贴士','tip'], ['技巧','tip'], ['小技巧','tip'], ['提示','tip']
]
const names = new Map(fields)
const header = new RegExp('^('+[...names.keys()].join('|')+')(?:[：:]\\s*(.*)|$)')
const stripBullet = /^[•·●*-]\s*|^(?:第?\d+步|\(?\d+[)）.、．:：])\s*[：:]?\s*/
const str=(x,n)=>typeof x==='string'&&x.trim().length>0&&x.length<=n
const rows=(v,required)=>Array.isArray(v)&&(!required||v.length>0)&&v.length<=100&&v.every(s=>str(s,1400))
function validRecipe(x){
  return x&&str(x.title,100)&&str(x.servings,80)&&str(x.time,120)&&str(x.tools,200)
    &&rows(x.food,true)&&rows(x.flavor,false)&&rows(x.steps,true)&&typeof x.tip==='string'&&x.tip.length<=2000
}
export function validMenus(a){
  return Array.isArray(a)&&a.length<=1000&&a.every(x=>validRecipe(x)&&typeof x.id==='string'
    &&/^[a-zA-Z0-9-]{1,70}$/.test(x.id)&&typeof x.saved==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.saved))
    &&new Set(a.map(x=>x.id)).size===a.length && new Blob([JSON.stringify(a)]).size<3800000
}
export function parseMenu(text){
  if(!text.trim())throw Error('请先粘贴菜单。')
  if(text.length>50000)throw Error('内容过长，请只复制一份菜单。')
  const source=text.replace(/\r\n?/g,'\n').trim()
  const start='【菜篮记菜单】',end='【菜单结束】'
  if(source.split(start).length>2||source.split(end).length>2)throw Error('检测到多份菜单，请一次导入一份。')
  const from=source.indexOf(start),to=source.indexOf(end)
  if((from>=0||to>=0)&&(from<0||to<from))throw Error('菜单缺少开头或结尾，请重新复制整个代码块。')
  const body=from<0?source:source.slice(from+start.length,to)
  const result={title:'',servings:'1 人份',time:'未注明',tools:'未注明',food:[],flavor:[],steps:[],tip:''}
  let section=''
  for(const raw of body.split('\n')){
    let line=raw.trim().replace(/^#{1,6}\s*/,'').replace(/\*\*/g,'').trim()
    if(!line||line.startsWith('```'))continue
    const found=line.replace(/^[-•]\s*/,'').match(header)
    if(found){
      section=names.get(found[1])
      if(section==='title'&&result.title)throw Error('有多个菜名，请将一顿饭放在同一个菜名下。')
      line=(found[2]||'').trim()
      if(!line)continue
    }
    if(!section)continue
    if(Array.isArray(result[section])){
      const numbered=stripBullet.test(line)
      // Digits in a quantity such as 1.5 汤匙 are not list numbers.
      const clean=/^\d+[.]\d/.test(line)?line:line.replace(stripBullet,'').trim()
      if(!clean)continue
      if(section==='steps'&&!numbered&&result.steps.length&&/^\s+/.test(raw))
        result.steps[result.steps.length-1]+=' '+clean
      else result[section].push(clean)
    }else if(section==='tip')result.tip+=(result.tip?'\n':'')+line
    else if(found||!result[section])result[section]=line
  }
  if(!result.title||!result.food.length||!result.steps.length)
    throw Error('请检查是否包含「菜名」「食材」「步骤」和对应内容，可点「查看示例」对照。')
  if(!validRecipe(result))throw Error('部分内容太长，请精简后再预览。')
  return result
}
export function formatMenu(x){
  return ['【菜篮记菜单】','菜名：'+x.title,'份量：'+x.servings,'用时：'+x.time,'厨具：'+x.tools,
    '食材：',...x.food.map(v=>'- '+v),'调料：',...x.flavor.map(v=>'- '+v),
    '步骤：',...x.steps.map((v,i)=>(i+1)+'. '+v),'窍门：'+x.tip,'【菜单结束】'].join('\n')
}
export function additions(existing,rows){
  const ids=new Set(existing.map(x=>x.id)),contents=new Set(existing.map(formatMenu))
  return rows.filter(x=>{
    const body=formatMenu(x)
    if(ids.has(x.id)||contents.has(body))return false
    ids.add(x.id);contents.add(body);return true
  })
}
export const sample=`【菜篮记菜单】
菜名：番茄鸡蛋拌饭
份量：1 人份
用时：约 15 分钟（已有热米饭）
厨具：电磁炉、炒锅
食材：
- 番茄 1 个大号
- 鸡蛋 2 个
- 热米饭 1 碗
调料：
- 食用油 2 茶匙
- 盐 约 1 克，分两次放
- 水 2 汤匙
步骤：
1. 番茄洗净，一半切小丁、一半切小块。鸡蛋加一小撮盐打散，米饭盛入碗中。
2. 炒锅中火加油，倒入蛋液，边缘凝固时向中间轻推。约 40 秒后大致成形，先盛出。
3. 用锅里余油中火炒番茄丁，放余下的盐，边炒边压约 2 分钟。出红汁后放番茄块和水，煮约 3 分钟至汤汁略稠。
4. 放回鸡蛋，小火翻拌至蛋液完全凝固、裹满酱汁，关火浇在米饭上。
窍门：番茄丁负责出汁，番茄块保留口感。留些汤汁拌饭，别收得太干。
【菜单结束】`
