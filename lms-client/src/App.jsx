import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PlaceholderPage from './components/PlaceholderPage';
import Login from './components/Login';
import TeacherDashboard from './components/TeacherDashboard';
import AdminUserList from './components/AdminUserList';
import Settings from './pages/Settings';
import { Calendar, BookOpen, Clipboard, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {/* Background Blobs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden blur-[80px] pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,var(--accent-color)_0%,transparent_70%)] top-[-100px] left-[-100px] opacity-15 animate-[float_10s_infinite_ease-in-out]"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,#ffffff_0%,transparent_70%)] bottom-[-100px] right-[-100px] opacity-15 animate-[float_10s_infinite_ease-in-out_2s] dark:!bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)]"></div>
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,var(--accent-color)_0%,transparent_70%)] top-[40%] left-[40%] opacity-10 animate-[float_10s_infinite_ease-in-out_4s] -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* App Container */}
      <div className={`flex flex-col w-[95vw] h-[95vh] gap-5 mx-auto my-auto relative ${isLoginPage ? 'h-auto mx-0 w-full' : ''}`}>
        {!isLoginPage && <Navbar />}

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes (Should wrap these later) */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route path="/admin/users" element={<AdminUserList />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/calendar" element={<PlaceholderPage title="Calendar" icon={<Calendar size={48} />} />} />
          <Route path="/classes" element={<PlaceholderPage title="Classes" icon={<BookOpen size={48} />} />} />
          <Route path="/assignments" element={<PlaceholderPage title="Quiz & Assignments" icon={<Clipboard size={48} />} />} />
          <Route path="/chat" element={<PlaceholderPage title="Chat" icon={<MessageCircle size={48} />} />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
