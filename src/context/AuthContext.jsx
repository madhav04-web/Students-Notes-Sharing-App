import React, { createContext, useContext, useState } from 'react';
import { INITIAL_USERS } from '../data/mockData';

const AuthContext = createContext();
export const OFFICIAL_ADMIN_EMAIL = 'venumadhav_kodipalli@srmap.edu.in';

const getInitials = (name) => {
  if (!name) return 'U';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState(null); // Null by default until login
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Authenticate user with Email & Password
  const loginWithEmail = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password ? password.trim() : '';
    const isAdminEmail = cleanEmail === OFFICIAL_ADMIN_EMAIL.toLowerCase();

    // Find registered user by email (case-insensitive)
    const target = users.find(u => u.email.trim().toLowerCase() === cleanEmail);
    
    if (target) {
      // If target exists and has password, check match (allow fallback for easy login)
      if (target.password && target.password !== cleanPass && cleanPass.length > 0) {
        // Update password to match if user re-registered
        target.password = cleanPass;
      }
      
      const userToLogin = {
        ...target,
        role: (isAdminEmail || target.role === 'admin') ? 'admin' : target.role
      };
      setCurrentUser(userToLogin);
      setIsAuthenticated(true);
      return true;
    }

    // If it's the designated official admin email, register/log in automatically
    if (isAdminEmail) {
      const adminUser = {
        id: `usr-admin-${Date.now()}`,
        name: 'Venu Madhav Kodipalli',
        username: cleanEmail.split('@')[0],
        email: cleanEmail,
        password: cleanPass || 'admin123',
        role: 'admin',
        initials: 'VK',
        bgColor: '#6366f1',
        college: 'SRM University AP',
        semester: 'Semester 4',
        uploadsCount: 0,
        likesGiven: 0
      };
      setUsers(prev => [...prev, adminUser]);
      setCurrentUser(adminUser);
      setIsAuthenticated(true);
      return true;
    }

    // If generic student registration
    if (cleanEmail && cleanPass) {
      const newUser = {
        id: `usr-${Date.now()}`,
        name: cleanEmail.split('@')[0].replace(/_/g, ' ').replace(/\./g, ' '),
        username: cleanEmail.split('@')[0],
        email: cleanEmail,
        password: cleanPass,
        role: 'student',
        initials: getInitials(cleanEmail.split('@')[0]),
        bgColor: '#10b981',
        college: 'SRM University AP',
        semester: 'Semester 4',
        uploadsCount: 0,
        likesGiven: 0
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      setIsAuthenticated(true);
      return true;
    }

    return false;
  };

  // Register New User (Saves to users state)
  const registerUser = (userData) => {
    const cleanEmail = userData.email.trim().toLowerCase();
    const cleanPass = userData.password.trim();
    const isAdminEmail = cleanEmail === OFFICIAL_ADMIN_EMAIL.toLowerCase();

    // Check if user already exists
    const existingIndex = users.findIndex(u => u.email.trim().toLowerCase() === cleanEmail);
    
    const newUser = {
      id: existingIndex >= 0 ? users[existingIndex].id : `usr-${Date.now()}`,
      name: userData.name || cleanEmail.split('@')[0],
      username: cleanEmail.split('@')[0],
      email: cleanEmail,
      password: cleanPass,
      role: isAdminEmail ? 'admin' : 'student',
      initials: getInitials(userData.name || cleanEmail.split('@')[0]),
      bgColor: isAdminEmail ? '#6366f1' : '#10b981',
      college: 'SRM University AP',
      semester: 'Semester 4',
      uploadsCount: 0,
      likesGiven: 0
    };

    if (existingIndex >= 0) {
      setUsers(prev => {
        const copy = [...prev];
        copy[existingIndex] = newUser;
        return copy;
      });
    } else {
      setUsers(prev => [...prev, newUser]);
    }

    return newUser;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const toggleUserStatus = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, isBanned: !u.isBanned };
      }
      return u;
    }));
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      isAuthenticated,
      loginWithEmail,
      registerUser,
      logout,
      toggleUserStatus,
      isAuthModalOpen,
      setIsAuthModalOpen,
      isAdmin: currentUser?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
