import React, { useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Slider from '@react-native-community/slider';
import PasswordModal from '../../components/PasswordModal';

export default function Home({ onGoToPasswords, onSavePassword }) {
  const [length, setLength] = useState(16);
  const [generated, setGenerated] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  function generatePassword(len) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*()_-+=';
    let pass = '';
    for (let i = 0; i < len; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    return pass;
  }

  function handleGenerate() {
    const pwd = generatePassword(length);
    setGenerated(pwd);
    setModalVisible(true);
  }

  async function handleSave() {
    if (!generated) return;
    await onSavePassword(generated);
    setModalVisible(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gerador de senhas</Text>
      </View>

      <View style={styles.content}>
        <Image source={{ uri: 'https://i.imgur.com/8Km9tLL.png' }} style={styles.icon} />

        <Text style={styles.lenTxt}>{length} caracteres</Text>

        <Slider
          style={{ width: '90%', height: 40 }}
          minimumValue={6}
          maximumValue={40}
          step={1}
          value={length}
          onValueChange={(v) => setLength(v)}
        />

        <TouchableOpacity style={styles.button} onPress={handleGenerate}>
          <Text style={styles.buttonText}>Gerar senha</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onGoToPasswords} style={{ marginTop: 12 }}>
          <Text style={{ color: '#555' }}>Ir para minhas senhas</Text>
        </TouchableOpacity>
      </View>

      <PasswordModal
        visible={modalVisible}
        password={generated}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  header: { backgroundColor: '#392de9', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  content: { flex: 1, alignItems: 'center', paddingTop: 40 },
  icon: { width: 140, height: 140, marginBottom: 20 },
  lenTxt: { fontSize: 20, marginVertical: 8, fontWeight: '700' },
  button: { backgroundColor: '#4b31ff', paddingVertical: 14, paddingHorizontal: 26, borderRadius: 10, marginTop: 12 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
