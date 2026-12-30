const assert=require("node:assert/strict");
const test=require("node:test");
const html=require("node:fs").readFileSync(__dirname+"/index.html","utf8");
const ctx={};
require("node:vm").runInNewContext(html.split('<script id="rules">')[1].split('</script>')[0],ctx);
for(const [i,name,count] of [[0,"左右写反",2],[1,"复查缺项",1],[2,"同侧多条",1]]){
 test(name+"暂停出稿",()=>{
   const out=ctx.review(ctx.sample(i));
   assert.equal(out.issues.length,count);
   assert.equal(out.frames.length,0);
 });
}
test("单位换算与顺序归一",()=>{
 const out=ctx.review(ctx.sample(3));
 assert.equal(out.frames.length,4);
 assert.match(out.frames[1][2],/左侧 8 mm，右侧 5 mm/);
 assert.match(out.frames[2][2],/左侧 9 mm，右侧 6 mm/);
});
test("复查记录不可用于填补初次记录",()=>{
 const rows=ctx.sample(3);
 rows[0].report="右侧 5 mm";
 assert.match(ctx.review(rows).issues[0],/初次检查 · 左侧/);
});
