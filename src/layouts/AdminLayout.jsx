import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

const AdminLayout = () => {
    const { admin, logoutAdmin } = useAdmin();
    const navigate = useNavigate();
    const location = useLocation();

    if (!admin) {
        // If not logged in, redirect will be handled by the route or component logic, 
        // but for safety in layout:
        // navigate('/admin/login'); 
        // Returning null usually causes flicker, best to handle protection in Route wrapper or Login page
    }

    const handleLogout = () => {
        logoutAdmin();
        navigate('/admin/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f4f4' }}>
            {/* Sidebar */}
            <div style={{
                width: '250px',
                backgroundColor: '#041e42',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                padding: '20px',
                position: 'fixed',
                height: '100%'
            }}>
                <h3 style={{ marginBottom: '40px', textAlign: 'center', color: '#fff' }}>Admin Panel</h3>

                <nav style={{ flex: 1 }}>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '15px' }}>
                            <Link
                                to="/admin/dashboard"
                                style={{
                                    color: isActive('/admin/dashboard') ? '#088178' : '#fff',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    display: 'block',
                                    padding: '10px',
                                    backgroundColor: isActive('/admin/dashboard') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    borderRadius: '5px'
                                }}
                            >
                                <i className="fas fa-tachometer-alt" style={{ marginRight: '10px', width: '20px' }}></i> Dashboard
                            </Link>
                        </li>
                        <li style={{ marginBottom: '15px' }}>
                            <Link
                                to="/admin/products"
                                style={{
                                    color: isActive('/admin/products') ? '#088178' : '#fff',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    display: 'block',
                                    padding: '10px',
                                    backgroundColor: isActive('/admin/products') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    borderRadius: '5px'
                                }}
                            >
                                <i className="fas fa-box" style={{ marginRight: '10px', width: '20px' }}></i> Products
                            </Link>
                        </li>
                        <li style={{ marginBottom: '15px' }}>
                            <Link
                                to="/admin/orders"
                                style={{
                                    color: isActive('/admin/orders') ? '#088178' : '#fff',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    display: 'block',
                                    padding: '10px',
                                    backgroundColor: isActive('/admin/orders') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    borderRadius: '5px'
                                }}
                            >
                                <i className="fas fa-shopping-cart" style={{ marginRight: '10px', width: '20px' }}></i> Orders
                            </Link>
                        </li>
                    </ul>
                </nav>

                <button
                    onClick={handleLogout}
                    style={{
                        backgroundColor: 'transparent',
                        border: '1px solid #fff',
                        color: '#fff',
                        padding: '10px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        marginTop: 'auto'
                    }}
                >
                    <i className="fas fa-sign-out-alt" style={{ marginRight: '10px' }}></i> Logout
                </button>
            </div>

            {/* Content Area */}
            <div style={{ flex: 1, marginLeft: '250px', padding: '40px' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;
