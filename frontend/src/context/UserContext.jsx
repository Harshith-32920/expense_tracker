import { createContext, useContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    
    // Initialize user from localStorage on component mount
    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error('Error parsing user data from localStorage:', error);
                localStorage.removeItem('user');
            }
        }
    }, []);
    
    //function to update user data
    const updateUser = (userData) => {
        setUser(userData);
        // Save to localStorage
        localStorage.setItem('user', JSON.stringify(userData));
    };

    //function to clear user data
    const clearUser = () => {
        setUser(null);
        // Remove from localStorage
        localStorage.removeItem('user');
    };

    return(
        <UserContext.Provider value={{ user, updateUser, clearUser }}>
            {children}
        </UserContext.Provider>
    );
};


    








