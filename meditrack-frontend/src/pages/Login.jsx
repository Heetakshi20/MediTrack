import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                <h2 style={styles.title}>Welcome Back</h2>
                <p style={styles.subtitle}>Login to MediTrack</p>
                
                {error && <div style={styles.errorBanner}>{error}</div>}
                
                <form onSubmit={handleLogin} style={styles.form}>
                    <input 
                        type="email" placeholder="Email Address" required 
                        value={email} onChange={(e) => setEmail(e.target.value)} 
                        style={styles.input}
                    />
                    <input 
                        type="password" placeholder="Password" required 
                        value={password} onChange={(e) => setPassword(e.target.value)} 
                        style={styles.input}
                    />
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                <p style={styles.footerText}>
                    Don't have an account? <Link to="/register" style={styles.link}>Register here</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    pageContainer: { minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f7f6' },
    card: { background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px' },
    title: { margin: '0 0 5px 0', color: '#333', textAlign: 'center' },
    subtitle: { margin: '0 0 20px 0', color: '#777', textAlign: 'center', fontSize: '14px' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', outline: 'none' },
    button: { padding: '12px', borderRadius: '6px', border: 'none', background: '#0056b3', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' },
    errorBanner: { background: '#ffe6e6', color: '#d9534f', padding: '10px', borderRadius: '6px', marginBottom: '15px', textAlign: 'center', fontSize: '14px' },
    footerText: { marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#555' },
    link: { color: '#0056b3', textDecoration: 'none', fontWeight: 'bold' }
};

export default Login;