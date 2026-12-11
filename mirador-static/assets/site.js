
(()=>{
 'use strict';
 const root=document.getElementById('mi-site'); if(!root)return; const phone=root.dataset.whatsapp||'51916387587';
 const menu=root.querySelector('#mi-menu'),nav=root.querySelector('#mi-nav');
 menu.hidden=false;nav.classList.add('js-nav');
 const closeMenu=()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false')};
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open))});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){const wasOpen=nav.classList.contains('is-open');closeMenu();if(wasOpen)menu.focus()}});
 const form=root.querySelector('#mi-booking'); if(!form)return; const arrival=root.querySelector('#mi-arrival'),departure=root.querySelector('#mi-departure'),room=root.querySelector('#mi-room'),status=root.querySelector('#mi-status');
 const localDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=localDate(new Date());arrival.min=today;departure.min=today;
 arrival.addEventListener('change',()=>{arrival.setCustomValidity('');if(!arrival.value)return;const next=new Date(arrival.value+'T12:00:00');next.setDate(next.getDate()+1);departure.min=localDate(next);if(departure.value&&departure.value<=arrival.value)departure.value='';departure.setCustomValidity('');status.textContent=''});
 departure.addEventListener('change',()=>{departure.setCustomValidity('');status.textContent=''});
 root.querySelectorAll('[data-room]').forEach(a=>a.addEventListener('click',()=>{room.value=a.dataset.room}));
 root.querySelector('#mi-submit').hidden=false;root.querySelector('#mi-form-note').hidden=false;root.querySelector('#mi-fallback').hidden=true;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(departure.value<=arrival.value){departure.setCustomValidity('La salida debe ser posterior a la llegada.');departure.reportValidity();return}
  if(arrival.value<localDate(new Date())){arrival.setCustomValidity('Elige una fecha de llegada actual o futura.');arrival.reportValidity();return}
  arrival.setCustomValidity('');
  const display=s=>s.split('-').reverse().join('/');
  const message='Hola, Milagros. Quisiera consultar disponibilidad en Hospedaje Mirador Inca.\nLlegada: '+display(arrival.value)+'\nSalida: '+display(departure.value)+'\nPersonas: '+root.querySelector('#mi-guests').value+'\nHabitación: '+room.value+'\n¿Me confirmas la tarifa, los servicios incluidos y las condiciones de reserva?';
  const url='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
  status.textContent='Tu consulta está lista. Revisa el mensaje en WhatsApp antes de enviarlo.';
  const fallback=root.querySelector('#mi-fallback');fallback.href=url;fallback.hidden=false;fallback.textContent='Abrir mi consulta en WhatsApp ↗';
  window.open(url,'_blank','noopener,noreferrer');
 });
})();
