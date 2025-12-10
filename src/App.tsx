import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { getCookie, setCookie } from './utils/cookieUtils';

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = await getCookie('auth_token');
        if (token) {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    };

    const handleLogin = async () => {
        await setCookie('auth_token', 'valid_session', 7);
        setIsAuthenticated(true);
    };

    if (isLoading) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <ActivityIndicator size="large" color="#10B981" />
            </View>
        );
    }

    return (
        <>
            {isAuthenticated ? <Dashboard /> : <LoginPage onLogin={handleLogin} />}
        </>
    );
}
