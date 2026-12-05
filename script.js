(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,touch=matchMedia("(hover:none)").matches;
var root=document.documentElement;
/* theme */
function curTheme(){return root.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}
function setMeta(){var m=$('meta[name=theme-color]');if(m)m.content=curTheme()==="dark"?"#121119":"#f7f4ee"}
$("#theme").onclick=function(){var t=curTheme()==="dark"?"light":"dark";root.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}setMeta()};
setMeta();
$("#yr").textContent=new Date().getFullYear();
$("#kkey").textContent=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘ K":"Ctrl K";
/* loader */
var L=$("#loader"),started=false,msgs=["Warming up the pixels","Sharpening the pencils","Compiling good ideas","Mixing the paint","Almost ready"];
function done(){if(started)return;started=true;try{sessionStorage.setItem("seen","1")}catch(e){}
 L.classList.add("out");setTimeout(function(){L.classList.add("gone");document.body.classList.add("go");root.classList.add("go")},reduce?0:700)}
var seen=false;try{seen=sessionStorage.getItem("seen")==="1"}catch(e){}
if(seen||reduce){L.classList.add("gone");started=true;root.classList.add("go")}
else{var t0=performance.now(),D=3000;(function tick(n){if(started)return;var p=Math.min(1,(n-t0)/D);
 $("#lfill").style.width=p*100+"%";$("#lpct").textContent=Math.round(p*100)+"%";$("#lstat").textContent=msgs[Math.min(msgs.length-1,Math.floor(p*msgs.length))];
 p<1?requestAnimationFrame(tick):done()})(t0);
 L.addEventListener("click",done);$("#lskip").onclick=function(e){e.stopPropagation();done()}}
/* typed */
var words=["studying computer science","writing Python","drawing and painting","building creative things"],wi=0,ci=0,del=false,el=$("#typed");
if(reduce){el.textContent=words[0]}else(function ty(){var w=words[wi];ci+=del?-1:1;el.textContent=w.slice(0,ci);var d=del?35:75;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=350}setTimeout(ty,d)})();
/* reveal + counts */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);
 $$("[data-n]",e.target).forEach(function(b){var n=+b.dataset.n,s=performance.now();(function f(x){var p=Math.min(1,(x-s)/900);b.textContent=reduce?n:Math.round(n*p);p<1&&requestAnimationFrame(f)})(s)})}})},{threshold:.15});
$$(".rv").forEach(function(e){io.observe(e)});
/* progress + active section */
var pr=$("#prog");addEventListener("scroll",function(){var h=root.scrollHeight-innerHeight;pr.style.transform="scaleX("+(h>0?scrollY/h:0)+")"},{passive:true});
var map={top:"top",work:"work",toolkit:"work",kootu:"about",about:"about",path:"path",beyond:"path",creds:"path",contact:"contact"};
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var k=map[e.target.id];$$(".dock a,.links a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+k)})}})},{rootMargin:"-45% 0px -50% 0px"});
$$("main,.sec").forEach(function(s){so.observe(s)});
/* marquee */
var mq=$("#mq");mq.innerHTML+=mq.innerHTML;
/* desktop-only effects */
if(!touch&&!reduce){var g=$("#glow");addEventListener("mousemove",function(e){g.style.opacity=1;g.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"});
 var ph=$("#tilt"),im=$("img",ph);ph.addEventListener("mousemove",function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform="rotateY("+x*14+"deg) rotateX("+-y*14+"deg)"});
 ph.addEventListener("mouseleave",function(){im.style.transform=""});
 $$(".mag").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.2+"px,"+(e.clientY-r.top-r.height/2)*.3+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})})}
/* work filter */
var rows=$$("#rows>li"),tags={};rows.forEach(function(r){r.dataset.tags.split(" ").forEach(function(t){tags[t]=1})});
var act="All",chips=$("#chips");["All"].concat(Object.keys(tags)).forEach(function(t){var b=document.createElement("button");b.type="button";b.textContent=t;b.className=t==="All"?"on":"";b.onclick=function(){act=t;$$("button",chips).forEach(function(x){x.classList.toggle("on",x===b)});flt()};chips.appendChild(b)});
function flt(){var q=$("#q").value.trim().toLowerCase(),n=0;rows.forEach(function(r){var ok=(act==="All"||r.dataset.tags.split(" ").indexOf(act)>-1)&&(!q||r.textContent.toLowerCase().indexOf(q)>-1);r.hidden=!ok;if(ok)n++});$("#none").hidden=n>0}
$("#q").addEventListener("input",flt);
/* print */
$("#pdf").onclick=function(){$$(".rv").forEach(function(e){e.classList.add("in")});window.print()};
/* palette */
var pal=$("#pal"),pin=$("#pin"),pl=$("#plist"),items=[["Home","#top"],["Work","#work"],["Toolkit","#toolkit"],["Code Kootu","#kootu"],["About","#about"],["Path","#path"],["Credentials","#creds"],["Contact","#contact"]],sel=0;
function draw(){var q=pin.value.toLowerCase(),l=items.filter(function(i){return i[0].toLowerCase().indexOf(q)>-1});if(sel>=l.length)sel=0;
 pl.innerHTML="";l.forEach(function(i,k){var li=document.createElement("li"),a=document.createElement("a");a.href=i[1];a.textContent=i[0];if(k===sel)a.className="sel";a.onclick=close;li.appendChild(a);pl.appendChild(li)})}
function open(){pal.hidden=false;pin.value="";sel=0;draw();pin.focus()}function close(){pal.hidden=true}
$("#kbtn").onclick=open;pal.addEventListener("click",function(e){if(e.target===pal)close()});pin.addEventListener("input",function(){sel=0;draw()});
addEventListener("keydown",function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();pal.hidden?open():close();return}
 if(pal.hidden)return;var n=$$("a",pl).length;if(e.key==="Escape")close();else if(e.key==="ArrowDown"){e.preventDefault();sel=(sel+1)%n;draw()}else if(e.key==="ArrowUp"){e.preventDefault();sel=(sel-1+n)%n;draw()}else if(e.key==="Enter"){var a=$("a.sel",pl);if(a){a.click();location.hash=a.getAttribute("href")}}});
})();
