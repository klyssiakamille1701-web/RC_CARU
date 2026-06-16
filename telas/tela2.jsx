import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const horariosBairros = {
  'Boa Esperança': { uteis: '08:00 às 10:00', fds: '07:00 às 09:00' },
  'Santa Rita': { uteis: '09:00 às 11:00', fds: '07:00 às 11:00' },
  'São José': { uteis: '10:00 às 12:00', fds: '08:00 às 10:00' },
  'Bom Jesus': { uteis: '13:00 às 15:00', fds: '09:00 às 11:00' },
  'Substação': { uteis: '14:00 às 16:00', fds: '10:00 às 12:00' },
  'Centro': { uteis: '06:00 às 08:00', fds: '06:00 às 08:00' },
  'Aparecida': { uteis: '15:00 às 17:00', fds: '14:00 às 16:00' },
  'Santo Antonio': { uteis: '16:00 às 18:00', fds: '15:00 às 17:00' },
  'São Benedito': { uteis: '07:00 às 09:00', fds: '07:00 às 09:00' },
};

export default function Tela2({ route }) { // 2. Pega o 'route' pra receber os dados
  const { nomeBairro } = route.params; // 3. Pega o nome do bairro que veio da Tela1
  const horario = horariosBairros[nomeBairro]; // 4. Busca o horário desse bairro

  const [diasUteisAberto, setDiasUteisAberto] = useState(false);
  const [fdsAberto, setFdsAberto] = useState(false);

  return (
    <View style={estilo.fundo}>
      <View style={estilo.margemTopo}>
        <Text style={estilo.titulo}>{nomeBairro.toUpperCase()}</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <Image source={require('../assets/mapa.png')} style={estilo.img2} />

        <Text style={estilo.titulo2}>HORÁRIOS DE FUNCIONAMENTO</Text>




        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={estilo.bordinha}
            onPress={() => setDiasUteisAberto(!diasUteisAberto)}
            >
            <Text style={estilo.textoTitulo}>DIAS ÚTEIS</Text>
          </TouchableOpacity>
          {diasUteisAberto && (
            <View style={estilo.caixaClara}>
              <Text style={estilo.texto}>
                O carro do lixo passará no bairro {nomeBairro} às {horario.uteis}
              </Text>
            </View>
          )}
        </View>


        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={estilo.bordinha}
            onPress={() => setFdsAberto(!fdsAberto)}
            >
            <Text style={estilo.textoTitulo}>FINAL DE SEMANA</Text>
          </TouchableOpacity>
          {fdsAberto && (
            <View style={estilo.caixaClara}>
              <Text style={estilo.texto}>
                O carro do lixo passará no bairro {nomeBairro} às {horario.fds}
              </Text>
            </View>
          )}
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

  titulo: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    fontWeight:'bold',
  },

  titulo2: {
    fontSize: 16,
    color: '#0f2080',
    textAlign: 'center',
    marginVertical: 10,
    fontWeight:'bold'
  },

 margemTopo: {
    width: '100%',
    height: '80',
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#076ab6',
    position: 'relative'
 },

  img2: {
    width: '60%',
    height: 150,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 20,
    borderWidth: 2,
    resizeMode: 'cover',
  },

  lista: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#9ef28b',
    borderRadius: 10,
    padding: 10,
    marginTop: 15,
  },

containerItems: {
    width: '90%',
    alignSelf: 'center',
    marginTop: 15,
  },

  bordinha: {
    backgroundColor: '#5c9304',
    borderRadius: 10,
    paddingVertical: 12, 
    alignItems: 'center',
    zIndex: 2,
  },

  caixaClara: {
    backgroundColor: '#9ef28b',
    borderRadius: 10,
    padding: 15,
    marginTop: -5, 
    paddingTop: 15, 
    zIndex: 1,
  },

  textoTitulo: {
    color: '#fff',
    fontSize: 14,
  },

  texto: {
    fontSize: 14,
    color: '#000',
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
    height:'75%',
    marginRight:'10%'
  },
});