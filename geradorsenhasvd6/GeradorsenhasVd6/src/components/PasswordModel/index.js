import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PasswordModal({ visible, password, onClose, onSave }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>Senha gerada</Text>

          <View style={styles.pwdBox}>
            <Text style={styles.pwdText}>{password}</Text>
          </View>

          <View style={styles.rowBtns}>
            <TouchableOpacity onPress={onClose} style={styles.btnOutline}>
              <Text style={styles.btnOutlineText}>Voltar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onSave} style={styles.btnSolid}>
              <Text style={styles.btnSolidText}>Salvar senha</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  box: { width: '86%', backgroundColor: '#fff', borderRadius: 12, padding: 18, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  pwdBox: { backgroundColor: '#000', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8, minWidth: '80%', alignItems: 'center', marginBottom: 14 },
  pwdText: { color: '#fff', fontWeight: '700' },
  rowBtns: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  btnOutline: { paddingVertical: 10, paddingHorizontal: 18 },
  btnOutlineText: { color: '#333' },
  btnSolid: { backgroundColor: '#4b31ff', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 8 },
  btnSolidText: { color: '#fff', fontWeight: '700' },
});
