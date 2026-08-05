import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  LogIn, 
  UserPlus, 
  Sparkles, 
  ShieldCheck, 
  Mail, 
  Lock, 
  User, 
  GraduationCap, 
  CheckCircle,
  Eye,
  EyeOff
} from 'lucide-react';

export default function LoginPage() {
  const { loginWithEmail, registerUser } = useAuth();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput.trim()) {
      setErrorMsg('Please enter both Email Address and Password.');
      return;
    }

    const success = loginWithEmail(emailInput.trim(), passwordInput.trim());
    if (!success) {
      setErrorMsg('Invalid email or password. Please check your credentials or register a new account.');
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim() || !passwordInput.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const regEmail = emailInput.trim();
    const newUser = registerUser({
      name: nameInput.trim(),
      email: regEmail,
      password: passwordInput.trim()
    });

    if (!newUser) {
      setErrorMsg('Error creating account. Please try again.');
      return;
    }

    // Reset inputs so user types email & password freshly on Log In page
    setErrorMsg('');
    setSuccessMsg('✓ Account created successfully! Please enter your email and password below to log in.');
    setEmailInput('');
    setPasswordInput('');
    setNameInput('');
    setShowPassword(false);
    setIsRegisterMode(false);
  };

  return (
    <div className="login-landing-page">
      <div className="login-card-container">
        {/* Left Side Brand Info */}
        <div className="login-brand-side">
          <div className="brand-header">
            <div className="brand-logo-icon">
              <BookOpen size={28} />
            </div>
            <div>
              <h1 className="brand-title">StudyCloud</h1>
              <p className="brand-tagline">Academic Notes & Knowledge Base</p>
            </div>
          </div>

          <div className="brand-features">
            <div className="feature-item">
              <Sparkles className="f-icon" />
              <div>
                <h4>Centralized Study Repository</h4>
                <p>Access high-quality lecture notes & exam prep materials for all subjects.</p>
              </div>
            </div>

            <div className="feature-item">
              <ShieldCheck className="f-icon" />
              <div>
                <h4>Faculty Verified Content</h4>
                <p>Notes are pre-screened and approved by university faculty moderators.</p>
              </div>
            </div>

            <div className="feature-item">
              <GraduationCap className="f-icon" />
              <div>
                <h4>AI Study Assistant</h4>
                <p>Instant note summaries, key term breakdowns, and practice exam quizzes.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="login-form-side">
          <div className="form-mode-tabs">
            <button 
              className={`mode-tab ${!isRegisterMode ? 'active' : ''}`}
              onClick={() => { 
                setIsRegisterMode(false); 
                setErrorMsg(''); 
                setSuccessMsg(''); 
                setEmailInput(''); 
                setPasswordInput(''); 
              }}
            >
              <LogIn size={16} />
              <span>Log In</span>
            </button>

            <button 
              className={`mode-tab ${isRegisterMode ? 'active' : ''}`}
              onClick={() => { 
                setIsRegisterMode(true); 
                setErrorMsg(''); 
                setSuccessMsg(''); 
                setEmailInput(''); 
                setPasswordInput(''); 
              }}
            >
              <UserPlus size={16} />
              <span>Register Account</span>
            </button>
          </div>

          {successMsg && (
            <div className="auth-success-alert">
              <CheckCircle size={16} />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="auth-error-alert">
              <span>{errorMsg}</span>
            </div>
          )}

          {!isRegisterMode ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="auth-form">
              <h2 className="form-heading">Welcome Back!</h2>
              <p className="form-subheading">Log in to access study notes and bookmarks.</p>

              <div className="input-group">
                <label>Email Address</label>
                <div className="input-field-wrapper">
                  <Mail size={18} className="field-icon" />
                  <input
                    type="email"
                    className="auth-input"
                    placeholder="Enter your email address..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="input-field-wrapper">
                  <Lock size={18} className="field-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="auth-input"
                    placeholder="Enter password..."
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                  />
                  <button 
                    type="button" 
                    className="toggle-password-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary auth-submit-btn">
                <LogIn size={18} />
                <span>Log In to StudyCloud</span>
              </button>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegisterSubmit} className="auth-form">
              <h2 className="form-heading">Create Account</h2>
              <p className="form-subheading">Join the platform to share and discover study notes.</p>

              <div className="input-group">
                <label>Full Name *</label>
                <div className="input-field-wrapper">
                  <User size={18} className="field-icon" />
                  <input
                    type="text"
                    className="auth-input"
                    placeholder="Enter your full name..."
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Email Address *</label>
                <div className="input-field-wrapper">
                  <Mail size={18} className="field-icon" />
                  <input
                    type="email"
                    className="auth-input"
                    placeholder="Enter your email address..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password *</label>
                <div className="input-field-wrapper">
                  <Lock size={18} className="field-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="auth-input"
                    placeholder="Create a secure password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                  />
                  <button 
                    type="button" 
                    className="toggle-password-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary auth-submit-btn">
                <UserPlus size={18} />
                <span>Register Account</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
