// Đổi JSON trích từ trang cũ sang schema mới của khóa học
const fs=require('fs');
const [,,inp,out,metaJson]=process.argv;
const o=JSON.parse(fs.readFileSync(inp,'utf8'));const meta=JSON.parse(metaJson);
const topics=o.L.map(l=>{const t={chapter:l.c,id:l.id,title:l.t,subtitle:l.s,remember:l.mem,easy:l.easy,analogy:l.ana,events:l.ex};
 if(l.tbl)t.table={head:l.tbl.h,rows:l.tbl.r};
 if(l.code)t.code={caption:l.code.cap,lines:l.code.v.split("\n").map((c,i)=>({cmd:c,note:l.code.ex[i]}))};
 if(l.fix)t.fixes=l.fix;
 t.mistakes=l.bad;t.terms=l.terms.map(([term,def])=>({term,def}));t.senior=l.sen;
 if(l.try)t.tryIt=true; if(l.lab)t.lab=meta.topicLab;
 return t});
const res={...meta.course,hero:o.hero,why:o.why,
 chapters:o.CH.map(([id,title,range])=>({id,title,range})),topics,
 next:o.next,
 cheatsheet:o.CS.map(([title,rows])=>({title,rows:rows.map(([cmd,desc])=>({cmd,desc}))})),
 quiz:o.Q.map(([topic,q,options,answer,explain])=>({topic,q,options,answer,explain}))};
delete res.topicLab;
fs.writeFileSync(out,JSON.stringify(res,null,1)+"\n");console.log(out,topics.length);
