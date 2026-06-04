import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import sanitizeInput, { useNavigationHandler } from '../Auth';
import { situacaoFazenda } from '../SaveInformation';

function medidaIrregular(valor: number, minimo: number, maximo: number) {
  return valor < minimo || valor > maximo;
}

export default function Map() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 700;
  const { navi } = useNavigationHandler();
  const [mensagem, setMensagem] = useState('');
  const [vezesPorDia, setVezesPorDia] = useState('');
  const [horarios, setHorarios] = useState('');
  const [programacaoAtiva, setProgramacaoAtiva] = useState(false);

  const umidadeAlta = situacaoFazenda.umidade > 80;
  const fazendaIrregular =
    medidaIrregular(situacaoFazenda.temperatura, 15, 35) ||
    medidaIrregular(situacaoFazenda.umidade, 30, 80);

  const ativarSprinklers = () => {
    if (umidadeAlta) {
      Alert.alert(
        'Umidade alta!',
        'Tem certeza que deseja ativar os sprinklers?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Ativar',
            onPress: () => setMensagem('Sprinklers ativados!'),
          },
        ]
      );
      return;
    }

    setMensagem('Sprinklers ativados!');
  };

  const confirmarProgramacao = () => {
    if (!vezesPorDia.trim() || !horarios.trim()) {
      Alert.alert('Erro', 'Preencha a quantidade de vezes por dia e os horarios.');
      return;
    }

    setProgramacaoAtiva(true);
  };

  const cancelarProgramacao = () => {
    setProgramacaoAtiva(false);
    setVezesPorDia('');
    setHorarios('');
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, isLargeScreen && styles.containerLarge]}>
      <TouchableOpacity
        style={[styles.backButton, isLargeScreen && styles.backButtonLarge]}
        onPress={() => navi('Home')}
      >
        <Text style={[styles.backButtonText, isLargeScreen && styles.backButtonTextLarge]}>
          {'<'}
        </Text>
      </TouchableOpacity>

      <View style={[styles.content, isLargeScreen && styles.contentLarge]}>
        <Text style={[styles.title, isLargeScreen && styles.titleLarge]}>
          Visao geral da fazenda
        </Text>

        <View style={[styles.imageContainer, isLargeScreen && styles.imageContainerLarge]}>
          <Image source={require('../assets/Fazenda.png')} style={styles.farmImage} />
          {fazendaIrregular && (
            <View style={[styles.irregularMarker, isLargeScreen && styles.irregularMarkerLarge]} />
          )}
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, isLargeScreen && styles.primaryButtonLarge]}
          onPress={ativarSprinklers}
        >
          <Text style={[styles.primaryButtonText, isLargeScreen && styles.primaryButtonTextLarge]}>
            Ativação de sprinklers
          </Text>
        </TouchableOpacity>

        {mensagem ? (
          <Text style={[styles.successMessage, isLargeScreen && styles.successMessageLarge]}>
            {mensagem}
          </Text>
        ) : null}

        <View style={[styles.scheduleCard, isLargeScreen && styles.scheduleCardLarge]}>
          <Text style={[styles.scheduleTitle, isLargeScreen && styles.scheduleTitleLarge]}>
            Programar sprinklers
          </Text>

          <Text style={[styles.label, isLargeScreen && styles.labelLarge]}>
            Quantidade de vezes por dia:
          </Text>
          <TextInput
            style={[styles.input, isLargeScreen && styles.inputLarge]}
            value={vezesPorDia}
            onChangeText={(text) => setVezesPorDia(sanitizeInput(text))}
            keyboardType="numeric"
            placeholder="Ex: 3"
            placeholderTextColor="#777777"
          />

          <Text style={[styles.label, isLargeScreen && styles.labelLarge]}>Quais horas:</Text>
          <TextInput
            style={[styles.input, isLargeScreen && styles.inputLarge]}
            value={horarios}
            onChangeText={(text) => setHorarios(sanitizeInput(text))}
            placeholder="Ex: 08:00, 14:00, 20:00"
            placeholderTextColor="#777777"
          />

          {programacaoAtiva ? (
            <TouchableOpacity
              style={[styles.cancelButton, isLargeScreen && styles.primaryButtonLarge]}
              onPress={cancelarProgramacao}
            >
              <Text style={[styles.cancelButtonText, isLargeScreen && styles.primaryButtonTextLarge]}>
                Cancelar programação
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.primaryButton, isLargeScreen && styles.primaryButtonLarge]}
              onPress={confirmarProgramacao}
            >
              <Text style={[styles.primaryButtonText, isLargeScreen && styles.primaryButtonTextLarge]}>
                Confirmar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#21592A',
    padding: 20,
  },
  containerLarge: {
    paddingVertical: 34,
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  content: {
    width: '100%',
  },
  contentLarge: {
    maxWidth: 760,
  },
  backButton: {
    position: 'absolute',
    top: 18,
    left: 16,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  backButtonLarge: {
    top: 30,
    left: 34,
    width: 52,
    height: 52,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    lineHeight: 38,
  },
  backButtonTextLarge: {
    fontSize: 42,
    lineHeight: 46,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 18,
  },
  titleLarge: {
    fontSize: 34,
    marginTop: 10,
    marginBottom: 26,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    marginBottom: 18,
  },
  imageContainerLarge: {
    aspectRatio: 1.55,
    marginBottom: 26,
  },
  farmImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  irregularMarker: {
    position: 'absolute',
    top: '28%',
    left: '58%',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F20000',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  irregularMarkerLarge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 4,
  },
  primaryButton: {
    backgroundColor: '#00B050',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'center',
    alignItems: 'center',
    minWidth: 190,
  },
  primaryButtonLarge: {
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 42,
    minWidth: 260,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  primaryButtonTextLarge: {
    fontSize: 18,
  },
  successMessage: {
    color: '#00B050',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 14,
  },
  successMessageLarge: {
    fontSize: 20,
    marginTop: 18,
  },
  scheduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 18,
    marginTop: 24,
  },
  scheduleCardLarge: {
    padding: 30,
    marginTop: 32,
  },
  scheduleTitle: {
    color: '#2D2D2D',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  scheduleTitleLarge: {
    fontSize: 28,
    marginBottom: 24,
  },
  label: {
    color: '#3A3A3A',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  labelLarge: {
    fontSize: 18,
    marginBottom: 9,
  },
  input: {
    borderWidth: 1,
    borderColor: '#4A4A4A',
    borderRadius: 20,
    color: '#4A4A4A',
    paddingHorizontal: 16,
    height: 42,
    marginBottom: 16,
  },
  inputLarge: {
    borderRadius: 27,
    height: 54,
    paddingHorizontal: 22,
    marginBottom: 22,
    fontSize: 18,
  },
  cancelButton: {
    backgroundColor: '#00B050',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'center',
    alignItems: 'center',
    minWidth: 190,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
