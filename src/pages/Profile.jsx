import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        navigate('/');
        return null; // Or a loading spinner
    }

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div style={{ padding: '40px 80px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '32px', fontWeight: '700' }}>My Dashboard</h1>
                    <p style={{ color: '#465b52' }}>Welcome back, {user.name}!</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="btn normal"
                    style={{ backgroundColor: '#ff4d4d', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Logout
                </button>
            </div>

            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1', minWidth: '300px', border: '1px solid #e1e1e1', padding: '30px', borderRadius: '4px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '20px' }}>Personal Information</h3>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                        <img src={user.avatar || "https://i.postimg.cc/1301D5M6/1.png"} alt="avatar" style={{ width: '80px', height: '80px', borderRadius: '50%', marginRight: '20px' }} />
                        <div>
                            <p style={{ margin: '5px 0', fontSize: '16px', fontWeight: 'bold' }}>{user.name}</p>
                            <p style={{ margin: '5px 0', color: '#465b52' }}>{user.email}</p>
                        </div>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        <p style={{ margin: '10px 0' }}><strong>Phone:</strong> {user.phone}</p>
                        <p style={{ margin: '10px 0' }}><strong>Shipping Address:</strong> {user.address}</p>
                    </div>
                </div>

                <div style={{ flex: '2', minWidth: '400px', border: '1px solid #e1e1e1', padding: '30px', borderRadius: '4px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '20px' }}>Order History</h3>
                    {user.orders && user.orders.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #e1e1e1', textAlign: 'left' }}>
                                    <th style={{ padding: '10px' }}>Order ID</th>
                                    <th style={{ padding: '10px' }}>Date</th>
                                    <th style={{ padding: '10px' }}>Status</th>
                                    <th style={{ padding: '10px' }}>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {user.orders.map((order, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '15px 10px' }}>{order.id}</td>
                                        <td style={{ padding: '15px 10px' }}>{order.date}</td>
                                        <td style={{ padding: '15px 10px', color: 'green', fontWeight: '600' }}>{order.status}</td>
                                        <td style={{ padding: '15px 10px' }}>${order.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p>No orders yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
