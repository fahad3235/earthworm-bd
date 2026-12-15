"use strict";
const C=window.EarthwormCore;
const $=id=>document.getElementById(id);
const store={
 get(k,d){try{const v=localStorage.getItem("earthworm-bd:"+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
 set(k,v){try{localStorage.setItem("earthworm-bd:"+k,JSON.stringify(v));}catch(e){}}
};
let lang=store.get("lang","en")==="bn"?"bn":"en";
let log=store.get("log",[]); if(!Array.isArray(log))log=[];
let tab="guide";
const T={
 en:{tag:"Earthworms & vermicompost for Bangladesh — offline, bilingual, no account.",
  tabs:{guide:"Guide",species:"Species",calc:"Bin calculator",health:"Health check",log:"Harvest log",quiz:"Quiz"},
  guideH:"Why কেঁচো matter",guideSub:"The 'natural plough' under your feet turns kitchen scraps and aged dung into vermicompost. Every number below shows its source.",
  feedH:"What to feed",feedYes:"Feed these",feedNo:"Never feed",
  binH:"Bin basics (NC State Extension)",
  binBasics:["Surface: 1 sq ft per lb of food scraps per week; bin 8–20 inches deep.","Start with at least 1 lb of red wigglers (~1,000 worms) per sq ft.","1 lb of worms eats up to 2 lb of scraps a week (Cornell: ~3× body weight a week).","Temperature 15–25°C (limits 0–35°C); moisture ~80% (60–90%) — a squeezed handful gives 2–3 drops.","pH above 5; working beds usually sit at 6.8–7.2. Harvest a household bin in ~4 months (Cornell: 3–5)."],
  dungH:"Bangladesh dung-bed practice",
  dung:"On dung beds, castings are ready in ~45–60 days. Fresh dung must cool and part-rot first — its heat and gas kill worms. Reported prices (Daily Star via DAE): production cost ~Tk 4/kg with your own dung, ~Tk 7/kg with bought dung; vermicompost sells ~Tk 12/kg; worms Tk 900–1,200/kg. Treat these as reported figures, not today's market price.",
  spH:"5 worms to know",spSub:"42 species are identified in Bangladesh (Banglapedia); these 5 cover the vermicompost trade and the field. Search in English, বাংলা or scientific name.",
  search:"Search… e.g. লাল, Eisenia, night",none:"No species match. Try clearing the search.",
  role:"Role",use:"Use",notes:"Notes",
  calcH:"Bin calculator",calcSub:"Sized by the NC State Extension rule: 1 sq ft of surface per lb of scraps a week, starting with ≥1 lb of worms per sq ft.",
  kgL:"Feed per week (kg)",feedL:"Feedstock",kitchen:"Kitchen scraps",dungFeed:"Aged cow dung",calcBtn:"Calculate",
  errKg:"Enter a weekly amount above 0 kg.",errHuge:"That is over 1,000 kg a week — beyond a household/small-farm bin. Split it into several beds.",
  surface:"Bin surface",sqft:"sq ft",sqm:"sq m",worms:"Starter worms",approx:"approx.",wormsUnit:"worms",
  binSize:"Suggested bin (L × W)",depth:"Depth",inches:"inches",capacity:"Weekly feed capacity",kgWeek:"kg/week",
  harvestW:"Expected harvest",months:"months",days:"days",typical:"typically ~",
  castings:"Castings per week (rough estimate)",castNote:"Rough planning estimate only — assumes 40–60% of feed mass becomes castings. Real yield varies with feed and moisture.",
  healthH:"Bin health check",healthSub:"Temperature, the squeeze test, and pH if you have it. Ranges: NC State Extension; cold limit for Eudrilus: FAO 2003.",
  tempL:"Bed temperature (°C)",moistL:"Squeeze test (handful of bedding)",phL:"pH (optional)",healthBtn:"Check health",
  moistOpts:[["dry","Dry — no drops"],["one","1 drop"],["ideal","2–3 drops (ideal)"],["streaming","Water streams out"]],
  errTemp:"Enter a temperature between −20 and 60 °C.",errPh:"pH must be between 0 and 14, or left blank.",
  scoreL:"Overall score",factorNames:{temp:"Temperature",moisture:"Moisture",ph:"pH"},
  levels:{good:"Good",warn:"Watch",bad:"Act now"},
  overallText:{good:"Healthy bin — keep the routine.",warn:"Workable, but fix the flagged factor.",bad:"Worms are stressed — fix the flagged factors today."},
  logH:"Harvest log",logSub:"Stored only in this browser (localStorage). Nothing is uploaded. Reported selling price is ~Tk 12/kg (Daily Star via DAE) — enter your actual price.",
  dateL:"Date",harvL:"Harvested (kg)",soldL:"Sold (kg)",priceL:"Price (Tk/kg)",add:"Add entry",del:"Delete",
  totHarv:"Total harvested",totSold:"Total sold",totIncome:"Total income",kg:"kg",tk:"Tk",
  empty:"No harvests logged yet — add your first above.",
  errDate:"Enter a real date.",errFuture:"Date cannot be in the future.",errHarv:"Harvested must be above 0 kg (max 100,000).",
  errSold:"Sold must be 0 or more, and no more than harvested.",errPrice:"Price must be 0 or more (max 100,000 Tk/kg).",added:"Entry added.",
  quizH:"কেঁচো quiz",quizSub:"8 questions from the verified facts above.",submit:"Check answers",best:"Best score",you:"You scored",
  foot:"Earthworm BD · Factory run #641 · Sources: Banglapedia; EJ Food/Agric Sci 2021; Sylhet Agricultural University (Thai J Agric Sci 2022); FAO 2003; NC State Extension; Cornell; Daily Star via DAE (reported prices). Fresh dung kills worms — always cool it first."},
 bn:{tag:"বাংলাদেশের কেঁচো ও ভার্মিকম্পোস্ট — অফলাইন, দ্বিভাষিক, অ্যাকাউন্ট ছাড়াই।",
  tabs:{guide:"পরিচিতি",species:"প্রজাতি",calc:"বাক্স ক্যালকুলেটর",health:"স্বাস্থ্য পরীক্ষা",log:"সংগ্রহের খাতা",quiz:"কুইজ"},
  guideH:"কেঁচো কেন গুরুত্বপূর্ণ",guideSub:"পায়ের নিচের 'প্রাকৃতিক লাঙল' রান্নাঘরের উচ্ছিষ্ট ও পুরনো গোবরকে ভার্মিকম্পোস্টে বদলে দেয়। নিচের প্রতিটি সংখ্যার উৎস দেওয়া আছে।",
  feedH:"কী খাওয়াবেন",feedYes:"এগুলো দিন",feedNo:"কখনো নয়",
  binH:"বাক্সের মূল নিয়ম (NC State Extension)",
  binBasics:["উপরিতল: সপ্তাহে প্রতি পাউন্ড উচ্ছিষ্টের জন্য ১ বর্গফুট; বাক্স ৮–২০ ইঞ্চি গভীর।","শুরুতে প্রতি বর্গফুটে অন্তত ১ পাউন্ড লাল কেঁচো (প্রায় ১,০০০টি)।","১ পাউন্ড কেঁচো সপ্তাহে ২ পাউন্ড পর্যন্ত উচ্ছিষ্ট খায় (Cornell: সপ্তাহে শরীরের ওজনের প্রায় ৩ গুণ)।","তাপমাত্রা ১৫–২৫°C (সীমা ০–৩৫°C); আর্দ্রতা প্রায় ৮০% (৬০–৯০%) — মুঠো চিপলে ২–৩ ফোঁটা।","pH ৫-এর উপরে; চলমান বেড সাধারণত ৬.৮–৭.২-তে থাকে। বাড়ির বাক্স সংগ্রহ প্রায় ৪ মাসে (Cornell: ৩–৫)।"],
  dungH:"বাংলাদেশের গোবর-বেড প্রথা",
  dung:"গোবরের বেডে কাস্টিং তৈরি হয় প্রায় ৪৫–৬০ দিনে। তাজা গোবর আগে ঠান্ডা ও আধপচা হতে হবে — এর তাপ ও গ্যাসে কেঁচো মরে। রিপোর্ট করা দাম (Daily Star, DAE সূত্রে): নিজের গোবরে উৎপাদন খরচ প্রায় ৪ টাকা/কেজি, কেনা গোবরে প্রায় ৭ টাকা/কেজি; ভার্মিকম্পোস্ট বিক্রি প্রায় ১২ টাকা/কেজি; কেঁচো ৯০০–১,২০০ টাকা/কেজি। এগুলো রিপোর্ট করা হিসাব, আজকের বাজারদর নয়।",
  spH:"জানার মতো ৫টি কেঁচো",spSub:"বাংলাদেশে ৪২টি প্রজাতি শনাক্ত (বাংলাপিডিয়া); এই ৫টি ভার্মিকম্পোস্ট ব্যবসা ও মাঠ দুটোই ঢাকে। ইংরেজি, বাংলা বা বৈজ্ঞানিক নামে খুঁজুন।",
  search:"খুঁজুন… যেমন লাল, Eisenia, night",none:"কোনো প্রজাতি মিলল না। খোঁজ মুছে দেখুন।",
  role:"ভূমিকা",use:"ব্যবহার",notes:"টীকা",
  calcH:"বাক্স ক্যালকুলেটর",calcSub:"NC State Extension-এর নিয়মে মাপ: সপ্তাহে প্রতি পাউন্ড উচ্ছিষ্টে ১ বর্গফুট উপরিতল, শুরুতে প্রতি বর্গফুটে ≥১ পাউন্ড কেঁচো।",
  kgL:"সপ্তাহে খাবার (কেজি)",feedL:"খাবারের ধরন",kitchen:"রান্নাঘরের উচ্ছিষ্ট",dungFeed:"পুরনো গোবর",calcBtn:"হিসাব করুন",
  errKg:"সপ্তাহে ০ কেজির বেশি পরিমাণ দিন।",errHuge:"সপ্তাহে ১,০০০ কেজির বেশি — বাড়ি/ছোট খামারের বাক্সের বাইরে। কয়েকটি বেডে ভাগ করুন।",
  surface:"বাক্সের উপরিতল",sqft:"বর্গফুট",sqm:"বর্গমিটার",worms:"শুরুর কেঁচো",approx:"প্রায়",wormsUnit:"টি কেঁচো",
  binSize:"প্রস্তাবিত বাক্স (দৈর্ঘ্য × প্রস্থ)",depth:"গভীরতা",inches:"ইঞ্চি",capacity:"সাপ্তাহিক খাবার ধারণক্ষমতা",kgWeek:"কেজি/সপ্তাহ",
  harvestW:"প্রত্যাশিত সংগ্রহ",months:"মাস",days:"দিন",typical:"সাধারণত প্রায়",
  castings:"সপ্তাহে কাস্টিং (মোটামুটি হিসাব)",castNote:"শুধু মোটামুটি পরিকল্পনার হিসাব — ধরা হয়েছে খাবারের ভরের ৪০–৬০% কাস্টিং হয়। আসল ফলন খাবার ও আর্দ্রতায় বদলায়।",
  healthH:"বাক্সের স্বাস্থ্য পরীক্ষা",healthSub:"তাপমাত্রা, চিপ-পরীক্ষা, আর থাকলে pH। সীমা: NC State Extension; Eudrilus-এর ঠান্ডা-সীমা: FAO ২০০৩।",
  tempL:"বেডের তাপমাত্রা (°C)",moistL:"চিপ-পরীক্ষা (এক মুঠো বিছানা)",phL:"pH (ঐচ্ছিক)",healthBtn:"স্বাস্থ্য দেখুন",
  moistOpts:[["dry","শুকনো — ফোঁটা পড়ে না"],["one","১ ফোঁটা"],["ideal","২–৩ ফোঁটা (আদর্শ)"],["streaming","ধারায় পানি পড়ে"]],
  errTemp:"−২০ থেকে ৬০ °C-এর মধ্যে তাপমাত্রা দিন।",errPh:"pH ০ থেকে ১৪-এর মধ্যে হতে হবে, নয়তো ফাঁকা রাখুন।",
  scoreL:"সামগ্রিক স্কোর",factorNames:{temp:"তাপমাত্রা",moisture:"আর্দ্রতা",ph:"pH"},
  levels:{good:"ভালো",warn:"খেয়াল করুন",bad:"এখনই ব্যবস্থা"},
  overallText:{good:"সুস্থ বাক্স — নিয়ম চালিয়ে যান।",warn:"চলনসই, তবে চিহ্নিত বিষয়টি ঠিক করুন।",bad:"কেঁচো চাপে আছে — আজই চিহ্নিত বিষয়গুলো ঠিক করুন।"},
  logH:"সংগ্রহের খাতা",logSub:"শুধু এই ব্রাউজারেই থাকে (localStorage)। কিছুই আপলোড হয় না। রিপোর্ট করা বিক্রয়মূল্য প্রায় ১২ টাকা/কেজি (Daily Star, DAE সূত্রে) — আপনার আসল দাম বসান।",
  dateL:"তারিখ",harvL:"সংগ্রহ (কেজি)",soldL:"বিক্রি (কেজি)",priceL:"দাম (টাকা/কেজি)",add:"যোগ করুন",del:"মুছুন",
  totHarv:"মোট সংগ্রহ",totSold:"মোট বিক্রি",totIncome:"মোট আয়",kg:"কেজি",tk:"টাকা",
  empty:"এখনো কোনো সংগ্রহ লেখা হয়নি — উপরে প্রথমটি যোগ করুন।",
  errDate:"সঠিক তারিখ দিন।",errFuture:"তারিখ ভবিষ্যতের হতে পারে না।",errHarv:"সংগ্রহ ০ কেজির বেশি হতে হবে (সর্বোচ্চ ১,০০,০০০)।",
  errSold:"বিক্রি ০ বা বেশি, এবং সংগ্রহের বেশি নয়।",errPrice:"দাম ০ বা বেশি হতে হবে (সর্বোচ্চ ১,০০,০০০ টাকা/কেজি)।",added:"যোগ করা হয়েছে।",
  quizH:"কেঁচো কুইজ",quizSub:"উপরের যাচাই করা তথ্য থেকে ৮টি প্রশ্ন।",submit:"উত্তর মিলিয়ে দেখুন",best:"সেরা স্কোর",you:"আপনার স্কোর",
  foot:"Earthworm BD · ফ্যাক্টরি রান #৬৪১ · উৎস: বাংলাপিডিয়া; EJ Food/Agric Sci ২০২১; সিলেট কৃষি বিশ্ববিদ্যালয় (Thai J Agric Sci ২০২২); FAO ২০০৩; NC State Extension; Cornell; Daily Star, DAE সূত্রে (রিপোর্ট করা দাম)। তাজা গোবরে কেঁচো মরে — সবসময় আগে ঠান্ডা করুন।"}
};
const t=()=>T[lang];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=x=>lang==="bn"?C.bnDigits(x):String(x);

function renderTabs(){
 $("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" data-tab="${k}" aria-selected="${tab===k}">${t().tabs[k]}</button>`).join("");
 $("tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 Object.keys(t().tabs).forEach(k=>{$("tab-"+k).hidden=k!==tab;});
}
function renderGuide(){
 $("tab-guide").innerHTML=`<h2>${t().guideH}</h2><p class="sub">${t().guideSub}</p><div class="grid">`+
  C.FACTS.map(f=>`<article class="card"><div class="big">${num(f.n)}</div><p>${esc(f[lang])}</p><p class="src">${esc(f.src)}</p></article>`).join("")+
  `</div><h3 class="sec">${t().feedH}</h3><div class="feed">
   <article class="card yes"><h3>${t().feedYes}</h3><ul>${C.FEED_YES.map(f=>`<li>${esc(f[lang])}</li>`).join("")}</ul></article>
   <article class="card no"><h3>${t().feedNo}</h3><ul>${C.FEED_NO.map(f=>`<li>${esc(f[lang])}</li>`).join("")}</ul></article></div>
   <h3 class="sec">${t().binH}</h3><article class="card"><ul>${t().binBasics.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></article>
   <h3 class="sec">${t().dungH}</h3><article class="card"><p>${esc(t().dung)}</p></article>`;
}
function renderSpecies(){
 const el=$("tab-species");
 el.innerHTML=`<h2>${t().spH}</h2><p class="sub">${t().spSub}</p>
  <div class="row"><div><label for="q">${t().search}</label><input id="q" type="search" placeholder="${esc(t().search)}"></div></div>
  <div class="grid" id="spList"></div>`;
 const draw=()=>{
  const list=C.searchSpecies($("q").value);
  $("spList").innerHTML=list.length?list.map(s=>`<article class="card">
   <h3>${esc(lang==="bn"?s.bn:s.en)}</h3><p class="sci">${esc(s.sci)} · ${esc(lang==="bn"?s.en:s.bn)}</p>
   <p><span class="badge">${t().role}</span>${esc(s.role[lang])}</p>
   <p><span class="badge">${t().use}</span>${esc(s.use[lang])}</p>
   <p class="why"><strong>${t().notes}:</strong> ${esc(s.notes[lang])}</p></article>`).join("")
   :`<p class="sub">${t().none}</p>`;
 };
 $("q").addEventListener("input",draw);draw();
}
function renderCalc(){
 const el=$("tab-calc");
 el.innerHTML=`<h2>${t().calcH}</h2><p class="sub">${t().calcSub}</p>
  <div class="row">
   <div><label for="calcKg">${t().kgL}</label><input id="calcKg" type="number" min="0" step="0.1" value="2"></div>
   <div><label for="calcFeed">${t().feedL}</label><select id="calcFeed">
    <option value="kitchen">${t().kitchen}</option><option value="dung">${t().dungFeed}</option></select></div>
  </div>
  <button class="act" id="calcBtn" type="button">${t().calcBtn}</button>
  <p class="msg" id="calcMsg" role="status"></p><div class="out" id="calcOut"></div>`;
 $("calcBtn").onclick=()=>{
  const r=C.calcBin({kgPerWeek:$("calcKg").value,feed:$("calcFeed").value});
  const msg=$("calcMsg");
  if(r.error){msg.textContent=r.error==="huge"?t().errHuge:t().errKg;msg.className="msg err";$("calcOut").innerHTML="";return;}
  msg.textContent="";msg.className="msg";
  const harv=r.harvest.unit==="days"
   ?`${num(r.harvest.min)}–${num(r.harvest.max)} ${t().days}`
   :`${num(r.harvest.min)}–${num(r.harvest.max)} ${t().months} (${t().typical} ${num(r.harvest.typical)} ${t().months})`;
  const kv=(k,v)=>`<article class="card"><div class="k">${k}</div><div class="v">${v}</div></article>`;
  $("calcOut").innerHTML=`<div class="kv">`+
   kv(t().surface,`${num(r.surfaceSqFt)} ${t().sqft} · ${num(r.surfaceSqM)} ${t().sqm}`)+
   kv(t().worms,`${num(r.wormsKg)} ${t().kg} (${t().approx} ${num(r.approxCount)} ${t().wormsUnit})`)+
   kv(t().binSize,`${num(r.binLengthFt)} × ${num(r.binWidthFt)} ft (${num(r.binLengthCm)} × ${num(r.binWidthCm)} cm)`)+
   kv(t().depth,`${num(r.depthIn[0])}–${num(r.depthIn[1])} ${t().inches}`)+
   kv(t().capacity,`${num(r.capacityLowKg)}–${num(r.capacityHighKg)} ${t().kgWeek}`)+
   kv(t().harvestW,harv)+
   kv(t().castings,`${num(r.castingsPerWeekKg[0])}–${num(r.castingsPerWeekKg[1])} ${t().kgWeek}`)+
   `</div><p class="why">${t().castNote}</p>`;
 };
}
function renderHealth(){
 const el=$("tab-health");
 el.innerHTML=`<h2>${t().healthH}</h2><p class="sub">${t().healthSub}</p>
  <div class="row">
   <div><label for="hTemp">${t().tempL}</label><input id="hTemp" type="number" step="0.5" value="20"></div>
   <div><label for="hMoist">${t().moistL}</label><select id="hMoist">${
     t().moistOpts.map(o=>`<option value="${o[0]}"${o[0]==="ideal"?" selected":""}>${o[1]}</option>`).join("")}</select></div>
   <div><label for="hPh">${t().phL}</label><input id="hPh" type="number" step="0.1" min="0" max="14" placeholder="7.0"></div>
  </div>
  <button class="act" id="hBtn" type="button">${t().healthBtn}</button>
  <p class="msg" id="hMsg" role="status"></p><div class="out" id="hOut"></div>`;
 $("hBtn").onclick=()=>{
  const r=C.healthCheck({tempC:$("hTemp").value,moisture:$("hMoist").value,ph:$("hPh").value});
  const msg=$("hMsg");
  if(r.error){msg.textContent=r.error==="ph"?t().errPh:t().errTemp;msg.className="msg err";$("hOut").innerHTML="";return;}
  msg.textContent="";msg.className="msg";
  $("hOut").innerHTML=`<article class="card verdict ${r.overall}"><div class="k">${t().scoreL}</div>
   <div class="score">${num(r.score)}/100</div><p>${t().overallText[r.overall]}</p></article>
   <div class="grid">`+r.factors.map(f=>`<article class="card verdict ${f.level}">
    <p class="level ${f.level}">${t().factorNames[f.key]} · ${t().levels[f.level]}</p>
    <p>${esc(C.ADVICE[f.code][lang])}</p></article>`).join("")+`</div>`;
 };
}
function renderLog(){
 const el=$("tab-log");
 const tot=C.harvestTotals(log);
 el.innerHTML=`<h2>${t().logH}</h2><p class="sub">${t().logSub}</p>
  <div class="row">
   <div><label for="lDate">${t().dateL}</label><input id="lDate" type="date"></div>
   <div><label for="lHarv">${t().harvL}</label><input id="lHarv" type="number" min="0" step="0.1"></div>
   <div><label for="lSold">${t().soldL}</label><input id="lSold" type="number" min="0" step="0.1"></div>
   <div><label for="lPrice">${t().priceL}</label><input id="lPrice" type="number" min="0" step="0.5"></div>
  </div>
  <button class="act" id="lAdd" type="button">${t().add}</button>
  <p class="msg" id="lMsg" role="status"></p>
  <div class="kv">
   <article class="card"><div class="k">${t().totHarv}</div><div class="v">${num(tot.harvested)} ${t().kg}</div></article>
   <article class="card"><div class="k">${t().totSold}</div><div class="v">${num(tot.sold)} ${t().kg}</div></article>
   <article class="card"><div class="k">${t().totIncome}</div><div class="v">${num(tot.income)} ${t().tk}</div></article>
  </div>`+
  (log.length?`<div class="tblwrap"><table><thead><tr><th>${t().dateL}</th><th>${t().harvL}</th><th>${t().soldL}</th><th>${t().priceL}</th><th></th></tr></thead>
   <tbody>${log.map((v,i)=>`<tr><td>${num(v.date)}</td><td>${num(v.harvestedKg)}</td><td>${num(v.soldKg)}</td><td>${num(v.priceTk)}</td>
    <td><button class="ghost" data-del="${i}" type="button">${t().del}</button></td></tr>`).join("")}</tbody></table></div>`
   :`<p class="sub">${t().empty}</p>`);
 el.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
  log.splice(+b.dataset.del,1);store.set("log",log);renderLog();
 });
 $("lAdd").onclick=()=>{
  const entry={date:$("lDate").value,harvestedKg:Number($("lHarv").value),
   soldKg:$("lSold").value===""?0:Number($("lSold").value),
   priceTk:$("lPrice").value===""?0:Number($("lPrice").value)};
  const today=new Date().toISOString().slice(0,10);
  const err=C.validateHarvest(entry,today);
  const msg=$("lMsg");
  if(err){
   msg.textContent={date:t().errDate,future:t().errFuture,harvested:t().errHarv,sold:t().errSold,price:t().errPrice}[err]||t().errDate;
   msg.className="msg err";return;
  }
  log.push(entry);store.set("log",log);renderLog();
  const m=$("lMsg");m.textContent=t().added;m.className="msg ok";
 };
}
function renderQuiz(){
 const el=$("tab-quiz");
 const best=store.get("best",null);
 el.innerHTML=`<h2>${t().quizH}</h2><p class="sub">${t().quizSub}${best!=null?" "+t().best+": "+num(best)+"/"+num(C.QUIZ.length)+".":""}</p>`+
  C.QUIZ.map((q,i)=>`<fieldset class="q"><legend>${num(i+1)}. ${esc(q.q[lang])}</legend>`+
   q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(o[lang])}</label>`).join("")+
   `</fieldset>`).join("")+
  `<button class="act" id="qBtn" type="button">${t().submit}</button><div class="out" id="qOut"></div>`;
 $("qBtn").onclick=()=>{
  const answers=C.QUIZ.map((q,i)=>{
   const sel=el.querySelector(`input[name=q${i}]:checked`);
   return sel?+sel.value:-1;
  });
  const score=C.quizScore(answers);
  if(best==null||score>best)store.set("best",score);
  $("qOut").innerHTML=`<article class="card"><div class="score">${t().you} ${num(score)}/${num(C.QUIZ.length)}</div>`+
   C.QUIZ.map((q,i)=>`<p class="why">${num(i+1)}. ${answers[i]===q.a?"✓":"✗"} ${esc(q.why[lang])}</p>`).join("")+`</article>`;
 };
}
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("tagline").textContent=t().tag;
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("foot").textContent=t().foot;
 renderTabs();renderGuide();renderSpecies();renderCalc();renderHealth();renderLog();renderQuiz();
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";store.set("lang",lang);render();};
render();
