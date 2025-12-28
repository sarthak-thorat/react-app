import React, { useEffect, useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
    const { products } = useProducts();
    const { getAllOrders } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        setOrders(getAllOrders());
    }, [getAllOrders]);

    const totalRevenue = orders.reduce((acc, order) => {
        const amount = parseFloat(order.total) || 0; // Handle string "$78.00" if needed, assuming total is cleaned in PlaceOrder
        return acc + amount; // placeOrder uses getCartTotal() which returns a string formatted number "390.00"
    }, 0).toFixed(2);

    return (
        <div>
            <h2 style={{ marginBottom: '30px' }}>Dashboard Overview</h2>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '250px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '16px', color: '#666' }}>Total Sales</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#088178', marginTop: '10px' }}>${totalRevenue}</p>
                </div>

                <div style={{ flex: 1, minWidth: '250px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '16px', color: '#666' }}>Total Orders</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginTop: '10px' }}>{orders.length}</p>
                </div>

                <div style={{ flex: 1, minWidth: '250px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '16px', color: '#666' }}>Total Products</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginTop: '10px' }}>{products.length}</p>
                </div>
            </div>

            <div style={{ marginTop: '40px' }}>
                <h3>Recent Orders</h3>
                {orders.length === 0 ? <p>No orders yet.</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: '#fff' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '2px solid #f4f4f4' }}>
                                <th style={{ padding: '15px' }}>Order ID</th>
                                <th style={{ padding: '15px' }}>Customer</th>
                                <th style={{ padding: '15px' }}>Amount</th>
                                <th style={{ padding: '15px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.slice().reverse().slice(0, 5).map((order, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f4f4f4' }}>
                                    <td style={{ padding: '15px' }}>{order.id}</td>
                                    <td style={{ padding: '15px' }}>{order.userName}</td>
                                    <td style={{ padding: '15px' }}>${order.total}</td>
                                    <td style={{ padding: '15px', color: order.status === 'Delivered' ? 'green' : 'orange' }}>{order.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
