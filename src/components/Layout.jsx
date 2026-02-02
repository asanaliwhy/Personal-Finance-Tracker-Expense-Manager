import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Receipt, PiggyBank, LogOut } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <div className="sidebar">
                <h2 style={{ color: 'var(--accent)', marginBottom: '2rem' }}>FinTrack</h2>
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Welcome,</div>
                    <div style={{ fontWeight: 'bold' }}>{user?.username}</div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <NavLink to="/" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={({ isActive }) => !isActive ? { background: 'transparent' } : {}}>
                        <LayoutDashboard size={20} /> Dashboard
                    </NavLink>
                    <NavLink to="/transactions" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={({ isActive }) => !isActive ? { background: 'transparent' } : {}}>
                        <Receipt size={20} /> Transactions
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="btn" style={{ background: 'transparent', color: 'var(--danger)', width: '100%' }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </div>
            <div className="main-content">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
