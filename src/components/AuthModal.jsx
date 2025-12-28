import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const { login, signup } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setName('');
        setEmail('');
        setPassword('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isLogin) {
            const result = login(email, password);
            if (result.success) {
                onClose();
            } else {
                setError(result.message);
            }
        } else {
            const userData = {
                email,
                password,
                name: name || email.split('@')[0]
            };
            const result = signup(userData);
            if (result.success) {
                onClose();
            } else {
                setError(result.message);
            }
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }}>
            <div style={{
                backgroundColor: '#fff',
                padding: '40px',
                borderRadius: '10px',
                width: '400px',
                position: 'relative',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                animation: 'fadeIn 0.3s ease-in-out'
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '20px',
                        background: 'none',
                        border: 'none',
                        fontSize: '24px',
                        cursor: 'pointer',
                        color: '#1a1a1a'
                    }}
                >
                    &times;
                </button>

                <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#088178' }}>
                    {isLogin ? 'Login' : 'Sign Up'}
                </h2>

                {error && (
                    <div style={{
                        backgroundColor: '#ffeaea',
                        color: '#ff4d4d',
                        padding: '10px',
                        borderRadius: '5px',
                        marginBottom: '15px',
                        fontSize: '14px',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{
                                padding: '15px',
                                margin: '10px 0',
                                border: '1px solid #e1e1e1',
                                borderRadius: '5px',
                                outline: 'none'
                            }}
                        />
                    )}
                    <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            padding: '15px',
                            margin: '10px 0',
                            border: '1px solid #e1e1e1',
                            borderRadius: '5px',
                            outline: 'none'
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            padding: '15px',
                            margin: '10px 0',
                            border: '1px solid #e1e1e1',
                            borderRadius: '5px',
                            outline: 'none'
                        }}
                    />

                    <button
                        type="submit"
                        className="btn normal"
                        style={{
                            marginTop: '20px',
                            backgroundColor: '#088178',
                            color: '#fff',
                            padding: '15px',
                            borderRadius: '5px',
                            border: 'none',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        onClick={toggleMode}
                        style={{ color: '#088178', fontWeight: '600', cursor: 'pointer' }}
                    >
                        {isLogin ? 'Sign Up' : 'Login'}
                    </span>
                </p>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default AuthModal;
