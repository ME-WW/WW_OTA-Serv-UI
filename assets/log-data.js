"use strict";
/* Вымышленный журнал: поля соответствуют LogEntry, имена событий сервиса из 04-DATA-MODEL.md.
   Имена действий пользователей контрактом не заданы, это предложение дизайна. */
const EV={
  'release.upload':['user','Релиз загружен'],'release.publish_all':['user','Релиз выпущен для всех'],'release.retire':['user','Релиз отозван'],
  'group.create':['user','Группа создана'],'model.create':['user','Модель добавлена'],'group.update':['user','Состав группы изменён'],
  'device.register':['user','Устройство зарегистрировано'],'device.block':['user','Устройство заблокировано'],'device.unblock':['user','Устройство разблокировано'],'log.export':['user','Выгрузка журнала'],
  'auth.login':['user','Вход в панель',1],'auth.failed':['user','Неудачный вход',1],'auth.locked':['user','Вход временно заблокирован',1],
  'user.create':['user','Пользователь добавлен',1],'user.update':['user','Пользователь изменён',1],'key.add':['user','Ключ добавлен',1],'key.revoke':['user','Ключ отозван',1],'token.create':['user','Токен выпущен',1],'token.revoke':['user','Токен отозван',1],
  'update.offered':['service','Обновление предложено'],'url.issued':['service','Выдана ссылка на загрузку'],'package.rejected':['service','Пакет отклонён'],'device.refused':['service','Устройству отказано'],'server.error':['service','Ошибка сервера'],
  'checkin':['device','Выход на связь'],'deployment.state':['device','Статус обновления']
};
const STATE_EV={downloading:'Идёт загрузка',downloaded:'Образ скачан',installing:'Началась установка',confirmed:'Обновление подтверждено',rolled_back:'Откат прошивки',failed:'Сбой обновления'};
const label=e=>e.event==='deployment.state'?STATE_EV[e.details.state]:EV[e.event][1];
const LOG=[];
(()=>{
  let n=0;
  const ops=USERS.slice(0,3).map(u=>u[0]),admin=USERS[0][0];
  function add(at,event,o={}){
    if(at>NOW)return;
    const e={id:'',at,source:EV[event][0],level:o.level||'info',event,message:'',details:o.details||{}};
    e.message=o.message||label(e);
    if(o.actor)e.actor_email=o.actor;
    if(o.d){e.device_serial=o.d.serial;e.hw_model=o.d.model}
    if(o.r){e.hw_model=o.r.model;e.release_version=o.r.version}
    if(o.dep)e.deployment_id=o.dep;
    if(e.source!=='user')e.request_id=uuid('req'+(++n));
    LOG.push(e);
  }
  /* цепочка одной попытки */
  ATT.forEach(a=>{
    const d=DEV.get(a.serial),r=a.r,o={d,r,dep:a.id},via=d.transport==='ble'?{via:'mobile_app'}:{};
    let t=+a.offered;const step=s=>new Date(t+=s*1000);
    const stage=a.state==='failed'?ERR[a.error][0]:{offered:0,downloading:1,downloaded:2,installing:3,confirmed:4,rolled_back:4}[a.state];
    const state=(st,sec,extra={},level,message)=>add(step(sec),'deployment.state',{...o,level,message,details:{state:st,...extra,...via}});
    const fail=()=>state('failed',20,{error:a.error,offset:a.error==='download_failed'?Math.round(r.size*.63):r.size},'error',`${ERR[a.error][1]} (${a.error})`);
    add(step(-2),'checkin',{d,details:{version:a.from,agent_version:'0.4.1',...via}});
    add(step(1),'update.offered',{...o,message:`Предложена версия ${r.version} вместо ${a.from}`,details:{from_version:a.from,version_code:Math.floor(r.code),target:r.target}});
    if(a.state==='offered')return;
    if(stage===0){fail();return}
    add(step(1),'url.issued',{...o,details:{expires_in_s:900}});
    state('downloading',3,{offset:Math.round(r.size*((a.state==='downloading'?a.pct:12)/100)),size:r.size});
    if(a.error==='download_failed')add(step(200),'url.issued',{...o,level:'warning',message:'Ссылка истекла, выдана новая',details:{reason:'expired',expires_in_s:900}});
    if(stage===1){if(a.state==='failed')fail();return}
    state('downloaded',60,{offset:r.size});
    if(stage===2){if(a.state==='failed')fail();return}
    state('installing',8);
    if(a.state==='installing')return;
    if(a.state==='failed'){fail();return}
    if(a.state==='rolled_back'){state('rolled_back',70,{error:a.error,running_version:a.from},'error',`${ERR[a.error][1]} Работает ${a.from} (${a.error})`);return}
    state('confirmed',55,{version_code:Math.floor(r.code)});
  });
  /* обычные выходы на связь */
  for(let i=0;i<9000;i++){const d=D[(i*263)%D.length],m=(i*1.7)%10080;if(d.status==='active'&&d.seen!=null&&m>=d.seen)add(ago(m),'checkin',{d,details:{version:d.version,agent_version:'0.4.1'}})}
  D.filter(d=>d.status==='blocked').forEach((d,i)=>{for(let k=0;k<4;k++)add(ago(i*53+k*1440+11),'device.refused',{d,level:'warning',message:'Запрос от заблокированного устройства отклонён',details:{status:403,path:'/d/v1/check-in'}})});
  R.forEach((r,i)=>{add(r.date,'release.upload',{actor:ops[1+i%2],r,message:`Загружен пакет ${r.model} ${r.version}, ${r.target==='all'?'для всех':'для группы'}`,details:{kid:r.kid,size:r.size,sha256:r.sha,target:r.target,group_id:r.group||undefined}});
    if(r.status==='retired')add(new Date(+r.date+86400000*3),'release.retire',{actor:ops[i%3],r})});
  add(new Date(+R[2].date+86400000),'release.publish_all',{actor:ops[1],r:R[2]});
  [['hash_mismatch',318],['unknown_key',1610],['bad_package',4400],['size_mismatch',7900]].forEach(([c,m])=>add(ago(m),'package.rejected',{level:'error',message:`Пакет отклонён: ${c}`,details:{code:c,status:422,file:'fw-esp32s3-1.3.0.otapkg',uploaded_by:ops[1]}}));
  [[47,'storage_unavailable','/d/v1/download-url',503],[890,'db_timeout','/d/v1/check-in',500],[2950,'storage_unavailable','/api/v1/releases',503],[6100,'internal','/d/v1/report',500]].forEach(([m,c,pa,s])=>add(ago(m),'server.error',{level:'error',message:`Запрос не выполнен: ${c}`,details:{code:c,path:pa,status:s}}));
  GROUPS.forEach(g=>add(g.created,'group.create',{actor:g.by,message:`Создана группа «${g.name}»`,details:{group_id:g.id,serials:g.serials.length}}));
  add(ago(1800),'group.update',{actor:ops[1],message:`Изменён состав группы «${GROUPS[0].name}»`,details:{group_id:GROUPS[0].id,added:2,removed:0}});
  for(let i=0;i<420;i++){const u=USERS[(i*7)%5][0];add(ago(i*47+5),'auth.login',{actor:u,details:{ip:`192.0.2.${10+i%40}`}})}
  [[33,'qa.stand'],[2210,'d.kovalenko'],[5020,'m.bondar']].forEach(([m,u])=>add(ago(m),'auth.failed',{actor:u+'@example.test',message:'Неверный пароль или код',details:{ip:'192.0.2.77'}}));
  add(ago(1300),'auth.locked',{actor:'qa.stand@example.test',message:'5 неудачных попыток подряд',details:{minutes:15}});
  [[640,'user.update','Роль m.bondar@example.test: viewer'],[3000,'user.create','Добавлен qa.stand@example.test'],[5200,'user.update','Отключён o.lysenko@example.test'],[7000,'key.add','Добавлен ключ prod-2026-b'],[9100,'key.revoke','Отозван ключ prod-2025'],[4100,'token.create','Выпущен токен ci-firmware'],[8200,'token.revoke','Отозван токен ci-old']]
    .forEach(([m,ev,msg])=>add(ago(m),ev,{actor:admin,message:msg}));
  D.filter(d=>d.status==='blocked').slice(0,12).forEach((d,i)=>add(ago(700+i*777),'device.block',{actor:admin,d}));
  for(let i=0;i<30;i++)add(ago(1000+i*431),'device.register',{actor:admin,d:D[4700+i]});
  add(ago(4500),'device.unblock',{actor:admin,d:D[20]});
  add(ago(2900),'log.export',{actor:ops[1],message:'Выгружено строк: 1284, csv',details:{rows:1284,format:'csv'}});
  LOG.sort((a,b)=>b.at-a.at);
  LOG.forEach((e,i)=>e.id=(e.source==='user'?'a':'s')+(LOG.length-i+100000));
})();

/* Действия пользователей (AuditEntry) хранятся и показываются отдельно от журнала устройств */
function toAudit(e){
  const action=e.event,type=action.startsWith('auth.')?'session':action.split('.')[0];
  let name='',id='';
  if(type==='release'){const r=relBy(e.hw_model,e.release_version);name=relName(r);id=r.uid}
  else if(type==='group'){const g=groupBy(e.details.group_id);name=g.name;id=g.id}
  else if(type==='device'){name=e.device_serial;id=uuid(name)}
  else if(type==='user'){name=(e.message.match(/\S+@example\.test/)||[''])[0];id=uuid(name)}
  else if(type==='key'||type==='token'){name=e.message.split(' ').pop();id=name}
  else if(type==='log'){name='Журнал устройств';id='logs'}
  else if(type==='session'){name=e.actor_email;id=uuid(name)}
  const details={name,...e.details};delete details.group_id;
  return {id:e.id,at:e.at,actor_email:e.actor_email,action,object_type:type,object_id:id,details};
}
const AUDIT=LOG.filter(e=>e.source==='user').map(toAudit);
for(let i=LOG.length-1;i>=0;i--)if(LOG[i].source==='user')LOG.splice(i,1);
