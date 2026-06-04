import AsyncStorage from '@react-native-async-storage/async-storage';
 
const usuarios = {
  admin: {
    senha: '12345'
  }
};

const logUsuarios = {}

export const situacaoFazenda = {
    temperatura: 35,
    umidade: 60
};
 
export async function SaveInformation() {
    await AsyncStorage.setItem('usuarios', JSON.stringify(usuarios));
    await AsyncStorage.setItem('logUsuarios', JSON.stringify(logUsuarios));
};
