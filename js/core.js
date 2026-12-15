"use strict";
/* Earthworm BD core data + pure logic. No DOM, no network.
   Facts are limited to the verified sources labelled in FACTS / SPECIES. */
const LB_KG=0.45359237;      /* 1 lb in kg */
const SQFT_M2=0.09290304;    /* 1 sq ft in sq m */
const FT_CM=30.48;

const SPECIES=[
{id:"eisenia",en:"Red Wiggler",bn:"লাল কেঁচো",sci:"Eisenia fetida",
 role:{en:"The main vermicompost worm reared in Bangladesh, together with Eudrilus eugeniae.",bn:"বাংলাদেশে ভার্মিকম্পোস্টের প্রধান কেঁচো, Eudrilus eugeniae-এর সঙ্গে।"},
 use:{en:"Kitchen-scrap bins and dung beds; the standard starter worm for a household bin.",bn:"রান্নাঘরের উচ্ছিষ্টের বাক্স ও গোবরের বেড; বাড়ির বাক্সের প্রচলিত শুরু-কেঁচো।"},
 notes:{en:"In a Sylhet Agricultural University study it outperformed E. eugeniae on worm count and productivity (47.66% efficiency). Tolerates compost warmth (FAO 2003).",bn:"সিলেট কৃষি বিশ্ববিদ্যালয়ের গবেষণায় কেঁচোর সংখ্যা ও উৎপাদনশীলতায় E. eugeniae-কে ছাড়িয়ে গেছে (৪৭.৬৬% দক্ষতা)। কম্পোস্টের উষ্ণতা সহ্য করে (FAO ২০০৩)।"}},
{id:"eudrilus",en:"African Night Crawler",bn:"আফ্রিকান নাইট ক্রলার",sci:"Eudrilus eugeniae",
 role:{en:"The other of the two most commonly reared vermicompost worms in Bangladesh.",bn:"বাংলাদেশে সবচেয়ে বেশি চাষ হওয়া দুই ভার্মি কেঁচোর অন্যটি।"},
 use:{en:"Warm-climate vermicomposting; suits Bangladesh's heat better than cold-tolerant species.",bn:"উষ্ণ জলবায়ুর ভার্মিকম্পোস্ট; ঠান্ডা-সহিষ্ণু প্রজাতির চেয়ে বাংলাদেশের গরমে বেশি মানানসই।"},
 notes:{en:"Tolerates higher temperatures, but cannot survive below 7°C (FAO 2003) — protect the bed in a cold snap.",bn:"বেশি তাপমাত্রা সহ্য করে, কিন্তু ৭°C-এর নিচে বাঁচে না (FAO ২০০৩) — শীতের ধাক্কায় বেড ঢেকে রাখুন।"}},
{id:"perionyx",en:"Perionyx (vermi worm)",bn:"পেরিওনিক্স এক্সকাভাটাস",sci:"Perionyx excavatus",
 role:{en:"One of the four genera used for vermicomposting in Bangladesh (Eisenia, Perionyx, Eudrilus, Pheretima).",bn:"বাংলাদেশে ভার্মিকম্পোস্টে ব্যবহৃত চারটি গণের একটি (Eisenia, Perionyx, Eudrilus, Pheretima)।"},
 use:{en:"Vermicompost beds where it is locally available; ask your supplier which genus you are buying.",bn:"স্থানীয়ভাবে পাওয়া গেলে ভার্মিকম্পোস্ট বেডে; কেনার সময় সরবরাহকারীকে গণের নাম জিজ্ঞেস করুন।"},
 notes:{en:"Recorded among the vermicomposting genera in the Thakurgaon study (EJ Food/Agric Sci 2021).",bn:"ঠাকুরগাঁও গবেষণায় ভার্মিকম্পোস্টের গণগুলোর মধ্যে নথিভুক্ত (EJ Food/Agric Sci ২০২১)।"}},
{id:"pheretima",en:"Field Earthworm",bn:"মাঠের কেঁচো",sci:"Pheretima / Metaphire spp.",
 role:{en:"Native field worms — the 'natural plough' that tunnels through and mixes topsoil, leaving castings.",bn:"দেশি মাঠের কেঁচো — 'প্রাকৃতিক লাঙল', সুড়ঙ্গ খুঁড়ে উপরিমাটি মেশায় ও কাস্টিং ফেলে।"},
 use:{en:"Best left working in the field and garden soil; Pheretima is also listed among Bangladesh's vermicomposting genera.",bn:"মাঠ ও বাগানের মাটিতেই কাজ করতে দেওয়া ভালো; Pheretima বাংলাদেশের ভার্মিকম্পোস্ট গণের তালিকাতেও আছে।"},
 notes:{en:"Banglapedia counts 42 earthworm species under 3 families identified in Bangladesh — most are field species like these, not bin worms.",bn:"বাংলাপিডিয়ার হিসেবে বাংলাদেশে ৩টি পরিবারের অধীনে ৪২টি কেঁচো প্রজাতি শনাক্ত — বেশিরভাগই এদের মতো মাঠের প্রজাতি, বাক্সের কেঁচো নয়।"}},
{id:"lumbricus",en:"Red Marsh Worm",bn:"লুমব্রিকাস রুবেলাস",sci:"Lumbricus rubellus",
 role:{en:"A compost-warmth-tolerant species named by FAO (2003) alongside Eisenia fetida.",bn:"FAO (২০০৩) Eisenia fetida-এর পাশাপাশি যাকে কম্পোস্টের উষ্ণতা-সহিষ্ণু বলেছে।"},
 use:{en:"Compost and manure heaps that warm up; less commonly sold in Bangladesh than Eisenia or Eudrilus.",bn:"গরম হয়ে ওঠা কম্পোস্ট ও গোবরের স্তূপে; বাংলাদেশে Eisenia বা Eudrilus-এর চেয়ে কম বিক্রি হয়।"},
 notes:{en:"If a seller offers it, the same bin rules apply: 15–25°C, moist bedding, pH above 5 (NC State Extension).",bn:"বিক্রেতা দিলে একই বাক্স-নিয়ম খাটে: ১৫–২৫°C, আর্দ্র বিছানা, pH ৫-এর উপরে (NC State Extension)।"}}
];

const FACTS=[
{n:"42",en:"earthworm species under 3 families have been identified in Bangladesh.",bn:"বাংলাদেশে ৩টি পরিবারের অধীনে ৪২টি কেঁচো প্রজাতি শনাক্ত হয়েছে।",src:"Banglapedia"},
{n:">7,000",en:"earthworm species are known worldwide.",bn:"সারাবিশ্বে ৭,০০০-এর বেশি কেঁচো প্রজাতি জানা আছে।",src:"Banglapedia"},
{n:"Natural plough",en:"earthworms are called the 'natural plough' — their tunnelling mixes the topsoil, and they excrete castings.",bn:"কেঁচোকে 'প্রাকৃতিক লাঙল' বলা হয় — সুড়ঙ্গ খুঁড়ে উপরিমাটি মেশায়, আর কাস্টিং ত্যাগ করে।",src:"Banglapedia"},
{n:"4 genera",en:"are used for vermicomposting in Bangladesh: Eisenia, Perionyx, Eudrilus and Pheretima.",bn:"বাংলাদেশে ভার্মিকম্পোস্টে ব্যবহৃত হয়: Eisenia, Perionyx, Eudrilus ও Pheretima।",src:"EJ Food/Agric Sci 2021 (Thakurgaon)"},
{n:"55,000 t/yr",en:"reported vermicompost production in 5 northern districts, against ~75,000 t of demand, by ~10,000 farmers.",bn:"৫টি উত্তরাঞ্চলীয় জেলায় রিপোর্ট করা ভার্মিকম্পোস্ট উৎপাদন, চাহিদা প্রায় ৭৫,০০০ টন, কৃষক প্রায় ১০,০০০।",src:"Reported — Daily Star via DAE"},
{n:"Tk 12/kg",en:"reported selling price for vermicompost (cost ~Tk 4/kg with own dung, ~Tk 7/kg with bought dung; worms Tk 900–1,200/kg).",bn:"ভার্মিকম্পোস্টের রিপোর্ট করা বিক্রয়মূল্য (নিজের গোবরে খরচ প্রায় ৪ টাকা/কেজি, কেনা গোবরে প্রায় ৭ টাকা/কেজি; কেঁচো ৯০০–১,২০০ টাকা/কেজি)।",src:"Reported — Daily Star via DAE"}
];

const FEED_YES=[
{en:"Vegetable & fruit scraps",bn:"সবজি ও ফলের উচ্ছিষ্ট"},
{en:"Crushed eggshell",bn:"গুঁড়ো ডিমের খোসা"},
{en:"Tea leaves",bn:"চা পাতা"},
{en:"Coffee grounds",bn:"কফির গুঁড়ো অবশেষ"},
{en:"Shredded paper & cardboard",bn:"ছেঁড়া কাগজ ও কার্ডবোর্ড"},
{en:"Aged cow dung (cooled / part-rotted)",bn:"পুরনো গোবর (ঠান্ডা / আধপচা)"}
];
const FEED_NO=[
{en:"Meat",bn:"মাংস"},
{en:"Dairy",bn:"দুধজাত খাবার"},
{en:"Oil",bn:"তেল"},
{en:"Salty / spicy food",bn:"লবণাক্ত / ঝাল খাবার"},
{en:"Citrus in excess",bn:"অতিরিক্ত লেবুজাতীয় ফল"},
{en:"Fresh dung (heat & gas kill worms)",bn:"তাজা গোবর (তাপ ও গ্যাসে কেঁচো মরে)"},
{en:"Plastic / glass",bn:"প্লাস্টিক / কাচ"}
];

const QUIZ=[
{q:{en:"How many earthworm species does Banglapedia list for Bangladesh?",bn:"বাংলাপিডিয়া বাংলাদেশের জন্য কয়টি কেঁচো প্রজাতি তালিকাভুক্ত করেছে?"},
 opts:[{en:"12",bn:"১২"},{en:"42",bn:"৪২"},{en:"120",bn:"১২০"},{en:"700",bn:"৭০০"}],a:1,
 why:{en:"42 species under 3 families (Banglapedia).",bn:"৩টি পরিবারের অধীনে ৪২টি প্রজাতি (বাংলাপিডিয়া)।"}},
{q:{en:"Why are earthworms called the 'natural plough'?",bn:"কেঁচোকে 'প্রাকৃতিক লাঙল' বলা হয় কেন?"},
 opts:[{en:"They eat crop roots",bn:"ফসলের শিকড় খায়"},{en:"Their tunnelling mixes the topsoil",bn:"সুড়ঙ্গ খুঁড়ে উপরিমাটি মেশায়"},{en:"They glow at night",bn:"রাতে জ্বলে"},{en:"They carry seeds",bn:"বীজ বহন করে"}],a:1,
 why:{en:"Tunnelling mixes topsoil and they excrete castings (Banglapedia).",bn:"সুড়ঙ্গ খুঁড়ে উপরিমাটি মেশায় ও কাস্টিং ত্যাগ করে (বাংলাপিডিয়া)।"}},
{q:{en:"Which two worms are most commonly reared for vermicompost in Bangladesh?",bn:"বাংলাদেশে ভার্মিকম্পোস্টের জন্য সবচেয়ে বেশি চাষ হয় কোন দুটি কেঁচো?"},
 opts:[{en:"Eisenia fetida & Eudrilus eugeniae",bn:"Eisenia fetida ও Eudrilus eugeniae"},{en:"Only field worms",bn:"শুধু মাঠের কেঁচো"},{en:"Lumbricus rubellus only",bn:"শুধু Lumbricus rubellus"},{en:"No worms are reared",bn:"কোনো কেঁচোই চাষ হয় না"}],a:0,
 why:{en:"Per the Sylhet Agricultural University study (Thai J Agric Sci 2022).",bn:"সিলেট কৃষি বিশ্ববিদ্যালয়ের গবেষণা অনুযায়ী (Thai J Agric Sci ২০২২)।"}},
{q:{en:"Eudrilus eugeniae (আফ্রিকান নাইট ক্রলার) cannot survive below…",bn:"Eudrilus eugeniae (আফ্রিকান নাইট ক্রলার) কোন তাপমাত্রার নিচে বাঁচে না?"},
 opts:[{en:"25°C",bn:"২৫°C"},{en:"15°C",bn:"১৫°C"},{en:"7°C",bn:"৭°C"},{en:"0°C",bn:"০°C"}],a:2,
 why:{en:"It tolerates heat but not below 7°C (FAO 2003).",bn:"গরম সহ্য করে, কিন্তু ৭°C-এর নিচে নয় (FAO ২০০৩)।"}},
{q:{en:"NC State Extension: bin surface needed per lb of food scraps per week?",bn:"NC State Extension: সপ্তাহে প্রতি পাউন্ড উচ্ছিষ্টের জন্য বাক্সের উপরিতল কত?"},
 opts:[{en:"1 sq ft",bn:"১ বর্গফুট"},{en:"5 sq ft",bn:"৫ বর্গফুট"},{en:"10 sq ft",bn:"১০ বর্গফুট"},{en:"No surface rule",bn:"কোনো নিয়ম নেই"}],a:0,
 why:{en:"1 sq ft per lb/week, 8–20 inches deep, starting with ≥1 lb of worms (~1,000) per sq ft.",bn:"সপ্তাহে প্রতি পাউন্ডে ১ বর্গফুট, ৮–২০ ইঞ্চি গভীর, শুরুতে প্রতি বর্গফুটে ≥১ পাউন্ড কেঁচো (প্রায় ১,০০০)।"}},
{q:{en:"The squeeze test for bedding moisture (~80%) should give…",bn:"বিছানার আর্দ্রতা (প্রায় ৮০%) চিপে পরীক্ষায় কয় ফোঁটা পানি পড়া উচিত?"},
 opts:[{en:"No drops at all",bn:"এক ফোঁটাও না"},{en:"2–3 drops",bn:"২–৩ ফোঁটা"},{en:"A steady stream",bn:"অবিরাম ধারা"},{en:"Half a glass",bn:"আধ গ্লাস"}],a:1,
 why:{en:"~80% moisture (60–90% range): a squeezed handful gives 2–3 drops (NC State Extension).",bn:"প্রায় ৮০% আর্দ্রতা (৬০–৯০% সীমা): মুঠো চিপলে ২–৩ ফোঁটা (NC State Extension)।"}},
{q:{en:"Before adding cow dung to a worm bed, you must…",bn:"কেঁচোর বেডে গোবর দেওয়ার আগে অবশ্যই…"},
 opts:[{en:"Add it fresh and hot",bn:"তাজা ও গরম অবস্থায় দিতে হবে"},{en:"Let it cool / part-rot first",bn:"ঠান্ডা / আধপচা হতে দিতে হবে"},{en:"Mix in salt",bn:"লবণ মেশাতে হবে"},{en:"Dry it to dust",bn:"ধুলো করে শুকাতে হবে"}],a:1,
 why:{en:"Fresh dung's heat and gas kill worms; cooled, part-rotted dung is the Bangladesh dung-bed practice.",bn:"তাজা গোবরের তাপ ও গ্যাসে কেঁচো মরে; ঠান্ডা, আধপচা গোবরই বাংলাদেশের গোবর-বেড প্রথা।"}},
{q:{en:"A household worm bin is usually ready to harvest in about…",bn:"বাড়ির কেঁচোর বাক্স সাধারণত কতদিনে সংগ্রহের উপযোগী হয়?"},
 opts:[{en:"1 week",bn:"১ সপ্তাহ"},{en:"1 month",bn:"১ মাস"},{en:"~4 months (3–5)",bn:"প্রায় ৪ মাস (৩–৫)"},{en:"2 years",bn:"২ বছর"}],a:2,
 why:{en:"~4 months household (Cornell: 3–5 months). Dung beds in Bangladesh: castings ready in ~45–60 days.",bn:"বাড়িতে প্রায় ৪ মাস (Cornell: ৩–৫ মাস)। বাংলাদেশের গোবর-বেডে কাস্টিং তৈরি প্রায় ৪৫–৬০ দিনে।"}}
];

function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function searchSpecies(q){
 q=(q||"").trim().toLowerCase();
 if(!q)return SPECIES.slice();
 return SPECIES.filter(s=>(s.en+" "+s.bn+" "+s.sci).toLowerCase().includes(q));
}
function round(x,d){const p=Math.pow(10,d||0);return Math.round(x*p)/p;}

/* Bin calculator. Input {kgPerWeek, feed:"kitchen"|"dung"}.
   Rules: 1 sq ft surface per lb scraps/week (NC State Extension);
   start >=1 lb worms (~1,000) per sq ft; 1 lb worms eats up to
   2 lb/week (NC State) to ~3x body weight/week (Cornell). */
function calcBin(input){
 if(!input||typeof input!=="object")return {error:"invalid"};
 const kg=Number(input.kgPerWeek);
 if(!Number.isFinite(kg)||kg<=0)return {error:"kg"};
 if(kg>1000)return {error:"huge"};
 if(input.feed!=="kitchen"&&input.feed!=="dung")return {error:"feed"};
 const lbPerWeek=kg/LB_KG;
 const surfaceSqFt=lbPerWeek;                 /* 1 sq ft per lb/week */
 const surfaceSqM=surfaceSqFt*SQFT_M2;
 const wormsLb=surfaceSqFt;                   /* >=1 lb per sq ft */
 const wormsKg=wormsLb*LB_KG;
 const approxCount=Math.round(wormsLb*1000);  /* ~1,000 worms per lb */
 const capacityLowKg=wormsLb*2*LB_KG;         /* up to 2 lb per lb worms */
 const capacityHighKg=wormsLb*3*LB_KG;        /* ~3x body weight (Cornell) */
 /* Suggested bin: near-square, sides rounded up to nearest 0.5 ft (min 1 ft) */
 const widthFt=Math.max(1,Math.ceil(Math.sqrt(surfaceSqFt)*2)/2);
 const lengthFt=Math.max(1,Math.ceil((surfaceSqFt/widthFt)*2)/2);
 return {
  feed:input.feed,
  kgPerWeek:round(kg,2),
  surfaceSqFt:round(surfaceSqFt,2),
  surfaceSqM:round(surfaceSqM,2),
  wormsLb:round(wormsLb,2),
  wormsKg:round(wormsKg,2),
  approxCount,
  capacityLowKg:round(capacityLowKg,2),
  capacityHighKg:round(capacityHighKg,2),
  binLengthFt:lengthFt,
  binWidthFt:widthFt,
  binLengthCm:round(lengthFt*FT_CM),
  binWidthCm:round(widthFt*FT_CM),
  binAreaSqFt:round(lengthFt*widthFt,2),
  depthIn:[8,20],
  harvest:input.feed==="dung"?{unit:"days",min:45,max:60}:{unit:"months",min:3,max:5,typical:4},
  /* Rough planning estimate only — assumes 40–60% of feed mass ends
     up as castings; real yield varies with feed and moisture. */
  castingsPerWeekKg:[round(kg*0.4,2),round(kg*0.6,2)]
 };
}

/* Health check advice, keyed by code. */
const ADVICE={
 tempGood:{en:"15–25°C is the household-bin comfort range (limits 0–35°C). Keep it shaded and steady.",bn:"১৫–২৫°C বাড়ির বাক্সের আরামদায়ক সীমা (সীমা ০–৩৫°C)। ছায়ায় ও স্থির রাখুন।"},
 tempCold:{en:"Below the 15–25°C comfort range — worms slow down. Note: Eudrilus eugeniae cannot survive below 7°C (FAO 2003); cover/insulate the bed.",bn:"১৫–২৫°C আরাম-সীমার নিচে — কেঁচো ধীর হয়ে যায়। মনে রাখুন: Eudrilus eugeniae ৭°C-এর নিচে বাঁচে না (FAO ২০০৩); বেড ঢেকে/অন্তরিত করুন।"},
 tempHot:{en:"Above the 15–25°C comfort range (limit 35°C). Move to shade, add moist bedding, stop feeding until it cools.",bn:"১৫–২৫°C আরাম-সীমার উপরে (সীমা ৩৫°C)। ছায়ায় নিন, আর্দ্র বিছানা দিন, ঠান্ডা না হওয়া পর্যন্ত খাবার বন্ধ রাখুন।"},
 tempDanger:{en:"Outside the 0–35°C survival limits — act now: shade, cool moist bedding, or insulate against cold.",bn:"০–৩৫°C বেঁচে থাকার সীমার বাইরে — এখনই ব্যবস্থা নিন: ছায়া, ঠান্ডা আর্দ্র বিছানা, বা শীত থেকে অন্তরণ।"},
 moistIdeal:{en:"2–3 drops on squeezing ≈ 80% moisture — right in the 60–90% range.",bn:"চিপলে ২–৩ ফোঁটা ≈ ৮০% আর্দ্রতা — ৬০–৯০% সীমার ঠিক মধ্যে।"},
 moistOne:{en:"Only 1 drop — slightly dry. Sprinkle water a little at a time until a squeeze gives 2–3 drops.",bn:"মাত্র ১ ফোঁটা — একটু শুকনো। অল্প অল্প পানি ছিটান যতক্ষণ চিপলে ২–৩ ফোঁটা না পড়ে।"},
 moistDry:{en:"Dry bedding — worms breathe through moist skin. Wet the bedding gradually to the 2–3-drop squeeze test (~80%).",bn:"শুকনো বিছানা — কেঁচো আর্দ্র ত্বক দিয়ে শ্বাস নেয়। ধীরে ধীরে ভিজিয়ে ২–৩ ফোঁটার চিপ-পরীক্ষায় (~৮০%) আনুন।"},
 moistStreaming:{en:"Streaming water = too wet (above the 60–90% range). Mix in dry shredded paper/cardboard and pause wet scraps.",bn:"ধারায় পানি = অতিরিক্ত ভেজা (৬০–৯০% সীমার উপরে)। শুকনো ছেঁড়া কাগজ/কার্ডবোর্ড মেশান ও ভেজা উচ্ছিষ্ট বন্ধ রাখুন।"},
 phGood:{en:"pH 6.8–7.2 is the typical bed range — keep feeding as usual.",bn:"pH ৬.৮–৭.২ বেডের স্বাভাবিক সীমা — যথারীতি খাবার চালিয়ে যান।"},
 phWarn:{en:"Outside the usual 6.8–7.2 bed range but above the pH 5 floor. Crushed eggshell helps buffer acidity; go easy on citrus.",bn:"স্বাভাবিক ৬.৮–৭.২ সীমার বাইরে, তবে pH ৫ মেঝের উপরে। গুঁড়ো ডিমের খোসা অম্লতা সামলায়; লেবুজাতীয় কম দিন।"},
 phBad:{en:"pH at or below 5 is dangerous. Add crushed eggshell, remove sour/fermenting scraps, add fresh bedding.",bn:"pH ৫ বা তার নিচে বিপজ্জনক। গুঁড়ো ডিমের খোসা দিন, টক/পচা উচ্ছিষ্ট সরান, নতুন বিছানা দিন।"}
};
const MOISTURE_LEVELS=["dry","one","ideal","streaming"];
/* Input {tempC, moisture, ph?} -> {factors:[{key,level,code}], score, overall} */
function healthCheck(input){
 if(!input||typeof input!=="object")return {error:"invalid"};
 const temp=Number(input.tempC);
 if(!Number.isFinite(temp)||temp<-20||temp>60)return {error:"temp"};
 if(!MOISTURE_LEVELS.includes(input.moisture))return {error:"moisture"};
 let ph=null;
 if(input.ph!==undefined&&input.ph!==null&&input.ph!==""){
  ph=Number(input.ph);
  if(!Number.isFinite(ph)||ph<0||ph>14)return {error:"ph"};
 }
 const factors=[];
 if(temp>=15&&temp<=25)factors.push({key:"temp",level:"good",code:"tempGood"});
 else if(temp>=0&&temp<15)factors.push({key:"temp",level:"warn",code:"tempCold"});
 else if(temp>25&&temp<=35)factors.push({key:"temp",level:"warn",code:"tempHot"});
 else factors.push({key:"temp",level:"bad",code:"tempDanger"});
 const moistMap={ideal:["good","moistIdeal"],one:["warn","moistOne"],dry:["bad","moistDry"],streaming:["bad","moistStreaming"]};
 factors.push({key:"moisture",level:moistMap[input.moisture][0],code:moistMap[input.moisture][1]});
 if(ph!==null){
  if(ph>=6.8&&ph<=7.2)factors.push({key:"ph",level:"good",code:"phGood"});
  else if(ph>5)factors.push({key:"ph",level:"warn",code:"phWarn"});
  else factors.push({key:"ph",level:"bad",code:"phBad"});
 }
 const pts={good:100,warn:55,bad:15};
 const score=Math.round(factors.reduce((a,f)=>a+pts[f.level],0)/factors.length);
 const overall=score>=80?"good":score>=45?"warn":"bad";
 return {factors,score,overall};
}

function isRealDate(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return false;
 const [y,m,d]=s.split("-").map(Number);
 const dt=new Date(Date.UTC(y,m-1,d));
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
}
/* Harvest log entry {date, harvestedKg, soldKg, priceTk} */
function validateHarvest(v,today){
 if(!v||typeof v!=="object")return "invalid";
 if(!isRealDate(v.date))return "date";
 if(today&&v.date>today)return "future";
 const h=Number(v.harvestedKg),s=Number(v.soldKg),p=Number(v.priceTk);
 if(!Number.isFinite(h)||h<=0||h>100000)return "harvested";
 if(!Number.isFinite(s)||s<0||s>h)return "sold";
 if(!Number.isFinite(p)||p<0||p>100000)return "price";
 return null;
}
function harvestTotals(list){
 let harvested=0,sold=0,income=0;
 (list||[]).forEach(v=>{
  harvested+=Number(v.harvestedKg)||0;
  sold+=Number(v.soldKg)||0;
  income+=(Number(v.soldKg)||0)*(Number(v.priceTk)||0);
 });
 return {harvested:round(harvested,2),sold:round(sold,2),income:round(income,2),count:(list||[]).length};
}
function quizScore(answers){
 let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;
}

const Core={SPECIES,FACTS,FEED_YES,FEED_NO,QUIZ,ADVICE,MOISTURE_LEVELS,
 bnDigits,searchSpecies,calcBin,healthCheck,isRealDate,validateHarvest,harvestTotals,quizScore};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.EarthwormCore=Core;
