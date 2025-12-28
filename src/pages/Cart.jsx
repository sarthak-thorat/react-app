import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AuthModal from '../components/AuthModal';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const { user } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (user) {
            navigate('/checkout');
        } else {
            setIsAuthModalOpen(true);
        }
    };

    return (
        <div>
            <section id="page-header" className="about-header" style={{
                backgroundImage: "url('https://i.postimg.cc/8C7q8h4r/banner.png')", // Reusing banner
                width: "100%",
                height: "40vh",
                backgroundSize: "cover",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                flexDirection: "column",
                padding: "14px",
            }}>
                <h2 style={{ color: "#fff" }}>#Cart</h2>
                <p style={{ color: "#fff" }}>Add your coupon code & SAVE upto 70%!</p>
            </section>

            <section id="cart" className="section-p1">
                {cartItems.length === 0 ? (
                    <div className="empty-cart-message">
                        <h3>Your Cart is Empty</h3>
                        <button className="btn normal" onClick={() => navigate('/shop')}>Go to Shop</button>
                    </div>
                ) : (
                    <table width="100%">
                        <thead>
                            <tr>
                                <td>Remove</td>
                                <td>Image</td>
                                <td>Product</td>
                                <td>Price</td>
                                <td>Quantity</td>
                                <td>Subtotal</td>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item, index) => {
                                const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
                                const subtotal = (price * item.quantity).toFixed(2);
                                return (
                                    <tr key={index}>
                                        <td><a href="#" onClick={(e) => { e.preventDefault(); removeFromCart(item.name); }}><i className="far fa-times-circle"></i></a></td>
                                        <td><img src={item.img} alt="" /></td>
                                        <td>{item.name}</td>
                                        <td>{item.price}</td>
                                        <td><input type="number" min="1" value={item.quantity} onChange={(e) => updateQuantity(item.name, parseInt(e.target.value))} /></td>
                                        <td>${subtotal}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </section>

            {cartItems.length > 0 && (
                <section id="cart-add" className="section-p1">
                    <div id="coupon">
                        <h3>Apply Coupon</h3>
                        <div>
                            <input type="text" placeholder="Enter Your Coupon" />
                            <button className="btn normal">Apply</button>
                        </div>
                    </div>

                    <div id="subtotal">
                        <h3>Cart Totals</h3>
                        <table>
                            <tbody>
                                <tr>
                                    <td>Cart Subtotal</td>
                                    <td>${getCartTotal()}</td>
                                </tr>
                                <tr>
                                    <td>Shipping</td>
                                    <td>Free</td>
                                </tr>
                                <tr>
                                    <td><strong>Total</strong></td>
                                    <td><strong>${getCartTotal()}</strong></td>
                                </tr>
                            </tbody>
                        </table>
                        <button className="btn normal" onClick={handleCheckout}>Proceed to Checkout</button>
                    </div>
                </section>
            )}

            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </div>
    );
};

export default Cart;
