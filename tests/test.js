const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.split("// LOGIC START")[1].split("// LOGIC END")[0];
const m={exports:{}}; new Function("module","exports",code)(m,m.exports); const L=m.exports;
let n=0; function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);n++;} function ok(v,msg){assert.ok(v,msg);n++;}

eq(L.parseCron("30 9 * * MON-FRI").dow,[1,2,3,4,5]);
eq(L.parseField("*/15",0,59),[0,15,30,45]);
eq(L.parseField("1,15",1,31),[1,15]);
ok(L.describeCron("0 0 * * *").includes("minute 0"));
const runs=L.nextRuns("0 12 * * *",new Date(2026,0,1,10,0),3);
eq(runs.map(d=>d.getDate()),[1,2,3]); eq(runs[0].getHours(),12);
eq(L.nextRuns("0 0 29 2 *",new Date(2027,0,1),1)[0].getFullYear(),2028);
eq(L.buildCron("0","8","*","*","1-5"),"0 8 * * 1-5");
assert.throws(()=>L.parseCron("* * *")); n++;
console.log("cron-steroid: "+n+" tests passed");
