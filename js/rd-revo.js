(function(){if(window.__rvRD)return;window.__rvRD=1;
var K='3b203c039d42a5a70f3554d4a3443833',CONV='Revo - Site',AGENDA='https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ11-f7yM2FvvSC3cqWWe1of_XD8_HP_3fKQIGuaSKDHaFkK7ELpnQIoFfr5Fn0ve_F_Qz5T7xyw',PP='https://www.segbox.com/politica-de-privacidade';
var live=/(^|\.)segbox\.com$/.test(location.hostname)||window.__rvRDForce,T0=Date.now();
function F(){return document.querySelector('[data-contact]')}
function alertMsg(f,t){var a=f.querySelector('[data-form-alert]');if(a){a.textContent='';a.textContent=t;a.classList.remove('rv-sr');a.classList.add('rv-field__hint')}}
function add(){var f=F();if(!f||f.querySelector('[name=aceite]'))return;var foot=f.querySelector('.rv-contact__foot');if(!foot)return;
var st=document.createElement('style');st.textContent='.rv-consent{margin:4px 0 0}.rv-consent .rv-check{font-size:14px;line-height:20px}.rv-consent a{color:inherit;text-decoration:underline}.rv-consent.is-error .rv-check__box{border-color:var(--rv-danger,#d64545)}';document.head.appendChild(st);
var w=document.createElement('div');w.className='rv-field rv-consent';
w.innerHTML='<label class="rv-check"><input type="checkbox" name="aceite" value="sim" required aria-required="true" aria-describedby="f-aceite-err"><span class="rv-check__box"><svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span><span class="rv-check__text"><span>Concordo com a <a href="'+PP+'" target="_blank" rel="noopener">Política de Privacidade</a> e aceito receber comunicações do Revo Studio.*</span></span></label><p class="rv-field__hint" id="f-aceite-err" data-err hidden>Marque a caixa de concordância para enviar.</p>';
f.insertBefore(w,foot);
var hp=document.createElement('input');hp.type='text';hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';f.appendChild(hp);
var c=w.querySelector('input');c.addEventListener('change',function(){if(c.checked){w.classList.remove('is-error');c.removeAttribute('aria-invalid');w.querySelector('[data-err]').hidden=true}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
function junk(v){return String(v||'').split(/\s+/).some(function(w){if(w.length<6)return false;if(/\d/.test(w)&&/[a-z]/i.test(w))return true;var s=0,p=null;for(var i=0;i<w.length;i++){var ch=w.charAt(i),u=ch!==ch.toLowerCase()?1:(ch!==ch.toUpperCase()?0:null);if(u===null)continue;if(p!==null&&u!==p)s++;p=u}return w.length>=8&&s>=4})}
function v(f,n){var e=f.elements[n];return e?String(e.value||'').trim():''}
function fErr(e,b){var w=e.closest('.rv-field');if(!w)return;w.classList.toggle('is-error',b);if(b)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');var m=w.querySelector('[data-err]');if(m)m.hidden=!b}
function badFields(f){var need=['empresa','cargo'].some(function(n){return f.elements[n]&&v(f,n).length<2});if(!need)return[];return Array.prototype.filter.call(f.querySelectorAll('input[required],textarea[required]'),function(e){if(e.name==='aceite')return false;var t=String(e.value||'').trim();return (e.name==='empresa'||e.name==='cargo')?t.length<2:!t})}
function isBot(f){if(v(f,'website'))return true;if(Date.now()-T0<2500)return true;var n=0;['nome','sobrenome','mensagem'].forEach(function(k){if(junk(v(f,k)))n++});return n>=2}
window.addEventListener('submit',function(ev){var f=ev.target;if(!f||!f.matches||!f.matches('[data-contact]'))return;
if(isBot(f)){ev.preventDefault();ev.stopImmediatePropagation();f.reset();alertMsg(f,'Mensagem recebida.');return}
var bf=badFields(f);if(bf.length){ev.preventDefault();ev.stopImmediatePropagation();bf.forEach(function(e){fErr(e,true)});alertMsg(f,'Revise os campos marcados.');bf[0].focus();return}
var c=f.querySelector('[name=aceite]');if(c&&!c.checked){ev.preventDefault();ev.stopImmediatePropagation();var w=c.closest('.rv-consent');w.classList.add('is-error');c.setAttribute('aria-invalid','true');w.querySelector('[data-err]').hidden=false;alertMsg(f,'Marque a caixa de concordância para enviar.');c.focus()}},true);
document.addEventListener('submit',function(ev){var f=ev.target;if(!f||!f.matches||!f.matches('[data-contact]'))return;var b=f.querySelector('button[type=submit]');if(!b||b.getAttribute('aria-busy')!=='true')return;
var d=v(f,'whatsapp').replace(/\D/g,'');if(d.length>11&&d.indexOf('55')===0)d=d.slice(2);
var p={conversion_identifier:CONV,email:v(f,'email'),name:[v(f,'nome'),v(f,'sobrenome')].filter(Boolean).join(' '),cf_sobrenome:v(f,'sobrenome'),company_name:v(f,'empresa'),job_title:v(f,'cargo'),mobile_phone:'+55'+d,cf_mensagem:v(f,'mensagem'),cf_pagina_de_origem:'revo.segbox.com'+location.pathname,legal_bases:[{category:'communications',type:'consent',status:'granted'}]};
if(!live)return;
var t0=Date.now(),go=function(){setTimeout(function(){location.href=AGENDA},Math.max(0,1600-(Date.now()-t0)))};
fetch('https://api.rd.services/platform/conversions?api_key='+K,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({event_type:'CONVERSION',event_family:'CDP',payload:p})}).then(function(r){if(!r.ok)throw 0;setTimeout(function(){var done=document.querySelector('.form__done');if(done)done.innerHTML='<h3>Mensagem recebida.</h3><p>Agora escolha o melhor horário na agenda. Abrindo...</p>'},650);go()}).catch(function(){setTimeout(function(){var done=document.querySelector('.form__done');if(done)done.innerHTML='<h3>Não conseguimos enviar agora.</h3><p>Tente de novo em alguns instantes ou escreva para contato@segbox.com.</p>'},700)})},false);
})();
