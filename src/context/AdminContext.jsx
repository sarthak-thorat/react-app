import React, { createContext, useState, useEffect, useContext } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
    return useContext(AdminContext);
};

export const AdminProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);

    useEffect(() => {
        const sessionAdmin = localStorage.getItem('sessionAdmin');
        if (sessionAdmin) {
            setAdmin(JSON.parse(sessionAdmin));
        }
    }, []);

    const loginAdmin = (email, password) => {
        // Mock Admin Credentials
        if (email === 'admin@perfect.com' && password === 'admin123') {
            const adminUser = { email, role: 'admin' };
            setAdmin(adminUser);
            localStorage.setItem('sessionAdmin', JSON.stringify(adminUser));
            return { success: true };
        }
        return { success: false, message: 'Invalid Admin Credentials' };
    };

    const logoutAdmin = () => {
        setAdmin(null);
        localStorage.removeItem('sessionAdmin');
    };

    const value = {
        admin,
        loginAdmin,
        logoutAdmin
    };

    return (
        <AdminContext.Provider value={value}>
            {children}
        </AdminContext.Provider>
    );
};
