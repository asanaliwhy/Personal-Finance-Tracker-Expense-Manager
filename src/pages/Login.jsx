import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(email, password);
                navigate('/');
            } else {
                await register(username, email, password);
                setIsLogin(true);
                alert('Registered!');
            }
        } catch (e) {
            alert('Error');
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100%' }}>
            <div className="card" style={{ width: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--accent)' }}>FinTrack</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {!isLogin && <input className="input" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />}
                    <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                    <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
                    <button className="btn btn-primary" style={{ justifyContent: 'center' }}>{isLogin ? 'Login' : 'Register'}</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1rem', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Create account' : 'Back to Login'}
                </p>
            </div>
        </div>
    );
};

export default Login;
