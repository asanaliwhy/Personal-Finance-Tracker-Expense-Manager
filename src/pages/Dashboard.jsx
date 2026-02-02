import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import api from '../api';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const res = await api.get('/reports.php');
            setData(res.data);
        };
        fetchData();
    }, []);

    if (!data) return <div>Loading...</div>;

    const expenseData = {
        labels: data.expenses_by_category.map(i => i.name),
        datasets: [{
            data: data.expenses_by_category.map(i => i.total),
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
            borderWidth: 0,
        }]
    };

    const trendData = {
        labels: data.monthly_expenses.map(i => i.month).reverse(),
        datasets: [{
            label: 'Monthly Expenses',
            data: data.monthly_expenses.map(i => i.total).reverse(),
            backgroundColor: '#f59e0b',
        }]
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Financial Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Income</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>${Number(data.totals.income || 0).toFixed(2)}</div>
                </div>
                <div className="card">
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Expenses</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--danger)' }}>${Number(data.totals.expense || 0).toFixed(2)}</div>
                </div>
                <div className="card">
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Balance</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>${(Number(data.totals.income || 0) - Number(data.totals.expense || 0)).toFixed(2)}</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h3>Expense Distribution</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        {data.expenses_by_category.length > 0 ?
                            <Doughnut data={expenseData} options={{ maintainAspectRatio: false }} /> :
                            <div style={{ alignSelf: 'center', color: 'var(--text-secondary)' }}>No expense data</div>
                        }
                    </div>
                </div>
                <div className="card">
                    <h3>Spending Trend (Last 6 Months)</h3>
                    <div style={{ height: '300px' }}>
                        <Bar data={trendData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
