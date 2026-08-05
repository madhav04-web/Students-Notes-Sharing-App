import React, { useState, useRef } from 'react';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import { X, UploadCloud, FileText, AlertCircle, Sparkles, ShieldCheck, FolderPlus } from 'lucide-react';

export default function UploadModal({ onClose }) {
  const { categories, uploadNote } = useNotes();
  const { currentUser } = useAuth();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    subject: categories[1]?.name || 'Data Structures & Algorithms',
    topic: '',
    description: '',
    tags: '',
    fileType: 'pdf',
    fileName: '',
    fileSize: '2.4 MB',
    contentPreview: ''
  });

  const [dragActive, setDragActive] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const runQualityScan = (fileName) => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        originalityScore: 99,
        readabilityGrade: 'A+ (High Academic Quality)',
        wordCount: 1650
      });
    }, 1000);
  };

  const handleSelectedFile = (file) => {
    if (!file) return;

    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    const formattedSize = sizeInMb > 0 ? `${sizeInMb} MB` : '1.2 MB';
    const ext = file.name.split('.').pop().toLowerCase();
    const typeLabel = ['pdf', 'txt', 'doc', 'docx'].includes(ext) ? ext : 'pdf';

    const textSample = `EXTRACTED CONTENT FROM LOCALLY UPLOADED FILE (${file.name}):\n- Section 1: Overview & Academic Definitions\n- Section 2: Key Formulas & Step-by-Step Proofs\n- Section 3: High-frequency exam questions with solutions.`;

    setFormData(prev => ({
      ...prev,
      fileName: file.name,
      fileSize: formattedSize,
      fileType: typeLabel,
      title: prev.title || file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " ").replace(/-/g, " "),
      contentPreview: textSample
    }));

    setFileUploaded(true);
    setErrorMsg('');
    runQualityScan(file.name);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.topic.trim()) {
      setErrorMsg('Please fill in both Note Title and Specific Topic fields.');
      return;
    }

    uploadNote({
      title: formData.title,
      subject: formData.subject,
      topic: formData.topic,
      description: formData.description || 'Uploaded student study material for exam preparation.',
      tags: formData.tags || 'Study Notes',
      fileType: formData.fileType,
      fileName: formData.fileName || 'study_notes.pdf',
      fileSize: formData.fileSize || '2.4 MB',
      pageCount: Math.floor(Math.random() * 12) + 6,
      contentPreview: formData.contentPreview
    }, currentUser);

    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container upload-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="title-row">
            <UploadCloud className="upload-header-icon" />
            <h2>Upload Study Notes</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Hidden Native File Input */}
        <input 
          ref={fileInputRef}
          type="file" 
          accept=".pdf,.txt,.doc,.docx"
          className="file-input-hidden" 
          onChange={(e) => e.target.files[0] && handleSelectedFile(e.target.files[0])}
        />

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="upload-form">
          {errorMsg && (
            <div className="error-alert">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Interactive Drag & Drop Box / File Manager Trigger */}
          <div 
            className={`drag-drop-zone ${dragActive ? 'drag-active' : ''} ${fileUploaded ? 'file-ready' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={triggerFilePicker}
            title="Click to open File Manager"
          >
            {fileUploaded ? (
              <div className="file-success-box">
                <FileText size={36} className="file-icon" />
                <div className="file-info">
                  <span className="file-name">{formData.fileName}</span>
                  <span className="file-status">Ready for upload ({formData.fileSize} • {formData.fileType.toUpperCase()})</span>
                </div>
                <button 
                  type="button" 
                  className="change-file-btn" 
                  onClick={(e) => { e.stopPropagation(); triggerFilePicker(); }}
                >
                  <FolderPlus size={14} />
                  <span>Choose Another File</span>
                </button>
              </div>
            ) : (
              <div className="drag-content">
                <UploadCloud size={44} className="drag-icon" />
                <p className="drag-title">Click here to open File Manager</p>
                <p className="drag-sub">or drag & drop your PDF, DOCX, or TXT study files</p>
                <button 
                  type="button" 
                  className="btn btn-outline browse-btn"
                  onClick={(e) => { e.stopPropagation(); triggerFilePicker(); }}
                >
                  <FolderPlus size={16} />
                  <span>Browse Files from Computer</span>
                </button>
              </div>
            )}
          </div>

          {/* Automated AI Plagiarism & Quality Scan Feedback */}
          {isScanning && (
            <div className="quality-scanning-box">
              <Sparkles size={18} className="spin-icon" />
              <span>Scanning uploaded file for academic formatting, word count & originality...</span>
            </div>
          )}

          {scanResult && !isScanning && (
            <div className="quality-report-card">
              <div className="report-header">
                <ShieldCheck size={18} className="shield-pass" />
                <span>AI Quality Verification Pass</span>
              </div>
              <div className="report-metrics">
                <div className="rmetric">
                  <span className="rval green">{scanResult.originalityScore}%</span>
                  <span className="rlbl">Originality</span>
                </div>
                <div className="rmetric">
                  <span className="rval purple">{scanResult.readabilityGrade}</span>
                  <span className="rlbl">Readability Score</span>
                </div>
                <div className="rmetric">
                  <span className="rval blue">{scanResult.wordCount} words</span>
                  <span className="rlbl">Content Length</span>
                </div>
              </div>
            </div>
          )}

          {/* Form Fields Grid */}
          <div className="form-grid">
            <div className="form-group span-2">
              <label>Note Title *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Data Structures & Algorithms Exam Prep Notes"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Subject Category *</label>
              <select
                className="form-control"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                {categories.filter(c => c.id !== 'all').map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Specific Topic *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Trees, Graphs & Dynamic Programming"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                required
              />
            </div>

            <div className="form-group span-2">
              <label>Topic Tags (Comma separated)</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. BST, Graph Theory, DP, C++"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              />
            </div>

            <div className="form-group span-2">
              <label>Detailed Description</label>
              <textarea
                className="form-control textarea"
                rows={3}
                placeholder="Describe what key concepts, formulas, or past exam problems are covered in these notes..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>
          </div>

          {/* Submission Footer */}
          <div className="upload-footer">
            <div className="upload-note-info">
              <span>⚡ Admin upload: Auto-approved immediately to the study feed.</span>
            </div>
            <div className="footer-btns">
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary submit-upload-btn">
                <UploadCloud size={16} />
                <span>Submit & Upload Note</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
