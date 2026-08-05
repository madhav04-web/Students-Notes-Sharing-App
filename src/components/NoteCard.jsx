import React from 'react';
import { useNotes } from '../context/NotesContext';
import { 
  Heart, 
  Bookmark, 
  Star, 
  FileText, 
  Sparkles, 
  Eye, 
  MessageSquare,
  Clock,
  CheckCircle2
} from 'lucide-react';
import Avatar from './Avatar';

export default function NoteCard({ note }) {
  const { 
    likedNoteIds, 
    savedNoteIds, 
    toggleLikeNote, 
    toggleSaveNote, 
    setActiveNoteForDetail, 
    setActiveNoteForAi,
    comments 
  } = useNotes();

  const isLiked = likedNoteIds.includes(note.id);
  const isSaved = savedNoteIds.includes(note.id);
  const noteComments = comments[note.id] || [];

  return (
    <div className={`note-card ${note.status === 'pending' ? 'pending-card' : ''}`}>
      {/* Card Header & Badges */}
      <div className="card-top">
        <span className="subject-pill">{note.subject}</span>
      </div>

      {/* Title & Topic */}
      <h3 className="card-title" onClick={() => setActiveNoteForDetail(note)}>
        {note.title}
      </h3>
      <p className="card-topic">
        <strong>Topic:</strong> {note.topic}
      </p>

      {/* Description Snippet */}
      <p className="card-description">
        {note.description}
      </p>

      {/* Meta File Specs */}
      <div className="card-meta">
        <span className="meta-tag">
          <FileText size={14} />
          {note.fileType.toUpperCase()} ({note.pageCount} pages)
        </span>
        <span className="meta-tag">
          <Clock size={14} />
          {new Date(note.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Author Info */}
      <div className="card-author">
        <Avatar name={note.uploadedBy.name} initials={note.uploadedBy.initials} bgColor={note.uploadedBy.bgColor} size="sm" />
        <div className="author-details">
          <span className="author-name">{note.uploadedBy.name}</span>
          <span className="author-role">
            {note.uploadedBy.role === 'admin' ? 'Faculty Admin' : 'Student'}
          </span>
        </div>
        {note.status === 'approved' && (
          <span className="verified-badge" title="Faculty Verified Note">
            <CheckCircle2 size={16} />
          </span>
        )}
      </div>

      {/* Stats Bar */}
      <div className="card-stats">
        <div className="rating-score" title={`${note.ratingCount || 1} student ratings`}>
          <Star size={15} className="star-filled" />
          <span>{note.rating || 4.8}</span>
          <span className="rating-count">({note.ratingCount || 10})</span>
        </div>
        <div className="comments-count">
          <MessageSquare size={14} />
          <span>{noteComments.length}</span>
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="card-actions">
        <div className="action-buttons-left">
          <button 
            className={`icon-action-btn ${isLiked ? 'liked' : ''}`}
            onClick={(e) => { e.stopPropagation(); toggleLikeNote(note.id); }}
            title={isLiked ? 'Unlike' : 'Like'}
          >
            <Heart size={16} className={isLiked ? 'heart-filled' : ''} />
            <span>{note.likesCount}</span>
          </button>

          <button 
            className={`icon-action-btn ${isSaved ? 'saved' : ''}`}
            onClick={(e) => { e.stopPropagation(); toggleSaveNote(note.id); }}
            title={isSaved ? 'Remove from Saved' : 'Save to My Collection'}
          >
            <Bookmark size={16} className={isSaved ? 'bookmark-filled' : ''} />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <div className="action-buttons-right">
          <button 
            className="btn btn-secondary ai-summary-btn"
            onClick={(e) => { e.stopPropagation(); setActiveNoteForAi(note); }}
            title="Generate AI Summary & Quiz"
          >
            <Sparkles size={14} />
            <span>AI Summary</span>
          </button>
          
          <button 
            className="btn btn-primary view-note-btn"
            onClick={() => setActiveNoteForDetail(note)}
          >
            <Eye size={14} />
            <span>Read PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
