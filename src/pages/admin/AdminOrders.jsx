import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const AdminOrders = () => {
    const { getAllOrders, updateOrderStatus } = useAuth();
    const [orders, setOrders] = useState([]);

    const refreshOrders = () => {
        setOrders(getAllOrders());
    };

    useEffect(() => {
        refreshOrders();
    }, [getAllOrders]);

    const handleStatusChange = (orderId, newStatus) => {
        updateOrderStatus(orderId, newStatus);
        refreshOrders();
    };

    return (
        <div>
            <h2 style={{ marginBottom: '30px' }}>Order Management</h2>

            <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '15px' }}>Order ID</th>
                            <th style={{ padding: '15px' }}>Customer</th>
                            <th style={{ padding: '15px' }}>Address</th>
                            <th style={{ padding: '15px' }}>Date</th>
                            <th style={{ padding: '15px' }}>Total</th>
                            <th style={{ padding: '15px' }}>Status</th>
                            <th style={{ padding: '15px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr><td colSpan="7" style={{ padding: '20px', textAlign: 'center' }}>No orders found</td></tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                    <td style={{ padding: '15px', color: '#666' }}>{order.id}</td>
                                    <td style={{ padding: '15px' }}>
                                        <div style={{ fontWeight: 'bold' }}>{order.shippingDetails?.name || "Guest"}</div>
                                        <div style={{ fontSize: '12px', color: '#888' }}>{order.userEmail}</div>
                                    </td>
                                    <td style={{ padding: '15px', fontSize: '13px', maxWidth: '200px' }}>
                                        {order.shippingDetails ? (
                                            <>
                                                <div>{order.shippingDetails.address}</div>
                                                <div style={{ color: '#888' }}>
                                                    {order.shippingDetails.city} - {order.shippingDetails.pinCode}
                                                </div>
                                                <div style={{ color: '#888' }}>{order.shippingDetails.phone}</div>
                                            </>
                                        ) : (
                                            <span style={{ color: '#999' }}>N/A</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '15px', color: '#666' }}>{order.date}</td>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>${order.total}</td>
                                    <td style={{ padding: '15px' }}>
                                        <span style={{
                                            padding: '5px 10px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: 'bold',
                                            backgroundColor: order.status === 'Delivered' ? '#d1e7dd' : '#fff3cd',
                                            color: order.status === 'Delivered' ? '#0f5132' : '#856404'
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '15px' }}>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
