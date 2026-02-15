import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Upload, Video, DollarSign, Type, FileText } from 'lucide-react';

const TeacherDashboard = () => {
    const [courseData, setCourseData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        videoURL: '',
        thumbnailUrl: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setCourseData({ ...courseData, [e.target.name]: e.target.value });
    };

    const openWidget = () => {
        const widget = window.cloudinary.createUploadWidget(
            {
                cloudName: 'YOUR_CLOUD_NAME', // REPLACE WITH YOUR CLOUD NAME
                uploadPreset: 'YOUR_UPLOAD_PRESET', // REPLACE WITH YOUR UPLOAD PRESET
                sources: ['local', 'url'],
                resourceType: 'video',
                multiple: false,
                clientAllowedFormats: ['mp4', 'mov', 'avi'],
                maxFileSize: 500000000 // 500MB
            },
            (error, result) => {
                if (!error && result && result.event === "success") {
                    console.log("Done! Here is the image info: ", result.info);
                    setCourseData(prev => ({
                        ...prev,
                        videoURL: result.info.secure_url,
                        thumbnailUrl: result.info.thumbnail_url || prev.thumbnailUrl
                    }));
                }
            }
        );
        widget.open();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            await axios.post('/courses', courseData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Course created successfully!');
            setCourseData({ title: '', description: '', price: '', category: '', videoURL: '', thumbnailUrl: '' });
        } catch (error) {
            console.error('Error creating course:', error);
            setMessage('Failed to create course. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--bg-color)] p-8">
            <div className="max-w-4xl mx-auto glass-panel p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-[var(--accent-color)] rounded-xl flex items-center justify-center text-black">
                        <Video size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Teacher Dashboard</h1>
                        <p className="text-[var(--text-secondary)]">Upload and manage your course content</p>
                    </div>
                </div>

                {message && (
                    <div className={`p-4 rounded-xl mb-6 ${message.includes('success') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                                <span className="flex items-center gap-2"><Type size={16} /> Course Title</span>
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={courseData.title}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] text-white"
                                placeholder="e.g. Advanced React Patterns"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                                <span className="flex items-center gap-2"><DollarSign size={16} /> Price ($)</span>
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={courseData.price}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] text-white"
                                placeholder="0.00"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Category</label>
                            <select
                                name="category"
                                value={courseData.category}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] text-white"
                            >
                                <option value="" className="text-black">Select Category</option>
                                <option value="development" className="text-black">Development</option>
                                <option value="design" className="text-black">Design</option>
                                <option value="marketing" className="text-black">Marketing</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                                <span className="flex items-center gap-2"><FileText size={16} /> Description</span>
                            </label>
                            <textarea
                                name="description"
                                value={courseData.description}
                                onChange={handleChange}
                                rows="4"
                                className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] text-white resize-none"
                                placeholder="Describe what students will learn..."
                                required
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Course Video</label>
                            <div className="border-2 border-dashed border-[var(--glass-border)] rounded-xl p-8 flex flex-col items-center justify-center gap-4 bg-white/2 hover:bg-white/5 transition-colors cursor-pointer" onClick={openWidget}>
                                {courseData.videoURL ? (
                                    <div className="text-center">
                                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                                            <Video className="text-green-500" size={24} />
                                        </div>
                                        <p className="text-green-500 font-medium">Video Uploaded!</p>
                                        <p className="text-xs text-[var(--text-secondary)] truncate max-w-[200px]">{courseData.videoURL}</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-12 h-12 bg-[var(--accent-color)]/20 rounded-full flex items-center justify-center">
                                            <Upload className="text-[var(--accent-color)]" size={24} />
                                        </div>
                                        <div className="text-center">
                                            <p className="font-medium text-[var(--text-primary)]">Click to Upload Video</p>
                                            <p className="text-sm text-[var(--text-secondary)]">Supported formats: MP4, MOV, AVI</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-4">
                        <button
                            type="submit"
                            disabled={loading || !courseData.videoURL}
                            className={`w-full bg-[var(--accent-color)] text-black font-bold py-4 rounded-xl hover:opacity-90 transition-all ${loading || !courseData.videoURL ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.01] shadow-lg shadow-[var(--accent-color)]/20'}`}
                        >
                            {loading ? 'Creating Course...' : 'Publish Course'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TeacherDashboard;
