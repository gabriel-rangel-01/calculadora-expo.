import { registerRootComponent } from 'expo';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';

// Registro do componente raiz
registerRootComponent(App);

export default function App() {
  // Estados
  const [tela, setTela] = useState('home');
  const [nome, setNome] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [resultado, setResultado] = useState(null);

  const MEDIA_MINIMA = 6.0;

  // Função para calcular a média
  const calcularMedia = () => {
    const n1 = parseFloat(nota1.replace(',', '.'));
    const n2 = parseFloat(nota2.replace(',', '.'));
    const n3 = parseFloat(nota3.replace(',', '.'));

    // Validação das notas
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      Alert.alert('Erro', 'Por favor, insira as três notas corretamente');
      return;
    }

    if (n1 > 10 || n2 > 10 || n3 > 10 || n1 < 0 || n2 < 0 || n3 < 0) {
      Alert.alert('Atenção', 'As notas devem ser entre 0.0 e 10.0');
      return;
    }

    const mediaFinal = (n1 + n2 + n3) / 3;
    setResultado(mediaFinal);
  };

  // Função para resetar a calculadora
  const resetarCalculadora = () => {
    setResultado(null);
    setNota1('');
    setNota2('');
    setNota3('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* TELA 1: BOAS-VINDAS */}
        {tela === 'home' && (
          <View style={styles.card}>
            <Text style={styles.titulo}>Portal Acadêmico</Text>
            <Text style={styles.label}>Nome do Estudante:</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: João Silva"
              value={nome}
              onChangeText={setNome}
            />
            <TouchableOpacity
              style={styles.botao}
              onPress={() =>
                nome.trim()
                  ? setTela('calculadora')
                  : Alert.alert('Ops!', 'Digite seu nome.')
              }
            >
              <Text style={styles.botaoTexto}>Calculadora de Médias</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.botao, { backgroundColor: '#ccc', marginTop: 10 }]}
              onPress={() => setTela('home')}
            >
              <Text style={[styles.botaoTexto, { color: '#333' }]}>Sair</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* TELA 2: CALCULADORA */}
        {tela === 'calculadora' && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <Text style={styles.titulo}>Notas Trimestrais</Text>
              <Text style={styles.label}>1° Trimestre</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={nota1}
                onChangeText={setNota1}
                placeholder="0.0"
              />
              <Text style={styles.label}>2° Trimestre</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={nota2}
                onChangeText={setNota2}
                placeholder="0.0"
              />
              <Text style={styles.label}>3° Trimestre</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={nota3}
                onChangeText={setNota3}
                placeholder="0.0"
              />
              <TouchableOpacity
                style={[styles.botao, { backgroundColor: '#2196F3' }]}
                onPress={calcularMedia}
              >
                <Text style={styles.botaoTexto}>Calcular Resultado</Text>
              </TouchableOpacity>

              {resultado !== null && (
                <View style={styles.resultadoBox}>
                  <Text style={styles.resultadoTexto}>
                    Média Final: {resultado.toFixed(1)}
                  </Text>

                  {resultado >= MEDIA_MINIMA ? (
                    <Text style={styles.statusAprovado}>Status: Aprovado</Text>
                  ) : (
                    <Text style={styles.statusReprovado}>Status: Reprovado</Text>
                  )}
                </View>
              )}

              <TouchableOpacity
                style={[styles.botao, { backgroundColor: '#2ecc71' }]}
                onPress={() =>
                  Alert.alert('Secretaria', 'Iniciando matrícula em novo curso...')
                }
              >
                <Text style={styles.botaoTexto}>Matrícula em Curso Novo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginTop: 20 }}
                onPress={() => {
                  setTela('home');
                  resetarCalculadora();
                }}
              >
                <Text style={styles.linkVoltar}>Voltar ao Menu</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

// --- Estilização ---
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#dcdde1',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    margin: 5,
  },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resultadoBox: {
    marginTop: 25,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#eee',
  },
  resultadoTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  statusAprovado: {
    color: '#2ecc71',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  statusReprovado: {
    color: '#e74c3c',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  linkVoltar: {
    color: '#3498db',
    textAlign: 'center',
    fontWeight: '600',
  },
});
