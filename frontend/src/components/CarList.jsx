import React, { useState } from 'react';
import { useService } from '../context/ServiceContext';

export default function CarList({ limit }) {
    const { cars, rentCar, loading, currentUser } = useService();
    const [expandedCar, setExpandedCar] = useState(null);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const getCarId = (car) => {
        // href: http://localhost:8080/car-service/cars/1
        const parts = car._links.self.href.split('/');
        return parts[parts.length - 1];
    };

    const handleRentClick = (carId) => {
        if (!startDate || !endDate) {
            alert("Please select dates!");
            return;
        }
        rentCar(carId, startDate, endDate);
        setExpandedCar(null);
        setStartDate('');
        setEndDate('');
    }

    const displayedCars = limit ? cars.slice(0, limit) : cars;

    if (cars.length === 0) {
        return <div style={{ textAlign: 'center', opacity: 0.7 }}>No cars available currently. Check back soon!</div>
    }

    return (
        <div className="car-grid">
            {displayedCars.map((car, idx) => {
                const carId = getCarId(car);
                const isExpanded = expandedCar === carId;

                return (
                    <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{
                            height: '150px',
                            background: `linear-gradient(135deg, ${idx % 2 === 0 ? '#eff6ff' : '#f8fafc'} 0%, white 100%)`,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem',
                            fontSize: '4rem',
                            border: '1px solid #f1f5f9'
                        }}>
                            🚗
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{car.make}</h3>
                                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>{car.model}</p>
                            </div>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                background: car.available ? '#dcfce7' : '#fee2e2',
                                color: car.available ? '#166534' : '#991b1b'
                            }}>
                                {car.available ? 'Available' : 'Rented'}
                            </span>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>${car.pricePerDay}</span>
                            <span style={{ color: 'var(--text-muted)' }}>/day</span>
                        </div>

                        {/* Rental Form (Expanded) */}
                        {isExpanded && (
                            <div className="animate-fade-in" style={{ marginBottom: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', fontWeight: '600' }}>Start Date</label>
                                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />

                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', marginTop: '1rem', fontWeight: '600' }}>End Date</label>
                                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                            </div>
                        )}

                        <div style={{ marginTop: 'auto' }}>
                            {isExpanded ? (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        className="btn-primary"
                                        style={{ width: '100%', background: '#0070ba', borderColor: '#0070ba' }}
                                        onClick={() => handleRentClick(carId)}
                                        disabled={loading}
                                    >
                                        <span style={{ marginRight: '0.5rem' }}>🅿️</span>
                                        {loading ? 'Processing...' : 'Pay with PayPal'}
                                    </button>
                                    <button
                                        className="btn-secondary"
                                        onClick={() => setExpandedCar(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className="btn-primary"
                                    style={{ width: '100%', opacity: car.available ? 1 : 0.5 }}
                                    disabled={!car.available || loading}
                                    onClick={() => {
                                        if (!currentUser) {
                                            alert("Please login first!");
                                            return;
                                        }
                                        setExpandedCar(carId);
                                    }}
                                >
                                    {car.available ? 'Rent Now' : 'Unavailable'}
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
