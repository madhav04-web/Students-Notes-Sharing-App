import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotesProvider, useNotes } from './context/NotesContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomeFeed from './pages/HomeFeed';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import NoteDetailModal from './components/NoteDetailModal';
import UploadModal from './components/UploadModal';
import AiSummarizerModal from './components/AiSummarizerModal';

function AppContent() {
  const [activeTab, setActiveTab] = useState('feed');
  const { isAuthenticated, isAdmin } = useAuth();
  
  // Call all hooks unconditionally at top level (Rules of Hooks)
  const { 
    activeNoteForDetail, 
    setActiveNoteForDetail, 
    activeNoteForAi, 
    setActiveNoteForAi,
    isUploadModalOpen,
    setIsUploadModalOpen
  } = useNotes();

  // Conditional render after hooks
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="app-shell">
      {/* Top Fixed Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body Grid */}
      <div className="app-body">
        {/* Left Collapsible/Fixed Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main View Area */}
        <main className="main-content">
          {activeTab === 'feed' && <HomeFeed />}
          {activeTab === 'dashboard' && <UserDashboard />}
          {activeTab === 'admin' && isAdmin && <AdminDashboard />}
          {activeTab === 'admin' && !isAdmin && (
            <div className="access-denied-box">
              <h2>Faculty Admin Access Required</h2>
              <p>You must be logged in with a Faculty Admin account to view the content moderation panel.</p>
            </div>
          )}
        </main>
      </div>

      {/* Global Modals */}
      {activeNoteForDetail && (
        <NoteDetailModal 
          note={activeNoteForDetail} 
          onClose={() => setActiveNoteForDetail(null)} 
        />
      )}

      {isUploadModalOpen && (
        <UploadModal onClose={() => setIsUploadModalOpen(false)} />
      )}

      {activeNoteForAi && (
        <AiSummarizerModal 
          note={activeNoteForAi} 
          onClose={() => setActiveNoteForAi(null)} 
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotesProvider>
        <AppContent />
      </NotesProvider>
    </AuthProvider>
  );
}
