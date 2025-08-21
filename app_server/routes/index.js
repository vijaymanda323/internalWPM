var express = require('express');
var router = express.Router();
const ctrlMain = require('../Controllers/main')
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/home',ctrlMain.home);
router.get('/location/review',ctrlMain.review);
router.get('/location/about',ctrlMain.about);
module.exports = router;
