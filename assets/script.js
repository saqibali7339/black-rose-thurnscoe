
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),m=document.querySelector('.menu');
 if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open')});}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
 var f=document.getElementById('enquiry');
 if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
   var name=document.getElementById('name').value,svc=document.getElementById('service').value,msg=document.getElementById('message').value;var em=document.getElementById('email'),ph=document.getElementById('phone');var extra=((em&&em.value)?' Email: '+em.value+'.':'')+((ph&&ph.value)?' Phone: '+ph.value+'.':'');
   var text='Hello Nicola, I am '+name+'. I would like to enquire about '+svc+'. '+msg+extra;
   window.open('https://wa.me/447933551833?text='+encodeURIComponent(text),'_blank');
   var out=document.getElementById('form-note');
   if(out){out.textContent='WhatsApp opened in a new tab with your message ready to send.';}
 });}
});
