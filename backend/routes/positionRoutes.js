const express = require('express');
const router = express.Router();
const { getPositions } = require('../controllers/positionController');

router.route('/').get(getPositions);

module.exports = router;
