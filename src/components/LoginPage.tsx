import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Image, SafeAreaView, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { Lock, ArrowRight } from 'lucide-react-native';
import { styled } from 'nativewind';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = () => {
        setError('');
        setIsLoading(true);
        Keyboard.dismiss();

        setTimeout(() => {
            if (password === 'v*PJ9M2@K1*') {
                onLogin();
            } else {
                setError('Incorrect password. Please try again.');
                setIsLoading(false);
            }
        }, 800);
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView className="flex-1 bg-background">
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    className="flex-1 justify-center items-center px-6"
                >
                    <View className="bg-card w-full max-w-sm p-8 rounded-[32px] shadow-lg">
                        <View className="items-center mb-8">
                            <View className="w-16 h-16 bg-green-50 rounded-full items-center justify-center mb-6">
                                <Lock size={28} color="#10B981" />
                            </View>
                            <Text className="text-2xl font-bold text-textPrimary mb-2">Welcome Back</Text>
                            <Text className="text-sm text-textSecondary text-center">Enter your password to access your portfolio</Text>
                        </View>

                        <View className="w-full gap-4">
                            <TextInput
                                className={`w-full p-4 border-2 rounded-2xl text-base bg-gray-50 text-textPrimary ${error ? 'border-danger bg-red-50' : 'border-gray-200 focus:border-accent'}`}
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Enter Password"
                                placeholderTextColor="#9CA3AF"
                                autoCapitalize="none"
                            />

                            {error ? <Text className="text-danger text-[13px] font-medium ml-1">{error}</Text> : null}

                            <TouchableOpacity
                                onPress={handleSubmit}
                                disabled={isLoading || !password}
                                className={`w-full p-4 rounded-2xl flex-row justify-center items-center ${isLoading ? 'bg-gray-800' : (password ? 'bg-gray-900' : 'bg-gray-800/70')}`}
                            >
                                {isLoading ? (
                                    <Text className="text-white text-base font-semibold">Verifying...</Text>
                                ) : (
                                    <>
                                        <Text className="text-white text-base font-semibold mr-2">Access Portfolio</Text>
                                        <ArrowRight size={18} color="white" />
                                    </>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

export default LoginPage;
