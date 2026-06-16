import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const navigation = useNavigation();

  const [utilizeAberto, setUtilizeAbertos] = useState(false);
  const [separeAberto, setSepareAbertos] = useState(false);
  const [respeiteAberto, setRespeiteAbertos] = useState(false);
  const [nuncaAberto, setNuncaAbertos] = useState(false);
  const [containerAberto, setContainerAbertos] = useState(false);

  return (
    <View style={estilo.fundo}>

      <View style={estilo.margemTopo}>
        <Text style={estilo.titulo}>SUSTENTABILIDADE</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>

        <Text style={estilo.titulo2}>
          COMO REALIZAR O DESCARTE ADEQUADO DE RESIDUOS
        </Text>


        <View style={estilo.botao}>
          <Text style={estilo.textoBotao}>Utilize embalagens adequadas</Text>
        </View>
        <View style={estilo.caixaClara}>
          <Text style={estilo.texto}>
            Use sacos e recipientes resistentes para armazenar os resíduos, evitando vazamentos, acidentes e a contaminação do ambiente.
          </Text>
        </View>


        <View style={estilo.botao}>
          <Text style={estilo.textoBotao}>Separe o lixo reciclável do comum</Text>
        </View>
        <View style={estilo.caixaClara}>
          <Text style={estilo.texto}>
            Faça a separação dos materiais recicláveis, como papel, plástico, vidro e metal, para facilitar a reciclagem e reduzir a quantidade de lixo descartado.
          </Text>
        </View>

        <View style={estilo.botao}>
          <Text style={estilo.textoBotao}>Respeite os dias e horários de coleta no seu bairro</Text>
        </View>
        <View style={estilo.caixaClara}>
          <Text style={estilo.texto}>
            Coloque os resíduos para coleta apenas nos horários indicados, ajudando a manter as ruas limpas e organizadas.
          </Text>
        </View>

        <View style={estilo.botao}>
          <Text style={estilo.textoBotao}>Nunca jogue sobras nos ou em terrenos vazios</Text>
        </View>
        <View style={estilo.caixaClara}>
          <Text style={estilo.texto}>
            Coloque os resíduos para coleta apenas nos horários indicados, ajudando a manter as ruas limpas e organizadas.
          </Text>
        </View>

        <View style={estilo.botao}>
            <Text style={estilo.textoBotao}>Utilize o container para descarte de resíduos</Text>
        </View>
        <View style={estilo.caixaClara}>
              <Text style={estilo.texto}>
                Descarte o lixo nos locais apropriados para evitar sujeira, mau cheiro e garantir uma coleta mais eficiente.
              </Text>
            </View>
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const estilo = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#fff3e9',
  },

  botao: {
    backgroundColor: '#5c9304',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 2,
    marginHorizontal: 20,
    marginVertical: 10,
  },

  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },

  titulo: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
  },

  titulo2: {
    fontSize: 16,
    color: '#0f2080',
    textAlign: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    fontWeight: 'bold'
  },

  margemTopo: {
    width: '100%',
    height: '80',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#076ab6',
    position: 'relative'
  },

  logo: {
    width: 35,
    height: 35,
    position: 'absolute',
    left: 15,
    bottom: 22,
    resizeMode: 'contain'
  },

  simbolo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '10%',
    height: '75%',
    marginRight: '10%'
  },

  imagem: {
    width: 30,
    height: 30,
  },

  caixaClara: {
    backgroundColor: '#c5dda0',
    borderRadius: 8,
    padding: 15,
    marginTop: -20,
    paddingTop: 15,
    zIndex: 1,
    marginHorizontal: 20,
    marginVertical: 10,
  },
});