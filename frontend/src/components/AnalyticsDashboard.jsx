
import React, { useEffect, useState } from 'react';
import { useService } from '../context/ServiceContext';

export default function AnalyticsDashboard() {
    const { getAnalytics } = useService();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const res = await getAnalytics();
            setData(res);
            setLoading(false);
        };
        loadData();
    }, [getAnalytics]);

    if (loading) {
        return (
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <div className="animate-fade-in">Loading analytics...</div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h3>Unavailable</h3>
                <p>Could not load analytics data.</p>
            </div>
        );
    }

    const { occupancy, revenue, stats } = data;

    return (
        <div className="animate-fade-in">
            <div className="section-title">
                <h2>Real-Time Analytics</h2>
                <p>Platform performance overview.</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
            }}>
                {/* Revenue Card */}
                <div className="glass-card" style={{ borderLeft: '4px solid #10b981' }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Revenue</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>
                        ${revenue.totalRevenue.toLocaleString()}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Across {revenue.totalRentals} rentals
                    </div>
                </div>

                {/* Occupancy Card */}
                <div className="glass-card" style={{ borderLeft: '4px solid #3b82f6' }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Fleet Occupancy</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>
                        {(occupancy.occupancyRate * 100).toFixed(0)}%
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {occupancy.rentedCars} / {occupancy.totalCars} cars rented
                    </div>
                </div>

                {/* Stats Card */}
                <div className="glass-card" style={{ borderLeft: '4px solid #f59e0b' }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Avg. Duration</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800' }}>
                        {stats.averageDurationDays.toFixed(1)} <span style={{ fontSize: '1rem' }}>days</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Most popular: Car #{stats.mostPopularCarId || 'N/A'}
                    </div>
                </div>
            </div>

            <div className="glass-panel">
                <h3 style={{ marginBottom: '1rem' }}>Insights</h3>
                <p>
                    The platform is performing well with a <strong>{(occupancy.occupancyRate * 100).toFixed(0)}%</strong> utilization rate.
                    Generating an average of <strong>${revenue.totalRentals > 0 ? (revenue.totalRevenue / revenue.totalRentals).toFixed(2) : 0}</strong> per rental.
                </p>
            </div>
        </div>
    );
}
