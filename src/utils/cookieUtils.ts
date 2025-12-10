import AsyncStorage from '@react-native-async-storage/async-storage';

export const setCookie = async (name: string, value: string, days: number) => {
    await AsyncStorage.setItem(name, value);
};

export const getCookie = async (name: string) => {
    return await AsyncStorage.getItem(name);
};
