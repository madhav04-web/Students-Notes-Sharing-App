import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Send } from 'lucide-react';
import Avatar from './Avatar';

export default function CommentSection({ noteId, comments, onAddComment }) {
  const { currentUser } = useAuth();
  const [commentInput, setCommentInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(noteId, commentInput, currentUser);
    setCommentInput('');
  };

  return (
    <div className="comment-section">
      <h3 className="section-title">
        <MessageSquare size={18} />
        <span>Discussion & Student Feedback ({comments.length})</span>
      </h3>

      {/* Add Comment Input */}
      <form onSubmit={handleSubmit} className="add-comment-form">
        <Avatar name={currentUser.name} initials={currentUser.initials} bgColor={currentUser.bgColor} size="sm" />
        <div className="input-wrapper">
          <input
            type="text"
            className="comment-input"
            placeholder="Ask a question or share feedback on these notes..."
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary send-btn" disabled={!commentInput.trim()}>
            <Send size={15} />
            <span>Post</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to start a discussion!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <Avatar name={comment.userName} initials={comment.userInitials} bgColor={comment.bgColor} size="sm" />
              <div className="comment-bubble">
                <div className="comment-header">
                  <span className="comment-author">{comment.userName}</span>
                  <span className="comment-time">
                    {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="comment-text">{comment.commentText}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
