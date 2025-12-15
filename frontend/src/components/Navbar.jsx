import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useService } from '../context/ServiceContext';

export default function Navbar() {
    const { currentUser, users, login, logout } = useService();

    return (
        <nav className="navbar">
            <Link to="/" className="logo" style={{ cursor: 'pointer', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.8rem', color: 'var(--primary)' }}>⚡</span>
                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                    <span style={{ color: 'var(--text-main)', fontWeight: '800', letterSpacing: '-0.02em', fontSize: '1.2rem' }}>Fox</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.15em', fontWeight: '500' }}>RENTALS</span>
                </div>
            </Link>

            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Home</NavLink>
                <NavLink to="/fleet" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Fleet</NavLink>
                <NavLink to="/analytics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Analytics</NavLink>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {currentUser ? (
                    <div style={{
                        padding: '0.5rem 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        background: '#f1f5f9',
                        borderRadius: '30px',
                        border: '1px solid var(--border)'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1.2 }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Logged in</span>
                            <Link to="/history" style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                                {currentUser.name} (History)
                            </Link>
                        </div>
                        <button
                            className="btn-ghost"
                            onClick={logout}
                            style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem', height: 'auto', borderRadius: '15px' }}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Link to="/register" className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                            Register
                        </Link>
                        <select
                            style={{
                                padding: '0.6rem 2rem 0.6rem 1rem',
                                borderRadius: '8px',
                                border: '1px solid var(--border)',
                                color: 'var(--text-main)',
                                cursor: 'pointer',
                                outline: 'none',
                                width: 'auto',
                                background: 'white',
                                fontSize: '0.9rem'
                            }}
                            onChange={(e) => login(parseInt(e.target.value))}
                            value=""
                        >
                            <option value="" disabled>Login as...</option>
                            {users.map(u => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
        </nav>
    );
}
