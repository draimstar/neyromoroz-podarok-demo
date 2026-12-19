'use strict';
const $=q=>document.querySelector(q), stage=$('#stage'), modal=$('#modal');
const pics={
  back:'M20 12H4M10 6l-6 6 6 6', close:'M6 6l12 12M6 18L18 6',
  tick:'M4 13l5 5 11-12',sound:'M3 9v6M7 6v12M12 3v18M17 7v10M21 10v4',
  photo:'M3 5h18v15H3zM3 16l5-5 5 5 3-3 5 5M14 9a1.5 1.5 0 1 1 3 0 1.5 1.5 0 1 1-3 0',
  play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4z',
  star:'M12 2l2.4 7.5L22 12l-7.6 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  share:'M12 15V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2',
  download:'M4 16v5h16v-5M12 3v12m-5-5 5 5 5-5'
};
const artChild='<svg viewBox="0 0 144 110" class="art" aria-hidden="true"><defs><radialGradient id="fur" cx=".35" cy=".2" r=".8"><stop stop-color="#ffe2ab"/><stop offset=".66" stop-color="#e4a36a"/><stop offset="1" stop-color="#b96b42"/></radialGradient></defs><g fill="url(#fur)"><circle cx="46" cy="24" r="15"/><circle cx="98" cy="24" r="15"/><g fill="#a66445"><circle cx="46" cy="24" r="8"/><circle cx="98" cy="24" r="8"/></g><ellipse cx="72" cy="77" rx="27" ry="28"/><ellipse cx="44" cy="71" rx="13" ry="22" transform="rotate(36 44 71)"/><ellipse cx="100" cy="71" rx="13" ry="22" transform="rotate(-36 100 71)"/><ellipse cx="72" cy="85" rx="15" ry="18" fill="#ffdaa4"/><circle cx="48" cy="91" r="16"/><circle cx="96" cy="91" r="16"/><g fill="#f7ce96"><circle cx="48" cy="92" r="10"/><circle cx="96" cy="92" r="10"/></g><circle cx="72" cy="37" r="30"/></g><ellipse cx="72" cy="47" rx="17" ry="12" fill="#ffe1b4"/><g fill="#482c2b"><circle cx="59" cy="35" r="3.1"/><circle cx="85" cy="35" r="3.1"/><path d="M66 41Q72 37 78 41Q78 46 72 47Q66 46 66 41Z"/></g><path d="M72 46v4q-5 5-8 0m8 0q5 5 8 0" fill="none" stroke="#743e31" stroke-width="1.7" stroke-linecap="round"/><path d="M52 59Q71 72 93 58L96 67Q88 73 83 73L91 89 79 92 72 74Q55 73 48 67Z" fill="#cb2841"/><path d="M54 63Q74 76 92 63M79 85l9-3" stroke="#ffbb8b" stroke-width="2.5" fill="none"/><path d="M15 33v11m-5-5h10M122 77h10m-5-6v12" stroke="#fddc8e" stroke-width="2" stroke-linecap="round"/></svg>';
const artAdult='<svg viewBox="0 0 144 110" class="art" aria-hidden="true"><defs><linearGradient id="wr"><stop stop-color="#ff7475"/><stop offset=".53" stop-color="#e73851"/><stop offset="1" stop-color="#ad1a40"/></linearGradient><linearGradient id="rib"><stop stop-color="#f8a73c"/><stop offset=".52" stop-color="#ffebae"/><stop offset="1" stop-color="#eba048"/></linearGradient></defs><g transform="rotate(7 70 60)"><rect x="32" y="46" width="82" height="55" rx="6" fill="url(#wr)"/><path d="M64 46h18v55H64Z" fill="url(#rib)"/><path d="M32 46h82v11H32Z" fill="#811336" opacity=".51"/><path d="M72 34C25-15 17 42 72 33C123-17 127 43 72 33Z" fill="none" stroke="#de9236" stroke-width="14"/><path d="M72 30C25-15 17 38 72 30C123-17 127 39 72 30Z" fill="none" stroke="url(#rib)" stroke-width="10"/><rect x="26" y="33" width="94" height="19" rx="4" fill="url(#wr)"/><path d="M29 34h87" stroke="#ffad8b" stroke-width="2"/><rect x="62" y="33" width="22" height="19" fill="url(#rib)"/><g fill="#ffe5aa"><path id="sp" d="M48 62l1.5 6 6 2-6 1.5L48 78l-1.5-6.5-6-1.5 6-2Z"/><use href="#sp" x="48" y="14"/><use href="#sp" x="55" y="-3"/></g></g><path d="M15 39v12m-6-6h12M123 86h12m-6-6v12" stroke="#fddc8e" stroke-width="2" stroke-linecap="round"/></svg>';
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+pics[k]+'"/></svg>';
const escapeText=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const button=(act,txt,cls='primary',sym='')=>'<button type="button" class="'+cls+'" data-act="'+act+'">'+(sym?icon(sym):'')+txt+'</button>';
const emptyPhoto=()=>({photo:null,sample:null,scale:1,px:0,py:0});
const blank=()=>({kind:'kid',plan:'standard',tone:'warm',name:'',age:'',sex:'boy',interest:'',win:'',pet:'',wish:'',...emptyPhoto()});
// Normalized face centres keep each sample inside the circular postcard frame.
const samples={
 kid:[
  {file:'child-awake.jpg',label:'Портрет',hint:'Снимите по пояс на уровне глаз.',alt:'Мальчик стоит у окна. Слева видно часть комнаты.',cx:.705,cy:.289,zoom:1.72,sex:'boy'},
  {file:'child-sleep.jpg',label:'Во сне',hint:'Видны лицо и край кровати.',alt:'Девочка спит. Одеяло не закрывает лицо.',cx:.736,cy:.382,zoom:1.91,sex:'girl'}
 ],
 grown:[
  {file:'adult-awake.jpg',label:'Портрет',hint:'Выберите снимок по пояс при свете дня.',alt:'Женщина на прогулке. Справа свободное место.',cx:.282,cy:.217,zoom:1.93},
  {file:'adult-sleep.jpg',label:'Во сне',hint:'Лицо открыто, рядом есть место.',alt:'Мужчина задремал. Слева на диване есть место.',cx:.665,cy:.235,zoom:1.95}
 ]
};
let beforePhotoEdit;
let state=blank(),step=0,editReturn=false,photoRequest=0,run=0,cardBlob,cardUrl,mediaTab='letter',nativeApp;
const kid=()=>state.kind==='kid',premium=()=>state.plan==='premium',cost=()=>premium()?699:499;
const tariff=()=>premium()?'Премиум':'Стандарт';
const names=['','Формат','Фотография','Анкета','Проверка','Ваш подарок'];
const snow=Array.from({length:95},(_,i)=>'<i style="left:'+(i*193%100)+'%;top:'+(i*i*31%97)+'%;height:'+(i%4+1)+'px;width:'+(i%4+1)+'px;opacity:'+((i%5+1)*.12)+'"></i>').join('');
$('#sky').innerHTML=snow;
const asset=name=>name;
const ready=(name)=>{const a=new Image();a.src=asset(name);return a};
const santa=ready('moroz.jpg'),frame=ready('frame.png');
function startTG(){
 const tg=window.Telegram?.WebApp;
 if(!tg||nativeApp||tg.platform==='unknown')return;
 nativeApp=tg;
 try{
  tg.ready();tg.expand();
  if(tg.isVersionAtLeast('6.1')){tg.setHeaderColor('#0a1a30');tg.setBackgroundColor('#0a1a30');tg.BackButton.onClick(back);updateBack()}
  if(tg.isVersionAtLeast('7.7'))tg.disableVerticalSwipes();
 }catch{}
}
function updateBack(){try{if(nativeApp?.isVersionAtLeast('6.1'))(modal.open||step>0)?nativeApp.BackButton.show():nativeApp.BackButton.hide()}catch{}}
function dialog(title,inside){
 closeDialog();
 modal.innerHTML='<div class="modalHead"><h3 id="modalTitle">'+title+'</h3>'+button('close','','close','close').replace('<button','<button aria-label="Закрыть"')+'</div><div class="flow">'+inside+'</div>';
 modal.showModal();updateBack();
}
function closeDialog(){if(modal.open)modal.close();modal.replaceChildren();updateBack()}
modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
function remember(){stage.querySelectorAll('[data-key]').forEach(x=>{state[x.dataset.key]=x.value.trim()})}
function back(){if(modal.open)return closeDialog();if(!step)return;
 remember();if(editReturn){
  if(step===2&&beforePhotoEdit)Object.assign(state,beforePhotoEdit);
  beforePhotoEdit=null;editReturn=false;return go(4)
 }
 if(step===1)return go(0);
 go(step-1)
}
function release(){if(cardUrl)URL.revokeObjectURL(cardUrl);cardUrl=cardBlob=null}
function reset(){release();state=blank();editReturn=false;go(0)}
function progress(){
 return '<div class="topline">'+button('back',editReturn?'К проверке':'Назад','tinybtn','back')+'<span>'+names[step]+' · '+step+' из 4</span></div><div class="line" aria-hidden="true">'+[1,2,3,4].map(i=>'<i class="'+(step>=i?'done':'')+'"></i>').join('')+'</div>'
}
function home(){
 return '<div><p class="eyebrow">Мастерская подарков</p><h2>Кого поздравим?</h2></div><p class="introText">Создайте именную открытку с фотографией и тёплыми пожеланиями.</p>'+
 '<div class="pick"><button class="choice" data-act="kid">'+artChild+'<b>Ребёнка</b><span>Сказка и чудеса</span></button><button class="choice" data-act="grown">'+artAdult+'<b>Взрослого</b><span>С теплом или юмором</span></button></div>'+
 '<div><p class="fine">В демо можно скачать открытку бесплатно.</p>'+button('about','Как это работает?','faq')+'</div>'
}
function segments(key,options){
 return '<div class="seg">'+options.map(([x,t])=>'<button type="button" class="'+(state[key]===x?'chosen':'')+'" aria-pressed="'+(state[key]===x)+'" data-opt="'+key+'" data-val="'+x+'">'+t+'</button>').join('')+'</div>'
}
function selectPlan(){
 return '<h2>Что добавить к открытке?</h2><p class="muted">В обоих вариантах вы получите письмо с вашим фото. Выберите пример поздравления из мастерской.</p><div class="tight">'+
 ['standard','premium'].map((p,i)=>'<button class="selection '+(state.plan===p?'chosen':'')+'" data-opt="plan" data-val="'+p+'" aria-pressed="'+(state.plan===p)+'"><span class="tick">'+(state.plan===p?icon('tick'):'')+'</span><span class="grow"><b>'+(i?'Премиум':'Стандарт')+'</b><small>'+(i?'Открытка и видео':'Открытка и аудио')+'</small></span><span class="price">'+(i?699:499)+' ₽</span></button>').join('')+'</div>'+
 button('sample',premium()?'Посмотреть пример видео':'Послушать пример аудио','play',premium()?'play':'sound')+
 (kid()?'':'<div class="tight"><p class="label">Настроение письма</p>'+segments('tone',[['warm','Тёплое'],['fun','С юмором']])+'</div>')+
 '<div class="callout">В демо к оплате <b>0 ₽</b>. Голос и видео записаны заранее. Открытку вы создадите сами.</div>'+button('next',editReturn?'Сохранить выбор':'К фотографии')
}
function example(video){
 return '<p class="small muted">Записанный пример для '+(kid()?'Димы':'Алексея')+'.</p>'+(video?'<video class="video" playsinline controls preload="metadata" poster="'+asset('moroz.jpg')+'" src="'+asset(state.kind+'.mp4')+'"></video>':'<audio controls preload="metadata" src="'+asset(state.kind+'.mp3')+'"></audio>')
}
function playSample(video){
 dialog(video?'Дед Мороз в мастерской':'Голос Деда Мороза',example(video)+button('close','Продолжить','secondary'));
 modal.querySelector('audio,video').play().catch(()=>{})
}
function photo(){
 const file='<input hidden style="display:none" type="file" id="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif">';
 const error='<p class="error" role="alert" id="error"></p>';
 if(state.photo){
  const min=kid()?600:320;
  const resolution=Math.min(state.photo.width,state.photo.height)<min?'<p class="callout">Для заказа в боте выберите снимок от '+min+' пикселей по каждой стороне. В демо можно продолжить.</p>':'';
  return file+'<h2 class="center">Фото на открытке</h2>'+
   '<div class="crop"><canvas id="crop" width="600" height="600" aria-label="Фотография в рамке"></canvas></div>'+
   '<div><label class="center">Масштаб<input id="zoom" type="range" min="1" max="3" step=".01" value="'+state.scale+'"></label><p class="fine">Переместите фото внутри круга.</p></div>'+
   '<div class="actions">'+button('pick','Заменить','secondary compact')+button('clear','Убрать','secondary compact')+'</div>'+
   error+resolution+button('next',editReturn?'Сохранить фото':'К анкете')
 }
 const choices=samples[state.kind].map((s,i)=>
  '<button class="portrait" data-act="usePhoto" data-index="'+i+'" aria-label="Взять фото из примера. '+s.label+'. '+s.hint+'">'+
  '<img src="'+asset(s.file)+'" alt="'+s.alt+'"><span><b>'+s.label+'</b><small>'+s.hint+'</small></span></button>').join('');
 return file+'<h2>'+(kid()?'Фото ребёнка':'Фото взрослого')+'</h2>'+
  '<p class="muted">'+(kid()?'В кадре только ребёнок':'В кадре один человек')+', лицо хорошо видно. Оставьте сбоку место для Деда Мороза.</p>'+
  '<div class="tight"><div class="portraits '+state.kind+'">'+choices+'</div><p class="fine">Нажмите на пример, чтобы выбрать его.</p></div>'+
  error+'<div class="tight">'+button('pick','Выбрать своё фото','primary','photo')+
  '<p class="fine">JPG, PNG или WebP до 20 МБ.<br>Ваше фото останется на устройстве.</p></div>'+
  button('next','Взять портрет Деда Мороза','secondary')
}
function textField(key,label,placeholder,optional=false,lines=1,max=300){
 const attrs=' data-key="'+key+'" maxlength="'+max+'" placeholder="'+escapeText(placeholder)+'" autocomplete="off" '+(optional?'':' required');
 return '<label>'+label+(optional?' <small>по желанию</small>':'')+(lines===1?'<input type="text" '+attrs+' value="'+escapeText(state[key])+'">':'<textarea rows="'+lines+'" '+attrs+'>'+escapeText(state[key])+'</textarea>')+'</label>';
}
function form(){
 const name=textField('name','Имя в письме',kid()?'Например, Миша':'Например, Ирина',false,1,40);
 return '<h2>'+(kid()?'Расскажите о ребёнке':'О ком это письмо?')+'</h2>'+
 '<form class="flow" id="details" autocomplete="off" novalidate>'+
 (kid()?'<div class="row2">'+name+'<label>Возраст<input type="text" data-key="age" inputmode="numeric" maxlength="2" required placeholder="7" value="'+escapeText(state.age)+'"></label></div>'+segments('sex',[['boy','Мальчик'],['girl','Девочка']]):name)+
 textField('interest',kid()?'Чем увлекается?':'Любимое занятие',kid()?'Рисование, коньки, динозавры':'Путешествия, фотография',false,1,200)+
 textField('win',kid()?'За что похвалить?':'Достижения за год',kid()?'Научился читать, помогал бабушке':'Открыла своё дело, съездила в Стамбул',kid(),2,kid()?300:600)+
 (!kid()?'<p class="hint">Можно написать одной фразой.</p>':'')+
 '<details class="tight" '+(state.pet||state.wish?'open':'')+'><summary>'+(kid()?'Питомец и пожелания':'Добавить пожелания')+'</summary>'+
 (kid()?textField('pet','Питомец','Кот Мурзик',true,1,100):'')+textField('wish','Что пожелать?','Смелости и новых друзей',true,2)+'</details>'+
 '<p role="alert" id="error" class="error"></p><button class="primary" type="submit">'+(editReturn?'Сохранить ответы':'Проверить поздравление')+'</button>'+
 button('fill','Заполнить примером','secondary compact')+'</form>'
}
function validate(){
 remember();
 const bad=(key,t)=>{const el=$('[data-key="'+key+'"]');el.classList.add('err');el.focus();$('#error').textContent=t;return false};
 if(!/^[\p{L}][\p{L}\s'’\-]{0,39}$/u.test(state.name))return bad('name','Укажите имя буквами, как в обращении.');
 if(kid()&&!/^(?:[0-9]|1[0-7])$/.test(state.age))return bad('age','Введите возраст от 0 до 17 лет.');
 if(!/[\p{L}\p{N}]/u.test(state.interest))return bad('interest','Напишите хотя бы одно увлечение.');
 if(!kid()&&!/[\p{L}\p{N}]/u.test(state.win))return bad('win','Напишите хотя бы одно достижение за год.');
 return true
}
function review(){
 const row=(n,title,caption,photo='')=>'<div class="listrow">'+photo+'<div class="grow"><b>'+escapeText(title)+'</b><small>'+escapeText(caption)+'</small></div>'+button('edit'+n,'Изменить','text')+'</div>';
 return '<h2>Всё верно?</h2><div class="panel">'+row(1,tariff(),(premium()?'Открытка и видео':'Открытка и аудио')+(kid()?'':(state.tone==='fun'?' · С юмором':' · Тёплое')))+
 row(2,'Фотография',state.sample?'Из примера · '+state.sample.label:state.photo?'С вашего устройства':'Портрет Деда Мороза','<img alt="" src="'+(state.photo?thumb():asset('moroz.jpg'))+'">')+
 row(3,state.name+(kid()?' · '+ageText() : ''),[state.interest,state.win,state.pet,state.wish].filter(Boolean).join(' · '))+'</div>'+
 '<div class="panel tight"><div class="between"><span>Стоимость тарифа</span><span>'+cost()+' ₽</span></div><div class="between"><span>Демо-скидка</span><span class="gold">100%</span></div><div class="between"><b>К оплате</b><span class="amount">0 ₽</span></div></div>'+
 '<p class="fine">Платежа и реального заказа не будет. Открытка собирается на этом устройстве.</p>'+button('make','Создать открытку','primary','star')
}
function ageText(){let n=+state.age;return n===0?'до года':n+(n===1?' год':n>=2&&n<=4?' года':' лет')}
function makePrompt(){
 const {name,win,pet,wish,age,interest,sex,tone}=state;
 const tidy=(s,n=72)=>{let r=s.replace(/\s+/g,' ').replace(/[.!,;: ]+$/,'');return r.length<=n?r:r.slice(0,n-1).replace(/\s+\S*$/,'')+'…'};
 const low=s=>s[0]===s[0]?.toLowerCase()||s[1]===s[1]?.toUpperCase()?s:s[0].toLowerCase()+s.slice(1);
 const a=low(tidy(interest,60)),b=win?low(tidy(win,86)):'',w=wish?low(tidy(wish,64)):'';
 const fun=!kid()&&tone==='fun';
 const paras=kid()?[
   +age>0?'Тебе уже '+ageText()+'! Снегурочка говорит, что ты с каждым днём узнаёшь всё больше интересного.':'Сегодня у нас особенный праздник — твой первый Новый год!',
   'А вот и твои увлечения — '+a+'. Пусть в новом году будет много времени на любимые занятия!',
   b?'Вот что записано о тебе в моей волшебной книге. «'+tidy(win,86)+'». Как же я горжусь тобой!':(sex==='girl'?'Желаю, чтобы ты росла весёлой и любознательной!':'Желаю, чтобы ты рос весёлым и любознательным!'),
   pet?'И ещё кое-кому передай от меня привет. В моём списке есть имя «'+tidy(pet,26)+'»!':'',
   w?'От всей души желаю тебе '+w+'!':'Пусть каждый день начинается с улыбки и маленького чуда!'
 ]:[
   fun?'Мои помощники всю ночь сверяли списки. Официально подтверждаю — этот год у тебя получился на славу!':'У моей ёлки сегодня особенно тепло. Самое время вспомнить, чем запомнился твой год.',
   'Вот что я записал в книгу добрых дел. «'+tidy(win,100)+'». '+(fun?'Снегурочка уже просит у тебя мастер-класс!':'Этим точно стоит гордиться!'),
   'Знаю, как много для тебя значит любимое занятие — '+a+'. '+(fun?'В подарок присылаю ещё один выходной. Правда, пока только в моём календаре!':'Пусть всегда хватает времени на то, что радует.'),
   w?'Желаю тебе '+w+'!':'Желаю здоровья, радостных встреч и исполнения самых заветных желаний!'
 ];
 return ['Здравствуй, '+name+'!',...paras.filter(Boolean)]
}
function constrain(){
 const im=state.photo||santa,k=state.scale/Math.min(im.width,im.height);
 let ax=Math.max(0,(k*im.width-1)/2),ay=Math.max(0,(k*im.height-1)/2);
 state.px=Math.min(ax,Math.max(-ax,state.px));state.py=Math.min(ay,Math.max(-ay,state.py));
}
function paintPhoto(ctx,x,y,r){
 const im=state.photo||santa;constrain();
 const ratio=2*r*state.scale/Math.min(im.width,im.height);
 const w=im.width*ratio,h=im.height*ratio;
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();
 ctx.drawImage(im,x-w/2+state.px*2*r,y-h/2+(state.photo?state.py*2*r:.37*r),w,h);ctx.restore();
}
function thumb(){
 const c=document.createElement('canvas');c.width=c.height=138;
 paintPhoto(c.getContext('2d'),69,69,69);return c.toDataURL('image/jpeg',.88)
}
function attachCrop(){
 const el=$('#crop');if(!el)return;
 const draw=()=>paintPhoto(el.getContext('2d'),300,300,300);
 draw();let drag=null;
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY,state.px,state.py];el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!drag)return;state.px=drag[2]+(e.clientX-drag[0])/el.clientWidth;state.py=drag[3]+(e.clientY-drag[1])/el.clientWidth;draw()};
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>drag=null;
 $('#zoom').oninput=e=>{state.scale=+e.target.value;draw()}
}
function clearPhoto(){
 if(state.sample&&kid()&&!state.name&&!state.sexChosen)state.sex='boy';
 Object.assign(state,emptyPhoto())
}
async function usePhoto(sample){
 const ticket=++photoRequest,err=$('#error');
 try{
  const image=ready(sample.file);
  if(!image.complete)err.textContent='Открываем пример…';
  await image.decode();
  if(ticket!==photoRequest)return;
  const k=sample.zoom/Math.min(image.width,image.height);
  state.photo=image;state.sample=sample;state.scale=sample.zoom;
  state.px=(.5-sample.cx)*image.width*k;
  state.py=(.5-sample.cy)*image.height*k-(kid()?0:.06);
  if(kid()&&!state.name&&!state.sexChosen)state.sex=sample.sex;
  go(2)
 }catch{
  if(ticket===photoRequest)err.textContent='Не удалось открыть пример. Выберите другой снимок или своё фото.'
 }
}
async function loadPhoto(f){
 if(!f)return;
 const ticket=++photoRequest;
 const err=$('#error');
 if(f.size>20*1024*1024){err.textContent='Выберите фотографию до 20 МБ.';return}
 if(!/^(image\/(png|jpeg|webp|heic|heif))$/i.test(f.type)&&!(!f.type&&/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name))){err.textContent='Выберите JPG, PNG или WebP.';return}
 const url=URL.createObjectURL(f);const image=new Image();
 try{
  err.textContent='Открываем фото…';image.src=url;await image.decode();
  if(ticket!==photoRequest)return;
  if(Math.min(image.naturalWidth,image.naturalHeight)<100){err.textContent='Попробуйте фото покрупнее, от 100 пикселей по каждой стороне.';return}
  const k=Math.min(1,1800/Math.max(image.naturalWidth,image.naturalHeight));
  const c=document.createElement('canvas');c.width=Math.round(k*image.naturalWidth);c.height=Math.round(k*image.naturalHeight);
  const ctx=c.getContext('2d');ctx.fillStyle='#19273b';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(image,0,0,c.width,c.height);
  clearPhoto();state.photo=c;go(2)
 }catch{err.textContent='Не удалось открыть фото. Попробуйте JPG или PNG.'}finally{URL.revokeObjectURL(url)}
}
function drawLetter(ctx){
 let [greeting,...body]=makePrompt();ctx.fillStyle='#711923';ctx.textAlign='center';ctx.textBaseline='middle';
 const font=(size,family='Kurale')=>ctx.font=size+'px '+family+', Georgia, serif';
 let heading=31;font(heading,'Marck');
 while(ctx.measureText(greeting).width>451&&heading>15)font(--heading,'Marck');
 ctx.fillText(greeting,272,364,458);
 font(20);ctx.fillText('С Новым годом!',272,398);
 const lines=(t,width)=>{
  let out=[],l='';for(let word of t.split(/\s+/)){
   if(ctx.measureText(l+' '+word).width>width&&l){out.push(l);l=''}
   if(ctx.measureText(word).width>width){for(const ch of word){if(ctx.measureText(l+ch).width>width){out.push(l);l=''}l+=ch}continue}
   l+=(l?' ':'')+word
  }
  if(l)out.push(l);return out;
 };
 const block=sz=>{font(sz);const ps=body.map(p=>lines(p,432));return {ps,hh:ps.flat().length*sz*1.25+(ps.length-1)*8}};
 let size=19,layout=block(size);
 while(layout.hh>238&&size>9){size-=.3;layout=block(size)}
 ctx.fillStyle='#482316';let y=423+(238-layout.hh)*.27+size*.6;
 for(const p of layout.ps){for(const l of p){ctx.fillText(l,272,y,435);y+=size*1.25}y+=8}
 ctx.fillStyle='#78232c';font(23,'Marck');ctx.fillText('С любовью и верой в тебя,',273,688);font(33,'Marck');ctx.fillText('Твой Дед Мороз',273,720);
 font(14);ctx.fillStyle='#6b3522';ctx.fillText('Северный полюс  ·  2027',272,748)
}
async function make(){
 const token=++run;const submit=$('[data-act=make]');
 if(submit){submit.disabled=true;submit.textContent='Собираем открытку…'}
 try{
  await Promise.all([frame.decode(),santa.decode(),document.fonts.load('20px Kurale'),document.fonts.load('30px Marck')]);
  if(token!==run)return;
  const c=document.createElement('canvas');c.width=1635;c.height=2451;
  const ctx=c.getContext('2d');ctx.scale(3,3);ctx.fillStyle='#122b45';ctx.fillRect(0,0,545,817);
  paintPhoto(ctx,267,157,166);ctx.drawImage(frame,0,0,545,817);drawLetter(ctx);
  const file=await new Promise(r=>c.toBlob(r,'image/png'));
  if(token!==run)return;if(!file)throw Error('PNG');
  release();cardBlob=file;cardUrl=URL.createObjectURL(file);mediaTab='letter';go(5)
 }catch{
  if(token!==run)return;
  if(submit){submit.disabled=false;submit.textContent='Создать открытку'}
  dialog('Открытка не собралась','<p>Проверьте интернет и загрузку шаблона. Ответы сохранены на этом экране.</p>'+button('close','К проверке'))
 }
}
function result(){
 const letter=mediaTab==='letter';
 return '<div class="between">'+button('back','Изменить','tinybtn','back')+button('another','Создать ещё','tinybtn','star')+'</div><h2 class="center">Подарок готов!</h2><div class="seg">'+
 ['letter','media'].map((m,i)=>'<button data-act="'+m+'" class="'+(mediaTab===m?'chosen':'')+'" aria-pressed="'+(mediaTab===m)+'">'+(i?(premium()?'Видео · пример':'Аудио · пример'):'Открытка')+'</button>').join('')+'</div>'+
 (letter?'<button class="result" data-act="full" aria-label="Рассмотреть открытку" style="background:none"><img src="'+cardUrl+'" alt="Именная открытка" style="display:block;width:100%;border-radius:8px"></button><p class="fine">Нажмите на открытку, чтобы рассмотреть её.</p><div class="actions"><a download="neyromoroz.png" href="'+cardUrl+'" class="primary" data-act="save">'+icon('download')+'Скачать PNG</a>'+(canShare()?button('share','Поделиться','secondary','share'):'')+'</div><div class="fine">'+button('full','Открыть в полном размере','faq')+'</div>':
 example(premium())+'<p class="fine">Это готовая запись из мастерской. Имя из анкеты и выбранное фото используются в открытке.</p>'+button('letter','К открытке','primary'))
}
function canShare(){try{return !!navigator.canShare?.({files:[new File([cardBlob],'neyromoroz.png',{type:'image/png'})]})}catch{return false}}
function full(){
 dialog('Ваша открытка','<img class="large" src="'+cardUrl+'" alt="Новогоднее письмо"><p class="fine">Если скачивание недоступно, нажмите на изображение и удерживайте, чтобы сохранить его.</p><a download="neyromoroz.png" href="'+cardUrl+'" class="secondary" data-act="save">Скачать PNG</a>')
}
function go(n){
 closeDialog();step=n;run++;photoRequest++;
 document.body.classList.toggle('home',n===0);
 stage.innerHTML='<div class="inner">'+(n>0&&n<5?progress():'')+'<div class="flow">'+[home,selectPlan,photo,form,review,result][n]()+'</div></div>';
 if(n===2){
  $('#file').onchange=e=>loadPhoto(e.target.files[0]);attachCrop();
  for(const img of document.querySelectorAll('.portrait img')){
   const failed=()=>{
    if(!img.isConnected)return;
    img.closest('button').disabled=true;
    $('#error').textContent='Пример недоступен. Можно выбрать своё фото или портрет Деда Мороза.'
   };
   img.onerror=failed;
   if(img.complete&&!img.naturalWidth)failed()
  }
 }
 if(n===3){$('#details').onsubmit=e=>{e.preventDefault();if(validate()){editReturn=false;go(4)}}}
 window.scrollTo(0,0);updateBack()
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act],[data-opt]');if(!el)return;
 if(el.dataset.opt){
  remember();const k=el.dataset.opt;
  state[k]=el.dataset.val;
  if(k==='sex')state.sexChosen=true;
  if(k==='plan')go(1);
  else el.parentElement.querySelectorAll('button').forEach(b=>{b.classList.toggle('chosen',b===el);b.setAttribute('aria-pressed',String(b===el))});
  return
 }
 const act=el.dataset.act;
 if(act==='kid'||act==='grown'){
   if(state.kind!==act)state=blank();
   state.kind=act;go(1);return
 }
 if(act==='about'){dialog('Как это работает?', '<p>Выберите, кого поздравить и в каком формате. Добавьте фото, расскажите о человеке и скачайте письмо от Деда Мороза.</p><p>Это тестовое приложение без оплаты и настоящих заказов. В нём нет ИИ-селфи. Письмо создаётся по шаблону, а аудио и видео можно оценить на примерах.</p><p class="muted">Фото и анкета обрабатываются на этом устройстве. После закрытия приложения они не сохранятся.</p>'+button('close','Понятно'));return}
 if(act==='intro'||act==='sample')return playSample(act==='intro'||premium());
 if(act==='next'){if(editReturn){beforePhotoEdit=null;editReturn=false;go(4)}else go(step+1);return}
 if(act.startsWith('edit')){
  if(act==='edit2'){
   const {photo,sample,scale,px,py,sex}=state;
   beforePhotoEdit={photo,sample,scale,px,py,sex}
  }
  editReturn=true;go(Number(act.slice(-1)));return
 }
 if(act==='full')return full();
 if(act==='close')return closeDialog();
 if(act==='back')return back();
 if(act==='usePhoto')return usePhoto(samples[state.kind][Number(el.dataset.index)]);
 if(act==='pick'){photoRequest++;$('#error').textContent='';$('#file').value='';$('#file').click();return}
 if(act==='clear'){clearPhoto();go(2);return}
 if(act==='fill'){
  remember();const values=kid()?{name:state.sex==='boy'?'Дима':'Соня',age:'7',interest:'Шахматы и рисование',win:state.sex==='boy'?'Научился плавать':'Научилась плавать',wish:'Верных друзей'}:
   state.sample?.file==='adult-awake.jpg'?{name:'Ирина',interest:'Фотография',win:'Открыла свою первую выставку',wish:'Новых открытий'}:
   {name:'Алексей',interest:'Путешествия',win:'Нашёл самоцветы на Урале',wish:'Новых открытий'};
  for(const [k,v] of Object.entries(values))if(!state[k])state[k]=v;
  go(3);return
 }
 if(act==='make')return make();
 if(act==='letter'||act==='media'){mediaTab=act;go(5);return}
 if(act==='share'){
  try{await navigator.share({files:[new File([cardBlob],'neyromoroz.png',{type:'image/png'})]})}catch(ex){if(ex.name!=='AbortError')full()}return
 }
 if(act==='another')return dialog('Новое поздравление','<p>Сначала сохраните готовую открытку. При переходе к новому подарку фото и анкета очистятся.</p>'+button('reset','Начать заново')+button('close','Остаться','secondary'));
 if(act==='reset')reset()
});
go(0);startTG();window.addEventListener('load',startTG);
