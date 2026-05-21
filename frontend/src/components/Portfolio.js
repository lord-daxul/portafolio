import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function Portfolio({ token }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch(`${API_URL}/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (err) {
      console.error('Error fetching user:', err);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="portfolio-card">
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container">
        <div className="portfolio-card">
          <p>Error al cargar el perfil</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="portfolio-card">
        <div className="avatar">{getInitials(user.full_name)}</div>
        <h2>{user.full_name}</h2>
        <p className="email">{user.email}</p>
        
        <div className="stats">
          <div className="stat">
            <div className="stat-value">5+</div>
            <div className="stat-label">Proyectos</div>
          </div>
          <div className="stat">
            <div className="stat-value">3+</div>
            <div className="stat-label">Años Exp.</div>
          </div>
          <div className="stat">
            <div className="stat-value">100%</div>
            <div className="stat-label">Clientes Sat.</div>
          </div>
        </div>

        <div style={{marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '12px'}}>
          <h3 style={{color: '#333', marginBottom: '1rem'}}>Sobre Mí</h3>
          <p style={{color: '#666', lineHeight: '1.6'}}>
            Desarrollador full-stack apasionado por crear soluciones tecnológicas 
            innovadoras. Especializado en React, Python y arquitecturas en la nube.
          </p>
        </div>

        <div style={{marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center'}}>
          <span style={{padding: '0.5rem 1rem', background: '#667eea', color: 'white', borderRadius: '20px', fontSize: '0.875rem'}}>
            React
          </span>
          <span style={{padding: '0.5rem 1rem', background: '#764ba2', color: 'white', borderRadius: '20px', fontSize: '0.875rem'}}>
            Python
          </span>
          <span style={{padding: '0.5rem 1rem', background: '#48bb78', color: 'white', borderRadius: '20px', fontSize: '0.875rem'}}>
            Docker
          </span>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
