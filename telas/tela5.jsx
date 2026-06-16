import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const navigation = useNavigation();

  return (
    <View style={estilo.fundo}>

      <View style={estilo.margemTopo}>
        <Text style={estilo.titulo}>SUSTENTABILIDADE</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>

        <Text style={estilo.titulo2}>
          PORQUE O DESCARTE ADEQUADO É NECESSARIO?
        </Text>

        {/* CORRIGIDO: Removido o key={index} de todos os botões */}
        <View>
        <Text style={estilo.texto}>1. Preservação do Meio Ambiente</Text>
        <Text style={estilo.texto2}> • O descarte correto do lixo contribui diretamente para a conservação dos ecossistemas. Ao evitar que resíduos sejam jogados em rios, mares ou no solo, reduz-se a poluição e protege-se a fauna e a flora, mantendo o equilíbrio natural.</Text>
        </View>

        <View>
          <Text style={estilo.texto3}>2. Saúde Pública</Text>
        <Text style={estilo.texto2}> • O acúmulo de lixo em locais inadequados favorece a proliferação de doenças, pois atrai insetos e animais transmissores. O descarte adequado ajuda a prevenir problemas de saúde e melhora as condições sanitárias da população.</Text>
        </View>

        <View>
          <Text style={estilo.texto1}>3. Reaproveitamento de recursos</Text>
        <Text style={estilo.texto2}> • A separação e o destino correto dos resíduos permitem a reciclagem e o reaproveitamento de materiais. Isso reduz a exploração de recursos naturais e contribui para uma economia mais sustentável.</Text>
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
    backgroundColor: '#191e84',
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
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
    fontSize: 25,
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

  texto: {
    color: '#000000',
    fontSize: 25,
    flex: 1,
    textAlign:'center',
    fontWeight:'bold',
    marginRight:'10%'
  },

  texto3: {
    color: '#000000',
    fontSize: 25,
    flex: 1,
    textAlign:'center',
    fontWeight:'bold',
    marginRight:'30%'
  },

   texto1: {
    color: '#000000',
    fontSize: 25,
    flex: 1,
    textAlign:'center',
    fontWeight:'bold',
    marginRight:'10%'
  },

  texto2: {
    color: '#000000',
    fontSize: 20,
    flex: 1,
    textAlign:'justify',
    marginLeft:'15%',
    marginRight:'5%'
    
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

  imagem: {
    width: 30,
    height: 30,
  },
});