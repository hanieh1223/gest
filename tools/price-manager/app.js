const baseProducts = [
["قفل آکس 80","lock",980000],["قفل آکس 70","lock",930000],
["قفل پهن 6/5 سوئیچی نیمه برنجی","lock",610000],["قفل پهن 6/5 سوئیچی لوکس","lock",850000],
["قفل پهن 6/5 کلیدی نیمه برنجی","lock",650000],["قفل پهن 6/5 کلیدی لوکس","lock",890000],
["قفل پهن 6/5 سرویس نیمه برنجی","lock",630000],["قفل پهن 6/5 سرویس لوکس","lock",870000],
["قفل پهن 5/5 سوئیچی نیمه برنجی","lock",600000],["قفل پهن 5/5 سوئیچی لوکس","lock",840000],
["قفل 7 سانت آکس 45 نیمه برنجی","lock",650000],["قفل 7 سانت آکس 45 تمام برنجی","lock",890000],
["قفل 5/2 سوئیچی","lock",650000],["قفل 5/2 سرویس","lock",760000],
["قفل 4/5 سوئیچی","lock",630000],["قفل 4/5 سرویس","lock",740000],["قفل 3/5 سوئیچی","lock",590000],
["Reward 6/5 آکس 45 رزت خور","lock",560000],["Reward 6/5 کلیدی","lock",580000],
["Reward 6/5 سوئیچی","lock",560000],["Reward 6/5 سرویس","lock",560000],
["سیلندر 70 سرویس","cylinder",550000],["دوپله نیمه برنجی","cylinder",540000],
["دوپله تمام برنجی","cylinder",710000],["دوپله آلت","cylinder",710000],
["قفل حیاطی طرح ایزو 3 کلید ساده","lock",2000000],["قفل حیاطی طرح ایزو 5 کلید کامپیوتری","lock",2200000],
["لولای پروانه 4 اینچ - ساتن","hinge",305000],["لولای پروانه 4 اینچ - زیتونی","hinge",330000],
["لولای پروانه 4 اینچ - طلایی","hinge",330000],["لولای پروانه 4 اینچ - مشکی","hinge",275000],
["لولای قاب‌لبه 3/5 اینچ - قهوه‌ای","hinge",220000],["لولای قاب‌لبه 3/5 اینچ - ساتن","hinge",305000],
["لولای قاب‌لبه 3/5 اینچ - زیتونی","hinge",330000],["لولای قاب‌لبه 3/5 اینچ - طلایی","hinge",330000],
["لولای قاب‌لبه 3/5 اینچ - مشکی","hinge",275000],
["قفل آکس 60 - قیمت اعلام نشده","lock",null],["قفل آکس 50 - قیمت اعلام نشده","lock",null],["قفل 7 سانت آکس 45 - رنگ طلایی (قیمت اعلام نشده)","lock",null],["سیلندر 70 کلید کامپیوتری - قیمت اعلام نشده","cylinder",null]
].map((p,i)=>({key:i,name:p[0],category:p[1],base:p[2],id:"",sku:"",matched:false,type:"simple"})));
const $=s=>document.querySelector(s), money=n=>Math.round(n).toLocaleString("en-US"), categoryName=c=>({lock:"قفل",cylinder:"سیلندر و دوپله",hinge:"لولا"})[c];
let products=baseProducts.map(p=>({...p}));
let wooRows=[];
function newPrice(p){return p.base===null?"":Math.round(p.base*(1+(Number($("#percent").value)||0)/100))}
function render(){
 const q=$("#search").value.trim().toLocaleLowerCase("fa"),cat=$("#category").value;
 const rows=products.filter(p=>(cat==="all"||p.category===cat)&&(!q||p.name.toLocaleLowerCase("fa").includes(q)));
 $("#products").innerHTML=rows.map(p=>`<tr><td>${p.name}</td><td>${categoryName(p.category)}</td><td class="price">${p.base===null?"—":money(p.base)}</td><td class="price new-price">${p.base===null?"—":money(newPrice(p))}</td><td><input class="cell-input" data-key="${p.key}" data-field="id" value="${p.id}" placeholder="شناسه"></td><td><input class="cell-input" data-key="${p.key}" data-field="sku" value="${p.sku}" placeholder="SKU"></td><td><span class="status ${p.matched?"matched":""}">${p.matched?"تطبیق شد":"نیازمند بررسی"}</span></td></tr>`).join("");
 $("#empty").hidden=rows.length>0;$("#visibleCount").textContent=rows.length+" مورد";
 $("#totalCount").textContent=products.length;$("#pricedCount").textContent=products.filter(p=>p.base!==null).length;
 $("#unmatchedCount").textContent=products.filter(p=>!p.matched).length;
 $("#percentLabel").textContent=(Number($("#percent").value)||0)+"٪";
 $("#exportWoo").disabled=!products.some(p=>p.id||p.sku);
}
$("#products").addEventListener("change",e=>{const el=e.target.closest("[data-key]");if(!el)return;const p=products.find(x=>x.key===Number(el.dataset.key));if(!p)return;p[el.dataset.field]=el.value.trim();p.matched=!!(p.id||p.sku);render()});
$("#percent").addEventListener("input",render);$("#search").addEventListener("input",render);$("#category").addEventListener("change",render);
$("#reset").addEventListener("click",()=>{$("#percent").value=20;render()});
function csvEscape(v){return '"'+String(v??"").replace(/"/g,'""')+'"'}
function download(name,rows){const csv="\uFEFF"+rows.map(r=>r.map(csvEscape).join(",")).join("\r\n");const a=document.createElement("a"),url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
$("#exportPrices").addEventListener("click",()=>download("abzar-mohammad-price-list.csv",[["Name","Category","Base price (Toman)","New price (Toman)","WooCommerce ID","SKU","Match status"],...products.map(p=>[p.name,categoryName(p.category),p.base??"",newPrice(p),p.id,p.sku,p.matched?"Matched":"Review"])]));
function parseCSV(text){const out=[];let row=[],v="",quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){v+='"';i++}else if(c==='"')quoted=false;else v+=c}else if(c==='"')quoted=true;else if(c===","){row.push(v);v=""}else if(c==="\n"){row.push(v.replace(/\r$/,""));out.push(row);row=[];v=""}else v+=c}if(v.length||row.length){row.push(v.replace(/\r$/,""));out.push(row)}return out}
function norm(s){return String(s||"").toLocaleLowerCase("fa").replace(/[ي]/g,"ی").replace(/[ك]/g,"ک").replace(/[\s\-–_]+/g,"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).trim()}
$("#wooFile").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;const text=await file.text();const data=parseCSV(text);if(data.length<2){$("#fileStatus").textContent="فایل خالی یا نامعتبر است.";return}const headers=data[0].map(x=>x.trim().toLowerCase());const find=(...names)=>names.map(n=>headers.indexOf(n)).find(i=>i>=0);const nameI=find("name"),idI=find("id"),skuI=find("sku"),typeI=find("type"),parentI=find("parent");if(nameI===undefined){$("#fileStatus").textContent="ستون Name در فایل پیدا نشد.";return}
 wooRows=data.slice(1).filter(r=>r.length>1).map(r=>({name:r[nameI]||"",id:idI===undefined?"":r[idI]||"",sku:skuI===undefined?"":r[skuI]||"",type:typeI===undefined?"simple":r[typeI]||"simple",parent:parentI===undefined?"":r[parentI]||""}));
 let matches=0;products.forEach(p=>{const found=wooRows.find(w=>norm(w.name)===norm(p.name));if(found){p.id=found.id;p.sku=found.sku;p.type=found.type;p.matched=true;matches++}else{p.matched=!!(p.id||p.sku)}});$("#fileStatus").textContent=`بارگذاری شد: ${wooRows.length} ردیف؛ ${matches} تطبیق دقیق نام. موارد دیگر را دستی بررسی کن.`;render();
});
$("#exportWoo").addEventListener("click",()=>{const valid=products.filter(p=>p.id||p.sku);download("woocommerce-price-update.csv",[["ID","Type","SKU","Name","Regular price"],...valid.filter(p=>p.base!==null).map(p=>[p.id,p.type||"simple",p.sku,p.name,newPrice(p)])])});
render();