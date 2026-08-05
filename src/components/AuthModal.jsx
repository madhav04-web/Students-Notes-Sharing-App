import React from 'react';
import { useAuth } from '../context/AuthContext';
import { X, UserCheck, ShieldCheck } from 'lucide-react';

export default function AuthModal() {
  const { users, currentUser, loginAs, isAuthModalOpen, setIsAuthModalOpen } = useAuth();

  if (!isAuthModalOpen) return null;

  return (
    <div className="modal-backdrop" onClick={() => setIsAuthModalOpen(false)}>
      <div className="modal-container auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Select Demo Account Profile</h2>
          <button className="modal-close-btn" onClick={() => setIsAuthModalOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="auth-profiles-list">
          {users.map((user) => {
            const isSelected = currentUser.id === user.id;
            return (
              <div 
                key={user.id} 
                className={`profile-card ${isSelected ? 'selected' : ''}`}
                onClick={() => loginAs(user.id)}
              >
                <img src={user.avatar} alt={user.name} className="profile-card-avatar" />
                <div className="profile-card-info">
                  <div className="name-row">
                    <span className="profile-card-name">{user.name}</span>
                    <span className={`role-badge ${user.role}`}>
                      {user.role === 'admin' ? 'Faculty Admin' : 'Student'}
                    </span>
                  </div>
                  <span className="profile-card-college">{user.college}</span>
                  <span className="profile-card-email">{user.email}</span>
                </div>
                {isSelected && (
                  <div className="active-check">
                    <UserCheck size={20} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="auth-modal-footer">
          <p>ℹ Switch role to test student note sharing or faculty moderation capabilities.</p>
        </div>
      </div>
    </div>
  );
}
