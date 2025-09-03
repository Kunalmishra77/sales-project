import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { D365Platform } from './components/D365Platform';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loginUser: any) => {
    // Transform the login user to match D365 user structure
    const d365User: User = {
      id: loginUser.id,
      name: loginUser.name,
      email: loginUser.email,
      role: loginUser.role === 'admin' ? 'System Administrator' : 
            loginUser.role === 'billing' ? 'Sales Professional' : 
            'Sales Professional - Read Only',
      avatar: loginUser.avatar
    };
    setUser(d365User);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <D365Platform
      user={user}
      onLogout={handleLogout}
    />
  );
}