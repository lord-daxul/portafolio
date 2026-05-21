import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/landing/Header';
import Hero from './components/landing/Hero';
import Technologies from './components/landing/Technologies';
import PortfolioSection from './components/landing/Portfolio';
import BlogSection from './components/landing/Blog';
import Contact from './components/landing/Contact';
import Footer from './components/landing/Footer';
import Dashboard from './components/dashboard/Dashboard';
import BlogPost from './components/landing/BlogPost';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userName, setUserName] = useState(localStorage.getItem('userName') || '');
  const initView = () => {
    const p = window.location.pathname;
    if (p === '/dashboard') return 'dashboard';
    if (p.startsWith('/blog/')) return 'post';
    return 'landing';
  };
  const [view, setView] = useState(initView());
  const [currentSlug, setCurrentSlug] = useState(
    window.location.pathname.startsWith('/blog/') ? window.location.pathname.replace('/blog/', '') : ''
  );

  useEffect(() => {
    document.body.className = darkMode ? '' : 'light';
  }, [darkMode]);

  const handleLogin = async (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    try {
      const res = await fetch(`${API}/me`, { headers: { Authorization: `Bearer ${newToken}` } });
      const data = await res.json();
      const name = data.full_name || data.email || 'Usuario';
      localStorage.setItem('userName', name);
      setUserName(name);
    } catch {}
    window.history.pushState({}, '', '/dashboard');
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setToken(null);
    setUserName('');
    window.history.pushState({}, '', '/');
    setView('landing');
  };

  const handleGoDashboard = () => {
    window.history.pushState({}, '', '/dashboard');
    setView('dashboard');
  };

  const handleOpenPost = (slug) => {
    window.history.pushState({}, '', `/blog/${slug}`);
    setCurrentSlug(slug);
    setView('post');
    window.scrollTo(0, 0);
  };

  const handleBackFromPost = () => {
    window.history.pushState({}, '', '/');
    setView('landing');
    setTimeout(() => {
      document.querySelector('#blog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (view === 'dashboard' && token) {
    return <Dashboard token={token} userName={userName} onLogout={handleLogout} />;
  }

  if (view === 'post') {
    return <BlogPost slug={currentSlug} onBack={handleBackFromPost} />;
  }

  return (
    <div className={darkMode ? 'bg-[#0b1020]' : 'bg-[#F8FAFC]'}>
      <Header
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        token={token}
        userName={userName}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onGoDashboard={handleGoDashboard}
      />
      <main>
        <Hero />
        <Technologies />
        <PortfolioSection />
        <BlogSection onOpenPost={handleOpenPost} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
