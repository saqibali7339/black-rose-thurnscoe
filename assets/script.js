
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),m=document.querySelector('.menu');
 if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open')});}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
 var f=document.getElementById('enquiry');
 if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
   var name=document.getElementById('name').value,svc=document.getElementById('service').value,msg=document.getElementById('message').value;
   var text='Hello Nicola, I am '+name+'. I would like to enquire about '+svc+'. '+msg;
   window.open('https://ig.me/m/theblackrosethurnscoe','_blank');
   var out=document.getElementById('form-note');
   if(out){out.textContent='Instagram messages opened in a new tab. Please paste this message: "'+text+'"';}
 });}
});
