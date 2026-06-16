import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function App() {
const navigation = useNavigation();

const [lixeiraAzulAberto, setLixeiraAzulAbertos] = useState(false);
const [lixeiraVermelhaAberto, setLixeiraVermelhaAbertos] = useState(false);
const [lixeiraVerdeAberto, setLixeiraVerdeAbertos] = useState(false);
const [lixeiraAmarelaAberto, setLixeiraAmarelaAbertos] = useState(false);
const [lixeiraMarromAberto, setLixeiraMarromAbertos] = useState(false);
const [lixeiraPrataAberto, setLixeiraPrataAbertos] = useState(false);

return (
    <View style={estilo.fundo}>
        <View style={estilo.margemTopo}>
            <Text style={estilo.titulo}>SUSTENTABILIDADE</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>


            <View style={estilo.containerItems}>
                <TouchableOpacity
                    style={estilo.bordinha}
                    onPress={() => setLixeiraAzulAbertos(!lixeiraAzulAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Azul(Papel e Papelão)</Text>
                </TouchableOpacity>
                {lixeiraAzulAberto && (
                    <View style={estilo.caixaClara}>
                        <Text style={estilo.texto}>
                            <Text style={estilo.negrito}>O que descartar:</Text> Jornais, revistas, caixas de papelão, folhas de caderno, embalagens de papel.
                        </Text>
                    </View>
                )}
            </View>


            <View style={estilo.containerItems}>
               <TouchableOpacity
                    style={estilo.bordinha2}
                    onPress={() => setLixeiraVermelhaAbertos(!lixeiraVermelhaAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Vermelha (Plástico)</Text>
                </TouchableOpacity>
                {lixeiraVermelhaAberto && (
                    <View style={estilo.caixaClara2}>
                        <Text style={estilo.texto}>
                           <Text style={estilo.negrito}>O que descartar:</Text> Garrafas PET, embalagens de xampu e detergente, sacolas plásticas, potes de alimentos vazios, tampinhas.
                        </Text>
                    </View>
                )}
            </View>


            <View style={estilo.containerItems}>
               <TouchableOpacity
                    style={estilo.bordinha3}
                    onPress={() => setLixeiraVerdeAbertos(!lixeiraVerdeAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Verde (Vidro)</Text>
                </TouchableOpacity>
                {lixeiraVerdeAberto && (
                    <View style={estilo.caixaClara3}>
                        <Text style={estilo.texto}>
                           <Text style={estilo.negrito}>O que descartar:</Text> Garrafas de vidro, potes de conserva, frascos de perfume e copos de vidro.
                        </Text>
                    </View>
                )}
            </View>


            <View style={estilo.containerItems}>
               <TouchableOpacity
                    style={estilo.bordinha4}
                    onPress={() => setLixeiraAmarelaAbertos(!lixeiraAmarelaAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Amarela(Metal)</Text>
                </TouchableOpacity>
                {lixeiraAmarelaAberto && (
                    <View style={estilo.caixaClara4}>
                        <Text style={estilo.texto}>
                           <Text style={estilo.negrito}>O que descartar:</Text> Latinhas de alumínio (refrigerante, cerveja), latas de aço (sardinha, extrato de tomate), tampas de garrafa e papel-alumínio limpo.
                        </Text>
                    </View>
                )}
            </View>


            <View style={estilo.containerItems}>
               <TouchableOpacity
                    style={estilo.bordinha5}
                    onPress={() => setLixeiraMarromAbertos(!lixeiraMarromAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Marrom (Orgânico)</Text>
                </TouchableOpacity>
                {lixeiraMarromAberto && (
                    <View style={estilo.caixaClara5}>
                        <Text style={estilo.texto}>
                           <Text style={estilo.negrito}>O que descartar:</Text> Restos de alimentos, cascas de frutas e legumes, borra de café, saquinhos de chá e folhas secas.
                        </Text>
                    </View>
                )}
            </View>


            <View style={estilo.containerItems}>
               <TouchableOpacity
                    style={estilo.bordinha6}
                    onPress={() => setLixeiraPrataAbertos(!lixeiraPrataAberto)}
                >
                    <Image source={require('../assets/lixeira-de-reciclagem.png')} style={estilo.simbolo} />
                    <Text style={estilo.textoTitulo}>Lixeira Prata (Não Reciclável/Rejeito)</Text>
                </TouchableOpacity>
                {lixeiraPrataAberto && (
                    <View style={estilo.caixaClara6}>
                        <Text style={estilo.texto}>
                           <Text style={estilo.negrito}>O que descartar:</Text> Papel higiênico, fraldas descartáveis, absorventes, bitucas de cigarro, fitas adesivas, fotografias e espelhos.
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
    },

    titulo2: {
        fontSize: 16,
        color: '#0f2080',
        textAlign: 'center',
        marginVertical: 10,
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

    containerItems: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 15,
    },

    bordinha: {
        backgroundColor: '#046bfc',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    bordinha2: {
        backgroundColor: '#fb0404',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    bordinha3: {
        backgroundColor: '#2b8911',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    bordinha4: {
        backgroundColor: '#f7d62d',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    bordinha5: {
        backgroundColor: '#893d11',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    bordinha6: {
        backgroundColor: '#747574',
        borderRadius: 10,
        paddingVertical: 40,
        alignItems: 'center',
        zIndex: 2,
        flexDirection: 'row'
    },

    caixaClara: {
        backgroundColor: '#98bff5',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    caixaClara2: {
        backgroundColor: '#fa7878',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    caixaClara3: {
        backgroundColor: '#9ef28b',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    caixaClara4: {
        backgroundColor: '#ffe564',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    caixaClara5: {
        backgroundColor: '#875c43',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    caixaClara6: {
        backgroundColor: '#c3c5c2',
        borderRadius: 10,
        padding: 30,
        marginTop: -10,
        paddingTop: 30,
        zIndex: 1,
    },

    textoTitulo: {
        color: '#fff',
        fontSize: 15,
        fontWeight:'bold'
    },

    negrito:{
        fontWeight:'bold',
    },

    texto:{
        fontSize:15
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
        width: 24,
        height: 24,
        marginRight: 12,
        resizeMode: 'contain',
        marginLeft:'10%'
  },
});