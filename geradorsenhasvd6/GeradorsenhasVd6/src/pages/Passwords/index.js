import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet, FlatList, Alert } from 'react-native';
import PasswordItem from '../../components/PasswordItem';
import useStorage from '../../hooks/useStorage';

export default function Passwords({ onBack }) {
  const storage = useStorage();
  const [list, setList] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = (await storage.get('@pass')) || [];
      setList(res);
    };
    load();
  }, []);

  async function handleDelete(index) {
    Alert.alert('Excluir', 'Deseja realmente excluir esta senha?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          const newList = list.filter((_, i) => i !== index);
          setList(newList);
          await storage.save('@pass', newList);
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas senhas</Text>
      </View>

      <FlatList
        contentContainerStyle={{ padding: 12 }}
        data={list}
        keyExtractor={(item, idx) => String(idx)}
        renderItem={({ item, index }) => (
          <PasswordItem password={item} onDelete={() => handleDelete(index)} />
        )}
        ListEmptyComponent={() => (
          <View style={{ marginTop: 40, alignItems: 'center' }}>
            <Text style={{ color: '#777' }}>Nenhuma senha salva ainda.</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  header: { backgroundColor: '#392de9', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
});
