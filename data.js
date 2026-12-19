// Ціни: пост PRICE в Instagram @cult.slob (01.10.2026). null = ціни немає в прайсі, уточнює майстер.
window.SERV=[
 ['Стрижка ножицями',400],['Оформлення бороди',400],['Комплекс: голова + борода',700],['Комплекс: машинка + борода',650],
 ['Моделювання бороди',450],['Моделювання подовженої стрижки',450],['Камуфляж сивини',550],
 ['Дитяча стрижка',null],['Чоловіча біозавивка',null],['Укладання та догляд',null]];
window.MASTERS=['Без різниці','Денис','Інший майстер'];
window.CU={
 now(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:p.year+'-'+p.month+'-'+p.day,m:+p.hour*60+ +p.minute}},
 days(n){const[y,m,d]=CU.now().d.split('-').map(Number);return Array.from({length:n},(_,i)=>{const t=new Date(Date.UTC(y,m-1,d+i));const f=o=>t.toLocaleDateString('uk-UA',{timeZone:'UTC',...o});return{id:t.toISOString().slice(0,10),label:i==0?'Сьогодні':i==1?'Завтра':f({weekday:'short',day:'numeric',month:'short'}).replace('.',''),full:f({weekday:'long',day:'numeric',month:'long'})}})},
 // графік у демо умовний: 10:00–19:00, кожні 30 хв; на сьогодні не раніше ніж за 30 хв
 slots(day){const n=CU.now(),o=[];for(let t=600;t<=1140;t+=30)if(day!==n.d||t>=n.m+30)o.push(String(t/60|0).padStart(2,'0')+':'+(t%60?'30':'00'));return o},
 uah:n=>n.toLocaleString('uk-UA')+' грн',
 price:s=>s[1]==null?'ціну скаже майстер':s[1].toLocaleString('uk-UA')+' грн',
 phone(v){const d=v.replace(/\D/g,'');return /^(38)?0\d{9}$/.test(d)?d.slice(-10):null},
 code:p=>p+'-'+(1000+Math.random()*9000|0)
};
