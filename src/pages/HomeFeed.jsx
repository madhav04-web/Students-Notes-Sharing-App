import React from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import { 
  Sparkles, 
  Search, 
  TrendingUp, 
  SlidersHorizontal, 
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users
} from 'lucide-react';

export default function HomeFeed() {
  const { 
    notes, 
    categories, 
    selectedSubject, 
    setSelectedSubject, 
    searchQuery, 
    sortBy, 
    setSortBy,
    setIsUploadModalOpen
  } = useNotes();

  const { currentUser, switchRole, isAdmin } = useAuth();

  // Filter approved notes for public feed
  const approvedNotes = notes.filter(n => n.status === 'approved');

  // Filter by subject
  const filteredBySubject = selectedSubject === 'all' 
    ? approvedNotes 
    : approvedNotes.filter(n => n.subjectId === selectedSubject);

  // Filter by search query
  const searchedNotes = filteredBySubject.filter(note => {
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.subject.toLowerCase().includes(query) ||
      note.topic.toLowerCase().includes(query) ||
      note.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  });

  // Sort notes
  const sortedNotes = [...searchedNotes].sort((a, b) => {
    if (sortBy === 'trending') return (b.likesCount + b.savesCount * 2) - (a.likesCount + a.savesCount * 2);
    if (sortBy === 'liked') return b.likesCount - a.likesCount;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });

  // Trending top 2 notes
  const trendingNotes = [...approvedNotes]
    .sort((a, b) => (b.likesCount + b.savesCount) - (a.likesCount + a.savesCount))
    .slice(0, 2);

  return (
    <div className="home-feed-page">
      {/* Hero Welcome Banner */}
      <div className="hero-banner">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Centralized Academic Knowledge Base</span>
        </div>

        <h1 className="hero-title">
          Discover, Share & Master <br />
          <span className="text-gradient">University Study Notes</span>
        </h1>

        <p className="hero-subtitle">
          Access high-quality exam prep guides, hand-typed lecture notes, and faculty-verified resources categorized by subject and topic.
        </p>

        <div className="hero-cta-row">
          <button className="btn btn-primary hero-btn" onClick={() => setIsUploadModalOpen(true)}>
            <BookOpen size={18} />
            <span>Share Your Notes</span>
          </button>
          
          <div className="hero-stats">
            <div className="hstat-item">
              <CheckCircle2 size={16} className="hstat-icon" />
              <span>100% Quality Moderated</span>
            </div>
            <div className="hstat-item">
              <Users size={16} className="hstat-icon" />
              <span>Collaborative Learning</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Notes Highlight Carousel/Section */}
      {!searchQuery && selectedSubject === 'all' && (
        <section className="feed-section trending-section">
          <div className="section-header">
            <div className="section-title-group">
              <TrendingUp className="section-icon trending-fire" />
              <h2>Trending Study Notes</h2>
            </div>
            <span className="section-subtitle">Most bookmarked by students this week</span>
          </div>

          <div className="trending-grid">
            {trendingNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </section>
      )}

      {/* Main Feed Controls & Grid */}
      <section className="feed-section main-notes-section">
        {/* Controls Bar */}
        <div className="feed-controls-bar">
          <div className="subject-filter-chips">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`chip ${selectedSubject === cat.id ? 'chip-active' : ''}`}
                onClick={() => setSelectedSubject(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="sort-wrapper">
            <SlidersHorizontal size={15} className="sort-icon" />
            <span className="sort-label">Sort:</span>
            <select 
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="trending">🔥 Trending</option>
              <option value="liked">❤️ Most Liked</option>
              <option value="rating">⭐ Highest Rated</option>
              <option value="newest">🕒 Newest First</option>
            </select>
          </div>
        </div>

        {/* Results Counter & Search Feedback */}
        <div className="feed-status-line">
          <span className="results-count">
            Showing <strong>{sortedNotes.length}</strong> study resources
            {searchQuery && ` matching "${searchQuery}"`}
            {selectedSubject !== 'all' && ` in ${categories.find(c => c.id === selectedSubject)?.name}`}
          </span>
        </div>

        {/* Notes Grid */}
        {sortedNotes.length === 0 ? (
          <div className="empty-feed-box">
            <BookOpen size={48} className="empty-icon" />
            <h3>No study notes found</h3>
            <p>Try searching for a different topic, subject, or upload the first note for this subject!</p>
            <button className="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
              Upload Notes Now
            </button>
          </div>
        ) : (
          <div className="notes-grid">
            {sortedNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
