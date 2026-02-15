import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Users, Trash2, Shield, Edit } from 'lucide-react';

const AdminUserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('/users', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Fetch Users Error:', err);
            setError('Failed to load users. Are you an admin?');
            setLoading(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('/users', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers([...users, response.data]);
            setShowModal(false);
            setFormData({ name: '', email: '', password: '', role: 'student' });
            alert('User created successfully!');
        } catch (err) {
            console.error('Create User Error:', err);
            alert(err.response?.data?.message || 'Failed to create user');
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.filter(user => user._id !== id));
        } catch (err) {
            console.error('Delete Error:', err);
            alert('Failed to delete user');
        }
    };

    const changeRole = async (id, currentRole) => {
        const newRole = window.prompt(`Enter new role for user (student/teacher/admin):`, currentRole);
        if (!newRole || newRole === currentRole) return;

        if (!['student', 'teacher', 'admin'].includes(newRole)) {
            alert('Invalid role. Must be student, teacher, or admin.');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(`/users/${id}/role`, { role: newRole }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUsers(users.map(user =>
                user._id === id ? { ...user, role: response.data.role } : user
            ));
        } catch (err) {
            console.error('Update Role Error:', err);
            alert('Failed to update role');
        }
    };

    if (loading) return <div className="text-white text-center p-10">Loading users...</div>;

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] p-8">
            <div className="max-w-6xl mx-auto glass-panel p-8 rounded-3xl">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-500">
                            <Users size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-[var(--text-primary)]">User Management</h1>
                            <p className="text-[var(--text-secondary)]">Admin controls for all registered users</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="px-6 py-3 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                    >
                        + Add User
                    </button>
                </div>

                {/* Add User Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className="bg-[var(--bg-card)] p-8 rounded-3xl w-full max-w-md shadow-2xl border border-[var(--glass-border)] animation-fade-in">
                            <h2 className="text-2xl font-bold mb-6 text-[var(--text-primary)]">Add New User</h2>
                            <form onSubmit={handleCreateUser} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Email</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Password</label>
                                    <input
                                        type="password"
                                        required
                                        className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Role</label>
                                    <select
                                        className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--glass-border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    >
                                        <option value="student">Student</option>
                                        <option value="teacher">Teacher</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <div className="flex gap-4 mt-6">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="flex-1 py-3 bg-[var(--bg-primary)] text-[var(--text-primary)] rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-3 bg-[var(--accent-color)] text-white rounded-xl font-medium hover:bg-[var(--accent-hover)] transition-colors"
                                    >
                                        Create User
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="p-4 bg-red-500/10 text-red-500 rounded-xl mb-6">
                        {error}
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[var(--glass-border)] text-[var(--text-secondary)]">
                                <th className="p-4 font-medium">User</th>
                                <th className="p-4 font-medium">Email</th>
                                <th className="p-4 font-medium">Role</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id} className="border-b border-[var(--glass-border)] hover:bg-white/5 transition-colors">
                                    <td className="p-4 flex items-center gap-3">
                                        <img
                                            src={user.photoURL || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                                            alt={user.name}
                                            className="w-10 h-10 rounded-full"
                                        />
                                        <span className="font-medium text-white">{user.name || 'No Name'}</span>
                                    </td>
                                    <td className="p-4 text-[var(--text-secondary)]">{user.email}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase
                                            ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' :
                                                user.role === 'teacher' ? 'bg-blue-500/20 text-blue-400' :
                                                    'bg-green-500/20 text-green-400'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => changeRole(user._id, user.role)}
                                                className="p-2 hover:bg-white/10 rounded-lg text-yellow-400 transition-colors"
                                                title="Change Role"
                                            >
                                                <Shield size={18} />
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user._id)}
                                                className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 transition-colors"
                                                title="Delete User"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminUserList;
