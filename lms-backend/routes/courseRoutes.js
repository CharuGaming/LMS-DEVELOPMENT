const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');
const { createCourse, getCourses } = require('../controllers/courseController');

router.route('/')
    .get(getCourses)
    .post(verifyToken, checkRole(['teacher', 'admin']), createCourse);

module.exports = router;
