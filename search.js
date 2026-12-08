
 const $=s=>document.querySelector(s),q=$('#q'),r=$('#results'),m=$('#matches');
 function normal(s){return s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/‌/g,' ');}
 q.addEventListener('input',()=>{let a=normal(q.value.trim()).split(/\s+/),found=0;r.replaceChildren();if(!a[0]){m.textContent='';return;}for(const [path,title,date,ex] of ARCHIVE){if(!a.every(w=>normal(title+' '+ex).includes(w)))continue;if(++found>150)continue;const li=document.createElement('li'),l=document.createElement('a');l.href=path;l.textContent=title;li.append(l,' · '+date);r.append(li);}m.textContent=found+' نتیجه'+(found>150?' (نمایش ۱۵۰ مورد اول)':'');});
 