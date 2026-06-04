import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useNavigationHandler } from '../Auth';
import { situacaoFazenda } from '../SaveInformation';

type StatusMedida = 'OK' | 'Alta' | 'Baixa';

function calcularStatus(valor: number, minimo: number, maximo: number): StatusMedida {
  if (valor < minimo) return 'Baixa';
  if (valor > maximo) return 'Alta';
  return 'OK';
}

export default function Home() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 700;
  const { navi } = useNavigationHandler();

  const statusTemperatura = calcularStatus(situacaoFazenda.temperatura, 15, 35);
  const statusUmidade = calcularStatus(situacaoFazenda.umidade, 30, 80);
  const operacaoNormal = statusTemperatura === 'OK' && statusUmidade === 'OK';

  return (
    <View style={styles.container}>
      <View style={[styles.card, isLargeScreen && styles.cardLarge]}>
        <Text style={[styles.farmTitle, isLargeScreen && styles.farmTitleLarge]}>
          Fazenda Exemplo
        </Text>

        <View style={[styles.section, isLargeScreen && styles.sectionLarge]}>
          <Text style={[styles.sectionTitle, isLargeScreen && styles.sectionTitleLarge]}>
            Temperatura:
          </Text>
          <Text style={[styles.measurement, isLargeScreen && styles.measurementLarge]}>
            {situacaoFazenda.temperatura} graus
          </Text>
          <Text style={[styles.status, isLargeScreen && styles.statusLarge]}>
            Status:{' '}
            <Text style={statusTemperatura === 'OK' ? styles.okStatus : styles.alertStatus}>
              {statusTemperatura}
            </Text>
          </Text>
        </View>

        <View style={[styles.section, isLargeScreen && styles.sectionLarge]}>
          <Text style={[styles.sectionTitle, isLargeScreen && styles.sectionTitleLarge]}>
            Umidade:
          </Text>
          <Text style={[styles.measurement, isLargeScreen && styles.measurementLarge]}>
            {situacaoFazenda.umidade}%
          </Text>
          <Text style={[styles.status, isLargeScreen && styles.statusLarge]}>
            Status:{' '}
            <Text style={statusUmidade === 'OK' ? styles.okStatus : styles.alertStatus}>
              {statusUmidade}
            </Text>
          </Text>
        </View>

        <View style={[styles.operationSection, isLargeScreen && styles.operationSectionLarge]}>
          <View
            style={[
              styles.operationDot,
              isLargeScreen && styles.operationDotLarge,
              operacaoNormal ? styles.normalDot : styles.irregularDot,
            ]}
          />
          <Text style={[styles.operationText, isLargeScreen && styles.operationTextLarge]}>
            {operacaoNormal ? 'Operação Normal' : 'Operação irregular'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.sprinklerButton, isLargeScreen && styles.sprinklerButtonLarge]}
          onPress={() => navi('Map')}
        >
          <Text style={[styles.sprinklerButtonText, isLargeScreen && styles.sprinklerButtonTextLarge]}>
            Ativação sprinklers
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#21592A',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D8D8D8',
    width: '100%',
    alignSelf: 'center',
  },
  cardLarge: {
    maxWidth: 620,
  },
  farmTitle: {
    color: '#2D2D2D',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  farmTitleLarge: {
    fontSize: 32,
    paddingVertical: 26,
  },
  section: {
    borderTopWidth: 1,
    borderTopColor: '#D8D8D8',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  sectionLarge: {
    paddingVertical: 24,
    paddingHorizontal: 34,
  },
  sectionTitle: {
    color: '#3A3A3A',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionTitleLarge: {
    fontSize: 21,
    marginBottom: 12,
  },
  measurement: {
    color: '#2D2D2D',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  measurementLarge: {
    fontSize: 38,
    marginBottom: 12,
  },
  status: {
    color: '#3A3A3A',
    fontSize: 16,
    fontWeight: '600',
  },
  statusLarge: {
    fontSize: 21,
  },
  okStatus: {
    color: '#00B050',
    fontWeight: 'bold',
  },
  alertStatus: {
    color: '#F20000',
    fontWeight: 'bold',
  },
  operationSection: {
    borderTopWidth: 1,
    borderTopColor: '#D8D8D8',
    paddingTop: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  operationSectionLarge: {
    paddingTop: 26,
    paddingHorizontal: 34,
  },
  operationDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 8,
  },
  operationDotLarge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 12,
  },
  normalDot: {
    backgroundColor: '#24B35B',
  },
  irregularDot: {
    backgroundColor: '#D93636',
  },
  operationText: {
    color: '#2D2D2D',
    fontSize: 17,
    fontWeight: 'bold',
  },
  operationTextLarge: {
    fontSize: 23,
  },
  sprinklerButton: {
    backgroundColor: '#00B050',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'center',
    marginTop: 14,
    marginBottom: 20,
  },
  sprinklerButtonLarge: {
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 42,
    marginTop: 22,
    marginBottom: 28,
  },
  sprinklerButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  sprinklerButtonTextLarge: {
    fontSize: 18,
  },
});
