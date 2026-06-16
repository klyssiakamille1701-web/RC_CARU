import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const navigation = useNavigation();

  return (
    <View style={estilo.fundo}>

      <View style={estilo.margemTopo}>
        <Text style={estilo.titulo}>SUSTENTABILIDADE</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>

        <Text style={estilo.titulo2}>
          COMO REALIZAR O DESCARTE ADEQUADO DE RESIDUOS
        </Text>

        <TouchableOpacity
                  style={estilo.botao2}
                  onPress={() => navigation.navigate('DESCARTE')}
                >
                  <Image source={require('../assets/porque.png')} style={estilo.sust} />
                  <Text style={estilo.textoBotao}>DESCARTE DE RESÍDUOS</Text>
                </TouchableOpacity>

                 <TouchableOpacity
                  style={estilo.botao2}
                  onPress={() => navigation.navigate('MOTIVACAO')}
                >
                  <Image source={require('../assets/descarte.png')} style={estilo.sust} />
                  <Text style={estilo.textoBotao}>PORQUE O DESCARTE ADEQUADO É NECESSARIO?</Text>
                </TouchableOpacity>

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
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

 textoBotao: {
    fontSize: 13,
    color: '#fff',
    fontWeight: 'bold',
    flex: 1, 
    marginLeft: 10,
  },

  botao2: {
    width: '90%',
    height: 90,
    backgroundColor: '#5c9304',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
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

  logo: {
    width: 35,
    height: 35,
    position: 'absolute',   
    left: 15,              
    bottom: 22,             
    resizeMode: 'contain'
  },

  img2: {
    width: 30,
    height: 30,
    marginRight: 10,
  },

  texto: {
    color: '#fff',
    fontSize: 14,
    flex: 1,
    textAlign:'center',
  },

  texto2: {
    color: '#000',
    fontSize: 14,
    flex: 1,
  },

  simbolo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '10%',
    height:'75%',
    marginRight:'10%'
  },

  sust: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});