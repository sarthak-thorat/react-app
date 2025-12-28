import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const location = useLocation();
    const { user } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleUserIconClick = (e) => {
        e.preventDefault();
        if (user) {
            navigate('/profile');
        } else {
            setIsAuthModalOpen(true);
        }
    };

    return (
        <section id="header">
            <Link to="/" style={{ textDecoration: 'none' }}>
                <h4 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', letterSpacing: '1px' }}>Perfect Menswear</h4>
            </Link>

            <div>
                <ul id="navbar" className={isOpen ? "active" : ""}>
                    <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
                    <li><Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link></li>
                    <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link></li>
                    <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
                    <li id="close-icon"><a href="#" id="close" onClick={toggleMenu}><i className="far fa-times"></i></a></li>
                </ul>
            </div>

            <div id="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link to="/cart" style={{ position: 'relative', color: '#1a1a1a', fontSize: '20px' }}>
                    <i className="fal fa-shopping-bag"></i>
                    <span className="quantity" style={{ top: '-8px', right: '-10px' }}>{cartCount}</span>
                </Link>
                <a href="#" onClick={handleUserIconClick} style={{ color: user ? '#088178' : '#1a1a1a', fontSize: '20px' }}>
                    <i className="far fa-user"></i>
                </a>
                <i id="bar" className="fas fa-outdent" onClick={toggleMenu} style={{ marginLeft: '20px', fontSize: '24px', cursor: 'pointer', display: 'none' }}></i>
            </div>
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </section>
    );
};

export default Header;
