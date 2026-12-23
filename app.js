const panel = document.querySelector('main')
function show(html, actions) {
  panel.innerHTML = html
  for (const [label, run] of actions) {
    const button = document.createElement('button')
    button.textContent = label
    button.onclick = run
    panel.append(button)
  }
}

const routes = [
 ['Восток','Тараз и Баласагун','Эта ветвь связывала оазис с городами на пути к Восточному Туркестану.'],
 ['Юг','Мерв и Герат','Через города южной ветви торговые пути вели дальше в Индию.'],
 ['Северо-запад','Приаралье и Урал','Караванные связи оазиса доходили до района Уральских гор.'],
 ['Юго-запад','Хорезм','Путь к Хорезму пересекал пески Кызылкума.']
]
const seen = new Set()
function atlas(i) {
  if(i!==undefined) seen.add(i)
  const r=routes[i]
  const diagram = '<svg viewBox="0 0 330 180" aria-label="Схема направлений">'+
    [[280,82],[162,162],[64,24],[57,140]].map(([x,y],j)=>
      '<path d="M162 82 L'+x+' '+y+'" stroke="'+(i===j?'#ffbd66':'#75b6aa')+'" stroke-width="3" stroke-dasharray="5 3"/><rect x="'+(x-47)+'" y="'+(y-13)+'" width="94" height="26" rx="13" fill="'+(i===j?'#ffbd66':'#d0e9dc')+'"/><text text-anchor="middle" x="'+x+'" y="'+(y+5)+'" font-size="13">'+['Тараз','Мерв','Приаралье','Хорезм'][j]+'</text>').join('')+
    '<circle cx="162" cy="82" r="29" fill="#7fe7cd"/><text x="162" y="87" text-anchor="middle" font-size="15">Отрар</text></svg>'
  show(diagram+'<b>Отрар → '+(r?r[1]:'выберите путь')+'</b><p>'+(r?r[2]:'В средние века Отрар был центром оазиса. Другое название города — Фараб.')+'</p>Изучено '+seen.size+' / 4<br>',
    [...routes.map(([d],j)=>[(seen.has(j)?'✓ ':'')+d,()=>atlas(j)]),['Проверить себя',()=>quiz()]])
}
function quiz(n=0,score=0,feedback='') {
  const r=routes[[2,0,3,1][n]]
  show(feedback+'<p>'+(r?'В каком направлении от Отрара расположены эти пункты? <b>'+r[1]+'</b>':'Результат '+score+' / 4')+'</p>',
    r?routes.map(([d])=>[d,()=>quiz(n+1,score+Number(d===r[0]),(d===r[0]?'Верно! ':'Запомните! ')+r[1]+' — '+r[0].toLowerCase())]):[['Вернуться к атласу',()=>atlas()]])
}
atlas()
