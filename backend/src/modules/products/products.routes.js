const router = require('express').Router();
const controller = require('./products.controller');
router.get('/', controller.parseList, controller.list);
router.get('/:slug', controller.detail);
module.exports = router;
