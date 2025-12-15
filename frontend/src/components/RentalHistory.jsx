
import React from 'react';
import { useService } from '../context/ServiceContext';

export default function RentalHistory() {
    const { rentals, cars, loading } = useService();

    const getCarDetails = (carId) => {
        // CarId might be just ID string, or we need to match it.
        // Assuming cars list is loaded.
        // The carId in rental might be a URL or ID. 
        // We'll try to find loose match.
        // car.id usually isn't in generic response unless exposed. 
        // We rely on HAL links... let's check CarList logic. `car._links.self.href`

        // Simpler approach: If we can't easily match ID, we just show "Car #{id}"
        // But let's try.
        const found = cars.find(c => {
            const parts = c._links?.self?.href.split('/');
            const id = parts ? parts[parts.length - 1] : null;
            return id === String(carId);
        });
        return found ? `${found.make} ${found.model}` : `Car #${carId}`;
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading history...</div>;

    if (!rentals || rentals.length === 0) {
        return (
            <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h3>No rental history found.</h3>
                <p style={{ color: 'var(--text-muted)' }}>You haven't rented any cars yet.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="section-title">
                <h2>Rental History</h2>
                <p>Track your past journeys and payments.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {rentals.map((rental, idx) => (
                    <div key={idx} className="glass-card" style={{
                        padding: '1.5rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderLeft: `4px solid ${rental.status === 'CONFIRMED' ? '#22c55e' : '#f59e0b'}`
                    }}>
                        <div>
                            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                                {getCarDetails(rental.carId)}
                            </h4>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                {new Date(rental.startDate).toLocaleDateString()} — {new Date(rental.endDate).toLocaleDateString()}
                            </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{
                                fontWeight: 'bold',
                                color: rental.status === 'CONFIRMED' ? '#166534' : '#b45309',
                                background: rental.status === 'CONFIRMED' ? '#dcfce7' : '#fef3c7',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                display: 'inline-block',
                                marginBottom: '0.5rem'
                            }}>
                                {rental.status}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {rental.status === 'CONFIRMED' ? 'Paid with PayPal' : 'Processing...'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
