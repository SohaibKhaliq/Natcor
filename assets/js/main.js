document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('.faq-q').forEach(function(b){b.addEventListener('click',function(){var a=b.nextElementSibling;var open=a.classList.contains('open');document.querySelectorAll('.faq-a').forEach(function(x){x.classList.remove('open')});if(!open)a.classList.add('open');});});
 var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
 var f=document.getElementById('estimate-form');if(f)f.addEventListener('submit',function(e){e.preventDefault();var m=document.getElementById('form-msg');if(m){m.style.display='block';m.textContent='Thank you — your request has been noted. Mario Pinto will contact you on the number you gave to arrange your free estimate.';}f.reset();});
});
