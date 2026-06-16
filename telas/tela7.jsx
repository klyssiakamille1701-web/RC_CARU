import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
    const navigation = useNavigation();
    const [nomeDigitado, setNomeDigitado] = useState('');
    const [emailDigitado, setEmailDigitado] = useState('');
    const [telefoneDigitado, setTelefoneDigitado] = useState('');
    const [enderecoDigitado, setEnderecoDigitado] = useState('');
    const [bairroDigitado, setBairroDigitado] = useState('');
    const [comentarioDigitado, setComentarioDigitado] = useState('');


      const lidarComEnvio = () => {
        if (!nomeDigitado.trim() && !comentarioDigitado.trim()) {
            Alert.alert("Aviso", "Por favor, preencha a manifestação antes de enviar.");
            return;
        }
         Alert.alert("Sucesso", "Sua manifestação foi enviada com sucesso!");
        setNomeDigitado('');
        setEmailDigitado('');
        setTelefoneDigitado('');
        setEnderecoDigitado('');
        setBairroDigitado('');
        setComentarioDigitado('');
    };

    return (
        <View style={estilo.fundo}>

            <View style={estilo.margemTopo}>
                <Text style={estilo.titulo}>OUVIDORIA</Text>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>

                <Text style={estilo.titulo2}>
                    DESCREVA SUA MANIFESTAÇÃO ABAIXO
                </Text>


                <Text style={estilo.texto}>Nome</Text>
                <View style={estilo.botao}>
                    <TextInput
                        style={estilo.textoBotao}
                        placeholder="EX: Eline Guerra"
                        placeholderTextColor='#848484'
                        value={nomeDigitado}
                        onChangeText={(valor) => setNomeDigitado(valor)}
                    />
                </View>


                <Text style={estilo.texto}>E-mail</Text>
                <View style={estilo.botao}>
                        <TextInput
                            style={estilo.textoBotao}
                            placeholder="EX: elineguerra@gmail.com"
                            placeholderTextColor='#848484'
                            value={emailDigitado}
                            onChangeText={(valor) => setEmailDigitado(valor)}
                        />
                </View>


                 <Text style={estilo.texto}>Telefone</Text>
                <View style={estilo.botao}>
                        <TextInput
                            style={estilo.textoBotao}
                            placeholder="EX: 98987542635"
                            placeholderTextColor='#848484'
                            value={telefoneDigitado}
                            onChangeText={(valor) => setTelefoneDigitado(valor)}
                        />
                </View>


                <Text style={estilo.texto}>Endereço</Text>
                <View style={estilo.botao}>
                        <TextInput
                            style={estilo.textoBotao}
                            placeholder="EX: Rua, Travessa, Avenida..."
                            placeholderTextColor='#848484'
                            value={enderecoDigitado}
                            onChangeText={(valor) => setEnderecoDigitado(valor)}
                        />
                </View>


                <Text style={estilo.texto}>Bairro</Text>
                <View style={estilo.botao}>
                        <TextInput
                            style={estilo.textoBotao}
                            placeholder="EX: Boa Esperança"
                            placeholderTextColor='#848484'
                            value={bairroDigitado}
                            onChangeText={(valor) => setBairroDigitado(valor)}
                        />
                </View>


                <Text style={estilo.texto}>Comentário</Text>
                <View style={estilo.botao2}>
                        <TextInput
                            style={estilo.textoBotao}
                            placeholder=" "
                            placeholderTextColor='#848484'
                            value={comentarioDigitado}
                            onChangeText={(valor) => setComentarioDigitado(valor)}
                        />
                </View>


                 <TouchableOpacity style={estilo.botaoEnviar} onPress={lidarComEnvio} activeOpacity={0.8}>
                    <Text style={estilo.textoBotaoEnviar}>ENVIAR</Text>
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
        backgroundColor: '#d8d8dd',
        padding: 0,
        marginHorizontal: 20,
        marginVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },

    
    botao2: {
        backgroundColor: '#d8d8dd',
        padding: 50,
        marginHorizontal: 20,
        marginVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },

    textoBotao: {
        color: '#000000',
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

    img2: {
        width: 30,
        height: 30,
        marginRight: 10,
    },

    texto: {
        color: '#000000',
        fontSize: 15,
        flex: 1,
        textAlign: 'justify',
        fontWeight: 'bold',
        marginLeft:'5% '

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
        height: '75%',
        marginRight: '10%'
    },

    textoBotaoEnviar: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },

    botaoEnviar: {
        backgroundColor: '#2b8911',
        height: 50,
        marginHorizontal: 20,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 25,
        elevation: 3,
    }
});