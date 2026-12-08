const study = document.querySelector(".screening-room");
const stage = document.querySelector("#study-stage");
const rail = document.querySelector(".edit-track");
const play = document.querySelector("#play-study");
const chapters = [
  ["Brief","Sell the sprint spikes.","Starting Line · Product launch",[["blocks","Sprint spikes"]]],
  ["Story","Choose the emotional opening.","Three possible directions",[["finish","Comedy"],["breath","Emotional"],["starting-line","Experimental"]]],
  ["Scenes","Build a four-scene arc.","Approved sequence",[["breath","Breathe"],["blocks","Set"],["bend","Run"],["finish","Finish"]]],
  ["Assets","Lock the visual references.","Carry these details into each shot",[["breath","The runner"],["blocks","Orange spikes"],["bend","Indigo track"]]],
  ["Shots","Come closer for the finish.","Scene 04 · Camera decision",[["finish","24 mm · Wide"],["relief","85 mm · Side light"]]],
  ["Studio","Reopen the approved cut.","Scene 04 · Shot B",[["relief","Hold on her face as she catches her breath. 85 mm portrait lens, soft side light."]]]
];
let current = 0;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let running = !reduced.matches;
let visible = false;
let timer;
function schedule(){
 clearTimeout(timer);
 if(running && visible && !document.hidden)timer=setTimeout(()=>{
   if(current===chapters.length-1){running=false;paint();return;}
   current++;paint();
 },4200);
}
function paint(){
 const [name,title,context,frames]=chapters[current];
 stage.replaceChildren();
 stage.className="plate-view chapter-"+current;
 const heading=document.createElement("div");heading.className="plate-heading";
 const premise=document.createElement("small");premise.textContent=context;
 const headline=document.createElement("h3");headline.textContent=title;
 heading.append(premise,headline);stage.append(heading);
 const wall=document.createElement("div");wall.className="frame-wall";stage.append(wall);
 frames.forEach(([id,label],i)=>{
  const figure=document.createElement("figure");
  const photo=new Image();photo.src="stills/"+id+".jpg";photo.alt=label;
  const caption=document.createElement("figcaption");caption.textContent=label;
  if((current===1||current===4)&&i===1){figure.className="approved";const tag=document.createElement("b");tag.textContent="Selected";figure.append(tag);}
  figure.append(photo,caption);wall.append(figure);
 });
 [...rail.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===current)));
 play.textContent=running?"Pause":current===5?"Replay":"Play";
 play.setAttribute("aria-label",play.textContent+" demonstration");
 schedule();
}
chapters.forEach(([name],i)=>{
 const b=document.createElement("button");b.type="button";b.textContent=name;
 b.onclick=()=>{current=i;running=false;paint();};rail.append(b);
});
play.onclick=()=>{if(!running&&current===5)current=0;running=!running;paint();};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule();},{threshold:.25}).observe(study);
document.addEventListener("visibilitychange",schedule);
reduced.addEventListener("change",()=>{if(reduced.matches){running=false;paint();}});
document.querySelector("#direct-study").addEventListener("toggle",e=>{if(e.target.open){running=false;paint();}});
paint();
