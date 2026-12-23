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
  show('<b>Отрар → '+(r?r[1]:'выберите путь')+'</b><p>'+(r?r[2]:'В средние века Отрар был центром оазиса. Другое название города — Фараб.')+'</p>Изучено '+seen.size+' / 4<br>',
    [...routes.map(([d],j)=>[(seen.has(j)?'✓ ':'')+d,()=>atlas(j)]),['Проверить себя',()=>quiz()]])
}
function quiz(n=0,score=0,feedback='') {
  const r=routes[[2,0,3,1][n]]
  show(feedback+'<p>'+(r?'В каком направлении от Отрара расположены эти пункты? <b>'+r[1]+'</b>':'Результат '+score+' / 4')+'</p>',
    r?routes.map(([d])=>[d,()=>quiz(n+1,score+Number(d===r[0]),(d===r[0]?'Верно! ':'Запомните! ')+r[1]+' — '+r[0].toLowerCase())]):[['Вернуться к атласу',()=>atlas()]])
}
atlas()
