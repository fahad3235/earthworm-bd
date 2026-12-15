"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
const near=(a,b,e)=>Math.abs(a-b)<=(e||0.01);

/* Species data integrity */
check("5 species",C.SPECIES.length===5);
check("unique species ids",new Set(C.SPECIES.map(s=>s.id)).size===5);
check("all species bilingual",C.SPECIES.every(s=>s.en&&s.bn&&s.sci&&s.role.en&&s.role.bn&&s.use.en&&s.use.bn&&s.notes.en&&s.notes.bn));
check("eisenia is লাল কেঁচো",C.SPECIES[0].sci==="Eisenia fetida"&&C.SPECIES[0].bn==="লাল কেঁচো");
check("eudrilus is আফ্রিকান নাইট ক্রলার",C.SPECIES[1].bn.includes("আফ্রিকান"));
check("search Eisenia = 1",C.searchSpecies("Eisenia").length===1);
check("search লাল = 1",C.searchSpecies("লাল").length===1);
check("search empty = 5",C.searchSpecies("").length===5);
check("search nonsense = 0",C.searchSpecies("zzzz").length===0);
check("6 facts with sources",C.FACTS.length===6&&C.FACTS.every(f=>f.src&&f.en&&f.bn&&f.n));
check("feed yes 6 / no 7 bilingual",C.FEED_YES.length===6&&C.FEED_NO.length===7&&[...C.FEED_YES,...C.FEED_NO].every(f=>f.en&&f.bn));
check("8 quiz, valid answers",C.QUIZ.length===8&&C.QUIZ.every(q=>q.opts.length===4&&q.a>=0&&q.a<4&&q.q.en&&q.q.bn&&q.why.en&&q.why.bn&&q.opts.every(o=>o.en&&o.bn)));
check("bnDigits",C.bnDigits("42/100")=== "৪২/১০০");
check("bnDigits decimals",C.bnDigits("4.41")==="৪.৪১");

/* Bin calculator math */
const oneLb=C.calcBin({kgPerWeek:0.45359237,feed:"kitchen"});
check("1 lb/wk -> 1 sq ft",near(oneLb.surfaceSqFt,1));
check("1 sq ft -> 0.09 sq m",near(oneLb.surfaceSqM,0.09));
check("1 sq ft -> 1 lb worms (0.45 kg)",near(oneLb.wormsLb,1)&&near(oneLb.wormsKg,0.45));
check("1 lb worms -> ~1000 count",oneLb.approxCount===1000);
check("capacity 2-3 lb -> 0.91-1.36 kg",near(oneLb.capacityLowKg,0.91)&&near(oneLb.capacityHighKg,1.36));
const twoKg=C.calcBin({kgPerWeek:2,feed:"kitchen"});
check("2 kg/wk -> 4.41 sq ft",near(twoKg.surfaceSqFt,4.41));
check("2 kg/wk -> 0.41 sq m",near(twoKg.surfaceSqM,0.41));
check("2 kg/wk -> 4409 worms approx",twoKg.approxCount===4409);
check("2 kg/wk -> 2 kg starter worms",near(twoKg.wormsKg,2));
check("suggested bin area >= surface",twoKg.binAreaSqFt>=twoKg.surfaceSqFt);
check("bin cm = ft x 30.48",near(twoKg.binLengthCm,twoKg.binLengthFt*30.48,1)&&near(twoKg.binWidthCm,twoKg.binWidthFt*30.48,1));
check("depth 8-20 in",twoKg.depthIn[0]===8&&twoKg.depthIn[1]===20);
check("kitchen harvest 3-5 months",twoKg.harvest.unit==="months"&&twoKg.harvest.min===3&&twoKg.harvest.max===5&&twoKg.harvest.typical===4);
const dung=C.calcBin({kgPerWeek:10,feed:"dung"});
check("dung harvest 45-60 days",dung.harvest.unit==="days"&&dung.harvest.min===45&&dung.harvest.max===60);
check("castings estimate 40-60%",near(twoKg.castingsPerWeekKg[0],0.8)&&near(twoKg.castingsPerWeekKg[1],1.2));
check("calc 0 rejected",C.calcBin({kgPerWeek:0,feed:"kitchen"}).error==="kg");
check("calc negative rejected",C.calcBin({kgPerWeek:-2,feed:"kitchen"}).error==="kg");
check("calc NaN rejected",C.calcBin({kgPerWeek:"abc",feed:"kitchen"}).error==="kg");
check("calc huge rejected",C.calcBin({kgPerWeek:1001,feed:"kitchen"}).error==="huge");
check("calc bad feed rejected",C.calcBin({kgPerWeek:2,feed:"plastic"}).error==="feed");

/* Health check verdicts */
const ideal=C.healthCheck({tempC:20,moisture:"ideal",ph:7});
check("ideal health score 100",ideal.score===100&&ideal.overall==="good"&&ideal.factors.length===3);
check("ideal factors all good",ideal.factors.every(f=>f.level==="good"));
const noPh=C.healthCheck({tempC:20,moisture:"ideal"});
check("pH optional -> 2 factors, 100",noPh.factors.length===2&&noPh.score===100);
const cold=C.healthCheck({tempC:5,moisture:"ideal"});
check("5C temp warn + cold advice",cold.factors[0].level==="warn"&&cold.factors[0].code==="tempCold");
check("cold advice mentions 7C Eudrilus limit",C.ADVICE.tempCold.en.includes("7°C"));
const hot=C.healthCheck({tempC:30,moisture:"one"});
check("30C temp warn hot",hot.factors[0].code==="tempHot"&&hot.factors[1].level==="warn");
const danger=C.healthCheck({tempC:40,moisture:"dry"});
check("40C + dry = bad overall",danger.factors[0].level==="bad"&&danger.factors[1].level==="bad"&&danger.overall==="bad");
check("streaming moisture bad",C.healthCheck({tempC:20,moisture:"streaming"}).factors[1].code==="moistStreaming");
check("pH 4.5 bad",C.healthCheck({tempC:20,moisture:"ideal",ph:4.5}).factors[2].level==="bad");
check("pH 6.0 warn",C.healthCheck({tempC:20,moisture:"ideal",ph:6}).factors[2].level==="warn");
check("pH 7.2 good boundary",C.healthCheck({tempC:25,moisture:"ideal",ph:7.2}).score===100);
check("temp 15 boundary good",C.healthCheck({tempC:15,moisture:"ideal"}).factors[0].level==="good");
check("temp -1 danger",C.healthCheck({tempC:-1,moisture:"ideal"}).factors[0].code==="tempDanger");
check("bad temp rejected",C.healthCheck({tempC:"x",moisture:"ideal"}).error==="temp");
check("bad moisture rejected",C.healthCheck({tempC:20,moisture:"wet"}).error==="moisture");
check("bad pH rejected",C.healthCheck({tempC:20,moisture:"ideal",ph:15}).error==="ph");
check("all advice bilingual",Object.values(C.ADVICE).every(a=>a.en&&a.bn));

/* Harvest log */
const today="2026-12-15";
check("real date ok",C.isRealDate("2026-02-28")===true);
check("fake date rejected",C.isRealDate("2026-02-30")===false);
check("valid harvest",C.validateHarvest({date:"2026-12-10",harvestedKg:50,soldKg:40,priceTk:12},today)===null);
check("future rejected",C.validateHarvest({date:"2026-12-16",harvestedKg:50,soldKg:0,priceTk:0},today)==="future");
check("harvested 0 rejected",C.validateHarvest({date:"2026-12-10",harvestedKg:0,soldKg:0,priceTk:0},today)==="harvested");
check("sold > harvested rejected",C.validateHarvest({date:"2026-12-10",harvestedKg:10,soldKg:11,priceTk:12},today)==="sold");
check("negative price rejected",C.validateHarvest({date:"2026-12-10",harvestedKg:10,soldKg:5,priceTk:-1},today)==="price");
check("sold 0 / price 0 allowed",C.validateHarvest({date:"2026-12-10",harvestedKg:10,soldKg:0,priceTk:0},today)===null);
const tot=C.harvestTotals([{harvestedKg:50,soldKg:40,priceTk:12},{harvestedKg:30,soldKg:30,priceTk:10}]);
check("totals harvested/sold",tot.harvested===80&&tot.sold===70&&tot.count===2);
check("totals income Tk",tot.income===780);
check("empty totals zero",C.harvestTotals([]).income===0&&C.harvestTotals([]).count===0);

/* Quiz */
check("quiz perfect",C.quizScore(C.QUIZ.map(q=>q.a))===8);
check("quiz zero",C.quizScore(C.QUIZ.map(q=>(q.a+1)%4))===0);
check("quiz unanswered zero",C.quizScore([])===0);

console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
