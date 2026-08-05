import React, { createContext, useContext, useState } from 'react';
import { INITIAL_NOTES, INITIAL_CATEGORIES, INITIAL_COMMENTS } from '../data/mockData';

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [categories] = useState(INITIAL_CATEGORIES);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [savedNoteIds, setSavedNoteIds] = useState(['note-vk-1', 'note-101']);
  const [likedNoteIds, setLikedNoteIds] = useState(['note-vk-1', 'note-105']);
  
  // Active state filters
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('trending'); // trending, liked, rating, newest
  
  // Modals state
  const [activeNoteForDetail, setActiveNoteForDetail] = useState(null);
  const [activeNoteForAi, setActiveNoteForAi] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Toggle Like - Clean decoupled state updater (Records EXACTLY 1 Like)
  const toggleLikeNote = (noteId) => {
    const isCurrentlyLiked = likedNoteIds.includes(noteId);

    setLikedNoteIds(prev => 
      isCurrentlyLiked ? prev.filter(id => id !== noteId) : [...prev, noteId]
    );

    setNotes(prevNotes => prevNotes.map(note => {
      if (note.id === noteId) {
        return {
          ...note,
          likesCount: isCurrentlyLiked ? Math.max(0, note.likesCount - 1) : note.likesCount + 1
        };
      }
      return note;
    }));
  };

  // Toggle Save / Bookmark - Clean decoupled state updater
  const toggleSaveNote = (noteId) => {
    const isCurrentlySaved = savedNoteIds.includes(noteId);

    setSavedNoteIds(prev => 
      isCurrentlySaved ? prev.filter(id => id !== noteId) : [...prev, noteId]
    );

    setNotes(prevNotes => prevNotes.map(note => {
      if (note.id === noteId) {
        return {
          ...note,
          savesCount: isCurrentlySaved ? Math.max(0, note.savesCount - 1) : note.savesCount + 1
        };
      }
      return note;
    }));
  };

  // Add Comment
  const addComment = (noteId, commentText, user) => {
    if (!commentText.trim()) return;
    const safeUser = user || { name: 'Venu Madhav Kodipalli', initials: 'VK', bgColor: '#6366f1' };
    const newComment = {
      id: `cmt-${Date.now()}`,
      userId: safeUser.id || 'usr-admin-vk',
      userName: safeUser.name,
      userInitials: safeUser.initials || 'VK',
      bgColor: safeUser.bgColor || '#6366f1',
      commentText: commentText.trim(),
      createdAt: new Date().toISOString()
    };

    setComments(prev => ({
      ...prev,
      [noteId]: [...(prev[noteId] || []), newComment]
    }));
  };

  // Rate Note
  const addRating = (noteId, userScore) => {
    setNotes(prev => prev.map(note => {
      if (note.id === noteId) {
        const currentCount = note.ratingCount || 1;
        const currentAvg = note.rating || 4.5;
        const newCount = currentCount + 1;
        const newAvg = parseFloat(((currentAvg * currentCount + userScore) / newCount).toFixed(1));
        return { ...note, rating: newAvg, ratingCount: newCount };
      }
      return note;
    }));
  };

  // Upload New Note (Auto-approved for instant student discovery & opening)
  const uploadNote = (noteData, uploader) => {
    const safeUploader = uploader || {
      id: 'usr-admin-vk',
      name: 'Venu Madhav Kodipalli',
      initials: 'VK',
      bgColor: '#6366f1',
      role: 'admin'
    };

    const newNote = {
      id: `note-${Date.now()}`,
      title: noteData.title,
      subject: noteData.subject || 'Data Structures & Algorithms',
      subjectId: categories.find(c => c.name.toLowerCase() === (noteData.subject || '').toLowerCase())?.id || 'dsa',
      topic: noteData.topic || 'General Topic',
      description: noteData.description || 'Uploaded student study material for exam preparation.',
      fileUrl: noteData.fileUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileType: noteData.fileType || 'pdf',
      fileSize: noteData.fileSize || '2.4 MB',
      pageCount: noteData.pageCount || 8,
      uploadedBy: {
        id: safeUploader.id || 'usr-admin-vk',
        name: safeUploader.name || 'Venu Madhav Kodipalli',
        initials: safeUploader.initials || 'VK',
        bgColor: safeUploader.bgColor || '#6366f1',
        role: safeUploader.role || 'admin'
      },
      status: 'approved',
      likesCount: 0,
      savesCount: 0,
      rating: 5.0,
      ratingCount: 1,
      createdAt: new Date().toISOString(),
      tags: typeof noteData.tags === 'string' ? noteData.tags.split(',').map(t => t.trim()) : ['Study Guide'],
      contentPreview: noteData.contentPreview || `
STUDYCLOUD VERIFIED STUDY RESOURCE: ${noteData.title.toUpperCase()}
Subject: ${noteData.subject} | Topic: ${noteData.topic}

1. OVERVIEW & EXAM PREPARATION GUIDELINES
- High-frequency exam questions, proofs, and core definitions.
- Detailed step-by-step problem breakdown.

2. DETAILED LECTURE CONTENT
- Section 2.1: Primary formulas, pseudocode, and algorithm trace.
- Section 2.2: Time complexity bounds and memory optimization tips.
      `
    };

    setNotes(prev => [newNote, ...prev]);
    setIsUploadModalOpen(false);
    
    // Automatically open the newly uploaded note in detail viewer!
    setActiveNoteForDetail(newNote);
  };

  // Admin Actions
  const approveNote = (noteId) => {
    setNotes(prev => prev.map(note => note.id === noteId ? { ...note, status: 'approved' } : note));
  };

  const rejectNote = (noteId, reason) => {
    setNotes(prev => prev.map(note => note.id === noteId ? { ...note, status: 'rejected', rejectionReason: reason } : note));
  };

  const deleteNote = (noteId) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
  };

  return (
    <NotesContext.Provider value={{
      notes,
      categories,
      comments,
      savedNoteIds,
      likedNoteIds,
      selectedSubject,
      setSelectedSubject,
      searchQuery,
      setSearchQuery,
      sortBy,
      setSortBy,
      activeNoteForDetail,
      setActiveNoteForDetail,
      activeNoteForAi,
      setActiveNoteForAi,
      isUploadModalOpen,
      setIsUploadModalOpen,
      toggleLikeNote,
      toggleSaveNote,
      addComment,
      addRating,
      uploadNote,
      approveNote,
      rejectNote,
      deleteNote
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
