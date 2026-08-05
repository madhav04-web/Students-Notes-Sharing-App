import React from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import { Bell, CheckCircle, Heart, MessageSquare, AlertCircle } from 'lucide-react';

export default function NotificationsDropdown({ onClose }) {
  const { notes } = useNotes();
  const { isAdmin } = useAuth();

  const pendingNotes = notes.filter(n => n.status === 'pending');

  return (
    <div className="notifications-dropdown">
      <div className="dropdown-header">
        <Bell size={16} />
        <span>Notifications Center</span>
      </div>

      <div className="notifications-list">
        {isAdmin && pendingNotes.length > 0 && (
          <div className="notification-item admin-alert">
            <AlertCircle size={18} className="alert-icon" />
            <div className="notif-content">
              <p className="notif-title">Admin Moderation Alert</p>
              <p className="notif-text">{pendingNotes.length} new note(s) waiting for review.</p>
              <span className="notif-time">Action required</span>
            </div>
          </div>
        )}

        <div className="notification-item">
          <CheckCircle size={18} className="success-icon" />
          <div className="notif-content">
            <p className="notif-title">Note Approved!</p>
            <p className="notif-text">"Data Structures & Algorithms Prep" was verified by Faculty.</p>
            <span className="notif-time">2 hours ago</span>
          </div>
        </div>

        <div className="notification-item">
          <Heart size={18} className="heart-icon" />
          <div className="notif-content">
            <p className="notif-title">New Likes Received</p>
            <p className="notif-text">Ananya Roy and 3 others liked your notes.</p>
            <span className="notif-time">Yesterday</span>
          </div>
        </div>

        <div className="notification-item">
          <MessageSquare size={18} className="comment-icon" />
          <div className="notif-content">
            <p className="notif-title">New Discussion Comment</p>
            <p className="notif-text">Prof. Vikram left feedback on your Web Dev notes.</p>
            <span className="notif-time">2 days ago</span>
          </div>
        </div>
      </div>

      <div className="dropdown-footer">
        <button className="clear-notifs-btn" onClick={onClose}>
          Close Notifications
        </button>
      </div>
    </div>
  );
}
