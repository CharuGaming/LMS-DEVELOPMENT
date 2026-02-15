import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import axios from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userRole, setUserRole] = useState(null); // 'student', 'teacher', 'admin'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // User is signed in, verify with backend to get role
                try {
                    const token = await firebaseUser.getIdToken();
                    localStorage.setItem('token', token);

                    const response = await axios.get('/auth/verify', {
                        headers: { Authorization: `Bearer ${token}` }
                    });

                    setCurrentUser({ ...firebaseUser, ...response.data.user });
                    setUserRole(response.data.user.role);
                } catch (error) {
                    console.error('Auth Context Verify Error:', error);
                    // If backend verify fails, maybe force logout or just keep firebase user without role
                    setCurrentUser(firebaseUser);
                    setUserRole(null);
                }
            } else {
                // User is signed out
                setCurrentUser(null);
                setUserRole(null);
                localStorage.removeItem('token');
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const logout = async () => {
        await signOut(auth);
        localStorage.removeItem('token');
        setCurrentUser(null);
        setUserRole(null);
    };

    const value = {
        currentUser,
        userRole,
        loading,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
