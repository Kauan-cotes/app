import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { cores } from '../theme/cores';

export default function AlertaModal({ visivel, texto, onOk }) {
  return (
    <Modal transparent animationType="fade" visible={visivel} onRequestClose={onOk}>
      <View style={estilos.fundo}>
        <View style={estilos.caixa}>
          <Text style={estilos.titulo}>Revisão da moto</Text>
          <Text style={estilos.texto}>{texto}</Text>
          <TouchableOpacity style={estilos.botao} onPress={onOk}>
            <Text style={estilos.botaoTexto}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  caixa: { backgroundColor: '#fff', borderRadius: 16, padding: 20, gap: 12 },
  titulo: { fontSize: 20, fontWeight: '700', color: cores.alerta },
  texto: { fontSize: 16, color: cores.texto },
  botao: { backgroundColor: cores.alerta, borderRadius: 10, padding: 14, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
