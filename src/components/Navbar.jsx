import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import { 
  BookOpen, 
  Search, 
  Upload, 
  Bell, 
  ShieldCheck, 
  LogOut,
  ChevronDown,
  FileText
} from 'lucide-react';
import Avatar from './Avatar';
import NotificationsDropdown from './NotificationsDropdown';

export default function Navbar({ activeTab, setActiveTab }) {
  const { currentUser, logout, isAdmin } = useAuth();
  const { searchQuery, setSearchQuery, setIsUploadModalOpen, notes } = useNotes();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const pendingCount = notes.filter(n => n.status === 'pending').length;

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => setActiveTab('feed')}>
          <div className="logo-icon-wrapper">
            <BookOpen className="logo-icon" />
          </div>
          <div className="logo-text">
            <span className="brand-title">StudyCloud</span>
            <span className="brand-subtitle">Student Notes Platform</span>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="search-bar-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search notes by title, topic (e.g. 'Data Structures', 'SQL', 'Networks')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>

        {/* Action Controls */}
        <div className="navbar-actions">
          {/* Upload Button */}
          <button 
            className="btn btn-primary upload-trigger-btn"
            onClick={() => setIsUploadModalOpen(true)}
          >
            <Upload size={18} />
            <span>Upload Notes</span>
          </button>

          {/* Notifications Dropdown Trigger */}
          <div className="notifications-wrapper">
            <button 
              className="icon-btn"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <Bell size={20} />
              {pendingCount > 0 && isAdmin && <span className="notification-dot"></span>}
            </button>
            {showNotifications && (
              <NotificationsDropdown onClose={() => setShowNotifications(false)} />
            )}
          </div>

          {/* User Profile Quick Menu */}
          <div className="user-profile-menu-container">
            <div 
              className="user-profile-pill"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <Avatar name={currentUser.name} initials={currentUser.initials} bgColor={currentUser.bgColor} size="sm" />
              <div className="user-info-text">
                <span className="user-name">{currentUser.name}</span>
                <span className={`user-role-tag ${currentUser.role}`}>
                  {currentUser.role === 'admin' ? 'Faculty Admin' : 'Student'}
                </span>
              </div>
              <ChevronDown size={14} className="chevron-icon" />
            </div>

            {showProfileMenu && (
              <div className="profile-dropdown-menu">
                <div className="dropdown-header">
                  <p className="dropdown-user-name">{currentUser.name}</p>
                  <p className="dropdown-user-email">{currentUser.email}</p>
                </div>
                <div className="dropdown-divider"></div>
                
                <button className="dropdown-item" onClick={() => { setActiveTab('dashboard'); setShowProfileMenu(false); }}>
                  <FileText size={16} />
                  <span>My Uploads & Saved Notes</span>
                </button>

                {isAdmin && (
                  <button className="dropdown-item admin-item" onClick={() => { setActiveTab('admin'); setShowProfileMenu(false); }}>
                    <ShieldCheck size={16} />
                    <span>Faculty Moderation Panel</span>
                    {pendingCount > 0 && <span className="pending-badge">{pendingCount}</span>}
                  </button>
                )}

                <div className="dropdown-divider"></div>

                <button className="dropdown-item danger-item" onClick={() => { logout(); setShowProfileMenu(false); }}>
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
