"use strict";
/* Общий каркас мобильного макета: значки панели, шапка, нижнее меню, листы, роль. Данные вымышлены.
   Параметры адреса: role=viewer|operator|admin, theme=light|dark, sheet=<id>, kb=1 (клавиатура), typed=1. */
const SPRITE="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><symbol id=\"i-a-pass\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/></g></symbol><symbol id=\"i-a-totp\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2 2l20 20M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264\"/></symbol><symbol id=\"i-a-off\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M4.929 4.929L19.07 19.071\"/></g></symbol><symbol id=\"i-a-on\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/></g></symbol><symbol id=\"i-a-del\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></symbol><symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 6L9 17l-5-5\"/></symbol><symbol id=\"i-back\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/></g></symbol><symbol id=\"i-down\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10l5 5l5-5\"/></g></symbol><symbol id=\"i-spin\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/></g></symbol><symbol id=\"i-warn\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01\"/></symbol><symbol id=\"i-info\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m0-4h.01\"/></g></symbol><symbol id=\"i-right\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5 12h14m-7-7l7 7l-7 7\"/></symbol><symbol id=\"i-left\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m15 18l-6-6l6-6\"/></symbol><symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M18 6L6 18M6 6l12 12\"/></symbol><symbol id=\"i-box\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12\"/><path d=\"M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15\"/></g></symbol><symbol id=\"i-clock\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/></g></symbol><symbol id=\"i-slash\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M4.929 4.929L19.07 19.071\"/></g></symbol><symbol id=\"i-lock\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></g></symbol><symbol id=\"i-dot\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"currentColor\"/></symbol><symbol id=\"i-chip\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2\"/><rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\"/><rect width=\"8\" height=\"8\" x=\"8\" y=\"8\" rx=\"1\"/></g></symbol><symbol id=\"i-layers\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/></g></symbol><symbol id=\"i-group\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/></g></symbol><symbol id=\"i-key\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/></g></symbol><symbol id=\"i-users\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1m20-6v-1a3 3 0 0 0-3-3h-4\"/><circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"8\" cy=\"11\" r=\"3\"/></g></symbol><symbol id=\"i-list\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13\"/></symbol><symbol id=\"i-wave\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/></symbol><symbol id=\"i-more\" viewBox=\"0 0 24 24\"><g stroke-width=\"2.5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/></g></symbol><symbol id=\"i-filter\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2 5h20M6 12h12m-9 7h6\"/></symbol></svg>";
const P=new URLSearchParams(location.search);
const RANK={viewer:0,operator:1,admin:2};
const role=P.get('role') in RANK?P.get('role'):'admin';
const theme=P.get('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.documentElement.dataset.theme=theme;
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const EMAIL={admin:'admin@example.test',operator:'operator@example.test',viewer:'viewer@example.test'};

/* ссылки сохраняют роль и тему */
const keep=href=>{
  const u=new URL(href,location.href);
  for(const k of ['role','theme']) if(P.get(k)&&!u.searchParams.has(k)) u.searchParams.set(k,P.get(k));
  return u.href;
};

const body=document.body;
body.insertAdjacentHTML('afterbegin',SPRITE);
const main=document.querySelector('main');

/* шапка: data-title, data-back="файл.html" */
if(body.dataset.title){
  const bar=document.createElement('header');
  bar.className='appbar';
  const back=body.dataset.back;
  bar.innerHTML=(back?`<a class="back" href="${back}" aria-label="Назад">${ic('left')}</a>`:'')+`<h1>${body.dataset.title}</h1>`;
  const tpl=document.getElementById('bar');
  if(tpl) bar.append(tpl.content.cloneNode(true));
  main.before(bar);
}

/* Пароли: минимум и максимум как в сервисе (MIN_PASSWORD, 128) */
const PASS_MIN=12;
const passField=(id,label,auto,hint='')=>`<div class="field"><label for="${id}">${label}</label><input id="${id}" type="password" autocomplete="${auto}">${hint?`<span class="hint">${hint}</span>`:''}</div>`;
const passErr={current:['pw-old','Неверный текущий пароль. Попытка учтена как неудачный вход.'],short:['pw-new','Пароль: от 12 до 128 символов.'],match:['pw-again','Пароли не совпадают.']};
const passClear=form=>{form.querySelectorAll('.err').forEach(e=>e.remove());form.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'))};
const passError=(form,kind)=>{
  const [id,text]=passErr[kind],input=form.querySelector(`[id$="${id}"]`);
  passClear(form);
  input.setAttribute('aria-invalid','true');input.insertAdjacentHTML('afterend',`<span class="err" role="alert">${ic('x')}${text}</span>`);input.focus();
};
addEventListener('submit',e=>{
  const form=e.target,kind=form.dataset.pass;if(!kind)return;
  e.preventDefault();
  const val=id=>form.querySelector(`[id$="${id}"]`).value,next=val('pw-new');
  if(next.length<PASS_MIN||next.length>128) return passError(form,'short');
  if(kind==='own'){
    if(next!==val('pw-again')) return passError(form,'match');
    /* макет: текущий пароль проверять нечем, неверным считается только пустой */
    if(!val('pw-old')) return passError(form,'current');
  }
  document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);
  toast(kind==='own'?'Пароль изменён. Остальные сеансы завершены':'Пароль задан. Сеансы пользователя завершены');
});

/* нижнее меню и лист «Ещё»: data-section */
const section=body.dataset.section;
if(section){
  const TABS=[['dashboard','Дашборд','wave'],['devices','Устройства','chip'],['releases','Релизы','layers'],['log','Журнал','list']];
  const MORE=[['groups','Группы','group'],['models','Модели','box'],['audit','Действия пользователей','clock'],['keys','Ключи','key','admin'],['users','Пользователи','users','admin']];
  const cur=id=>section===id?' aria-current="page"':'';
  const inMore=MORE.some(m=>m[0]===section);
  const link=m=>`<a class="link" href="${m[0]}.html"${cur(m[0])}><span class="tap" style="gap:12px">${ic(m[2])}${m[1]}</span>${ic('right')}</a>`;
  body.insertAdjacentHTML('beforeend',
    (body.classList.contains('has-bar')?'':`<nav class="tabbar" aria-label="Разделы">${TABS.map(t=>`<a href="${t[0]}.html"${cur(t[0])}>${ic(t[2])}${t[1]}</a>`).join('')}<button data-sheet="more"${inMore?' aria-current="page"':''}>${ic('more')}Ещё</button></nav>`)+
    `<div class="sheet" id="more" hidden role="dialog" aria-modal="true" aria-label="Ещё"><div class="sheet-box">
      <div class="sheet-head"><h2>Ещё</h2><button class="btn" data-close aria-label="Закрыть">${ic('x')}</button></div>
      <div class="sheet-body flush">${MORE.filter(m=>!m[3]).map(link).join('')}
      ${role==='admin'?`<p class="sm muted" style="margin:0;padding:12px 16px 4px;border-bottom:1px solid var(--line)">Администрирование</p>${MORE.filter(m=>m[3]).map(link).join('')}`:''}
      <div style="padding:12px 16px 16px"><b>${EMAIL[role]}</b><p class="meta">Роль: ${role}</p><button class="btn block" data-sheet="mypass">Сменить пароль</button><a class="btn block" href="login.html">Выйти</a></div></div>
    </div></div>
    <div class="sheet" id="mypass" hidden role="dialog" aria-modal="true" aria-label="Сменить свой пароль"><div class="sheet-box">
      <div class="sheet-head"><h2>Сменить свой пароль</h2><button class="btn" data-close aria-label="Закрыть">${ic('x')}</button></div>
      <div class="sheet-body"><p>Старый пароль перестанет действовать. Этот сеанс останется, остальные ваши сеансы завершатся.</p>
        <form id="mypass-form" data-pass="own" novalidate>${passField('pw-old','Текущий пароль','current-password')}${passField('pw-new','Новый пароль','new-password','Не короче 12 символов.')}${passField('pw-again','Повторите новый пароль','new-password')}</form></div>
      <div class="sheet-foot"><button class="btn" data-close>Отмена</button><button class="btn primary" type="submit" form="mypass-form">Сменить пароль</button></div>
    </div></div>`);
}

/* что видно какой роли: data-min="operator", data-only="viewer" */
document.querySelectorAll('[data-min]').forEach(e=>{if(RANK[role]<RANK[e.dataset.min]) e.remove()});
document.querySelectorAll('[data-only]').forEach(e=>{if(e.dataset.only!==role) e.remove()});
/* варианты одного экрана: data-if="step=code|setup"; значения по умолчанию в <body data-defaults="step=password"> */
const DEF=new URLSearchParams(body.dataset.defaults||'');
document.querySelectorAll('[data-if]').forEach(e=>{
  const [k,v]=e.dataset.if.split('=');
  if(!v.split('|').includes(P.get(k)||DEF.get(k)||'')) e.remove();
});

/* радио-группа: удалённый вариант мог снять отметку с оставшегося */
document.querySelectorAll('input[checked]').forEach(i=>i.checked=true);

const open=id=>{
  document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);
  const s=document.getElementById(id);
  if(!s) return;
  s.hidden=false;
  const pass=s.querySelector('form[data-pass]');
  if(pass){pass.reset();passClear(pass)}
  /* без focus(): на странице обзора он прокручивал бы к кадру */
  if(P.get('kb')){const b=s.querySelector('.sheet-body');b.scrollTop=b.scrollHeight}
};
const toast=text=>{
  document.querySelector('.toast')?.remove();
  body.insertAdjacentHTML('beforeend',`<div class="toast" role="status">${text}</div>`);
  setTimeout(()=>document.querySelector('.toast')?.remove(),4000);
};
/* подтверждение вводом версии */
const check=input=>input.closest('.sheet').querySelector('[data-need]').disabled=input.value.trim()!==input.dataset.confirm;
document.querySelectorAll('[data-confirm]').forEach(i=>{if(P.get('typed')) i.value=i.dataset.confirm;check(i)});
addEventListener('input',e=>{if(e.target.dataset.confirm) check(e.target)});
addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(a&&!a.getAttribute('href').startsWith('#')){a.href=keep(a.getAttribute('href'));return}
  const b=e.target.closest('button');
  if(e.target.classList.contains('sheet')){e.target.hidden=true;return}
  if(!b) return;
  if(b.dataset.close!==undefined) b.closest('.sheet').hidden=true;
  if(b.dataset.sheet) open(b.dataset.sheet);
  if(b.dataset.toast){document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);toast(b.dataset.toast)}
  if(b.dataset.remove!==undefined) b.remove();
  if(b.getAttribute('aria-pressed')!==null) b.parentElement.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(b.dataset.go) location.href=keep(b.dataset.go);
});
addEventListener('keydown',e=>{if(e.key==='Escape') document.querySelectorAll('.sheet').forEach(s=>s.hidden=true)});
if(P.get('sheet')) open(P.get('sheet'));
/* err=current|match|short: показать ошибку в открытом листе своего пароля */
if(P.get('sheet')==='mypass'&&P.get('err') in passErr) passError(document.getElementById('mypass-form'),P.get('err'));
if(P.get('kb')){
  body.classList.add('kb');
  body.insertAdjacentHTML('beforeend','<div class="kbd" aria-hidden="true">Клавиатура телефона<br>(изображение для макета, 300 px)</div>');
}
