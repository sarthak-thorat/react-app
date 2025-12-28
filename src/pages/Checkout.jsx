import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { user, updateUserOrders } = useAuth();
    const { cartItems, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        pinCode: '',
        phone: '',
        paymentMethod: 'COD'
    });

    useEffect(() => {
        if (!user) {
            navigate('/shop'); // Or prompt login
        } else {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                address: user.address || '',
                phone: user.phone || ''
            }));
        }
    }, [user, navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const newOrder = {
            id: '#' + Math.floor(Math.random() * 100000),
            date: new Date().toLocaleDateString(),
            items: cartItems,
            total: getCartTotal(),
            status: 'Processing',
            shippingDetails: formData // Now includes pinCode
        };

        updateUserOrders(newOrder);
        clearCart();
        alert("Order Placed Successfully!");
        navigate('/profile');
    };

    if (!user) return null;

    return (
        <div id="checkout-page" className="section-p1">
            <div className="billing-details">
                <h3>Billing Details</h3>
                <form onSubmit={handlePlaceOrder}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                    />
                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                    />
                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                    />
                    <input
                        type="text"
                        name="pinCode"
                        placeholder="Pin Code"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        required
                    />
                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                    />

                    <h3 className="payment-heading">Payment Method</h3>
                    <div className="payment-option">
                        <label>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="COD"
                                checked={formData.paymentMethod === 'COD'}
                                onChange={handleInputChange}
                            />
                            Cash on Delivery
                        </label>
                    </div>

                    <button className="btn normal" type="submit">Place Order</button>
                </form>
            </div>

            <div className="order-summary">
                <h3>Your Order</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item, index) => {
                            const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
                            const subtotal = (price * item.quantity).toFixed(2);
                            return (
                                <tr key={index}>
                                    <td>{item.name} <strong>x {item.quantity}</strong></td>
                                    <td>${subtotal}</td>
                                </tr>
                            );
                        })}
                        <tr className="order-total">
                            <td>Total</td>
                            <td>${getCartTotal()}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Checkout;
