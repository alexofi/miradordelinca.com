
(() => {
 const dialog = document.querySelector('.mf-dialog');
 if (!dialog || typeof dialog.showModal !== 'function') return;
 const items = Array.from(document.querySelectorAll('[data-mf-photo]'));
 const photo = dialog.querySelector('.mf-full');
 let current = 0;
 let opener;
 function display(index) {
   current = (index + items.length) % items.length;
   photo.src = items[current].href;
   photo.alt = items[current].querySelector('img').alt;
 }
 items.forEach((item, index) => item.addEventListener('click', event => {
   event.preventDefault();
   opener = item;
   display(index);
   dialog.showModal();
 }));
 dialog.querySelector('.mf-close').addEventListener('click', () => dialog.close());
 dialog.querySelector('.mf-prev').addEventListener('click', () => display(current - 1));
 dialog.querySelector('.mf-next').addEventListener('click', () => display(current + 1));
 dialog.addEventListener('keydown', event => {
   if (event.key === 'ArrowLeft') { event.preventDefault(); display(current - 1); }
   if (event.key === 'ArrowRight') { event.preventDefault(); display(current + 1); }
 });
 dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
 dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();
