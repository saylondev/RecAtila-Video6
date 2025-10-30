import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Home from './src/pages/Home';
import Passwords from './src/pages/Passwords';
import useStorage from './src/hooks/useStorage';

export default function App() {
  const [screen, setScreen] = useState('home');
  const storage = useStorage();

  const savePassword = async (password) => {
    const list = (await storage.get('@pass')) || [];
    const newList = [password, ...list];
    await storage.save('@pass', newList);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f6f7fb' }}>
      {screen === 'home' ? (
        <Home
          onGoToPasswords={() => setScreen('passwords')}
          onSavePassword={async (pwd) => {
            await savePassword(pwd);
            setScreen('passwords');
          }}
        />
      ) : (
        <Passwords onBack={() => setScreen('home')} />
      )}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn} onPress={() => setScreen('home')}>
          <Text style={styles.navTxt}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => setScreen('passwords')}>
          <Text style={styles.navTxt}>Minhas senhas</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    height: 58,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  navBtn: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  navTxt: { color: '#333', fontWeight: '600' },
});
