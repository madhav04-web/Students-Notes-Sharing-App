import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Download, 
  FileText,
  PenTool
} from 'lucide-react';

export const getAuthorHandwritingStyle = (uploader) => {
  const authorId = String(uploader?.id || uploader?.name || '');
  const authorName = String(uploader?.name || '');
  
  if (authorId.includes('vk') || authorName.includes('Venu Madhav')) {
    return {
      fontFamily: "'Caveat', cursive",
      fontWeight: '700',
      color: '#1e1b4b', // Dark Navy Blue Ink
      fontSize: '1.25rem',
      lineHeight: '1.65',
      letterSpacing: '0.4px',
      paperBg: '#f8fafc',
      styleName: 'Prof. Venu Madhav (Faculty Navy Blue Ink)'
    };
  }
  if (authorId.includes('usr-1') || authorName.includes('Aarav')) {
    return {
      fontFamily: "'Kalam', cursive",
      fontWeight: '700',
      color: '#064e3b', // Dark Forest Green Ink
      fontSize: '1.15rem',
      lineHeight: '1.7',
      letterSpacing: '0.2px',
      paperBg: '#f0fdf4',
      styleName: 'Aarav Sharma (Emerald Gel Pen)'
    };
  }
  if (authorId.includes('usr-2') || authorName.includes('Ananya')) {
    return {
      fontFamily: "'Architects Daughter', cursive",
      fontWeight: '400',
      color: '#3b0764', // Deep Royal Purple Ink
      fontSize: '1.08rem',
      lineHeight: '1.8',
      letterSpacing: '0.3px',
      paperBg: '#faf5ff',
      styleName: 'Ananya Roy (Royal Purple Fountain Pen)'
    };
  }
  if (authorId.includes('usr-3') || authorName.includes('Rohan')) {
    return {
      fontFamily: "'Caveat', cursive",
      fontWeight: '600',
      color: '#78350f', // Dark Sepia Brown Ink
      fontSize: '1.22rem',
      lineHeight: '1.6',
      letterSpacing: '0.3px',
      paperBg: '#fffbe finished',
      styleName: 'Rohan Mehta (Sepia Brown Ballpoint)'
    };
  }
  if (authorId.includes('usr-4') || authorName.includes('Priya')) {
    return {
      fontFamily: "'Kalam', cursive",
      fontWeight: '400',
      color: '#831843', // Deep Magenta Burgundy Ink
      fontSize: '1.12rem',
      lineHeight: '1.75',
      letterSpacing: '0.2px',
      paperBg: '#fdf2f8',
      styleName: 'Priya Patel (Burgundy Fine Ink)'
    };
  }
  
  // Default / Siddharth Verma
  return {
    fontFamily: "'Architects Daughter', cursive",
    fontWeight: '400',
    color: '#0f172a', // Classic Dark Graphite Ink
    fontSize: '1.08rem',
    lineHeight: '1.7',
    letterSpacing: '0.2px',
    paperBg: '#fffdfa',
    styleName: 'Siddharth Verma (Graphite Pencil Notes)'
  };
};

export default function PdfViewer({ note }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const totalPages = note.pageCount || 24;

  const pagesArray = note.fullTextPages || Array(totalPages).fill(note.contentPreview || note.description);
  const currentPageText = pagesArray[currentPage - 1] || pagesArray[0];

  const authorStyle = getAuthorHandwritingStyle(note.uploadedBy);

  const handleZoom = (direction) => {
    if (direction === 'in' && zoomLevel < 180) setZoomLevel(prev => prev + 15);
    if (direction === 'out' && zoomLevel > 70) setZoomLevel(prev => prev - 15);
  };

  // Download / Print as a REAL Multi-Page PDF file with author's unique handwriting style!
  const handleDownloadPdf = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to generate the full multi-page PDF download.');
      return;
    }

    const pagesHtml = pagesArray.map((pageText, idx) => `
      <div class="pdf-page">
        <div class="header-banner">
          <span>STUDYCLOUD OFFICIAL LECTURE SERIES</span>
          <span>PAGE ${idx + 1} OF ${pagesArray.length}</span>
        </div>
        <h2 class="title">${note.title}</h2>
        <div class="meta">Subject: ${note.subject} | Topic: ${note.topic} | Author: ${note.uploadedBy.name}</div>
        <div class="author-badge">✍️ Author Handwriting Script: ${authorStyle.styleName}</div>
        <hr/>
        <div class="handwritten-body">${pageText.replace(/\n/g, '<br/>')}</div>
        <div class="footer-banner">Verified Study Material • Shared under Academic Open License</div>
      </div>
      ${idx < pagesArray.length - 1 ? '<div class="page-break"></div>' : ''}
    `).join('');

    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${note.title} - Full Notes.pdf</title>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
          <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Kalam:wght@400;700&family=Architects+Daughter&display=swap" rel="stylesheet">
          <style>
            @page { size: A4; margin: 15mm; }
            body { 
              font-family: ${authorStyle.fontFamily}; 
              background: #fff; 
              color: ${authorStyle.color}; 
              margin: 0; 
              padding: 20px;
              font-size: ${authorStyle.fontSize};
              line-height: ${authorStyle.lineHeight};
            }
            .pdf-page {
              padding: 28px;
              border: 1px solid #cbd5e1;
              border-radius: 8px;
              margin-bottom: 20px;
              background: ${authorStyle.paperBg || '#fffdfa'};
              box-shadow: 0 4px 12px rgba(0,0,0,0.04);
            }
            .header-banner {
              display: flex;
              justify-content: space-between;
              font-family: sans-serif;
              font-size: 11px;
              font-weight: bold;
              color: #6366f1;
              border-bottom: 2px solid #6366f1;
              padding-bottom: 6px;
              margin-bottom: 12px;
            }
            .title {
              font-size: 24px;
              font-weight: 700;
              color: #0f172a;
              margin: 0 0 6px 0;
              font-family: sans-serif;
            }
            .meta {
              font-family: sans-serif;
              font-size: 12px;
              color: #64748b;
              margin-bottom: 4px;
            }
            .author-badge {
              font-family: sans-serif;
              font-size: 11px;
              color: #475569;
              font-weight: 600;
              margin-bottom: 12px;
            }
            .handwritten-body {
              font-family: ${authorStyle.fontFamily};
              font-weight: ${authorStyle.fontWeight};
              font-size: ${authorStyle.fontSize};
              color: ${authorStyle.color};
              letter-spacing: ${authorStyle.letterSpacing};
            }
            .footer-banner {
              font-family: sans-serif;
              font-size: 10px;
              color: #94a3b8;
              text-align: center;
              border-top: 1px solid #e2e8f0;
              margin-top: 24px;
              padding-top: 8px;
            }
            .page-break {
              page-break-after: always;
              break-after: page;
            }
          </style>
        </head>
        <body>
          ${pagesHtml}
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(fullHtml);
    printWindow.document.close();
  };

  return (
    <div className="pdf-viewer-container">
      {/* PDF Toolbar */}
      <div className="pdf-toolbar">
        <div className="toolbar-left">
          <FileText size={18} className="pdf-file-icon" />
          <span className="pdf-filename">{note.title}.pdf</span>
          <span className="pdf-filesize">({note.fileSize} • 24 Pages)</span>
        </div>

        <div className="toolbar-center">
          <button 
            className="pdf-tool-btn" 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="page-indicator">
            Page {currentPage} of {totalPages}
          </span>
          <button 
            className="pdf-tool-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="toolbar-right">
          <button className="pdf-tool-btn" onClick={() => handleZoom('out')} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <span className="zoom-indicator">{zoomLevel}%</span>
          <button className="pdf-tool-btn" onClick={() => handleZoom('in')} title="Zoom In">
            <ZoomIn size={16} />
          </button>

          <div className="toolbar-divider"></div>

          <button className="pdf-tool-btn primary-download" onClick={handleDownloadPdf} title="Download All 24 Pages as Multi-Page PDF">
            <Download size={16} />
            <span>Download PDF (All 24 Pages)</span>
          </button>
        </div>
      </div>

      {/* PDF Document Canvas Render */}
      <div className="pdf-document-viewport">
        <div 
          className="pdf-page-paper human-writing-canvas"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
        >
          {/* Header watermark & Handwriting Author Tag */}
          <div className="paper-header">
            <span className="paper-university">STUDYCLOUD ACADEMIC LECTURE SERIES</span>
            <span className="handwritten-author-tag">
              <PenTool size={12} />
              <span>{authorStyle.styleName}</span>
            </span>
            <span className="paper-page-num">PAGE {currentPage} / {totalPages}</span>
          </div>

          {/* Document Content */}
          <div className="paper-content">
            <h2 className="doc-title">{note.title}</h2>
            <div className="doc-meta-info">
              <span><strong>Subject:</strong> {note.subject}</span>
              <span>•</span>
              <span><strong>Topic:</strong> {note.topic}</span>
              <span>•</span>
              <span><strong>Contributor:</strong> {note.uploadedBy.name}</span>
            </div>
            
            <hr className="doc-divider" />

            <div className="doc-body">
              <div className="doc-section">
                <div className="handwritten-notebook-paper" style={{ background: authorStyle.paperBg || '#fffdfa' }}>
                  <pre 
                    className="handwritten-text-content"
                    style={{
                      fontFamily: authorStyle.fontFamily,
                      fontWeight: authorStyle.fontWeight,
                      color: authorStyle.color,
                      fontSize: authorStyle.fontSize,
                      lineHeight: authorStyle.lineHeight,
                      letterSpacing: authorStyle.letterSpacing
                    }}
                  >
                    {currentPageText}
                  </pre>
                </div>
              </div>
            </div>

            {/* Footer watermark */}
            <div className="paper-footer">
              <span>Verified Study Resource • 24 Page Complete Academic Edition</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
