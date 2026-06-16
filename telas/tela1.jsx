import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const navigation = useNavigation();

  const [lixeiraAzulAberto, setLixeiraAzulAberto] = useState(false);
  const [lixeiraVermelhaAberto, setLixeiraVermelhaAberto] = useState(false);
  const [lixeiraVerdeAberto, setLixeiraVerdeAberto] = useState(false);
const [lixeiraAmarelaAberto, setLixeiraAmarelaAberto] = useState(false);
const [lixeiraMarromAberto, setLixeiraMarromAberto] = useState(false);
const [lixeiraCinzaAberto, setLixeiraCinzaAberto] = useState(false);

  return (
    <View style={estilo.fundo}>

      <View style={estilo.margemTopo}>
        <Text style={estilo.titulo}>RC CARU</Text>
        <TouchableOpacity
          style={estilo.chamado}
          onPress={() => navigation.navigate('OUVIDORIA')}
        >
          <Image source={require('../assets/fone.png')} style={estilo.ouvir} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>


        <TouchableOpacity
          style={estilo.botaomapa}
          onPress={() => navigation.navigate('MAPA')}
        >
          <Image source={require('../assets/mapacaru.png')} style={estilo.fotomapa} />
        </TouchableOpacity>

        <View style={estilo.containertexto}>
          <Text style={estilo.textobotao2}>clique no mapa e selecione o seu bairro</Text>
        </View>

        <TouchableOpacity
          style={estilo.botao2}
          onPress={() => navigation.navigate('SUSTENTABILIDADE')}
        >
          <Image source={require('../assets/sust.png')} style={estilo.sust} />
          <Text style={estilo.textoBotao}>Metodos para você conseguir descartar seu lixo de forma adequada</Text>
        </TouchableOpacity>

        <View style={estilo.gradeLixeiras}>
        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#076ab6' }]}
            onPress={() => setLixeiraAzulAberto(!lixeiraAzulAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA AZUL (PAPEL)</Text>
            <Image source={require('../assets/azul.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraAzulAberto && (
            <View style={estilo.caixaClara}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Jornais, revistas, caixas de papelão, folhas de caderno, embalagens de papel.
              </Text>
            </View>
          )}
        </View>
        

        
        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#b60707' }]}
            onPress={() => setLixeiraVermelhaAberto(!lixeiraVermelhaAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA VERMELHA (PLÁSTICO)</Text>
            <Image source={require('../assets/vermelho.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraVermelhaAberto && (
            <View style={[estilo.caixaClara,{ backgroundColor: '#fcbbbb' }]}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Garrafas PET, embalagens de xampu e detergente, sacolas plásticas, potes de alimentos vazios, tampinhas.
              </Text>
            </View>
          )}
        </View>
        </View>

        <View style={estilo.gradeLixeiras}>
        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#ebd405' }]}
            onPress={() => setLixeiraAmarelaAberto(!lixeiraAmarelaAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA AMARELA (METAL)</Text>
            <Image source={require('../assets/amarelo.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraAmarelaAberto && (
            <View style={[estilo.caixaClara,{ backgroundColor: '#fcfabb' }]}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Latinhas de alumínio (refrigerante, cerveja), latas de aço (sardinha, extrato de tomate), tampas de garrafa e papel-alumínio limpo.
              </Text>
            </View>
          )}
        </View>
        

        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#815304' }]}
            onPress={() => setLixeiraMarromAberto(!lixeiraMarromAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA MARROM (ORGÂNICO)</Text>
            <Image source={require('../assets/marrom.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraMarromAberto && (
            <View style={[estilo.caixaClara,{ backgroundColor: '#c89106' }]}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Restos de alimentos, cascas de frutas e legumes, borra de café, saquinhos de chá e folhas secas.
              </Text>
            </View>
          )}
        </View>
        </View>

        <View style={estilo.gradeLixeiras}>
        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#00760a' }]}
            onPress={() => setLixeiraVerdeAberto(!lixeiraVerdeAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA VERDE (VIDRO)</Text>
            <Image source={require('../assets/verde.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraVerdeAberto && (
            <View style={[estilo.caixaClara,{ backgroundColor: '#bbfcc1' }]}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Garrafas de vidro, potes de conserva, frascos de perfume e copos de vidro.
              </Text>
            </View>
          )}
        </View>
        
        <View style={estilo.containerItems}>
          <TouchableOpacity
            style={[estilo.bordinha, { backgroundColor: '#a3a3a3' }]}
            onPress={() => setLixeiraCinzaAberto(!lixeiraCinzaAberto)}
          >
            <Text style={estilo.textoTitulo}>LIXEIRA CINZA (RESÍDUOS GERAIS)</Text>
            <Image source={require('../assets/cinza.png')} style={estilo.imagemLixeira} />
          </TouchableOpacity>
          {lixeiraCinzaAberto && (
            <View style={[estilo.caixaClara,{ backgroundColor: '#cececd' }]}>
              <Text style={estilo.texto}>
                <Text style={estilo.negrito}>O que descartar: </Text>
                Papel higiênico, fraldas descartáveis, absorventes, bitucas de cigarro, fitas adesivas, fotografias e espelhos.
              </Text>
            </View>
          )}
        </View>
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

  gradeLixeiras: {
    flexDirection: 'row', 
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    marginTop: 10,
  },

  containerItems: {
   width: '47%', 
    marginBottom: 15, 
  },

  bordinha: {
    width: '100%',
    height: 160,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    zIndex:2,
    
  },

  caixaClara: {
    backgroundColor: '#cbecf7',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
    marginTop: -10,
    zIndex: 1,
  },

  titulo: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: '%',
    fontWeight: 'bold',
    flex: 1,
    textAlign:'center',
  },

  margemTopo: {
    width: '100%',
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#076ab6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 25,

  },

  botaomapa: {
    width: '90%',
    height: 180,
    flexDirection: 'row',
    alignItems: 'center',
    margin: '15',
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
    backgroundColor: '#076ab6',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  chamado: {
    width: 40,
    height: 40, 
    backgroundColor: '#5c9304',
    borderRadius: 30, 
    alignItems: 'center',
    justifyContent: 'center',
    marginRight:25,
  },
  
  ouvir: {
    width: '50%',
    height: '50%',
    resizeMode: 'contain',
  },

  sust: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },

  textobotao2: {
    fontWeight: 'bold',
    borderRadius: 25,
    marginBottom: 10,
    color: '#000000',
    alignItems: 'justify',
  },

  fotomapa: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  containertexto: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: -15,
  },

  imagemLixeira: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },

  textoTitulo:{
    color: '#fff',
    fontWeight: 'bold',
  },
  
  negrito:{
    fontWeight: 'bold',
    linespace: 1.5,
  }
});