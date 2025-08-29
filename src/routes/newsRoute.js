const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');

router.get('/', newsController.getAllnews);
router.post('/', newsController.createNews);
router.get('/search', newsController.searchExternalNews);

module.exports = router;
