(function(){
var S=':is(.card,.deck,.summary,.face,.panel,.opt)', B=':is(.btn,.ghost,.mode,.badge)';
/* name: [bg, surface, ink, soft, accent, line, font, surface css, page css] */
var T={
minimalism:['#fff','#fff','#111','#555','#111','#eee',"'Work Sans'",'border-width:0 0 1px!important;border-radius:0!important',''],
futuristic:['#070b1a','#111a33','#eef4ff','#a9b8d8','#4fd8ff','#26365f',"'Orbitron'",'border-radius:22px 4px!important;box-shadow:0 0 24px #4fd8ff22','body{background-image:radial-gradient(circle at 80% 0,#1b2f6b,transparent 55%)!important}'],
vector:['#eaf6ff','#fff','#172554','#475569','#ff5a36','#172554',"'Work Sans'",'border:3px solid var(--ink)!important;border-radius:24px!important','.card:nth-child(odd),.deck:nth-child(odd){background:#ffe08a!important}'],
collage:['#e8dfcf','#fffdf6','#222','#4d473d','#c2341d','#b9ad97',"'Playfair Display'",'border-radius:2px!important;box-shadow:3px 6px 14px #0003','.card,.deck{rotate:-1.2deg}.card:nth-child(even),.deck:nth-child(even){rotate:1.4deg;background:#f6e7a9!important}'],
retro:['#f3e2b8','#fbf0d0','#3b2414','#6b4a32','#c4501b','#3b2414',"'VT323'",'border:3px double var(--ink)!important;border-radius:14px!important;box-shadow:5px 5px 0 #2f7f78','header{border-bottom:8px double #c4501b!important}'],
cyberpunk:['#0b0014','#180a26','#f7f3ff','#c2b5d8','#ff2bd6','#00f0ff',"'Orbitron'",'border-radius:0!important;box-shadow:4px 4px 0 #00f0ff;clip-path:polygon(0 0,95% 0,100% 8%,100% 100%,0 100%)','h1,h2,h3{text-shadow:2px 0 #00f0ff}'],
popart:['#ffe600','#fff','#111','#222','#e5006a','#111',"'Bangers'",'border:4px solid #111!important;border-radius:6px!important;box-shadow:8px 8px 0 #111','body{background-image:radial-gradient(#ff5c00 2px,transparent 2px)!important;background-size:16px 16px!important}'],
pixel:['#1d2b53','#29366f','#fff1e8','#c2c3c7','#ffec27','#fff1e8',"'Press Start 2P'",'border:4px solid var(--ink)!important;border-radius:0!important;box-shadow:6px 6px 0 #000','h1,h2,h3,#card-word{line-height:1.5!important;font-size:clamp(18px,3vw,30px)!important}'],
editorial:['#fbfaf7','#fbfaf7','#181818','#4a4a4a','#9b1c1c','#222',"'Playfair Display'",'border-width:2px 0 0!important;border-radius:0!important','header{border-bottom:4px double var(--ink)!important}'],
swiss:['#f4f4f1','#f4f4f1','#000','#222','#e30613','#000',"Helvetica,Arial",'border-width:6px 0 0!important;border-radius:0!important','h1,h2,h3{letter-spacing:-.05em!important}.brush{font-family:Helvetica,Arial!important;transform:none!important}'],
neobrutalism:['#fef6e4','#fff','#000','#222','#7c3aed','#000',"'Work Sans'",'border:3px solid #000!important;border-radius:8px!important;box-shadow:7px 7px 0 #000','.card:nth-child(3n+1),.deck:nth-child(3n+1){background:#b8f34a!important}.card:nth-child(3n+2),.deck:nth-child(3n+2){background:#ff9ecd!important}'],
neumorphism:['#e4e9f0','#e4e9f0','#263044','#4b566b','#3f51d9','#e4e9f0',"'Work Sans'",'border:0!important;border-radius:24px!important;box-shadow:9px 9px 18px #bcc3ce,-9px -9px 18px #fff',''],
bento:['#f2f2f4','#fff','#15151a','#55555f','#4f46e5','#e2e2e8',"'Work Sans'",'border-radius:26px!important','@media(min-width:800px){.grid,#deck-grid{grid-template-columns:repeat(4,1fr)!important;grid-auto-flow:dense}.grid .card:nth-child(1),#deck-grid .deck:nth-child(6n+1){grid-column:span 2;grid-row:span 2}.grid .card:nth-child(1){background:#4f46e5!important;--ink:#fff;--soft:#eee;--blue:#fff;--dim:#ddd;color:#fff}.grid .card:nth-child(4),.grid .card:nth-child(5){grid-column:span 2}}'],
bauhaus:['#f1ead9','#f1ead9','#151515','#333','#d62718','#151515',"'Jost'",'border:3px solid var(--ink)!important;border-radius:0 40px 0 0!important','.card:nth-child(3n+1),.deck:nth-child(3n+1){border-top:14px solid #d62718!important}.card:nth-child(3n+2),.deck:nth-child(3n+2){border-top:14px solid #1e4fa3!important}.card:nth-child(3n),.deck:nth-child(3n){border-top:14px solid #f2b705!important}']
};
var font=document.createElement('link');font.rel='stylesheet';
font.href='https://fonts.googleapis.com/css2?family=Bangers&family=Jost:wght@500;800&family=Orbitron:wght@500;800&family=Playfair+Display:wght@500;800&family=Press+Start+2P&family=VT323&display=swap';
var css=document.createElement('style');document.head.append(font,css);
function apply(n){
  var t=T[n];
  if(!t){css.textContent='';return;}
  css.textContent=':root{--bg:'+t[0]+';--ink:'+t[2]+';--soft:'+t[3]+';--blue:'+t[4]+';--rule:'+t[5]+';--wash:'+t[1]+';--dim:'+t[3]+';--pencil:'+t[3]+';--display:'+t[6]+',sans-serif}'
  +'header{background:'+t[0]+'!important}'+S+',.keys kbd{background:'+t[1]+'!important;color:var(--ink);border-color:var(--rule)}'
  +S+'{'+t[7]+'}'+B+'{background:transparent;border-color:var(--ink);color:var(--ink)}'
  +':is(.btn.fill,.btn:hover,.ghost:hover,.mode.on,.btn.ok.on,.btn.ok:hover){background:var(--ink)!important;color:var(--bg)!important}'
  +'.blk p,select{color:var(--ink)!important}.logo path{stroke:var(--blue)}'+t[8];
}
var saved='';try{saved=localStorage.getItem('wordly_style')||'';}catch(e){}
apply(saved);
addEventListener('DOMContentLoaded',function(){
  var s=document.createElement('select');s.setAttribute('aria-label','Design style');
  s.style.cssText='margin-left:auto;max-width:150px;padding:6px 10px;border:2px solid var(--ink);border-radius:8px;background:var(--bg);font:600 14px system-ui';
  s.add(new Option('Style: default',''));
  Object.keys(T).forEach(function(k){s.add(new Option(k,k));});
  s.value=saved;
  s.onkeydown=function(e){e.stopPropagation();};
  s.onchange=function(){apply(s.value);try{localStorage.setItem('wordly_style',s.value);}catch(e){}s.blur();};
  var n=document.querySelector('header nav');if(n){n.style.flexWrap='wrap';n.style.alignItems='center';n.style.justifyContent='flex-end';n.append(s);}else{s.style.cssText+=';position:fixed;top:14px;right:14px;z-index:99';document.body.append(s);}
});
})();
