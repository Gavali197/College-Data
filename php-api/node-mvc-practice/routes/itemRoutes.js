const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

router.get('/', itemController.renderDashboard);
router.post('/submit', itemController.handleFormSubmit);

module.exports = router;