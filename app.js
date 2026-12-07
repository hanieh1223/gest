const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const money = n => new Intl.NumberFormat('fa-IR').format(Number(n)||0) + ' تومان';
const escapeHtml = value => String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));
const toAsciiDigits = value => String(value??'').replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
const sampleProducts = [
 {id:1,name:'هدفون بی‌سیم سونی',cat:'لوازم دیجیتال',price:3850000,stock:18,status:'منتشر شده',install:4250000,img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'},
 {id:2,name:'ساعت هوشمند اسپرت',cat:'اکسسوری',price:2190000,stock:0,status:'پیش‌نویس',install:2450000,img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'},
 {id:3,name:'کیف روزمره چرمی',cat:'مد و پوشاک',price:1750000,stock:7,status:'منتشر شده',install:1920000,img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80'},
 {id:4,name:'دوربین عکاسی دیجیتال',cat:'لوازم دیجیتال',price:12800000,stock:4,status:'منتشر شده',install:13900000,img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80'},
 {id:5,name:'کفش روزمره',cat:'مد و پوشاک',price:2450000,stock:12,status:'منتشر شده',install:2690000,img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'},
 {id:6,name:'چراغ مطالعه مدرن',cat:'خانه و آشپزخانه',price:980000,stock:3,status:'منتشر شده',install:1080000,img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80'}
];
const seed = {
 orders:[
  ['#۱۰۲۴','سارا احمدی','هدفون بی‌سیم سونی',3850000,'پرداخت آنلاین','۱۴۰۵/۰۹/۱۲','در انتظار بررسی'],
  ['#۱۰۲۳','علی رضایی','ساعت هوشمند اسپرت',2190000,'اقساط فروشگاهی','۱۴۰۵/۰۹/۱۲','تأیید شده'],
  ['#۱۰۲۲','مریم کریمی','کیف روزمره چرمی',1750000,'پرداخت مرحله‌ای','۱۴۰۵/۰۹/۱۱','در حال آماده‌سازی'],
  ['#۱۰۲۱','محمد نادری','دوربین عکاسی دیجیتال',12800000,'اقساط با وثیقه','۱۴۰۵/۰۹/۱۰','ارسال شده'],
  ['#۱۰۲۰','نگار موسوی','کفش روزمره',2450000,'پرداخت آنلاین','۱۴۰۵/۰۹/۰۹','تکمیل شده'],
  ['#۱۰۱۹','رضا حیدری','چراغ مطالعه مدرن',980000,'پرداخت آنلاین','۱۴۰۵/۰۹/۰۸','لغو شده']
 ],
 requests:[
  ['REQ-۲۴۱','الهام مرادی','هدفون بی‌سیم سونی','اقساط فروشگاهی',3850000,'۱۴۰۵/۰۹/۱۲','جدید'],
  ['REQ-۲۴۰','حسین اکبری','دوربین عکاسی دیجیتال','اقساط با وثیقه',12800000,'۱۴۰۵/۰۹/۱۱','در حال بررسی'],
  ['REQ-۲۳۹','ندا جعفری','کیف روزمره چرمی','پرداخت مرحله‌ای',1750000,'۱۴۰۵/۰۹/۱۰','تأیید شده'],
  ['REQ-۲۳۸','پارسا زمانی','ساعت هوشمند اسپرت','خرید اعتباری',2190000,'۱۴۰۵/۰۹/۰۹','رد شده']
 ],
 inquiries:[
  ['آرزو محمدی','اقساط فروشگاهی','تأیید اولیه','رایگان','۱۴۰۵/۰۹/۱۲','در انتظار تماس'],
  ['امیرحسین صالحی','خرید اعتباری','نیازمند بررسی','رایگان','۱۴۰۵/۰۹/۱۱','در حال پیگیری'],
  ['ترانه حاتمی','اقساط با وثیقه','تأیید اولیه','۲۵٬۰۰۰ تومان','۱۴۰۵/۰۹/۱۰','تماس انجام شد']
 ]
};
function getData(k, fallback){try{return JSON.parse(localStorage.getItem('nik_'+k)) ?? fallback}catch{return fallback}}
function saveData(k,v){localStorage.setItem('nik_'+k,JSON.stringify(v))}
let products=getData('products',sampleProducts), orders=getData('orders',seed.orders), requests=getData('requests',seed.requests), discounts=getData('discounts',[]);
let currentPage='dashboard';
const pages={
 dashboard:['پیشخوان فروشنده','نمای کلی عملکرد و کارهای مهم فروشگاه شما'],
 orders:['سفارش‌های فروشگاه','مدیریت و پیگیری سفارش‌های ثبت‌شده توسط مشتریان'],
 'buy-requests':['درخواست‌های خرید','درخواست‌های خرید مشتریان را بررسی و مدیریت کنید'],
 inquiries:['استعلام‌های ارسال‌شده به فروشگاه','فقط افرادی که برای تماس و پیگیری رضایت جداگانه داده‌اند در این بخش نمایش داده می‌شوند.'],
 products:['کالاهای فروشگاه','محصولات فروشگاه را مدیریت، ویرایش و منتشر کنید'],
 inventory:['موجودی کالا','وضعیت موجودی محصولات و کالاهای رو به اتمام'],
 installments:['روش‌ها و محاسبه اقساط','روش‌های پرداخت و شرایط اقساطی فروشگاه خود را تنظیم کنید'],
 rules:['قوانین فروشگاه','شرایط عمومی فروش و قوانین پرداخت اقساطی را مدیریت کنید'],
 'store-info':['اطلاعات سایت فروشگاه','اطلاعات عمومی و راه‌های ارتباطی فروشگاه را ویرایش کنید'],
 banner:['مدیریت بنر اصلی','محتوای بنر صفحه نخست فروشگاه را ویرایش و پیش‌نمایش کنید'],
 appearance:['شخصی‌سازی ظاهر فروشگاه','قالب و هویت بصری فروشگاه خود را بدون برنامه‌نویسی تغییر دهید'],
 marketing:['بازاریابی','ابزارهای معرفی و رشد فروشگاه شما'],
 discounts:['تخفیف‌های فروشگاه','کدهای تخفیف را تعریف و مدیریت کنید'],
 settlements:['تسویه‌حساب‌ها','درخواست‌ها و وضعیت واریز مبالغ فروشگاه'],
 'my-installments':['قراردادها و اقساط مشتریان','مدیریت قراردادهای اقساطی، پرداخت‌ها و مانده مشتریان'],
 support:['پشتیبانی فروشندگان','ثبت پیام و مشاهده راه‌های پیگیری در نسخه نمایشی پنل']
};
function toast(msg,type='success'){const el=document.createElement('div');el.className=`toast ${type}`;el.setAttribute('role',type==='error'?'alert':'status');el.textContent=msg;$('#toastWrap').append(el);setTimeout(()=>el.remove(),3200)}
function statusClass(s){if(['تأیید شده','تکمیل شده','منتشر شده','تماس انجام شد'].includes(s))return'ok';if(['در انتظار بررسی','جدید','در حال بررسی','در حال آماده‌سازی','ارسال شده','در انتظار تماس','در حال پیگیری'].includes(s))return'wait';if(['لغو شده','رد شده','ناموجود'].includes(s))return'bad';return'info'}
function badge(s){return `<span class="status ${statusClass(s)}">${escapeHtml(s)}</span>`}
function head(page,action=''){let p=pages[page];return `<div class="page-head"><div><h1>${p[0]}</h1><p>${p[1]}</p></div><div class="head-actions">${action}</div></div>`}
function stat(label,value,icon,cls=''){return `<div class="stat-card"><div class="stat-icon ${cls}">${icon}</div><div><small>${label}</small><strong>${value}</strong></div></div>`}
function panelTitle(t,sub=''){return `<div class="panel-title"><div><h3>${t}</h3>${sub?`<p>${sub}</p>`:''}</div></div>`}
function empty(text,sub='برای شروع، اطلاعات موردنظر را اضافه کنید.'){return `<div class="empty-state"><div class="empty-icon">▤</div><h3>${text}</h3><p>${sub}</p></div>`}
function table(headers,rows){return `<div class="table-wrap"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`}
function dashboard(){
 const pendingOrders=orders.filter(o=>o[6]==='در انتظار بررسی');
 const pendingRequests=requests.filter(o=>['جدید','در حال بررسی'].includes(o[6]));
 const stockThreshold=Number(getData('inventoryThreshold',5));
  const lowStock=products.filter(p=>Number(p.stock)>0&&Number(p.stock)<=stockThreshold);
 const outOfStock=products.filter(p=>Number(p.stock)===0);
 const activeProducts=products.filter(p=>p.status==='منتشر شده').length;
 const tasks=[];
 if(pendingOrders.length)tasks.push({title:'سفارش‌های منتظر بررسی',description:`${pendingOrders.length} سفارش برای بررسی و پیگیری دارید.`,page:'orders',label:'مشاهده سفارش‌ها',count:pendingOrders.length});
 if(pendingRequests.length)tasks.push({title:'درخواست‌های خرید در جریان',description:`${pendingRequests.length} درخواست نیازمند بررسی یا پیگیری است.`,page:'buy-requests',label:'بررسی درخواست‌ها',count:pendingRequests.length});
 if(lowStock.length||outOfStock.length)tasks.push({title:'بررسی موجودی کالا',description:`${lowStock.length} محصول رو به اتمام و ${outOfStock.length} محصول ناموجود دارید.`,page:'inventory',label:'مدیریت موجودی',count:lowStock.length+outOfStock.length});
 return head('dashboard')+`
  <div class="hint">این پیشخوان بر اساس داده‌های آزمایشی ذخیره‌شده در همین مرورگر نمایش داده می‌شود و هنوز آمار زنده سامانه نیست.</div>
  <div class="stat-grid">
   ${stat('سفارش‌های منتظر بررسی',pendingOrders.length,'▤','blue')}
   ${stat('درخواست‌های خرید در جریان',pendingRequests.length,'⇄','gold')}
   ${stat('محصولات نیازمند شارژ',lowStock.length+outOfStock.length,'▥','green')}
   ${stat('محصولات فعال',activeProducts,'▣')}
  </div>
  <div class="panel">
   ${panelTitle('کارهای نیازمند اقدام','ابتدا موارد زیر را بررسی کنید.')}
   ${tasks.length?`<div class="task-list">${tasks.map(t=>`<div class="task-row"><div class="task-copy"><b>${t.title}</b><small>${t.description}</small></div><span class="task-count">${t.count}</span><button class="btn btn-primary btn-sm" data-page="${t.page}">${t.label}</button></div>`).join('')}</div>`:empty('فعلاً کاری برای پیگیری ندارید','وقتی سفارش، درخواست یا هشدار موجودی جدیدی ثبت شود، اینجا نمایش داده می‌شود.')}
  </div>
  <div class="panel">
   ${panelTitle('دسترسی سریع','کارهای پرتکرار فروشگاه')}
   <div class="quick-grid dashboard-actions">
    <div class="quick-card"><div class="stat-icon">＋</div><h3>افزودن محصول</h3><p>محصول جدیدی به فروشگاه اضافه کنید.</p><button class="btn btn-light btn-sm" data-action="add-product">افزودن محصول</button></div>
    <div class="quick-card"><div class="stat-icon gold">⇄</div><h3>درخواست‌های خرید</h3><p>درخواست‌های مشتریان را بررسی و پیگیری کنید.</p><button class="btn btn-light btn-sm" data-page="buy-requests">مشاهده درخواست‌ها</button></div>
    <div class="quick-card"><div class="stat-icon blue">◷</div><h3>شرایط پرداخت و اقساط</h3><p>روش‌های پرداخت فعال و شرایط فروش را مدیریت کنید.</p><button class="btn btn-light btn-sm" data-page="installments">تنظیم شرایط</button></div>
    <div class="quick-card"><div class="stat-icon green">▣</div><h3>مدیریت موجودی</h3><p>موجودی محصولات و کالاهای ناموجود را بررسی کنید.</p><button class="btn btn-light btn-sm" data-page="inventory">بررسی موجودی</button></div>
   </div>
  </div>
  <div class="panel">
   ${panelTitle('آخرین سفارش‌ها','برای مشاهده یا تغییر وضعیت، جزئیات سفارش را باز کنید.')}
   ${orders.length?table(['شماره سفارش','نام خریدار','محصول','مبلغ','وضعیت','عملیات'],orders.slice(0,5).map((o,i)=>`<tr><td class="id-cell">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${money(o[3])}</td><td>${badge(o[6])}</td><td><button class="btn btn-light btn-sm" data-action="detail-order" data-index="${orders.indexOf(o)}">جزئیات</button></td></tr>`).join('')):empty('هنوز سفارشی ثبت نشده است')}
   <div class="form-actions"><button class="btn btn-light btn-sm" data-page="orders">مشاهده همه سفارش‌ها</button></div>
  </div>`;
}
function ordersPage(){let rows=orders.map((o,i)=>`<tr><td class="id-cell">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${money(o[3])}</td><td>${o[4]}</td><td>${o[5]}</td><td>${badge(o[6])}</td><td><div class="actions"><button class="btn btn-light btn-sm" data-action="detail-order" data-index="${i}">جزئیات</button><button class="btn btn-gold btn-sm" data-action="manage-order" data-index="${i}">مدیریت</button></div></td></tr>`).join('');
return head('orders')+`<div class="panel"><div class="toolbar"><input class="search-field" id="orderSearch" placeholder="جست‌وجوی شماره سفارش یا نام خریدار..."><select class="compact" id="orderStatus"><option value="">همه وضعیت‌ها</option>${['در انتظار بررسی','تأیید شده','در حال آماده‌سازی','ارسال شده','تکمیل شده','لغو شده'].map(x=>`<option>${x}</option>`).join('')}</select><input class="compact" type="text" id="orderDate" placeholder="تاریخ شمسی، مثلاً ۱۴۰۵/۰۹/۱۲" aria-label="فیلتر تاریخ شمسی"></div><div id="ordersTable">${orders.length?table(['شماره سفارش','نام خریدار','محصول خریداری‌شده','مبلغ سفارش','روش پرداخت','تاریخ ثبت سفارش','وضعیت سفارش','عملیات'],rows):empty('هنوز سفارشی ثبت نشده است')}</div></div>`}
function requestCanBeReviewed(request){return !!request&&['جدید','در حال بررسی'].includes(request[6]);}
function requestHistory(id){return getData('requestHistory',{})[id]||[]}
function addRequestHistory(id,action,detail=''){const all=getData('requestHistory',{});all[id]=all[id]||[];all[id].unshift({action,detail,at:new Date().toLocaleString('fa-IR')});saveData('requestHistory',all)}
const orderNextStatus={'در انتظار بررسی':['تأیید شده','لغو شده'],'تأیید شده':['در حال آماده‌سازی','لغو شده'],'در حال آماده‌سازی':['ارسال شده'],'ارسال شده':['تکمیل شده'],'تکمیل شده':[],'لغو شده':[]};
function orderHistory(id){return getData('orderHistory',{})[id]||[]}
function addOrderHistory(id,from,to,detail=''){const all=getData('orderHistory',{});all[id]=all[id]||[];all[id].unshift({from,to,detail,at:new Date().toLocaleString('fa-IR')});saveData('orderHistory',all)}
function requestsPage(){let rows=requests.map((o,i)=>`<tr><td class="id-cell">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${o[3]}</td><td>${money(o[4])}</td><td>${o[5]}</td><td>${badge(o[6])}</td><td><div class="actions"><button class="btn btn-light btn-sm" data-action="detail-request" data-index="${i}">جزئیات</button>${requestCanBeReviewed(o)?`<button class="btn btn-success btn-sm" data-action="approve-request" data-index="${i}">تأیید اولیه</button><button class="btn btn-danger btn-sm" data-action="reject-request" data-index="${i}">رد</button>`:''}</div></td></tr>`).join('');
return head('buy-requests')+`<div class="hint">روند کار: خریدار درخواست خرید و دوره اقساط را ثبت می‌کند؛ فروشنده آن را بررسی و فقط تأیید اولیه یا رد می‌کند. تأیید فروشنده به‌تنهایی قرارداد یا پرداخت نهایی نیست و اطلاعات اعتبار/تأیید خریدار در این نسخه آزمایشی به سرویس بیرونی متصل نیست.</div><div class="panel"><div class="toolbar"><input class="search-field" id="requestSearch" placeholder="جست‌وجوی شماره درخواست یا خریدار..."><select class="compact" id="requestStatus"><option value="">همه وضعیت‌ها</option>${['جدید','در حال بررسی','تأیید اولیه فروشنده','تأیید شده','رد شده'].map(x=>`<option>${x}</option>`).join('')}</select></div><div id="requestsTable">${requests.length?table(['شماره درخواست','نام خریدار','محصول موردنظر','روش پرداخت','مبلغ درخواست','تاریخ ثبت','وضعیت درخواست','عملیات'],rows):empty('درخواستی ثبت نشده است')}</div></div>`}
function inquiriesPage(){let rows=seed.inquiries.map((o,i)=>`<tr><td>${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${o[3]}</td><td>${o[4]}</td><td>${badge(o[5])}</td><td><button class="btn btn-light btn-sm" data-action="inquiry-detail" data-index="${i}">مشاهده جزئیات</button></td></tr>`).join('');
return head('inquiries')+`<div class="panel"><div class="toolbar"><input class="search-field" id="inquirySearch" placeholder="جست‌وجوی نام متقاضی..."><select class="compact" id="inquiryMethod"><option value="">همه روش‌های خرید</option><option>اقساط فروشگاهی</option><option>خرید اعتباری</option><option>اقساط با وثیقه</option></select></div><div id="inquiriesTable">${table(['نام متقاضی','روش خرید','نتیجه استعلام','هزینه','تاریخ ثبت','وضعیت پیگیری','عملیات'],rows)}</div></div>`}
function productsPage(){return head('products',`<button class="btn btn-primary" data-action="add-product">＋ افزودن محصول جدید</button>`)+`<div class="panel"><div class="toolbar"><input class="search-field" id="productSearch" placeholder="جست‌وجوی نام محصول..."><select class="compact" id="productCat"><option value="">همه دسته‌بندی‌ها</option>${[...new Set(products.map(p=>p.cat))].map(x=>`<option>${x}</option>`).join('')}</select><select class="compact" id="productStock"><option value="">همه موجودی‌ها</option><option value="yes">موجود</option><option value="no">ناموجود</option></select></div><div id="productList" class="product-grid">${renderProductCards(products)}</div></div>`}
function renderProductCards(list){if(!list.length)return empty('محصولی یافت نشد','فیلترها را تغییر دهید یا محصول جدید اضافه کنید.');return list.map(p=>`<div class="product-card"><img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.name)}" onerror="this.src='https://placehold.co/600x400?text=Product'"><div class="product-card-body"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.cat)} · ${badge(p.status)}</p><div class="product-meta"><span>نقدی <b>${money(p.price)}</b></span><span>موجودی <b>${p.stock}</b></span></div><div class="inline-note">قیمت اقساطی: ${money(p.install)}</div><div class="form-actions"><button class="btn btn-light btn-sm" data-action="edit-product" data-id="${p.id}">ویرایش</button><button class="btn btn-danger btn-sm" data-action="delete-product" data-id="${p.id}">حذف</button><button class="btn btn-gold btn-sm" data-action="view-product" data-id="${p.id}">مشاهده</button></div></div></div>`).join('')}
function inventoryPage(){const threshold=Number(getData('inventoryThreshold',5));let rows=products.map(p=>`<tr><td>${p.name}</td><td>${p.cat}</td><td>${p.stock}</td><td>${p.stock===0?badge('ناموجود'):p.stock<=threshold?badge('رو به اتمام'):badge('موجود')}</td><td><button class="btn btn-light btn-sm" data-action="edit-stock" data-id="${p.id}">ویرایش موجودی</button></td></tr>`).join('');return head('inventory')+`<div class="hint">محصولات با موجودی برابر یا کمتر از حد هشدار، رو به اتمام نمایش داده می‌شوند. این مقدار فقط در همین مرورگر ذخیره می‌شود.</div><div class="panel"><div class="toolbar"><label for="stockThreshold">حد هشدار موجودی</label><input id="stockThreshold" type="number" min="0" max="100000" value="${threshold}" style="max-width:130px"><button class="btn btn-light btn-sm" data-action="save-stock-threshold">ذخیره حد هشدار</button></div>${table(['نام محصول','دسته‌بندی','تعداد موجودی','وضعیت','عملیات'],rows)}</div>`}
function defaultInstallmentSettings(){
 return [
  {name:'چک و اقساط فروشگاهی',active:true,downPayment:30,maxAmount:30000000,credit:'متوسط',check:'بدون سابقه منفی',periods:['3','6']},
  {name:'اقساط با وثیقه',active:true,downPayment:30,maxAmount:50000000,credit:'متوسط',check:'بدون سابقه منفی',periods:['3','6']},
  {name:'خرید اعتباری',active:false,downPayment:30,maxAmount:30000000,credit:'خوب',check:'بدون سابقه منفی',periods:['3','6']},
  {name:'پرداخت مرحله‌ای',active:false,downPayment:0,maxAmount:30000000,credit:'متوسط',check:'بدون محدودیت',periods:['3','6']}
 ];
}
function installmentsPage(){
 const methods=getData('installmentMethods',defaultInstallmentSettings());
 return head('installments')+`<div class="hint">هر روش پرداخت را جداگانه فعال و تنظیم کنید. تغییرات این نسخه نمایشی در همین مرورگر ذخیره می‌شود و هنوز به سامانه پرداخت متصل نیست.</div><div class="method-grid">${methods.map((m,i)=>`
  <form class="method-card method-form" data-method-form data-method-index="${i}">
   <div class="method-head"><h3>${m.name}</h3><label class="switch"><input type="checkbox" name="active" value="1" ${m.active?'checked':''}><span class="slider"></span></label></div>
   <div class="field"><label>حداقل پیش‌پرداخت (درصد)</label><input name="downPayment" type="number" value="${m.downPayment}" min="0" max="100" required></div>
   <div class="field"><label>حداکثر مبلغ قابل تأمین (تومان)</label><input name="maxAmount" type="number" value="${m.maxAmount}" min="0" required></div>
   <div class="form-grid">
    <div class="field"><label>حداقل رتبه اعتباری مجاز</label><select name="credit"><option ${m.credit==='بدون محدودیت'?'selected':''}>بدون محدودیت</option><option ${m.credit==='متوسط'?'selected':''}>متوسط</option><option ${m.credit==='خوب'?'selected':''}>خوب</option><option ${m.credit==='عالی'?'selected':''}>عالی</option></select></div>
    <div class="field"><label>وضعیت چک مجاز</label><select name="check"><option ${m.check==='بدون محدودیت'?'selected':''}>بدون محدودیت</option><option ${m.check==='بدون سابقه منفی'?'selected':''}>بدون سابقه منفی</option><option ${m.check==='یک فقره برگشتی رفع سوءاثر شده'?'selected':''}>یک فقره برگشتی رفع سوءاثر شده</option></select></div>
   </div>
   <div class="inline-note" style="margin-top:13px">دوره‌های اقساط مجاز</div>
   <div class="check-row">${[3,6,12,18].map(period=>`<label><input type="checkbox" name="periods" value="${period}" ${(m.periods||[]).includes(String(period))?'checked':''}> ${period} ماه</label>`).join('')}</div>
   <div class="form-actions"><button type="submit" class="btn btn-primary">ذخیره این روش</button></div>
  </form>`).join('')}</div>`;
}
function rulesPage(){return head('rules')+`<div class="hint">توجه: تغییر قوانین عمومی فروشگاه، قراردادهای قبلی مشتریان را تغییر نمی‌دهد و فقط برای سفارش‌های جدید اعمال خواهد شد. نام و مشخصات هویتی فروشگاه در صفحه «اطلاعات فروشگاه» مدیریت می‌شود.</div><form class="panel" id="rulesForm"><div class="form-section"><h3>شرایط عمومی خرید</h3><div class="form-grid three"><div class="field"><label>حداقل پیش‌پرداخت عمومی (درصد)</label><input type="number" value="۳۰" min="0" max="100"></div><div class="field"><label>درصد افزایش قیمت اقساطی</label><input type="number" value="۸"></div><div class="field"><label>تعداد دوره‌های اقساط</label><select><option>۳، ۶ و ۱۲ ماه</option><option>۳ و ۶ ماه</option><option>۳، ۶، ۱۲ و ۱۸ ماه</option></select></div><div class="field"><label>حداقل مبلغ خرید (تومان)</label><input type="number" value="۱۰۰۰۰۰۰"></div><div class="field"><label>حداکثر مبلغ خرید (تومان)</label><input type="number" value="۱۰۰۰۰۰۰۰۰"></div></div></div><div class="form-section"><h3>شرایط سفارش و ارسال</h3><div class="form-grid"><div class="field"><label>شرایط لغو سفارش</label><select><option>تا پیش از ارسال امکان لغو وجود دارد</option><option>تا ۲۴ ساعت پس از ثبت سفارش</option><option>لغو سفارش امکان‌پذیر نیست</option></select></div><div class="field"><label>شرایط بازگشت کالا</label><select><option>۷ روز ضمانت بازگشت کالا</option><option>فقط کالای معیوب قابل بازگشت است</option><option>مطابق قوانین فروشگاه</option></select></div><div class="field"><label>قوانین ارسال و تحویل کالا</label><textarea>ارسال سفارش‌ها پس از تأیید پرداخت، طی ۲ تا ۴ روز کاری انجام می‌شود.</textarea></div><div class="field"><label>توضیحات تکمیلی</label><textarea placeholder="شرایط تکمیلی فروشگاه..."></textarea></div></div></div><div class="form-actions"><button class="btn btn-primary">ذخیره قوانین</button></div></form>`}
function storeInfoPage(){return head('store-info')+`<form id="storeInfoForm"><div class="panel"><div class="form-section"><h3>اطلاعات فروشگاه</h3><div class="form-grid"><div class="field"><label>نام فروشگاه</label><input value="نیک‌مارکت"></div><div class="field"><label>شعار کوتاه فروشگاه</label><input value="انتخاب هوشمندانه، خرید آسان"></div><div class="field"><label>دسته‌بندی فروشگاه</label><select><option>فروشگاه عمومی</option><option>لوازم دیجیتال</option><option>مد و پوشاک</option><option>خانه و آشپزخانه</option></select></div><div class="field"><label>شماره تماس</label><input value="۰۲۱-۱۲۳۴۵۶۷۸"></div><div class="field"><label>ایمیل</label><input type="email" value="info@nikmarket.ir"></div><div class="field"><label>آدرس فروشگاه</label><input value="تهران، خیابان ولیعصر"></div><div class="field" style="grid-column:1/-1"><label>توضیحات کوتاه فروشگاه</label><textarea>نیک‌مارکت، تجربه‌ای مطمئن و آسان برای خرید آنلاین.</textarea></div></div></div><div class="form-section"><h3>صفحه درباره ما</h3><div class="field"><label>عنوان صفحه درباره ما</label><input value="داستان نیک‌مارکت"></div><div id="paragraphs"><div class="paragraph-row"><textarea>ما در نیک‌مارکت تلاش می‌کنیم محصولات باکیفیت را با شرایط خرید متنوع در اختیار شما قرار دهیم.</textarea><button type="button" class="btn btn-danger btn-sm" data-action="remove-paragraph">حذف</button></div></div><button type="button" class="btn btn-light btn-sm" data-action="add-paragraph">＋ افزودن پاراگراف</button></div><div class="form-section"><h3>اطلاعات تماس</h3><div class="form-grid"><div class="field"><label>شماره واتساپ</label><input placeholder="مثلاً ۰۹۱۲..."></div><div class="field"><label>آیدی اینستاگرام</label><input placeholder="@nikmarket"></div><div class="field"><label>آیدی تلگرام</label><input placeholder="@nikmarket"></div><div class="field"><label>شماره تماس پشتیبانی</label><input value="۰۲۱-۱۲۳۴۵۶۷۸"></div></div></div><div class="form-actions"><button class="btn btn-primary">ذخیره تغییرات</button></div></div></form>`}
function bannerPage(){return head('banner')+`<div class="panel"><div class="form-grid"><div><form id="bannerForm"><div class="field"><label>عنوان اصلی بنر</label><input id="bannerTitle" value="خریدی هوشمند، تجربه‌ای متفاوت"></div><div class="field" style="margin-top:12px"><label>توضیحات زیر عنوان</label><textarea id="bannerDesc">محصولات منتخب را با بهترین شرایط پرداخت نقدی و اقساطی تهیه کنید.</textarea></div><div class="form-grid" style="margin-top:12px"><div class="field"><label>متن دکمه</label><input id="bannerButton" value="مشاهده محصولات"></div><div class="field"><label>لینک مقصد دکمه</label><input id="bannerLink" value="/products"></div></div><div class="field" style="margin-top:12px"><label>آدرس تصویر بنر</label><input id="bannerImage" placeholder="https://..."></div><div class="field" style="margin-top:12px"><label>بارگذاری تصویر جدید</label><input type="file" id="bannerUpload" accept="image/*"></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="reset-banner">بازگردانی</button><button class="btn btn-primary">ذخیره تغییرات</button></div></form></div><div><div class="inline-note" style="margin-bottom:9px">پیش‌نمایش زنده بنر صفحه نخست</div><div class="banner-preview" id="bannerPreview"><div><h2 id="previewTitle">خریدی هوشمند، تجربه‌ای متفاوت</h2><p id="previewDesc">محصولات منتخب را با بهترین شرایط پرداخت نقدی و اقساطی تهیه کنید.</p><button class="btn btn-gold" id="previewButton">مشاهده محصولات</button></div><img id="previewImage" src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=600&q=80" alt="پیش‌نمایش بنر"></div></div></div></div>`}
function appearancePage(){return head('appearance')+`<div class="panel"><div class="form-section"><h3>انتخاب قالب آماده</h3><div class="template-grid">${[['قالب مینیمال','photo-1490481651871-ab68de25d43d'],['قالب مدرن','photo-1494438639946-1ebd1d20bf85'],['قالب کلاسیک','photo-1441986300917-64674bd600d8']].map((x,i)=>`<button class="template-option ${i===0?'selected':''}" data-action="template"><img src="https://images.unsplash.com/${x[1]}?auto=format&fit=crop&w=600&q=80"><b>${x[0]}</b></button>`).join('')}</div><p class="inline-note">تغییر قالب، اطلاعات محصولات، قیمت‌ها و قوانین اقساط را تغییر نمی‌دهد.</p></div><div class="form-section"><h3>شخصی‌سازی رنگ‌ها</h3><div class="form-grid"><div class="field color-field"><label>رنگ اصلی فروشگاه</label><input type="color" value="#102a43"></div><div class="field color-field"><label>رنگ دکمه‌ها</label><input type="color" value="#176b70"></div><div class="field color-field"><label>رنگ پس‌زمینه</label><input type="color" value="#f5f7fa"></div><div class="field color-field"><label>رنگ متن</label><input type="color" value="#243447"></div></div></div><div class="form-section"><h3>هویت بصری</h3><div class="form-grid"><div class="field"><label>بارگذاری لوگو</label><input type="file" accept="image/*"></div><div class="field"><label>بارگذاری تصویر بنر</label><input type="file" accept="image/*"></div></div></div><div class="form-section"><div class="panel-title"><h3>پیش‌نمایش فروشگاه</h3><div class="preview-switch"><button class="active" data-preview="desktop">دسکتاپ</button><button data-preview="mobile">موبایل</button></div></div><div class="shop-preview" id="shopPreview"><div class="shop-preview-head"><b>نیک‌مارکت</b><span>خانه　 محصولات　 درباره ما　 تماس</span></div><div class="shop-preview-hero"><h3>انتخاب هوشمندانه، خرید آسان</h3><p>محصولات منتخب با شرایط پرداخت متنوع</p></div><div class="shop-preview-items"><span></span><span></span><span></span></div></div></div><div class="form-actions"><button class="btn btn-primary" data-action="publish-appearance">ذخیره پیش‌نمایش</button></div></div>`}
function discountsPage(){let form=`<form id="discountForm" data-edit-index="" class="panel"><div class="panel-title"><h3>تعریف تخفیف جدید</h3></div><div class="form-grid three"><div class="field"><label>عنوان تخفیف</label><input name="title" required placeholder="تخفیف ویژه پاییز"></div><div class="field"><label>کد تخفیف</label><input name="code" required placeholder="AUTUMN20"></div><div class="field"><label>نوع تخفیف</label><select name="type"><option>درصدی</option><option>مبلغ ثابت</option></select></div><div class="field"><label>مقدار تخفیف</label><input name="amount" type="number" required></div><div class="field"><label>حداقل مبلغ خرید</label><input name="min" type="number" value="0"></div><div class="field"><label>حداکثر مبلغ تخفیف</label><input name="max" type="number" value="500000"></div><div class="field"><label>تاریخ شروع</label><input name="start" type="date"></div><div class="field"><label>تاریخ پایان</label><input name="end" type="date"></div><div class="field"><label>وضعیت</label><select name="active"><option value="فعال">فعال</option><option value="غیرفعال">غیرفعال</option></select></div><div class="field"><label>سقف تعداد استفاده (خالی = نامحدود)</label><input name="maxUses" type="number" min="1" step="1" placeholder="مثلاً ۱۰۰"></div><div class="field"><label>محصولات مشمول</label><select name="category"><option value="">همه محصولات</option>${[...new Set(products.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join('')}</select></div></div><div class="form-actions"><button class="btn btn-primary">ثبت تخفیف</button></div></form>`;return head('discounts')+form+`<div class="panel">${panelTitle('تخفیف‌های تعریف‌شده')}<div id="discountTable">${renderDiscountTable()}</div></div>`}
function renderDiscountTable(){if(!discounts.length)return empty('هنوز تخفیفی تعریف نکرده‌اید');const today=new Date().toISOString().slice(0,10);let rows=discounts.map((d,i)=>{const expired=!!d.end&&d.end<today,startsLater=!!d.start&&d.start>today;const state=expired?'منقضی شده':startsLater?'زمان‌بندی شده':d.active||'فعال';return `<tr><td>${escapeHtml(d.title)}</td><td class="id-cell">${escapeHtml(d.code)}</td><td>${escapeHtml(d.type)}</td><td>${d.amount}</td><td>${d.start||'—'} تا ${d.end||'—'}</td><td>${badge(state)}</td><td>${d.maxUses?d.maxUses:'نامحدود'}</td><td>${escapeHtml(d.category||'همه محصولات')}</td><td><div class="actions"><button class="btn btn-light btn-sm" data-action="edit-discount" data-index="${i}">ویرایش</button><button class="btn btn-danger btn-sm" data-action="delete-discount" data-index="${i}">حذف</button></div></td></tr>`}).join('');return table(['عنوان','کد تخفیف','نوع','مقدار','بازه اعتبار','وضعیت','سقف استفاده','محصولات مشمول','عملیات'],rows)}
function settlementsPage(){return head('settlements')+`
 <div class="hint">اطلاعات مالی این صفحه فعلاً نمونه‌ای است؛ بخش متصل فروشگاه و سرویس مالی تغییر نکرده‌اند.</div>
 <div class="stat-grid">
  ${stat('درخواست‌های تسویه در انتظار بررسی','۲','◷','gold')}
  ${stat('تسویه‌های تکمیل‌شده','۱','✓','green')}
 </div>
 <div class="panel">
  ${panelTitle('درخواست‌های تسویه','در این بخش فقط وضعیت واریز مبالغ فروشگاه را پیگیری کنید.')}
  ${table(['شماره درخواست','مبلغ تسویه','تاریخ درخواست','روش پرداخت','وضعیت تسویه','عملیات'],
   `<tr><td>SET-۰۱۲</td><td>${money(8200000)}</td><td>۱۴۰۵/۰۹/۱۰</td><td>واریز بانکی</td><td>${badge('در انتظار بررسی')}</td><td><button class="btn btn-light btn-sm" data-action="settlement-detail" data-id="SET-012">جزئیات</button></td></tr>
    <tr><td>SET-۰۱۱</td><td>${money(5400000)}</td><td>۱۴۰۵/۰۹/۰۵</td><td>واریز بانکی</td><td>${badge('تکمیل شده')}</td><td><button class="btn btn-light btn-sm" data-action="settlement-detail" data-id="SET-011">جزئیات</button></td></tr>`)}
 </div>`;
}
function myInstallments(){return head('my-installments')+`<div class="hint">قراردادها، مبالغ و تاریخچه پرداخت‌های این صفحه نمونه نمایشی هستند؛ هیچ قرارداد یا تراکنش واقعی از این صفحه مدیریت نمی‌شود.</div><div class="stat-grid">${stat('مجموع اقساط','۲۴','▤','blue')}${stat('مجموع پرداخت‌شده',money(18500000),'✓','green')}${stat('مانده اقساط',money(12600000),'◷','gold')}${stat('قراردادهای فعال','۲','▣')}</div><div class="panel">${panelTitle('قراردادهای اقساطی مشتریان')}<div class="two-col"><div><b>فروشگاه نیک‌مارکت</b><p class="inline-note">هدفون بی‌سیم سونی</p><div class="form-grid"><div>مبلغ کل قرارداد<br><b>${money(4250000)}</b></div><div>پیش‌پرداخت<br><b>${money(1250000)}</b></div><div>تعداد اقساط<br><b>۶ قسط</b></div><div>مبلغ هر قسط<br><b>${money(500000)}</b></div><div>پرداخت‌شده<br><b>۳ قسط</b></div><div>باقی‌مانده<br><b>۳ قسط</b></div></div><p style="margin-top:12px">${badge('فعال')} <button class="btn btn-light btn-sm" data-action="contract-detail">مشاهده جزئیات</button></p></div><div><b>فروشگاه نیک‌مارکت</b><p class="inline-note">ساعت هوشمند اسپرت</p><div class="form-grid"><div>مبلغ کل قرارداد<br><b>${money(2450000)}</b></div><div>پیش‌پرداخت<br><b>${money(950000)}</b></div><div>تعداد اقساط<br><b>۳ قسط</b></div><div>مبلغ هر قسط<br><b>${money(500000)}</b></div><div>پرداخت‌شده<br><b>۱ قسط</b></div><div>باقی‌مانده<br><b>۲ قسط</b></div></div><p style="margin-top:12px">${badge('فعال')} <button class="btn btn-light btn-sm" data-action="contract-detail">مشاهده جزئیات</button></p></div></div></div><div class="panel">${panelTitle('تاریخچه پرداخت‌ها و وضعیت اقساط')}${table(['شناسه پرداخت','نام محصول','مبلغ پرداخت','تاریخ پرداخت','وضعیت'],`<tr><td>PAY-۸۲۱</td><td>هدفون بی‌سیم سونی</td><td>${money(500000)}</td><td>۱۴۰۵/۰۹/۰۱</td><td>${badge('پرداخت شده')}</td></tr><tr><td>PAY-۸۲۰</td><td>ساعت هوشمند اسپرت</td><td>${money(500000)}</td><td>۱۴۰۵/۰۸/۲۸</td><td>${badge('پرداخت شده')}</td></tr><tr><td>PAY-۸۱۹</td><td>هدفون بی‌سیم سونی</td><td>${money(500000)}</td><td>۱۴۰۵/۱۰/۰۱</td><td>${badge('در انتظار پرداخت')}</td></tr>`)}</div>`}
function marketingPage(){return head('marketing')+`<div class="hint">آمار بازدید، نرخ تبدیل و فروش کمپین در این صفحه صرفاً داده نمایشی هستند و از تحلیل‌گر یا سفارش‌های واقعی استخراج نشده‌اند.</div><div class="stat-grid">${stat('بازدید این ماه','۳٬۲۸۰','◉','blue')}${stat('افزودن به علاقه‌مندی','۱۸۶','♡','gold')}${stat('نرخ تبدیل','۳٫۸٪','↗','green')}${stat('فروش از کمپین‌ها','۲۴','▤')}</div><div class="panel">${panelTitle('ابزارهای بازاریابی')}<div class="quick-grid">${[['％','کدهای تخفیف','ساخت پیشنهادهای ویژه برای مشتریان','discounts'],['↗','معرفی فروشگاه','لینک فروشگاه را با مشتریان به اشتراک بگذارید','store-info'],['▧','بنر تبلیغاتی','پیام کمپین خود را در صفحه نخست نمایش دهید','banner'],['◐','ظاهر فروشگاه','هویت بصری برندتان را تقویت کنید','appearance']].map(x=>`<div class="quick-card"><div class="stat-icon gold">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p><button class="btn btn-light btn-sm" data-page="${x[3]}">مدیریت</button></div>`).join('')}</div></div>`}
function collectEditableFields(container){
 return [...container.querySelectorAll('input:not([type="file"]),select,textarea')].map((el,index)=>({
  key:el.id||el.name||`field-${index}`,
  value:el.type==='checkbox'||el.type==='radio'?el.checked:el.value
 }));
}
function restoreEditableFields(container,key){
 if(!container)return;
 const saved=getData(key,[]);
 if(!Array.isArray(saved))return;
 const fields=[...container.querySelectorAll('input:not([type="file"]),select,textarea')];
 saved.forEach(item=>{
  const el=fields.find((field,index)=>(field.id||field.name||`field-${index}`)===item.key);
  if(!el)return;
  if(el.type==='checkbox'||el.type==='radio')el.checked=!!item.value;
  else el.value=item.value??'';
 });
}
function restorePageSettings(page){
 if(page==='rules')restoreEditableFields($('#rulesForm'),'rulesSettings');
 if(page==='store-info')restoreEditableFields($('#storeInfoForm'),'storeInfoSettings');
 if(page==='banner'){
  restoreEditableFields($('#bannerForm'),'bannerSettings');
  const savedImage=getData('bannerImageData','');if(savedImage&&$('#previewImage'))$('#previewImage').src=savedImage;
  updateBanner();
 }
 if(page==='appearance'){
  const panel=$('#pageContent .panel');
  restoreEditableFields(panel,'appearanceSettings');
  const selected=getData('appearanceTemplate','قالب مینیمال');
  $$('.template-option').forEach(option=>option.classList.toggle('selected',option.textContent.trim()===selected));
  applyAppearancePreview();
 }
}
function applyAppearancePreview(){
 const panel=$('#pageContent .panel');
 const preview=$('#shopPreview');
 if(!panel||!preview)return;
 const colors=[...panel.querySelectorAll('input[type="color"]')];
 const header=preview.querySelector('.shop-preview-head');
 const hero=preview.querySelector('.shop-preview-hero');
 if(colors[0]&&header){header.style.color='#ffffff';header.style.backgroundColor=colors[0].value;}
 if(colors[1]&&hero){hero.style.backgroundColor=colors[1].value;hero.style.color='#ffffff';}
 if(colors[2])preview.style.backgroundColor=colors[2].value;
 if(colors[3])preview.style.color=colors[3].value;
}
function supportPage(){return head('support')+`<div class="hint">این پنل نسخه نمایشی است؛ پیام‌های پشتیبانی در این نسخه به تیم پشتیبانی ارسال نمی‌شوند.</div><div class="panel"><div class="panel-title"><div><h3>ثبت پیام پشتیبانی</h3><p>برای ثبت مشکل یا پیشنهاد، متن خود را وارد کنید.</p></div></div><form id="supportForm"><div class="field"><label for="supportSubject">موضوع</label><input id="supportSubject" name="subject" required maxlength="100" placeholder="مثلاً مشکل در ثبت محصول"></div><div class="field" style="margin-top:12px"><label for="supportMessage">شرح درخواست</label><textarea id="supportMessage" name="message" required maxlength="2000" placeholder="مشکل یا سؤال خود را توضیح دهید..."></textarea></div><div class="form-actions"><button class="btn btn-primary">ثبت در پیش‌نویس محلی</button></div></form></div><div class="panel"><h3>قبل از ارسال درخواست</h3><p class="inline-note">شماره سفارش یا درخواست مرتبط، نام صفحه و مراحل بازتولید مشکل را در پیام خود بنویسید. در نسخه متصل، این اطلاعات باید به سامانه پشتیبانی ارسال شوند.</p></div>`}
function render(page){currentPage=page;$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));let content=({dashboard,orders:ordersPage,'buy-requests':requestsPage,inquiries:inquiriesPage,products:productsPage,inventory:inventoryPage,installments:installmentsPage,rules:rulesPage,'store-info':storeInfoPage,banner:bannerPage,appearance:appearancePage,discounts:discountsPage,settlements:settlementsPage,'my-installments':myInstallments,marketing:marketingPage,support:supportPage})[page]?.()||head('dashboard');$('#pageContent').innerHTML=content;restorePageSettings(page);const activeLink=$(`.nav-link[data-page="${page}"]`);$$('.nav-group').forEach(group=>group.open=!!activeLink&&group.contains(activeLink));window.scrollTo(0,0);$('#sidebar').classList.remove('open');}
let lastFocusedElement=null;
function modal(title,body){lastFocusedElement=document.activeElement;$('#modalBody').innerHTML=`<h2>${title}</h2>${body}`;$('#modalBackdrop').classList.add('show');$('#modal').querySelector('input,select,textarea,button,[tabindex]:not([tabindex="-1"])')?.focus()}
function closeModal(){$('#modalBackdrop').classList.remove('show');lastFocusedElement?.focus?.();lastFocusedElement=null}
function productForm(p={}){const cats=[...new Set([...products.map(x=>x.cat).filter(Boolean),'لوازم دیجیتال','مد و پوشاک','خانه و آشپزخانه','اکسسوری'])];modal(p.id?'ویرایش محصول':'افزودن محصول جدید',`<form id="productForm"><div class="form-grid"><div class="field"><label for="productName">نام محصول</label><input id="productName" name="name" required maxlength="120" value="${escapeHtml(p.name||'')}"></div><div class="field"><label for="productCategory">دسته‌بندی</label><select id="productCategory" name="cat" required>${cats.map(c=>`<option ${p.cat===c?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select></div><div class="field"><label for="productPrice">قیمت نقدی (تومان)</label><input id="productPrice" name="price" type="number" min="0" step="1" required value="${p.price??''}"></div><div class="field"><label for="productStock">موجودی</label><input id="productStock" name="stock" type="number" min="0" step="1" required value="${p.stock??''}"></div><div class="field"><label for="productInstall">قیمت کل اقساطی (تومان)</label><input id="productInstall" name="install" type="number" min="0" step="1" value="${p.install??''}"><small class="inline-note">مبلغ کل قابل پرداخت در خرید اقساطی را وارد کنید؛ محاسبه قسط ماهانه در این فرم انجام نمی‌شود.</small></div><div class="field"><label for="productStatus">وضعیت انتشار</label><select id="productStatus" name="status"><option ${p.status==='منتشر شده'?'selected':''}>منتشر شده</option><option ${p.status==='پیش‌نویس'?'selected':''}>پیش‌نویس</option></select></div><div class="field" style="grid-column:1/-1"><label for="productImageUrl">آدرس تصویر محصول</label><input id="productImageUrl" name="img" value="${escapeHtml(p.img||'')}" placeholder="https://..."><label for="productImageUpload">یا انتخاب تصویر از دستگاه (حداکثر ۱ مگابایت)</label><input id="productImageUpload" type="file" accept="image/*"></div></div><div class="form-actions"><button type="button" class="btn btn-light" id="cancelModal">انصراف</button><button class="btn btn-primary">ذخیره محصول</button></div></form>`);$('#cancelModal').onclick=closeModal;$('#productImageUpload').onchange=ev=>{const file=ev.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/')||file.size>1024*1024){toast('فقط تصویر با حجم حداکثر ۱ مگابایت مجاز است.','error');ev.target.value='';return;}const reader=new FileReader();reader.onload=()=>$('#productImageUrl').value=reader.result;reader.readAsDataURL(file);};$('#productForm').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.id=p.id||Date.now();['price','stock','install'].forEach(k=>d[k]=Number(d[k]||0));if([d.price,d.stock,d.install].some(v=>!Number.isFinite(v)||v<0)){toast('قیمت و موجودی نمی‌توانند منفی باشند.','error');return;}if(!d.name.trim()||!d.cat){toast('نام محصول و دسته‌بندی را مشخص کنید.','error');return;}if(p.id)products=products.map(x=>x.id===p.id?d:x);else products.unshift(d);saveData('products',products);closeModal();render(currentPage);toast('اطلاعات محصول در همین مرورگر ذخیره شد.');};}
document.addEventListener('submit',e=>{
 const form=e.target;
 if(form.matches('[data-method-form]')){
  e.preventDefault();
  const index=Number(form.dataset.methodIndex);
  const methods=getData('installmentMethods',defaultInstallmentSettings());
  const old=methods[index]||defaultInstallmentSettings()[index];
  methods[index]={...old,active:form.elements.active.checked,downPayment:Number(form.elements.downPayment.value),maxAmount:Number(form.elements.maxAmount.value),credit:form.elements.credit.value,check:form.elements.check.value,periods:new FormData(form).getAll('periods')};
  saveData('installmentMethods',methods);
  toast('تنظیمات این روش در همین مرورگر ذخیره شد.');
  return;
 }
 if(form.id==='supportForm'){
  e.preventDefault();const d=Object.fromEntries(new FormData(form));const messages=getData('supportDrafts',[]);messages.unshift({...d,createdAt:new Date().toISOString()});saveData('supportDrafts',messages);form.reset();toast('پیش‌نویس پیام فقط در همین مرورگر ذخیره شد؛ ارسال واقعی انجام نشده است.');return;
 }
 if(form.id==='rulesForm'||form.id==='storeInfoForm'||form.id==='bannerForm'){
  e.preventDefault();
  const key=form.id==='rulesForm'?'rulesSettings':form.id==='storeInfoForm'?'storeInfoSettings':'bannerSettings';
  saveData(key,collectEditableFields(form));
  if(form.id==='bannerForm')updateBanner();
  const message=form.id==='rulesForm'?'قوانین در همین مرورگر ذخیره شد.':form.id==='storeInfoForm'?'اطلاعات فروشگاه در همین مرورگر ذخیره شد.':'متن و تنظیمات بنر در همین مرورگر ذخیره شد.';
  toast(message);
  return;
 }
 if(form.id==='discountForm'){
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form));
  d.code=String(d.code||'').trim().toUpperCase();
  d.amount=Number(d.amount);d.min=Number(d.min||0);d.max=Number(d.max||0);
  const editIndex=form.dataset.editIndex===''?null:(form.dataset.editIndex===undefined?null:Number(form.dataset.editIndex));
  if(!d.title.trim()||!d.code||!Number.isFinite(d.amount)||d.amount<=0||d.min<0||d.max<0||(d.max>0&&d.max<d.min)){toast('عنوان، کد و مبالغ تخفیف را به‌درستی وارد کنید.','error');return;}
  if(d.type==='درصدی'&&d.amount>100){toast('درصد تخفیف نمی‌تواند بیشتر از ۱۰۰ باشد.');return;}
  if(d.start&&d.end&&d.end<d.start){toast('تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.','error');return;}d.maxUses=Number(d.maxUses||0);if(d.maxUses<0||!Number.isInteger(d.maxUses)){toast('سقف استفاده باید عدد صحیح مثبت باشد.','error');return;}
  if(discounts.some((item,index)=>item.code.toUpperCase()===d.code&&index!==editIndex)){toast('این کد تخفیف قبلاً ثبت شده است.');return;}
  if(editIndex!==null&&Number.isInteger(editIndex)&&discounts[editIndex])discounts[editIndex]=d;else discounts.unshift(d);
  saveData('discounts',discounts);render('discounts');toast(editIndex===null?'کد تخفیف در نسخه نمایشی ثبت شد.':'تخفیف ویرایش شد.');
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='bannerUpload'){
  const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/')||file.size>1500*1024){toast('تصویر بنر باید حداکثر ۱٫۵ مگابایت باشد.','error');e.target.value='';return;}const reader=new FileReader();reader.onload=()=>{const image=reader.result;$('#previewImage').src=image;saveData('bannerImageData',image);toast('تصویر برای پیش‌نمایش در همین مرورگر ذخیره شد.');};reader.readAsDataURL(file);
 }
});
document.addEventListener('click',e=>{
 const pageBtn=e.target.closest('[data-page]');if(pageBtn){e.preventDefault();if($('#modalBackdrop').classList.contains('show'))closeModal();render(pageBtn.dataset.page);return}
 const tab=e.target.closest('[data-tab]');if(tab){$$('[data-tab]').forEach(x=>x.className=x===tab?'btn btn-primary':'btn btn-light');$('#settlementContent').innerHTML=settlementTab(tab.dataset.tab);return}
 const preview=e.target.closest('[data-preview]');if(preview){$$('[data-preview]').forEach(x=>x.classList.toggle('active',x===preview));$('#shopPreview').classList.toggle('mobile',preview.dataset.preview==='mobile');return}
 const b=e.target.closest('[data-action]');if(!b)return;let i=Number(b.dataset.index),id=Number(b.dataset.id);
 switch(b.dataset.action){
 case'notifications':{const po=orders.filter(o=>o[6]==='در انتظار بررسی').length,pr=requests.filter(o=>['جدید','در حال بررسی'].includes(o[6])).length;modal('کارهای نیازمند اقدام',`<p>سفارش‌های منتظر بررسی: <b>${po}</b></p><p>درخواست‌های خرید نیازمند بررسی: <b>${pr}</b></p><div class="form-actions"><button class="btn btn-light" data-page="orders">رفتن به سفارش‌ها</button><button class="btn btn-primary" data-page="buy-requests">رفتن به درخواست‌ها</button></div>`);break;}
  case'add-product':productForm();break;
 case'edit-product':productForm(products.find(x=>x.id===id));break;
 case'delete-product':{const product=products.find(x=>x.id===id);const inProgress=orders.some(o=>o[2]===product?.name&&!['تکمیل شده','لغو شده'].includes(o[6]));if(inProgress){toast('این محصول سفارش در جریان دارد و فعلاً قابل حذف نیست.');break;}if(confirm('محصول حذف شود؟')){products=products.filter(x=>x.id!==id);saveData('products',products);render('products');toast('محصول حذف شد.')}break;}
 case'view-product':{let p=products.find(x=>x.id===id);modal(p.name,`<img src="${p.img}" style="width:100%;max-height:180px;object-fit:cover;border-radius:10px"><p>${p.cat}</p><b>${money(p.price)}</b><p class="inline-note">موجودی: ${p.stock} | قیمت اقساطی: ${money(p.install)}</p>`);break}
 case'edit-stock':{let p=products.find(x=>x.id===id);modal('ویرایش موجودی',`<form id="stockForm"><div class="field"><label for="stockValue">${p.name}</label><input id="stockValue" name="stock" type="number" min="0" step="1" value="${p.stock}" required></div><div class="form-actions"><button class="btn btn-primary">ذخیره</button></div></form>`);$('#stockForm').onsubmit=ev=>{ev.preventDefault();const value=Number(new FormData(ev.target).get('stock'));if(!Number.isInteger(value)||value<0){toast('موجودی باید عدد صحیح و غیرمنفی باشد.','error');return;}p.stock=value;saveData('products',products);closeModal();render('inventory');toast('موجودی به‌روزرسانی شد.')};break}
 case'detail-order':{let o=orders[i],history=orderHistory(o[0]);modal('جزئیات سفارش',`<p>شماره سفارش: <b>${o[0]}</b></p><p>خریدار: ${o[1]}</p><p>محصول: ${o[2]}</p><p>مبلغ: ${money(o[3])}</p><p>روش پرداخت: ${o[4]}</p><p>تاریخ ثبت: ${o[5]}</p><p>کد رهگیری: ${escapeHtml(getData('orderTracking',{})[o[0]]||'ثبت نشده')}</p><p>وضعیت فعلی: ${badge(o[6])}</p><hr><h3>تاریخچه تغییر وضعیت</h3>${history.length?history.map(h=>`<p class="inline-note">${h.at} — ${h.from} ← ${h.to}${h.detail?` · ${h.detail}`:''}</p>`).join(''):'<p class="inline-note">برای سفارش‌های نمونه، تاریخچه قبلی در دسترس نیست؛ تغییرات جدید از این پس ثبت می‌شوند.</p>'}`);break}
 case'manage-order':{let o=orders[i],allowed=orderNextStatus[o[6]]||[];modal('مدیریت مرحله سفارش',`<form id="orderForm"><p>${o[0]} · ${o[1]}</p><p class="inline-note">وضعیت فعلی: ${badge(o[6])}</p>${allowed.length?`<div class="field"><label for="orderNextStatus">مرحله بعدی مجاز</label><select id="orderNextStatus" name="status" required>${allowed.map(s=>`<option>${s}</option>`).join('')}</select></div>`:'<p class="inline-note">این سفارش در وضعیت پایانی است و تغییر وضعیت دیگری ندارد.</p>'}<div class="field" id="trackingField" style="margin-top:12px;display:none"><label for="trackingCode">کد رهگیری مرسوله</label><input id="trackingCode" name="tracking" placeholder="کد رهگیری ارسال"></div><div class="field" style="margin-top:12px"><label for="orderNote">یادداشت (اختیاری)</label><input id="orderNote" name="note" maxlength="250" placeholder="دلیل یا توضیح تغییر وضعیت"></div><div class="form-actions"><button class="btn btn-primary" ${allowed.length?'':'disabled'}>ثبت مرحله بعد</button></div></form>`);const select=$('#orderNextStatus');if(select){const sync=()=>$('#trackingField').style.display=select.value==='ارسال شده'?'flex':'none';select.addEventListener('change',sync);sync();}$('#orderForm').onsubmit=ev=>{ev.preventDefault();if(!allowed.length)return;const data=Object.fromEntries(new FormData(ev.target));if(data.status==='ارسال شده'&&!String(data.tracking||'').trim()){toast('برای ثبت ارسال، کد رهگیری را وارد کنید.','error');return;}const previous=o[6];o[6]=data.status;if(data.tracking){const tracking=getData('orderTracking',{});tracking[o[0]]=data.tracking;saveData('orderTracking',tracking);}addOrderHistory(o[0],previous,o[6],[data.note,data.tracking?`رهگیری: ${data.tracking}`:''].filter(Boolean).join(' | '));saveData('orders',orders);closeModal();render('orders');toast('مرحله سفارش ثبت شد.');};break}
 case'detail-request':{const o=requests[i],history=requestHistory(o[0]);modal('جزئیات درخواست خرید',`<p>شماره درخواست: <b>${o[0]}</b></p><p>خریدار: ${o[1]}</p><p>محصول: ${o[2]}</p><p>روش پرداخت انتخابی: ${o[3]}</p><p>مبلغ درخواست: ${money(o[4])}</p><p>تاریخ ثبت: ${o[5]}</p><p>وضعیت: ${badge(o[6])}</p><hr><h3>اطلاعات تکمیلی</h3><p class="inline-note">مبلغ پیش‌پرداخت، تعداد و مبلغ اقساط، نتیجه اعتبارسنجی و تأیید خریدار در داده فعلی ثبت نشده‌اند؛ این موارد نباید حدس زده شوند و برای نمایش واقعی به تکمیل فرم ثبت درخواست و اتصال بک‌اند نیاز دارند.</p><hr><h3>تاریخچه اقدامات فروشنده</h3>${history.length?history.map(h=>`<p class="inline-note">${h.at} — ${h.action}${h.detail?` · ${h.detail}`:''}</p>`).join(''):'<p class="inline-note">هنوز اقدامی ثبت نشده است.</p>'}`);break;}
 case'approve-request':if(requestCanBeReviewed(requests[i])&&confirm(`درخواست ${requests[i][0]} تأیید اولیه شود؟ این اقدام قرارداد یا پرداخت نهایی ایجاد نمی‌کند.`)){const old=requests[i][6];requests[i][6]='تأیید اولیه فروشنده';addRequestHistory(requests[i][0],'تأیید اولیه فروشنده','در انتظار تأیید خریدار و تکمیل فرایند قرارداد');saveData('requests',requests);render('buy-requests');toast('تأیید اولیه فروشنده ثبت شد؛ قرارداد نهایی نشده است.')}break;
 case'reject-request':if(requestCanBeReviewed(requests[i])&&confirm(`درخواست ${requests[i][0]} رد شود؟`)){requests[i][6]='رد شده';addRequestHistory(requests[i][0],'رد درخواست');saveData('requests',requests);render('buy-requests');toast('رد درخواست ثبت شد.')}break;
 case'inquiry-detail':modal('جزئیات استعلام',`<p>متقاضی: ${seed.inquiries[i][0]}</p><p>روش خرید: ${seed.inquiries[i][1]}</p><p>نتیجه: ${seed.inquiries[i][2]}</p><p>وضعیت پیگیری: ${seed.inquiries[i][5]}</p><p class="inline-note">اطلاعات تماس فقط در صورت رضایت ثبت‌شده متقاضی در دسترس قرار می‌گیرد.</p>`);break;
 case'add-paragraph':$('#paragraphs').insertAdjacentHTML('beforeend',`<div class="paragraph-row"><textarea placeholder="متن پاراگراف جدید..."></textarea><button type="button" class="btn btn-danger btn-sm" data-action="remove-paragraph">حذف</button></div>`);break;
 case'remove-paragraph':b.closest('.paragraph-row').remove();break;
 case'reset-banner':$('#bannerForm').reset();saveData('bannerImageData','');$('#previewImage').src='https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=600&q=80';updateBanner();toast('محتوای پیش‌نمایش بنر بازگردانی شد.');break;
 case'template':$('.template-option').forEach(x=>x.classList.toggle('selected',x===b));toast('قالب برای پیش‌نمایش انتخاب شد.');break;
  case'save-stock-threshold':{const input=$('#stockThreshold'),value=Number(input?.value);if(!Number.isInteger(value)||value<0||value>100000){toast('حد هشدار باید عدد صحیح و غیرمنفی باشد.','error');break;}saveData('inventoryThreshold',value);render('inventory');toast('حد هشدار موجودی ذخیره شد.');break;}
 case'publish-appearance':{const panel=b.closest('.panel');saveData('appearanceSettings',collectEditableFields(panel));saveData('appearanceTemplate',panel.querySelector('.template-option.selected')?.textContent.trim()||'قالب مینیمال');applyAppearancePreview();toast('تنظیمات پیش‌نمایش در همین مرورگر ذخیره شد؛ انتشار در فروشگاه متصل تغییری نکرده است.');break;}
 case'delete-discount':if(confirm('این تخفیف حذف شود؟')){discounts.splice(i,1);saveData('discounts',discounts);$('#discountTable').innerHTML=renderDiscountTable();toast('تخفیف حذف شد.')}break;
 case'edit-discount':{let d=discounts[i],form=$('#discountForm');if(!d||!form)break;form.dataset.editIndex=String(i);form.elements.title.value=d.title;form.elements.code.value=d.code;form.elements.type.value=d.type;form.elements.amount.value=d.amount;form.elements.min.value=d.min;form.elements.max.value=d.max;form.elements.start.value=d.start;form.elements.end.value=d.end;form.elements.active.value=d.active;form.elements.maxUses.value=d.maxUses||'';form.elements.category.value=d.category||'';form.querySelector('.panel-title h3').textContent='ویرایش تخفیف';form.querySelector('button[type="submit"],button:not([type])').textContent='ذخیره تغییرات';form.scrollIntoView({behavior:'smooth',block:'start'});toast('تخفیف برای ویرایش بارگذاری شد؛ تا زمان ذخیره، از فهرست حذف نمی‌شود.');break}
 case'settlement-detail':{const id=b.dataset.id;const item=id==='SET-012'?{amount:8200000,date:'۱۴۰۵/۰۹/۱۰',status:'در انتظار بررسی'}:{amount:5400000,date:'۱۴۰۵/۰۹/۰۵',status:'تکمیل شده'};modal('جزئیات تسویه',`<p>شماره درخواست: <b>${id}</b></p><p>مبلغ: ${money(item.amount)}</p><p>تاریخ ثبت: ${item.date}</p><p>روش پرداخت: واریز بانکی</p><p>وضعیت: ${badge(item.status)}</p><p class="inline-note">این اطلاعات نمونه هستند و از سرویس مالی واقعی دریافت نشده‌اند.</p>`);break;}
 case'contract-detail':modal('جزئیات قرارداد اقساطی',`<p>این قرارداد نمونه نمایشی است.</p><p>مبلغ قرارداد: ${money(4250000)}</p><p>تعداد اقساط: ۶ قسط</p><p>وضعیت: ${badge('فعال')}</p><p class="inline-note">برای مشاهده و مدیریت قرارداد واقعی، اتصال به سرویس قرارداد و پرداخت لازم است.</p>`);break;
 }
});
document.addEventListener('input',e=>{
 if(['bannerTitle','bannerDesc','bannerButton','bannerImage'].includes(e.target.id))updateBanner();if(e.target.matches('#pageContent input[type="color"]'))applyAppearancePreview();
});
function updateBanner(){if(!$('#bannerTitle'))return;$('#previewTitle').textContent=$('#bannerTitle').value;$('#previewDesc').textContent=$('#bannerDesc').value;$('#previewButton').textContent=$('#bannerButton').value;if($('#bannerImage').value)$('#previewImage').src=$('#bannerImage').value}
function filterOrders(){let q=($('#orderSearch')?.value||'').toLowerCase(),s=$('#orderStatus')?.value||'',d=toAsciiDigits($('#orderDate')?.value||'').replace(/[.-]/g,'/');let list=orders.map((o,i)=>({o,i})).filter(x=>(x.o[0]+x.o[1]).toLowerCase().includes(q)&&(!s||x.o[6]===s)&&(!d||toAsciiDigits(x.o[5]).includes(d)));$('#ordersTable').innerHTML=list.length?table(['شماره سفارش','نام خریدار','محصول خریداری‌شده','مبلغ سفارش','روش پرداخت','تاریخ ثبت سفارش','وضعیت سفارش','عملیات'],list.map(({o,i})=>`<tr><td class="id-cell">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${money(o[3])}</td><td>${o[4]}</td><td>${o[5]}</td><td>${badge(o[6])}</td><td><div class="actions"><button class="btn btn-light btn-sm" data-action="detail-order" data-index="${i}">جزئیات</button><button class="btn btn-gold btn-sm" data-action="manage-order" data-index="${i}">مدیریت</button></div></td></tr>`).join('')):empty('هنوز سفارشی ثبت نشده است')}
function filterRequests(){let q=($('#requestSearch')?.value||'').toLowerCase(),s=$('#requestStatus')?.value||'';let list=requests.map((o,i)=>({o,i})).filter(x=>(x.o[0]+x.o[1]).toLowerCase().includes(q)&&(!s||x.o[6]===s));$('#requestsTable').innerHTML=list.length?table(['شماره درخواست','نام خریدار','محصول موردنظر','روش پرداخت','مبلغ درخواست','تاریخ ثبت','وضعیت درخواست','عملیات'],list.map(({o,i})=>`<tr><td>${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${o[3]}</td><td>${money(o[4])}</td><td>${o[5]}</td><td>${badge(o[6])}</td><td><button class="btn btn-light btn-sm" data-action="detail-request" data-index="${i}">جزئیات</button> ${requestCanBeReviewed(o)?`<button class="btn btn-success btn-sm" data-action="approve-request" data-index="${i}">تأیید</button><button class="btn btn-danger btn-sm" data-action="reject-request" data-index="${i}">رد</button>`:'' }</td></tr>`).join('')):empty('درخواستی ثبت نشده است')}
$('#pageContent').addEventListener('input',e=>{if(['orderSearch','orderStatus','orderDate'].includes(e.target.id))filterOrders();if(['requestSearch','requestStatus'].includes(e.target.id))filterRequests();if(['productSearch','productCat','productStock'].includes(e.target.id))filterProducts();if(['inquirySearch','inquiryMethod'].includes(e.target.id))filterInquiries()});
function filterProducts(){let q=$('#productSearch')?.value.toLowerCase()||'',c=$('#productCat')?.value||'',s=$('#productStock')?.value||'';let list=products.filter(p=>p.name.toLowerCase().includes(q)&&(!c||p.cat===c)&&(!s||(s==='yes'?p.stock>0:p.stock===0)));$('#productList').innerHTML=renderProductCards(list)}
function filterInquiries(){let q=$('#inquirySearch')?.value||'',m=$('#inquiryMethod')?.value||'';let list=seed.inquiries.map((o,i)=>({o,i})).filter(x=>x.o[0].includes(q)&&(!m||x.o[1]===m));$('#inquiriesTable').innerHTML=list.length?table(['نام متقاضی','روش خرید','نتیجه استعلام','هزینه','تاریخ ثبت','وضعیت پیگیری','عملیات'],list.map(({o,i})=>`<tr><td>${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${o[3]}</td><td>${o[4]}</td><td>${badge(o[5])}</td><td><button class="btn btn-light btn-sm" data-action="inquiry-detail" data-index="${i}">مشاهده جزئیات</button></td></tr>`).join('')):empty('هنوز استعلام دارای رضایت پیگیری ثبت نشده است')}
$('#openSidebar').onclick=()=>$('#sidebar').classList.add('open');$('#closeSidebar').onclick=()=>$('#sidebar').classList.remove('open');$('#modalClose').onclick=closeModal;$('#modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal()};
$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.trim().toLowerCase();if(!q)return;const found=Object.entries(pages).find(([k,v])=>v[0].toLowerCase().includes(q)||k.includes(q));if(found){render(found[0]);return;}const orderIndex=orders.findIndex(o=>String(o[0]).toLowerCase().includes(q)||String(o[1]).toLowerCase().includes(q));if(orderIndex>=0){render('orders');modal('نتیجه جست‌وجوی سفارش',`<p>${orders[orderIndex][0]} · ${orders[orderIndex][1]} · ${orders[orderIndex][2]}</p><button class="btn btn-primary" data-action="detail-order" data-index="${orderIndex}">مشاهده جزئیات سفارش</button>`);return;}const product=products.find(p=>p.name.toLowerCase().includes(q));if(product){render('products');toast(`محصول «${product.name}» در فهرست محصولات موجود است.`);return;}toast('صفحه، سفارش یا محصولی با این عبارت پیدا نشد.','error');}});
$('#modalBackdrop').addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modalBackdrop').classList.contains('show'))closeModal()});
render('dashboard');
