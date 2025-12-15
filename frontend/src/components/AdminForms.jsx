import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';

export default function UserForm() {
    const { createUser, createCar, loading } = useService();
    const [activeTab, setActiveTab] = useState('user');

    // User State
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // Car State
    const [carMake, setCarMake] = useState('');
    const [carModel, setCarModel] = useState('');
    const [price, setPrice] = useState('');

    const handleUserSubmit = (e) => {
        e.preventDefault();
        if (name && email) createUser(name, email);
    };

    const handleCarSubmit = (e) => {
        e.preventDefault();
        if (carMake && carModel) createCar({
            make: carMake,
            model: carModel,
            pricePerDay: parseFloat(price),
            available: true
        });
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ display: 'flex', padding: '0.5rem', borderRadius: '50px', marginBottom: '2rem' }}>
                <button
                    className={activeTab === 'user' ? 'btn-primary' : 'btn-ghost'}
                    style={{ flex: 1, borderRadius: '40px', background: activeTab !== 'user' ? 'transparent' : undefined }}
                    onClick={() => setActiveTab('user')}
                >
                    Add User
                </button>
                <button
                    className={activeTab === 'car' ? 'btn-primary' : 'btn-ghost'}
                    style={{ flex: 1, borderRadius: '40px', background: activeTab !== 'car' ? 'transparent' : undefined }}
                    onClick={() => setActiveTab('car')}
                >
                    Add Car
                </button>
            </div>

            <div className="glass-card animate-fade-in">
                {activeTab === 'user' ? (
                    <form onSubmit={handleUserSubmit}>
                        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.8rem' }}>New Customer</h3>
                            <p>Register a new client to the platform.</p>
                        </div>
                        <input
                            placeholder="Full Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                        <input
                            placeholder="Email Address"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                            {loading ? 'Creating...' : 'Create User'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleCarSubmit}>
                        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.8rem' }}>New Vehicle</h3>
                            <p>Expand your premium fleet.</p>
                        </div>
                        <input
                            placeholder="Make (e.g. Tesla)"
                            value={carMake}
                            onChange={e => setCarMake(e.target.value)}
                        />
                        <input
                            placeholder="Model (e.g. Model 3)"
                            value={carModel}
                            onChange={e => setCarModel(e.target.value)}
                        />
                        <input
                            placeholder="Price Per Day ($)"
                            type="number"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                        />
                        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                            {loading ? 'Adding...' : 'Add to Fleet'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
