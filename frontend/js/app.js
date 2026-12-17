import { setPageSEO } from './core/seo.js';
import { initCatalog } from './modules/catalog.js';
initCatalog();

setPageSEO({title:'PickDee — เลือกของดี ช้อปของคุ้ม',description:'ค้นพบสินค้าและไอเดียช้อปปิ้งที่คัดสรรมาเพื่อคุณ',url:location.origin+'/',type:'website',jsonLd:{'@context':'https://schema.org','@type':'WebSite',name:'PickDee',url:location.origin+'/',description:'เลือกของดี ช้อปของคุ้ม'}});
