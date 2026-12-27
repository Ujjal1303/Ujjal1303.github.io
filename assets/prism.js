(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const shapes=['M4 5h6v6H4zM14 13h6v6h-6zM10 8h7v5M7 11v5h7','M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16','M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0','M4 9h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10h2a3 3 0 0 1 0 6h-2M9 6l2-4m2 4 2-4','M2 8l10-5 10 5-10 5ZM3 13l9 5 9-5M3 17l9 5 9-5','M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0','M3 12h5l3-8 3 16 3-8h4','M8 3h8m-6 0v7l-6 10h16l-6-10V3M8 14h8','M4 20V9h3v11zm6 0V4h3v16zm6 0v-7h3v7z','M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10','M6 3v18M6 15c0-6 12 0 12-8M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0','M7 4H3v16h4M17 4h4v16h-4M10 16l4-8']
function icon(d){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'}
;['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6','M3 4h18v13H9l-5 4v-4H3zM8 10h8'].forEach((d,i)=>{const el=all('.uv.dock button')[i];if(el)el.innerHTML=icon(d)+el.textContent.replace('☰ ','')})
const home=$('#home:not(.study)')
if(!home){
 if(!reduced.matches)all('body.plus main>*,body.plus main .tile').filter(el=>!el.matches('.tiles')).forEach((el,n)=>el.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:400,delay:Math.min(n,6)*70,fill:'backwards',easing:'ease-out'}))
 return
}
const style=document.createElement('style')
style.textContent='.loop span:before{content:"";width:19px;height:19px;flex:none;background:var(--cyan);mask:var(--symbol) center/contain no-repeat}.loop span:nth-child(3n+2):before{background:var(--violet)}'+shapes.map((d,i)=>'.loop span:nth-child('+(i+1)+'){--symbol:url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="black" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+d+'"/></svg>')+'")}').join('')
document.head.append(style)
const motion=$('#motion')
motion.onclick=()=>{let paused=home.classList.toggle('frozen');motion.textContent=paused?'▶':'Ⅱ';motion.setAttribute('aria-label',paused?'Resume motion':'Pause motion')}
if(!reduced.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const item of entries){
   if(!item.isIntersecting)continue
   observer.unobserve(item.target)
   if(home.classList.contains('frozen')||reduced.matches)continue
   const el=item.target
   const n=[...el.parentElement.children].indexOf(el)
   el.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],
   {duration:420,delay:Math.min(n%3,2)*65,easing:'ease-out',fill:'backwards'})
  }
 },{rootMargin:'0px 0px -3% 0px'})
 all('.facts>div,#about>div,#projects .grid>*,#experience .split>div,#credentials .grid>*,#contact .wrap').forEach(el=>observer.observe(el))
}
})()
