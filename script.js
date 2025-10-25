document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();

  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');
  hamburger?.addEventListener('click', ()=>{
    menu.style.display = menu.style.display === 'flex' ? '' : 'flex';
  });

  const modal = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close');
  const modalClose2 = document.getElementById('modal-close-2');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPrice = document.getElementById('modal-price');

  document.querySelectorAll('.view-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const card = e.target.closest('.product-card');
      modalImg.src = card.querySelector('img').src;
      modalTitle.textContent = card.dataset.name;
      modalDesc.textContent = card.dataset.desc;
      modalPrice.textContent = $${card.dataset.price};
      modal.setAttribute('aria-hidden','false');
    });
  });

  modalClose?.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modalClose2?.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));

  document.querySelectorAll('.add-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const name = e.target.closest('.product-card').dataset.name;
      alert(${name} agregado al carrito (demo).);
    });
  });

  document.getElementById('contact-form')?.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Gracias por contactarnos. Te responderemos pronto 💕');
    e.target.reset();
  });
});
