import React, { useState } from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle, 
  Trash2, 
  Users, 
  FileText, 
  Eye, 
  Check, 
  X 
} from 'lucide-react';

export default function AdminDashboard() {
  const { notes, approveNote, rejectNote, deleteNote, setActiveNoteForDetail } = useNotes();
  const { users, toggleUserStatus } = useAuth();

  const [activeAdminSubTab, setActiveAdminSubTab] = useState('pending'); // 'pending', 'all_content', 'users'
  const [rejectModalNote, setRejectModalNote] = useState(null);
  const [rejectReasonInput, setRejectReasonInput] = useState('');

  const pendingNotes = notes.filter(n => n.status === 'pending');
  const approvedNotes = notes.filter(n => n.status === 'approved');

  const handleConfirmReject = () => {
    if (!rejectModalNote) return;
    rejectNote(rejectModalNote.id, rejectReasonInput || 'Content does not meet academic formatting guidelines.');
    setRejectModalNote(null);
    setRejectReasonInput('');
  };

  return (
    <div className="admin-dashboard-page">
      {/* Admin Top Header Banner */}
      <div className="admin-header-banner">
        <div className="admin-title-row">
          <ShieldCheck size={28} className="admin-shield-icon" />
          <div>
            <h1>Faculty & Content Moderation Portal</h1>
            <p>Review submitted notes, enforce academic standards, and manage user accounts.</p>
          </div>
        </div>

        {/* Analytics Summary Bar */}
        <div className="admin-stats-grid">
          <div className="astat-card orange">
            <Clock size={20} className="astat-icon" />
            <div className="astat-text">
              <span className="astat-val">{pendingNotes.length}</span>
              <span className="astat-lbl">Pending Review</span>
            </div>
          </div>

          <div className="astat-card green">
            <CheckCircle size={20} className="astat-icon" />
            <div className="astat-text">
              <span className="astat-val">{approvedNotes.length}</span>
              <span className="astat-lbl">Approved Notes</span>
            </div>
          </div>

          <div className="astat-card blue">
            <Users size={20} className="astat-icon" />
            <div className="astat-text">
              <span className="astat-val">{users.length}</span>
              <span className="astat-lbl">Registered Users</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Sub-Tabs Navigation */}
      <div className="admin-tabs-bar">
        <button 
          className={`atab-btn ${activeAdminSubTab === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveAdminSubTab('pending')}
        >
          <Clock size={16} />
          <span>Pending Queue ({pendingNotes.length})</span>
        </button>

        <button 
          className={`atab-btn ${activeAdminSubTab === 'all_content' ? 'active' : ''}`}
          onClick={() => setActiveAdminSubTab('all_content')}
        >
          <FileText size={16} />
          <span>Content Library ({notes.length})</span>
        </button>

        <button 
          className={`atab-btn ${activeAdminSubTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveAdminSubTab('users')}
        >
          <Users size={16} />
          <span>User Management ({users.length})</span>
        </button>
      </div>

      {/* Sub-Tab 1: Pending Queue */}
      {activeAdminSubTab === 'pending' && (
        <div className="admin-tab-content">
          {pendingNotes.length === 0 ? (
            <div className="admin-empty-box">
              <CheckCircle size={48} className="empty-icon green" />
              <h3>Moderation Queue Clear!</h3>
              <p>All student note submissions have been reviewed and processed.</p>
            </div>
          ) : (
            <div className="pending-queue-list">
              {pendingNotes.map(note => (
                <div key={note.id} className="pending-item-card">
                  <div className="pending-item-header">
                    <div className="pending-title-group">
                      <span className="subject-pill">{note.subject}</span>
                      <h3>{note.title}</h3>
                      <p className="pending-topic"><strong>Topic:</strong> {note.topic} • {note.semester}</p>
                    </div>

                    <button 
                      className="btn btn-outline preview-btn"
                      onClick={() => setActiveNoteForDetail(note)}
                    >
                      <Eye size={15} />
                      <span>Inspect PDF</span>
                    </button>
                  </div>

                  <p className="pending-description">{note.description}</p>

                  <div className="pending-author-bar">
                    <Avatar name={note.uploadedBy.name} initials={note.uploadedBy.initials} bgColor={note.uploadedBy.bgColor} size="sm" />
                    <span>Submitted by <strong>{note.uploadedBy.name}</strong> on {new Date(note.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="pending-actions-bar">
                    <div className="left-info">
                      <span className="file-info-tag">PDF Document • {note.pageCount} Pages ({note.fileSize})</span>
                    </div>
                    <div className="right-btns">
                      <button 
                        className="btn btn-danger reject-btn"
                        onClick={() => setRejectModalNote(note)}
                      >
                        <X size={16} />
                        <span>Reject Submission</span>
                      </button>

                      <button 
                        className="btn btn-success approve-btn"
                        onClick={() => approveNote(note.id)}
                      >
                        <Check size={16} />
                        <span>Approve & Publish</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 2: All Content & Moderation */}
      {activeAdminSubTab === 'all_content' && (
        <div className="admin-tab-content">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title & Subject</th>
                <th>Contributor</th>
                <th>Status</th>
                <th>Engagement</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notes.map(note => (
                <tr key={note.id}>
                  <td>
                    <p className="tbl-title">{note.title}</p>
                    <span className="tbl-sub">{note.subject} • {note.topic}</span>
                  </td>
                  <td>
                    <div className="tbl-user-cell">
                      <Avatar name={note.uploadedBy.name} initials={note.uploadedBy.initials} bgColor={note.uploadedBy.bgColor} size="sm" />
                      <span>{note.uploadedBy.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${note.status}`}>
                      {note.status}
                    </span>
                  </td>
                  <td>
                    <span className="tbl-stats">{note.likesCount} ❤️ | {note.savesCount} 🔖</span>
                  </td>
                  <td>
                    <div className="tbl-actions">
                      <button 
                        className="icon-tbl-btn" 
                        onClick={() => setActiveNoteForDetail(note)}
                        title="View details"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="icon-tbl-btn danger" 
                        onClick={() => deleteNote(note.id)}
                        title="Remove/Delete Note"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Sub-Tab 3: User Management */}
      {activeAdminSubTab === 'users' && (
        <div className="admin-tab-content">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Department / College</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="tbl-user-cell">
                      <Avatar name={u.name} initials={u.initials} bgColor={u.bgColor} size="sm" />
                      <div>
                        <p className="tbl-title">{u.name}</p>
                        <span className="tbl-sub">@{u.username} • {u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-tag ${u.role}`}>
                      {u.role === 'admin' ? 'Faculty Admin' : 'Student'}
                    </span>
                  </td>
                  <td>{u.college}</td>
                  <td>
                    <span className={`status-pill ${u.isBanned ? 'banned' : 'active'}`}>
                      {u.isBanned ? 'Suspended' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className={`btn btn-sm ${u.isBanned ? 'btn-success' : 'btn-outline'}`}
                      onClick={() => toggleUserStatus(u.id)}
                    >
                      {u.isBanned ? 'Unban User' : 'Suspend'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Rejection Modal Overlay */}
      {rejectModalNote && (
        <div className="modal-backdrop">
          <div className="modal-container reject-dialog">
            <h3>Provide Feedback for Rejection</h3>
            <p>Reason will be displayed to {rejectModalNote.uploadedBy.name} in their dashboard.</p>

            <textarea
              className="form-control textarea"
              rows={3}
              placeholder="e.g. Please format formulas clearly and re-upload."
              value={rejectReasonInput}
              onChange={(e) => setRejectReasonInput(e.target.value)}
            ></textarea>

            <div className="dialog-actions">
              <button className="btn btn-outline" onClick={() => setRejectModalNote(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleConfirmReject}>Confirm Rejection</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
