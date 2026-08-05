import React, { useState } from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth, OFFICIAL_ADMIN_EMAIL } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import Avatar from '../components/Avatar';
import { 
  Bookmark, 
  UploadCloud, 
  Heart, 
  FileText, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Eye,
  Sparkles
} from 'lucide-react';

export default function UserDashboard() {
  const { notes, savedNoteIds, setIsUploadModalOpen, setActiveNoteForDetail, setActiveNoteForAi } = useNotes();
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('uploads'); // 'uploads' or 'saved'

  // Match my uploaded notes by User ID, Email, or Admin match
  const isUserAdmin = currentUser.email?.toLowerCase() === OFFICIAL_ADMIN_EMAIL.toLowerCase() || currentUser.role === 'admin';

  const myUploads = notes.filter(n => 
    n.uploadedBy.id === currentUser.id || 
    n.uploadedBy.email?.toLowerCase() === currentUser.email?.toLowerCase() ||
    (isUserAdmin && n.uploadedBy.name.includes('Venu Madhav'))
  );
  
  // My saved notes
  const mySavedNotes = notes.filter(n => savedNoteIds.includes(n.id));

  // Personal analytics
  const totalLikesEarned = myUploads.reduce((sum, n) => sum + (n.likesCount || 0), 0);

  return (
    <div className="dashboard-page">
      {/* Profile Banner Card */}
      <div className="profile-banner-card">
        <div className="profile-banner-left">
          <Avatar name={currentUser.name} initials={currentUser.initials} bgColor={currentUser.bgColor} size="lg" />
          <div className="profile-text-details">
            <h2 className="dashboard-user-name">{currentUser.name}</h2>
            <p className="dashboard-user-email">{currentUser.email}</p>
            <span className={`user-role-badge ${currentUser.role}`}>
              {currentUser.role === 'admin' ? 'Faculty Admin' : 'Student Contributor'}
            </span>
          </div>
        </div>

        {/* Engagement Stats */}
        <div className="profile-stats-grid">
          <div className="pstat-item">
            <UploadCloud size={20} className="pstat-icon blue" />
            <span className="pstat-value">{myUploads.length}</span>
            <span className="pstat-label">Uploaded Notes</span>
          </div>

          <div className="pstat-item">
            <Bookmark size={20} className="pstat-icon purple" />
            <span className="pstat-value">{mySavedNotes.length}</span>
            <span className="pstat-label">Bookmarked</span>
          </div>

          <div className="pstat-item">
            <Heart size={20} className="pstat-icon red" />
            <span className="pstat-value">{totalLikesEarned}</span>
            <span className="pstat-label">Likes Earned</span>
          </div>
        </div>
      </div>

      {/* Dashboard Tabs Header */}
      <div className="dashboard-tabs-bar">
        <div className="tab-buttons">
          <button 
            className={`dtab-btn ${activeTab === 'uploads' ? 'active' : ''}`}
            onClick={() => setActiveTab('uploads')}
          >
            <UploadCloud size={18} />
            <span>My Uploaded Notes</span>
            <span className="dtab-count">{myUploads.length}</span>
          </button>

          <button 
            className={`dtab-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Bookmark size={18} />
            <span>Saved Bookmarks Collection</span>
            <span className="dtab-count">{mySavedNotes.length}</span>
          </button>
        </div>

        <button className="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
          <UploadCloud size={16} />
          <span>Upload New Note</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="dashboard-content-body">
        {activeTab === 'uploads' && (
          <div className="uploads-tab">
            {myUploads.length === 0 ? (
              <div className="empty-dashboard-state">
                <FileText size={48} className="empty-icon" />
                <h3>No uploaded notes yet</h3>
                <p>Share your handwritten or typed study notes with fellow students!</p>
                <button className="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
                  Upload First Note
                </button>
              </div>
            ) : (
              <div className="uploads-list">
                {myUploads.map(note => (
                  <div 
                    key={note.id} 
                    className="upload-status-card interactive-upload-card"
                    onClick={() => setActiveNoteForDetail(note)}
                  >
                    <div className="status-badge-row">
                      {note.status === 'approved' && (
                        <span className="status-badge approved">
                          <CheckCircle2 size={14} />
                          <span>Approved & Published</span>
                        </span>
                      )}
                      {note.status === 'pending' && (
                        <span className="status-badge pending">
                          <Clock size={14} />
                          <span>Pending Admin Review</span>
                        </span>
                      )}
                      {note.status === 'rejected' && (
                        <span className="status-badge rejected">
                          <XCircle size={14} />
                          <span>Needs Revision</span>
                        </span>
                      )}

                      <span className="upload-date">
                        Uploaded on {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="card-inner-grid">
                      <div className="note-preview-info">
                        <h3 className="upload-note-title clickable-title">
                          {note.title}
                        </h3>
                        <p className="upload-note-topic">Subject: {note.subject} • Topic: {note.topic}</p>
                        {note.rejectionReason && (
                          <div className="rejection-reason-box">
                            <strong>Admin Feedback:</strong> {note.rejectionReason}
                          </div>
                        )}
                      </div>

                      <div className="upload-actions-right" onClick={(e) => e.stopPropagation()}>
                        <div className="upload-engagement-meta">
                          <div className="meta-stat">
                            <Heart size={14} />
                            <span>{note.likesCount} Likes</span>
                          </div>
                          <div className="meta-stat">
                            <Bookmark size={14} />
                            <span>{note.savesCount} Saves</span>
                          </div>
                        </div>

                        <div className="upload-btn-group">
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => setActiveNoteForAi(note)}
                            title="Generate AI Summary & Practice Quiz"
                          >
                            <Sparkles size={14} />
                            <span>AI Quiz</span>
                          </button>
                          
                          <button 
                            className="btn btn-primary btn-sm"
                            onClick={() => setActiveNoteForDetail(note)}
                          >
                            <Eye size={14} />
                            <span>Read PDF</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="saved-tab">
            {mySavedNotes.length === 0 ? (
              <div className="empty-dashboard-state">
                <Bookmark size={48} className="empty-icon" />
                <h3>Your collection is empty</h3>
                <p>Click the bookmark icon on any note in the feed to save it for offline revision!</p>
              </div>
            ) : (
              <div className="notes-grid">
                {mySavedNotes.map(note => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
