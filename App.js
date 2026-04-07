import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, ImageBackground, Modal, TouchableOpacity } from 'react-native';

import Slider from '@react-native-community/slider';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [caldeiraLigada, setCaldeiraLigada] = useState(false);
  const [pressao, setPressao] = useState(5);
  const [modalVisible, setModalVisible] = useState(false);

  // Função para alterar pressão
  const alterarPressao = (valor) => {
    setPressao(valor);

    if (valor > 15) {
      setModalVisible(true);
    }
  };

  // Função reduzir pressão
  const reduzirPressao = () => {
    setPressao(10);
    setModalVisible(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>

        <ImageBackground
          source={{
            uri: 'https://combitech.com.br/wp-content/uploads/2020/06/IMG_5835-scaled.jpg'
          }}
          style={styles.background}
          resizeMode="cover"
        >

          <View style={styles.overlay}>

            <Text style={styles.titulo}>
              Painel da Caldeira a Vapor
            </Text>

            {/* Switch Caldeira */}
            <View style={styles.linhaControle}>
              <Text style={styles.label}>
                Ligar Caldeira
              </Text>

              <Switch
                value={caldeiraLigada}
                onValueChange={(valor) => setCaldeiraLigada(valor)}
                trackColor={{ false: "#999", true: "#ff3b3b" }}
              />
            </View>

            {/* Controle Pressão */}
            <View style={styles.caixaControle}>
              <Text style={styles.labelPressao}>
                Pressão Alvo: {pressao} Bar
              </Text>

              <Slider
                minimumValue={0}
                maximumValue={20}
                step={0.5}
                value={pressao}
                onValueChange={alterarPressao}
                minimumTrackTintColor="#ff3b3b"
                maximumTrackTintColor="#000"
              />
            </View>

            {/* Status */}
            <View style={styles.statusBox}>
              <Text style={styles.statusTexto}>
                Status: {caldeiraLigada ? "Caldeira Ligada" : "Caldeira Desligada"}
              </Text>
            </View>

          </View>

          {/* Modal Segurança */}
          <Modal
            transparent={true}
            visible={modalVisible}
            animationType="fade"
          >
            <View style={styles.modalCenter}>

              <View style={styles.modalBox}>

                <Text style={styles.modalTitulo}>
                   Risco de Sobrepressão
                </Text>

                <Text style={styles.modalTexto}>
                  A pressão ultrapassou o limite seguro de 15 Bar.
                  Reduza imediatamente.
                </Text>

                <TouchableOpacity
                  style={styles.botaoReduzir}
                  onPress={reduzirPressao}
                >
                  <Text style={styles.botaoTexto}>
                    Reduzir Pressão
                  </Text>
                </TouchableOpacity>

              </View>

            </View>
          </Modal>

        </ImageBackground>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 20
  },

  titulo: {
    fontSize: 22,
    color: '#ffcc00',
    fontWeight: 'bold',
    marginBottom: 30
  },

  linhaControle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30
  },

  label: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },

  caixaControle: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 30
  },

  labelPressao: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },

  statusBox: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 10
  },

  statusTexto: {
    color: '#fff',
    fontSize: 16
  },

  modalCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)'
  },

  modalBox: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center'
  },

  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff0000',
    marginBottom: 10
  },

  modalTexto: {
    textAlign: 'center',
    marginBottom: 20
  },

  botaoReduzir: {
    backgroundColor: '#ff3b3b',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center'
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold'
  }

});
