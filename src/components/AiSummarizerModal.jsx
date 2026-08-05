import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, HelpCircle, RefreshCw, BookOpen, BrainCircuit } from 'lucide-react';

export default function AiSummarizerModal({ note, onClose }) {
  const [activeTab, setActiveTab] = useState('summary'); // 'summary', 'keypoints', 'quiz'
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);

  if (!note) return null;

  // Generate dynamic quiz questions based on note subject & topic
  const quizQuestions = [
    {
      id: 1,
      question: `What is the primary worst-case time complexity discussed in ${note.topic}?`,
      options: ['O(1) Constant', 'O(log N) Logarithmic', 'O(N) Linear', 'O(N log N) Linearithmic'],
      correct: 1
    },
    {
      id: 2,
      question: `Which fundamental principle is key to ${note.subject}?`,
      options: ['Optimal Substructure & Overlapping Subproblems', 'Greedy Selection without Backtracking', 'Random Walk Probability', 'Brute Force Iteration'],
      correct: 0
    },
    {
      id: 3,
      question: `Why is this topic (${note.topic}) critical for university exam prep?`,
      options: ['It guarantees zero memory allocation', 'It balances space vs time complexity effectively', 'It replaces hardware interrupts completely', 'It bypasses network protocol layers'],
      correct: 1
    }
  ];

  const handleSelectAnswer = (qId, optionIdx) => {
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleCheckAnswers = () => {
    let count = 0;
    quizQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) count++;
    });
    setScore(count);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container ai-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header ai-modal-header">
          <div className="title-area">
            <div className="ai-badge">
              <Sparkles size={16} />
              <span>AI Study Assistant</span>
            </div>
            <h2>Smart Note Summary & Exam Quiz</h2>
            <p className="sub-note-title">For: {note.title}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="ai-tabs">
          <button 
            className={`ai-tab ${activeTab === 'summary' ? 'active' : ''}`}
            onClick={() => setActiveTab('summary')}
          >
            <BookOpen size={16} />
            <span>Key Takeaways</span>
          </button>

          <button 
            className={`ai-tab ${activeTab === 'keypoints' ? 'active' : ''}`}
            onClick={() => setActiveTab('keypoints')}
          >
            <BrainCircuit size={16} />
            <span>Core Definitions</span>
          </button>

          <button 
            className={`ai-tab ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            <HelpCircle size={16} />
            <span>Self-Assessment Quiz</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="ai-modal-body">
          {activeTab === 'summary' && (
            <div className="ai-summary-content">
              <div className="summary-section">
                <h4>📌 Executive Summary</h4>
                <p>
                  This study document offers an in-depth breakdown of <strong>{note.topic}</strong> under the course <strong>{note.subject}</strong>. 
                  It condenses lecture topics into structured reference material ideal for fast revision.
                </p>
              </div>

              <div className="summary-bullets">
                <h4>💡 4 Key Takeaways to Remember:</h4>
                <ul>
                  <li>
                    <strong>Fundamental Architecture:</strong> Master the core node structure, balance factors, and time complexity bounds before attempting code implementation.
                  </li>
                  <li>
                    <strong>Algorithm Execution Flow:</strong> Pay special attention to edge cases like empty inputs, boundary constraints, and recursion stack overflow.
                  </li>
                  <li>
                    <strong>Exam High-Frequency Questions:</strong> Frequently tested topics include step-by-step trace tables, mathematical proofs, and trade-off comparison.
                  </li>
                  <li>
                    <strong>Practical Code Snippets:</strong> Understand how C++/Python data structures manage memory references under the hood.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'keypoints' && (
            <div className="ai-keypoints-content">
              <h4>🧠 Must-Know Technical Terms</h4>
              <div className="keypoints-grid">
                <div className="keypoint-card">
                  <span className="keypoint-term">Time & Space Complexity</span>
                  <span className="keypoint-def">Mathematical measure of resource growth as input size N scales to infinity.</span>
                </div>

                <div className="keypoint-card">
                  <span className="keypoint-term">Optimal Substructure</span>
                  <span className="keypoint-def">Property where an optimal solution can be constructed from optimal solutions of subproblems.</span>
                </div>

                <div className="keypoint-card">
                  <span className="keypoint-term">In-Place Algorithm</span>
                  <span className="keypoint-def">An algorithm that transforms input without using auxiliary data structures beyond O(1) extra space.</span>
                </div>

                <div className="keypoint-card">
                  <span className="keypoint-term">Academics Exam Pro-Tip</span>
                  <span className="keypoint-def">Always state base cases explicitly in recursive definitions to earn full partial credit.</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="ai-quiz-content">
              <h4>🎯 Practice Exam Quiz (3 Questions)</h4>
              
              <div className="quiz-list">
                {quizQuestions.map((q, idx) => (
                  <div key={q.id} className="quiz-item">
                    <p className="quiz-question">{idx + 1}. {q.question}</p>
                    <div className="quiz-options">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selectedAnswers[q.id] === optIdx;
                        const isCorrect = score !== null && optIdx === q.correct;
                        const isWrong = score !== null && isSelected && optIdx !== q.correct;

                        return (
                          <button
                            key={optIdx}
                            className={`quiz-option ${isSelected ? 'selected' : ''} ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                            onClick={() => score === null && handleSelectAnswer(q.id, optIdx)}
                          >
                            <span className="opt-letter">{String.fromCharCode(65 + optIdx)}.</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quiz Results Footer */}
              <div className="quiz-footer">
                {score === null ? (
                  <button 
                    className="btn btn-primary check-quiz-btn"
                    disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                    onClick={handleCheckAnswers}
                  >
                    Submit Answers & Get Score
                  </button>
                ) : (
                  <div className="score-result-box">
                    <span className="score-text">
                      Your Score: <strong>{score} / {quizQuestions.length}</strong> ({Math.round((score/quizQuestions.length)*100)}%)
                    </span>
                    <button className="btn btn-outline reset-quiz-btn" onClick={() => { setSelectedAnswers({}); setScore(null); }}>
                      <RefreshCw size={14} />
                      <span>Retake Quiz</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
