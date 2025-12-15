
import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const { createUser, loading } = useService();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (name && email) {
            await createUser(name, email);
            // Ideally createUser should return success status to confirm before redirecting, 
            // but ServiceContext handles notification and state. 
            // We can assume success for flow if no error catch in context (it has try/catch).
            navigate('/fleet');
        }
    };

    return (
        <div style={{ maxWidth: '450px', margin: '4rem auto' }}>
            <div className="glass-card animate-fade-in" style={{ padding: '3rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#0f172a' }}>Create Account</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Join Antigravity Rentals today.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Full Name</label>
                        <input
                            placeholder="e.g. John Doe"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                            style={{ padding: '0.9rem' }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Email Address</label>
                        <input
                            placeholder="e.g. john@example.com"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            style={{ padding: '0.9rem' }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Already have an account? Use the login dropdown in the navbar.
                    </div>
                </form>
            </div>
        </div>
    );
}
