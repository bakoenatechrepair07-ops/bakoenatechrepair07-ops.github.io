document.addEventListener('DOMContentLoaded',function(){
  const menuButton=document.querySelector('.menu'),nav=document.querySelector('.header nav');
  if(menuButton&&nav){menuButton.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

  const overlay=document.getElementById('cart-overlay'),itemsBox=document.getElementById('cart-items');
  let cart=[];try{cart=JSON.parse(localStorage.getItem('bakoenaCart')||'[]');if(!Array.isArray(cart))cart=[]}catch(e){cart=[]}
  const money=n=>'R'+Number(n).toFixed(0);
  function save(){try{localStorage.setItem('bakoenaCart',JSON.stringify(cart))}catch(e){}}
  function render(){
    const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+x.price*x.qty,0);
    ['cart-count','cart-count-inline'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=count});
    const totalEl=document.getElementById('cart-total');if(totalEl)totalEl.textContent=money(total);
    const checkout=document.getElementById('checkout-whatsapp');if(checkout)checkout.disabled=!cart.length;
    if(!itemsBox)return;
    if(!cart.length){itemsBox.innerHTML='<p class="cart-empty">Your cart is empty. Add a product to get started.</p>';return}
    itemsBox.innerHTML=cart.map((item,i)=>`<article class="cart-row"><div><h3>${escapeText(item.name)}</h3><small>${money(item.price)} each</small><div class="cart-controls"><button type="button" data-action="minus" data-index="${i}" aria-label="Decrease quantity">−</button><b>${item.qty}</b><button type="button" data-action="plus" data-index="${i}" aria-label="Increase quantity">+</button><button type="button" data-action="remove" data-index="${i}" aria-label="Remove item">×</button></div></div><strong class="cart-line-total">${money(item.price*item.qty)}</strong></article>`).join('');
  }
  function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function openCart(){overlay.classList.add('show');overlay.setAttribute('aria-hidden','false');render()}
  function closeCart(){overlay.classList.remove('show');overlay.setAttribute('aria-hidden','true')}
  document.querySelectorAll('.add-cart').forEach(btn=>{if(!btn.dataset.price)return;btn.addEventListener('click',()=>{const name=btn.dataset.name,price=Number(btn.dataset.price);const found=cart.find(x=>x.name===name);if(found)found.qty++;else cart.push({name,price,qty:1});save();render();openCart()})});
  ['open-cart','open-cart-inline'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('click',openCart)});
  const close=document.getElementById('close-cart'),cont=document.getElementById('continue-shopping');
  if(close)close.addEventListener('click',closeCart);if(cont)cont.addEventListener('click',closeCart);
  if(overlay)overlay.addEventListener('click',e=>{if(e.target===overlay)closeCart()});
  if(itemsBox)itemsBox.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const i=Number(b.dataset.index),action=b.dataset.action;if(!cart[i])return;if(action==='plus')cart[i].qty++;if(action==='minus')cart[i].qty--;if(action==='remove'||cart[i].qty<=0)cart.splice(i,1);save();render()});
  const checkout=document.getElementById('checkout-whatsapp');
  if(checkout)checkout.addEventListener('click',()=>{if(!cart.length)return;const lines=cart.map(x=>`${x.name} x ${x.qty} = ${money(x.price*x.qty)}`).join('\n');const total=cart.reduce((s,x)=>s+x.price*x.qty,0);const msg=`Hello Bakoena Tech & Repair. I would like to place an order:\n\n${lines}\n\nSubtotal: ${money(total)}\n\nPlease confirm stock and collection/delivery arrangements.`;window.open('https://wa.me/27682796195?text='+encodeURIComponent(msg),'_blank','noopener')});
  render();

  const reviewForm=document.getElementById('review-form');
  if(reviewForm){
    reviewForm.addEventListener('submit',function(e){
      e.preventDefault();
      const name=document.getElementById('review-name').value.trim()||'Not provided';
      const service=document.getElementById('review-service').value;
      const rating=document.getElementById('review-rating').value;
      const message=document.getElementById('review-message').value.trim();
      if(!service||!rating||!message){alert('Please complete the service, rating and feedback fields.');return;}
      const text=`Hello Bakoena Tech & Repair. I would like to share my customer feedback.\n\nName: ${name}\nExperience: ${service}\nRating: ${rating}\nFeedback: ${message}\n\nI confirm this feedback is based on my own experience.`;
      window.open('https://wa.me/27682796195?text='+encodeURIComponent(text),'_blank','noopener');
    });
  }
});