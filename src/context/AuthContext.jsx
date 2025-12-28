import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Check for persisted session user on mount
    useEffect(() => {
        const sessionUser = localStorage.getItem('sessionUser');
        if (sessionUser) {
            setUser(JSON.parse(sessionUser));
        }
    }, []);

    const login = (email, password) => {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            // Create session
            setUser(foundUser);
            localStorage.setItem('sessionUser', JSON.stringify(foundUser));
            return { success: true };
        } else {
            return { success: false, message: "Invalid email or password" };
        }
    };

    const signup = (userData) => {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

        // Check if user exists
        if (registeredUsers.some(u => u.email === userData.email)) {
            return { success: false, message: "User already exists with this email" };
        }

        const newUser = {
            name: userData.name,
            email: userData.email,
            password: userData.password,
            phone: "+1 000 000 0000", // Default or add to form
            address: "Not provided", // Default or add to form
            avatar: "https://i.postimg.cc/1301D5M6/1.png"
        };

        // Save to "database"
        registeredUsers.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

        // Auto login
        setUser(newUser);
        localStorage.setItem('sessionUser', JSON.stringify(newUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('sessionUser');
    };

    const updateUserOrders = (newOrder) => {
        if (!user) return;

        const updatedUser = {
            ...user,
            orders: [...(user.orders || []), newOrder]
        };

        // Update session state
        setUser(updatedUser);
        localStorage.setItem('sessionUser', JSON.stringify(updatedUser));

        // Update "database"
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const updatedRegisteredUsers = registeredUsers.map(u =>
            u.email === user.email ? updatedUser : u
        );
        localStorage.setItem('registeredUsers', JSON.stringify(updatedRegisteredUsers));

        // Save to global orders list for Admin
        const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
        const globalOrder = { ...newOrder, userEmail: user.email, userName: user.name };
        allOrders.push(globalOrder);
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
    };

    const getAllOrders = () => {
        return JSON.parse(localStorage.getItem('allOrders') || '[]');
    };

    const updateOrderStatus = (orderId, newStatus) => {
        // Update global orders
        const allOrders = JSON.parse(localStorage.getItem('allOrders') || '[]');
        const updatedOrders = allOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
        localStorage.setItem('allOrders', JSON.stringify(updatedOrders));

        // Note: Updating the specific user's local order history is complex without their email.
        // For this prototype, we'll focus on the Admin view being correct.
        // In a real app, this would be a database update.
    };

    const value = {
        user,
        login,
        signup,
        logout,
        updateUserOrders,
        getAllOrders,
        updateOrderStatus
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
