import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer style={{
            marginTop: 'auto',
            padding: '4rem 0 2rem',
            borderTop: '1px solid var(--border)',
            background: '#ffffff'
        }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                <div style={{ gridColumn: 'span 2' }}>
                    <div className="logo" style={{ marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0f172a' }}>
                        <span style={{ color: 'var(--primary)' }}>⚡</span> Antigravity Rentals
                    </div>
                    <p style={{ maxWidth: '300px', fontSize: '0.9rem' }}>
                        Premium vehicle rentals for the modern professional.
                        Reliable, efficient, and luxurious.
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', color: '#0f172a' }}>Company</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>About Us</a>
                        <Link to="/admin" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Admin Portal</Link>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Careers</a>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Press</a>
                    </div>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', color: '#0f172a' }}>Resources</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Fleet Guide</a>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Support Center</a>
                        <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Terms of Service</a>
                    </div>
                </div>
            </div>

            <div className="container" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                &copy; {new Date().getFullYear()} Antigravity Rentals. All rights reserved.
            </div>
        </footer>
    );
}
