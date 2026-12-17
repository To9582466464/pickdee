const router=require('express').Router();
const products=require('../products/products.service');
router.get('/',async(req,res,next)=>{try{const q=typeof req.query.q==='string'?req.query.q.trim().slice(0,100):'';if(!q)return res.status(400).json({error:'SEARCH_QUERY_REQUIRED'});const page=Math.max(1,Number.parseInt(req.query.page||'1',10)||1);const result=await products.listProducts({q,page,limit:Math.min(48,Math.max(1,Number.parseInt(req.query.limit||'12',10)||12))});res.json({query:q,...result});}catch(e){next(e);}});
module.exports=router;
