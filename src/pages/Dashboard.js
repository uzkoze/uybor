import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

function Dashboard() {
  const user = auth.currentUser;

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F5F0E8',
      fontFamily: 'sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px'
    }}>
      <h1 style={{ fontFamily: 'Georgia', fontSize: '48px', color: '#0D0D0D' }}>
        UY<span style={{ color: '#C9A84C' }}>BOR</span>
      </h1>
      <p style={{ color: '#8A8070', fontSize: '16px' }}>
        Xush kelibsiz, {user?.displayName || user?.email}!
      </p>
      <p style={{ color: '#C9A84C', fontSize: '14px', fontWeight: '600' }}>
        Dashboard tez orada...
      </p>
      <button
        onClick={handleLogout}
        style={{
          marginTop: '24px',
          padding: '10px 24px',
          background: '#0D0D0D',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600',
          letterSpacing: '1px'
        }}
      >
        Chiqish
      </button>
    </div>
  );
}

export default Dashboard;
