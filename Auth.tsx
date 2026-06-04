import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Crypto from 'expo-crypto';
import { RootStackParamList } from './App'; 

export function useNavigationHandler() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const navi = async (destination: keyof RootStackParamList) => {
    const user = await AsyncStorage.getItem('@user');

    if (user) {
      navigation.navigate(destination);
    } else if (user === null) {
      navigation.navigate('Login');
    }
  };

  return { navi };
};

export default function sanitizeInput(input: string): string {
    return input.replace(/[<>{}"']/g, '');
}

export async function hashSenha(senha: string): Promise<string> {
    return Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      senha
    );
}

export const mostrarLogUsuarios = async () => {
    const dados = await AsyncStorage.getItem('@usuariosLogados');
    const usuarios = dados ? JSON.parse(dados) : [];
    console.log('Log de usuários:', usuarios.length ? usuarios : 'Nenhum dado encontrado');
};

export const salvarUsuario = async (usuario: string) => {
    const dados = await AsyncStorage.getItem('@usuariosLogados');
    let usuarios: string[] = dados ? JSON.parse(dados) : [];
    if (!usuarios.includes(usuario)) {
      usuarios.push(usuario);
      await AsyncStorage.setItem('@usuariosLogados', JSON.stringify(usuarios));
    }
};
