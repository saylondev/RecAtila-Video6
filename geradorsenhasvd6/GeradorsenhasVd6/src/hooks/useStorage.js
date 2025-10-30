import AsyncStorage from '@react-native-async-storage/async-storage';

export default function useStorage() {
  const save = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Erro ao salvar:', error);
    }
  };

  const get = async (key) => {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.warn('Erro ao ler storage:', error);
      return null;
    }
  };

  const remove = async (key) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.warn('Erro ao remover storage:', error);
    }
  };

  return { save, get, remove };
}
