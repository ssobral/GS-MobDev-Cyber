import React, { useEffect, useState } from 'react';
import {
  StyleSheet, Text, TextInput, View, Image, TouchableOpacity, Alert, useWindowDimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import sanitizeInput, { hashSenha, salvarUsuario, mostrarLogUsuarios } from '../Auth';


export default function Login() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 700;
  const [user, setUser] = useState('');
  const [senha, setSenha] = useState('');
  const [usuarios, setUsuarios] = useState<{ [key: string]: { senha: string } }>({});
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const carregarUsuarios = async () => {
      const usuariosSalvos = await AsyncStorage.getItem('usuarios');
      setUsuarios(usuariosSalvos ? JSON.parse(usuariosSalvos) : {});
    };

    carregarUsuarios();
  }, []);

  const handleLogin = async () => {

    const usuarioSanitizado = sanitizeInput(user.trim());
    const senhaSanitizada = sanitizeInput(senha.trim());

    const usuarioExistente = usuarios[usuarioSanitizado];

    const hashSenhaDigitada = await hashSenha(senhaSanitizada);
    const hashSenhaSalva = usuarioExistente ? await hashSenha(usuarioExistente.senha) : '';

    if (usuarioExistente && hashSenhaSalva === hashSenhaDigitada) {

      await AsyncStorage.setItem('@user', JSON.stringify({ user: usuarioSanitizado }));
      await salvarUsuario(usuarioSanitizado);


      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } else {
      Alert.alert('Erro', 'Credenciais inválidas.');
    }
  };

  return (
    <LinearGradient
      colors={['#7AC943', '#0B3D16']}
      style={styles.container}
    >
      <View style={[styles.loginBox, isLargeScreen && styles.loginBoxLarge]}>
        <Image source={require('../assets/Logo.png')} style={[styles.logo, isLargeScreen && styles.logoLarge]} />

        <TextInput
          placeholder="Nome de usuário:"
          placeholderTextColor="#4A4A4A"
          style={[styles.input, isLargeScreen && styles.inputLarge]}
          value={user}
          onChangeText={(text) => setUser(sanitizeInput(text))}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TextInput
          placeholder="Senha:"
          placeholderTextColor="#4A4A4A"
          secureTextEntry
          style={[styles.input, isLargeScreen && styles.inputLarge]}
          value={senha}
          onChangeText={(text) => setSenha(sanitizeInput(text))}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity style={[styles.button, isLargeScreen && styles.buttonLarge]} onPress={handleLogin}>
          <Text style={[styles.buttonText, isLargeScreen && styles.buttonTextLarge]}>Entrar</Text>
        </TouchableOpacity>

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  loginBox: {
    width: 250,
    alignItems: 'center',
    padding: 20,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  loginBoxLarge: {
    width: 460,
    padding: 36,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  logoLarge: {
    width: 130,
    height: 130,
    marginBottom: 40,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#4A4A4A',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#4A4A4A',
  },
  inputLarge: {
    height: 54,
    borderRadius: 27,
    paddingHorizontal: 22,
    marginBottom: 20,
    fontSize: 18,
  },
  button: {
    backgroundColor: '#00B050',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginTop: 10,
  },
  buttonLarge: {
    borderRadius: 26,
    paddingVertical: 14,
    paddingHorizontal: 46,
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonTextLarge: {
    fontSize: 18,
  },
  registerText: {
    marginTop: 30,
    color: '#4A4A4A',
    fontSize: 12,
  },
});
