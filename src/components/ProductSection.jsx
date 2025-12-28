import React from 'react';
import { useCart } from '../context/CartContext';

const ProductSection = ({ title, subtitle, products }) => {
    const { addToCart } = useCart();

    return (
        <section id="product1" className="section-p1">
            <h2>{title}</h2>
            <p>{subtitle}</p>
            <div className="pro-container">
                {products.map((product, index) => (
                    <div className="pro" key={index}>
                        <img src={product.img} alt="" />
                        <div className="des">
                            <span>{product.brand}</span>
                            <h5>{product.name}</h5>
                            <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                            </div>
                            <h4>{product.price}</h4>
                        </div>
                        <a href="#" onClick={(e) => { e.preventDefault(); addToCart(product); }}><i className="fal fa-shopping-cart cart"></i></a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductSection;
