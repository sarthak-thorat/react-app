import React, { useState } from 'react';
import { useProducts } from '../../context/ProductContext';

const AdminProducts = () => {
    const { products, addProduct, deleteProduct } = useProducts();
    const [newProduct, setNewProduct] = useState({
        name: '',
        brand: '',
        price: '',
        category: 'Featured',
        img: ''
    });

    const handleChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) return alert("Fill required fields");
        addProduct(newProduct);
        setNewProduct({ name: '', brand: '', price: '', category: 'Featured', img: '' });
    };

    return (
        <div>
            <h2 style={{ marginBottom: '30px' }}>Product Management</h2>

            {/* Add Product Form */}
            <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h4 style={{ marginBottom: '15px' }}>Add New Product</h4>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input name="name" placeholder="Product Name" value={newProduct.name} onChange={handleChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
                    <input name="brand" placeholder="Brand" value={newProduct.brand} onChange={handleChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
                    <input name="price" placeholder="Price (e.g. $78)" value={newProduct.price} onChange={handleChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
                    <select name="category" value={newProduct.category} onChange={handleChange} style={{ padding: '10px', border: '1px solid #ddd' }}>
                        <option value="Featured">Featured</option>
                        <option value="New Arrival">New Arrival</option>
                        <option value="Both">Both</option>
                    </select>
                    <input name="img" placeholder="Image URL" value={newProduct.img} onChange={handleChange} style={{ padding: '10px', border: '1px solid #ddd', gridColumn: 'span 2' }} />
                    <button type="submit" style={{ backgroundColor: '#088178', color: '#fff', padding: '10px', border: 'none', cursor: 'pointer', gridColumn: 'span 2' }}>Add Product</button>
                </form>
            </div>

            {/* Product List */}
            <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ marginBottom: '15px' }}>All Products ({products.length})</h4>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '10px' }}>Image</th>
                            <th style={{ padding: '10px' }}>Name</th>
                            <th style={{ padding: '10px' }}>Price</th>
                            <th style={{ padding: '10px' }}>Category</th>
                            <th style={{ padding: '10px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}><img src={p.img} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover' }} /></td>
                                <td style={{ padding: '10px' }}>{p.name}</td>
                                <td style={{ padding: '10px' }}>{p.price}</td>
                                <td style={{ padding: '10px' }}>{p.category}</td>
                                <td style={{ padding: '10px' }}>
                                    <button onClick={() => deleteProduct(p.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
