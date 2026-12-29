document.documentElement.classList.remove('no-js');
const header=document.querySelector('.header');
const toggle=document.querySelector('.menu-toggle');
const mobile=document.querySelector('.mobile-nav');
const close=document.querySelector('.close-menu');
function onScroll(){if(header)header.classList.toggle('scrolled',window.scrollY>40)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(toggle&&mobile){toggle.addEventListener('click',()=>mobile.classList.add('open'));close?.addEventListener('click',()=>mobile.classList.remove('open'));mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')))}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
if(window.gsap){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero-content>*',{y:35,opacity:0,duration:1,stagger:.12,ease:'power3.out',delay:.15});gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{y:28,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));}
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry - '+(d.get('name')||''));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nCompany: ${d.get('company')||''}\nService: ${d.get('service')||''}\n\n${d.get('message')}`);window.location.href=`mailto:info@alhassanllc.com?subject=${subject}&body=${body}`;});}
