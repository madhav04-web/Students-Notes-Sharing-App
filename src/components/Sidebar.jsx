import React from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import { 
  Home, 
  Bookmark, 
  FolderPlus, 
  ShieldCheck, 
  Binary, 
  Globe, 
  Database, 
  Cpu, 
  Sparkles,
  Grid,
  TrendingUp,
  FileCheck2
} from 'lucide-react';

const ICON_MAP = {
  Grid,
  Binary,
  Globe,
  Database,
  Cpu,
  Sparkles
};

export default function Sidebar({ activeTab, setActiveTab }) {
  const { categories, selectedSubject, setSelectedSubject, notes, savedNoteIds } = useNotes();
  const { isAdmin } = useAuth();

  const totalNotesCount = notes.filter(n => n.status === 'approved').length;

  return (
    <aside className="sidebar">
      {/* Navigation Main Links */}
      <div className="sidebar-section">
        <h4 className="sidebar-title">Navigation</h4>
        <nav className="nav-menu">
          <button 
            className={`nav-link ${activeTab === 'feed' ? 'active' : ''}`}
            onClick={() => setActiveTab('feed')}
          >
            <Home size={18} />
            <span>Explore Notes Feed</span>
          </button>
          <button 
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Bookmark size={18} />
            <span>My Saved & Uploads</span>
            {savedNoteIds.length > 0 && <span className="nav-count-badge">{savedNoteIds.length}</span>}
          </button>
          {isAdmin && (
            <button 
              className={`nav-link admin-nav-link ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <ShieldCheck size={18} />
              <span>Admin Moderation</span>
            </button>
          )}
        </nav>
      </div>

      {/* Subject Filter Categories */}
      <div className="sidebar-section">
        <h4 className="sidebar-title">Subjects & Categories</h4>
        <div className="categories-list">
          {categories.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || Grid;
            const isSelected = selectedSubject === cat.id;
            const count = cat.id === 'all' 
              ? totalNotesCount 
              : notes.filter(n => n.subjectId === cat.id && n.status === 'approved').length;

            return (
              <button
                key={cat.id}
                className={`category-item ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedSubject(cat.id);
                  if (activeTab !== 'feed') setActiveTab('feed');
                }}
              >
                <div className="category-left">
                  <IconComponent size={16} className="category-icon" />
                  <span className="category-name">{cat.name}</span>
                </div>
                <span className="category-badge">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Platform Stats */}
      <div className="sidebar-card stats-card">
        <div className="stats-header">
          <TrendingUp size={16} className="stats-icon" />
          <span>Platform Overview</span>
        </div>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{totalNotesCount}</span>
            <span className="stat-label">Shared Notes</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">98.4%</span>
            <span className="stat-label">Approval Rate</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
