import React from 'react';
import { useNotes } from '../context/NotesContext';
import { 
  X, 
  Heart, 
  Bookmark, 
  Sparkles, 
  CheckCircle2
} from 'lucide-react';
import PdfViewer from './PdfViewer';
import RatingWidget from './RatingWidget';
import CommentSection from './CommentSection';
import Avatar from './Avatar';

export default function NoteDetailModal({ note, onClose }) {
  const { 
    likedNoteIds, 
    savedNoteIds, 
    toggleLikeNote, 
    toggleSaveNote, 
    addComment, 
    addRating,
    setActiveNoteForAi,
    comments 
  } = useNotes();

  if (!note) return null;

  const isLiked = likedNoteIds.includes(note.id);
  const isSaved = savedNoteIds.includes(note.id);
  const noteComments = comments[note.id] || [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container note-detail-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Header */}
        <div className="modal-header">
          <div className="modal-title-area">
            <span className="subject-pill">{note.subject}</span>
            <h2 className="modal-title">{note.title}</h2>
          </div>

          <div className="modal-header-actions">
            <button 
              className={`btn btn-outline ${isLiked ? 'liked' : ''}`}
              onClick={() => toggleLikeNote(note.id)}
            >
              <Heart size={16} className={isLiked ? 'heart-filled' : ''} />
              <span>{note.likesCount} Likes</span>
            </button>

            <button 
              className={`btn btn-outline ${isSaved ? 'saved' : ''}`}
              onClick={() => toggleSaveNote(note.id)}
            >
              <Bookmark size={16} className={isSaved ? 'bookmark-filled' : ''} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button 
              className="btn btn-secondary"
              onClick={() => { onClose(); setActiveNoteForAi(note); }}
            >
              <Sparkles size={16} />
              <span>AI Summarize</span>
            </button>

            <button className="modal-close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="modal-body-split">
          {/* Main Document Viewer Column */}
          <div className="main-doc-column">
            <PdfViewer note={note} />
          </div>

          {/* Side Details Column */}
          <div className="side-details-column">
            {/* Note Info Card */}
            <div className="info-card">
              <h4 className="info-card-title">Note Overview</h4>
              <p className="note-desc">{note.description}</p>

              <div className="tags-container">
                {note.tags?.map((tag, idx) => (
                  <span key={idx} className="note-tag-badge">#{tag}</span>
                ))}
              </div>

              <hr className="divider" />

              {/* Author & Verification */}
              <div className="author-row">
                <Avatar name={note.uploadedBy.name} initials={note.uploadedBy.initials} bgColor={note.uploadedBy.bgColor} size="md" />
                <div className="author-info">
                  <p className="author-name">{note.uploadedBy.name}</p>
                  <p className="author-role">Contributor • {note.semester}</p>
                </div>
                {note.status === 'approved' && (
                  <div className="faculty-stamp">
                    <CheckCircle2 size={16} />
                    <span>Faculty Verified</span>
                  </div>
                )}
              </div>
            </div>

            {/* Rating Section */}
            <div className="info-card">
              <h4 className="info-card-title">Student Ratings</h4>
              <RatingWidget 
                currentRating={note.rating || 4.8} 
                ratingCount={note.ratingCount || 10}
                onRate={(score) => addRating(note.id, score)}
              />
            </div>

            {/* Discussion Comments */}
            <div className="info-card comments-card">
              <CommentSection 
                noteId={note.id} 
                comments={noteComments}
                onAddComment={addComment}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
