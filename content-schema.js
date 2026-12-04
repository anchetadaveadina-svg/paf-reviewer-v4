const categoryCodes=['cc','v','f','n','a','s','l','g','m','cl'];
function validateContent(d){
 const text=(v,n=12000)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
 return !!d&&d.schema===1&&Number.isSafeInteger(d.revision)&&d.revision>=1&&typeof d.announcement==='string'&&d.announcement.length<=2000&&Array.isArray(d.questions)&&d.questions.length>0&&d.questions.length<=5000&&d.questions.some(q=>q&&!q.archived)&&d.questions.every((q,i)=>q&&q.id===i&&categoryCodes.includes(q.c)&&[q.q,q.tl,q.e,q.et].every(x=>text(x))&&Array.isArray(q.o)&&Array.isArray(q.ot)&&q.o.length===4&&q.ot.length===4&&[...q.o,...q.ot].every(x=>text(x,2000))&&Number.isInteger(q.a)&&q.a>=0&&q.a<4&&(q.archived===undefined||typeof q.archived==='boolean'))&&Array.isArray(d.lessons)&&d.lessons.length>0&&d.lessons.length<=500&&d.lessons.some(l=>l&&!l.archived)&&d.lessons.every(l=>l&&text(l.t,300)&&Array.isArray(l.p)&&l.p.length>0&&l.p.length<=100&&l.p.every(x=>text(x))&&(l.archived===undefined||typeof l.archived==='boolean'));
}

if(typeof module!=='undefined')module.exports={validateContent};
