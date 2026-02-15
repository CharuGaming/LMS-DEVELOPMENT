const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    completedVideos: [{
        type: String // Storing video URLs or IDs that act as unique identifiers for videos within a course
    }],
    lastAccessDate: {
        type: Date,
        default: Date.now
    }
});

// Compound index to ensure a user has only one progress record per course
progressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
