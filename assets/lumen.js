(()=>{
 const hero=document.querySelector('#home:not(.study)')
 if(!hero)return
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 document.addEventListener('submit',e=>{
   if(e.target.id!=='brief')return
   e.preventDefault()
   const data=new FormData(e.target)
   const destination=document.querySelector('#contact .address a').href
   location.href=destination+'?subject=Portfolio%20enquiry&body='+encodeURIComponent(data.get('note')+'\n\n'+data.get('sender')+'\n'+data.get('reply'))
 })
 if(!('IntersectionObserver' in window)||reduce.matches)return
 const reveal=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting)continue
     reveal.unobserve(target)
     if(hero.classList.contains('frozen')||reduce.matches)continue
     target.animate([{opacity:0,transform:'translateY(34px)',clipPath:'inset(0 0 100% 0)'},{opacity:1,transform:'translateY(0)',clipPath:'inset(0 0 0% 0)'}],{duration:720,easing:'cubic-bezier(.19,1,.22,1)'})
   }
 },{rootMargin:'0px 0px -4% 0px'})
 document.querySelectorAll('#root .section h2,#root .timeline details,#root .education details,#root .briefWrap').forEach(el=>reveal.observe(el))
})()
