const Course = require('../models/Course');

// @desc    Create a new course
// @route   POST /api/courses
// @access  Private (Teacher/Admin)
exports.createCourse = async (req, res) => {
    try {
        const { title, description, price, videoURL, thumbnailUrl, category } = req.body;

        // Validation
        if (!title || !description || !videoURL) {
            return res.status(400).json({ message: 'Please provide title, description, and video URL' });
        }

        const course = new Course({
            title,
            description,
            price,
            videoURL,
            thumbnailUrl,
            category,
            teacherID: req.user._id // From auth middleware
        });

        const savedCourse = await course.save();

        // Optionally, add course to teacher's created courses list if you have such a field
        // await User.findByIdAndUpdate(req.user._id, { $push: { createdCourses: savedCourse._id } });

        res.status(201).json(savedCourse);
    } catch (error) {
        console.error('Create Course Error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public (or Private)
exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('teacherID', 'name email photoURL');
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
