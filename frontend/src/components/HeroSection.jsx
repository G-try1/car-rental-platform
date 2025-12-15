
import React from 'react';
// We'll trust the path is correct after the cp command
import heroCar from '../assets/hero-car.png';

export default function HeroSection({ onCtaClick }) {
    return (
        <div style={{ marginTop: '4rem', marginBottom: '6rem' }}>
            <div className="grid-cols-2" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '4rem',
                alignItems: 'center'
            }}>

                {/* Text Content */}
                <div className="animate-fade-in">
                    <div style={{
                        display: 'inline-block',
                        padding: '0.4rem 0.8rem',
                        background: '#eff6ff', // blue-50
                        borderRadius: '20px',
                        color: 'var(--primary)',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        marginBottom: '1.5rem',
                        border: '1px solid #dbeafe'
                    }}>
                        Premium Car Rental Service
                    </div>

                    <h1 style={{ color: '#0f172a' }}>
                        Elevate Your Drive. <br />
                        <span style={{ color: 'var(--primary)' }}>Experience Luxury.</span>
                    </h1>

                    <p style={{ fontSize: '1.15rem', color: '#475569', marginBottom: '2.5rem', maxWidth: '500px' }}>
                        Choose from our exclusive fleet of high-end electric and sports vehicles.
                        Transparent pricing, seamless booking, and 24/7 support.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn-primary" onClick={onCtaClick}>
                            Browse Fleet
                        </button>
                        <button className="btn-secondary">
                            How it Works
                        </button>
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', gap: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '0.2rem' }}>50+</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Vehicles</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '0.2rem' }}>24/7</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Support</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '0.2rem' }}>100%</h3>
                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Satisfaction</p>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="animate-fade-in" style={{ animationDelay: '0.2s', position: 'relative' }}>
                    <img
                        src={heroCar}
                        alt="Luxury Car"
                        style={{
                            width: '100%',
                            borderRadius: '12px',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                            transform: 'perspective(1000px) rotateY(-5deg)',
                            transition: 'transform 0.3s ease'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'perspective(1000px) rotateY(-5deg)'}
                    />
                </div>
            </div>
        </div>
    );
}
