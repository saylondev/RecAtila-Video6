import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

export default function PasswordItem({ password, onDelete }) {
  const [show, setShow] = useState(false);

  async function handleCopy() {
    await Clipboard.setStringAsync(password);
    Alert.alert('Copiado', 'Senha copiada para a área de transferência');
  }

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.pwdText}>{show ? password : '••••••••••••'}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => setShow((s) => !s)} style={styles.actionBtn}>
          <Feather name={show ? 'eye-off' : 'eye'} size={18} />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleCopy} style={styles.actionBtn}>
          <Feather name="copy" size={18} />
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
          <Feather name="trash-2" size={18} color="#d33" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  left: { flex: 1 },
  pwdText: { fontWeight: '700', color: '#111' },
  actions: { flexDirection: 'row', alignItems: 'center' },
  actionBtn: { paddingHorizontal: 8 },
});
