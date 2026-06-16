import { StatusBar } from 'expo-status-bar';
import { useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polygon } from 'react-native-maps';
import { Picker } from '@react-native-picker/picker';

const CENTRO_CARUTAPERA = {
    latitude: -1.1967,
    longitude: -46.0200,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
};

const LOCAL_CARUTAPERA = 'Carutapera-MA - CEP 65295-000';

const bairros = [
    {
        nome: 'Eliso',
        descricao: 'O carro do lixo passará no bairro Eliso às 7h nos dias úteis e às 8h nos finais de semana.',
        cor: 'rgba(34, 197, 94, 0.22)',
        borda: '#22C55E',
        coordenadas: [
            { latitude: -1.214458, longitude: -46.030961 },
            { latitude: -1.209902, longitude: -46.026071 },
            { latitude: -1.207712, longitude: -46.028776 },
            { latitude: -1.211265, longitude: -46.032712 },
        ],
    },
    {
        nome: 'Boa Esperança',
        descricao: 'O carro do lixo passará no bairro Boa Esperança às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(59, 130, 246, 0.20)',
        borda: '#3B82F6',
        coordenadas: [
            { latitude: -1.208845, longitude: -46.020971 },
            { latitude: -1.206141, longitude: -46.023457 },
            { latitude: -1.204607, longitude: -46.021912 },
            { latitude: -1.207514, longitude: -46.019335 },
        ],
    },
    {
        nome: 'Centro',
        descricao: 'O carro do lixo passará no bairro Centro às 9h nos dias úteis e às 10h nos finais de semana.',
        cor: 'rgba(251, 191, 36, 0.22)',
        borda: '#FBBF24',
        coordenadas: [
            { latitude: -1.202113, longitude: -46.019642 },
            { latitude: -1.204478, longitude: -46.022022 },
            { latitude: -1.202782, longitude: -46.023855 },
            { latitude: -1.200297, longitude: -46.021477 },
        ],
    },
    {
        nome: 'São José',
        descricao: 'O carro do lixo passará no bairro São José às 9h nos dias úteis e às 10h nos finais de semana.',
        cor: 'rgba(244, 114, 182, 0.20)',
        borda: '#F472B6',
        coordenadas: [
            { latitude: -1.214599, longitude: -46.030890 },
            { latitude: -1.210486, longitude: -46.025999 },
            { latitude: -1.212616, longitude: -46.023898 },
            { latitude: -1.216405, longitude: -46.027894 },
        ],
    },
    {
        nome: 'Bom Jesus',
        descricao: 'O carro do lixo passará no bairro Bom Jesus às 7h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(168, 85, 247, 0.20)',
        borda: '#A855F7',
        coordenadas: [
            { latitude: -1.215509, longitude: -46.026395 },
            { latitude: -1.218520, longitude: -46.029274 },
            { latitude: -1.221971, longitude: -46.025793 },
            { latitude: -1.218530, longitude: -46.022705 },
        ],
    },
    {
        nome: 'Substação',
        descricao: 'O carro do lixo passará no bairro Substação às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(56, 189, 248, 0.20)',
        borda: '#1a5c79',
        coordenadas: [
            { latitude: -1.208144, longitude: -46.020789 },
            { latitude: -1.212413, longitude: -46.021535 },
            { latitude: -1.214539, longitude: -46.016338 },
            { latitude: -1.212242, longitude: -46.013575 },
        ],
    },
    {
        nome: 'Aparecida',
        descricao: 'O carro do lixo passará no bairro Aparecida às 9h nos dias úteis e às 10h nos finais de semana.',
        cor: 'rgba(255, 230, 0, 0.2)',
        borda: '#F87171',
        coordenadas: [
            { latitude: -1.194098, longitude: -46.01800 },
            { latitude: -1.198307, longitude: -46.013606 },
            { latitude: -1.199437, longitude: -46.014742 },
            { latitude: -1.195127, longitude: -46.018952 },
        ],
    },
    {
        nome: 'Santo Antonio',
        descricao: 'O carro do lixo passará no bairro Santo Antonio às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(20, 184, 166, 0.20)',
        borda: '#14B8A6',
        coordenadas: [
            { latitude: -1.198127, longitude: -46.021711 },
            { latitude: -1.201107, longitude: -46.018650 },
            { latitude: -1.200141, longitude: -46.017663 },
            { latitude: -1.197074, longitude: -46.020634 },
        ],
    },
    {
        nome: 'São Benedito',
        descricao: 'O carro do lixo passará no bairro São Benedito às 7h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(251, 146, 60, 0.20)',
        borda: '#FB923C',
        coordenadas: [
            { latitude: -1.206071, longitude: -46.023433 },
            { latitude: -1.204025, longitude: -46.025333 },
            { latitude: -1.207520, longitude: -46.028535 },
            { latitude: -1.209289, longitude: -46.026538 },
        ],
    },
    {
        nome: 'Santa Luzia',
        descricao: 'O carro do lixo passará no bairro Santa Luzia às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(123, 6, 6, 0.2)',
        borda: '#c0288f',
        coordenadas: [
            { latitude: -1.207629, longitude: -46.016058 },
            { latitude: -1.203398, longitude: -46.011470 },
            { latitude: -1.201594, longitude: -46.014053 },
            { latitude: -1.205663, longitude: -46.018019 },
        ],
    },
    {
        nome: 'Amim Quemel',
        descricao: 'O carro do lixo passará no bairro Amim Quemel às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(0, 14, 108, 0.2)',
        borda: '#050134',
        coordenadas: [
            { latitude: -1.217689, longitude: -46.022403 },
            { latitude: -1.214879, longitude: -46.025637 },
            { latitude: -1.212563, longitude: -46.023050 },
            { latitude: -1.215290, longitude: -46.019992 },
        ],
    },
    {
        nome: 'Perpétuo Socorro',
        descricao: 'O carro do lixo passará no bairro Perpétuo Socorro às 7h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(0, 183, 255, 0.2)',
        borda: '#FB923C',
        coordenadas: [
            { latitude: -1.200129, longitude: -46.017679 },
            { latitude: -1.198264, longitude: -46.015753 },
            { latitude: -1.195149, longitude: -46.018806 },
            { latitude: -1.196721, longitude: -46.020373 },
        ],
    },
    {
        nome: 'Santa Rita',
        descricao: 'O carro do lixo passará no bairro Santa Rita às 8h nos dias úteis e às 9h nos finais de semana.',
        cor: 'rgba(0, 183, 255, 0.2)',
        borda: '#FB923C',
        coordenadas: [
            { latitude: -1.213222, longitude: -46.022079 },
            { latitude: -1.209048, longitude: -46.026369 },
            { latitude: -1.206196, longitude: -46.023520 },
            { latitude: -1.209024, longitude: -46.020946 },
        ],
    },
];

const pontos = [
    {
        id: 1,
        nome: 'Centro de Carutapera-MA',
        descricao: `${LOCAL_CARUTAPERA}. Ponto principal da cidade e acesso rápido aos serviços locais.`,
        ...CENTRO_CARUTAPERA,
    },
    {
        id: 2,
        nome: 'Mercado Municipal',
        descricao: `${LOCAL_CARUTAPERA}. Principal ponto de comércio e abastecimento da cidade.`,
        latitude: -4.8786,
        longitude: -43.3562,
    },
    {
        id: 3,
        nome: 'Praça Principal',
        descricao: `${LOCAL_CARUTAPERA}. Área central para encontros, eventos e circulação da comunidade.`,
        latitude: -4.8798,
        longitude: -43.3538,
    },
    {
        id: 4,
        nome: 'Terminal e Transporte',
        descricao: `${LOCAL_CARUTAPERA}. Ponto de acesso para ônibus e deslocamentos da região.`,
        latitude: -4.8810,
        longitude: -43.3544,
    },
];

export default function TelaMapa() {
    const mapRef = useRef(null);
    const [selecionado, setSelecionado] = useState(pontos[0]);
    const [bairroAtivo, setBairroAtivo] = useState('Centro');

    const mapa = useMemo(() => ({
        latitude: CENTRO_CARUTAPERA.latitude,
        longitude: CENTRO_CARUTAPERA.longitude,
        latitudeDelta: CENTRO_CARUTAPERA.latitudeDelta,
        longitudeDelta: CENTRO_CARUTAPERA.longitudeDelta,
    }), []);

    const irParaCentro = () => {
        mapRef.current?.animateToRegion({
            latitude: CENTRO_CARUTAPERA.latitude,
            longitude: CENTRO_CARUTAPERA.longitude,
            latitudeDelta: 0.03,
            longitudeDelta: 0.03,
        }, 500);
        setSelecionado(pontos[0]);
        setBairroAtivo('Centro');
    };

    const abrirBairro = (bairro) => {
        setBairroAtivo(bairro.nome);
        setSelecionado({ nome: bairro.nome, descricao: bairro.descricao });
        const centro = bairro.coordenadas.reduce(
            (acc, item) => ({
                latitude: acc.latitude + item.latitude / bairro.coordenadas.length,
                longitude: acc.longitude + item.longitude / bairro.coordenadas.length,
            }),
            { latitude: 0, longitude: 0 },
        );
        mapRef.current?.animateToRegion({
            latitude: centro.latitude,
            longitude: centro.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        }, 500);
    };


    return (
        <View style={estilo.fundo}>

            <MapView
                ref={mapRef}
                style={estilo.mapa}
                initialRegion={mapa}
                showsUserLocation={false}
                showsCompass
                showsScale
            >
                {bairros.map((bairro) => (
                    <Polygon
                        key={bairro.nome}
                        coordinates={bairro.coordenadas}
                        fillColor={bairro.cor}
                        strokeColor={bairro.borda}
                        strokeWidth={2}
                        tappable={true}
                        onPress={() => {
                            abrirBairro(bairro);
                        }}
                    />
                ))}

                {pontos.map((ponto) => (
                    <Marker
                        key={ponto.id}
                        coordinate={{ latitude: ponto.latitude, longitude: ponto.longitude }}
                        title={ponto.nome}
                        description={ponto.descricao}
                        onPress={() => setSelecionado(ponto)}
                    />
                ))}
            </MapView>

            <View style={estilo.containerPicker}>
                <Text style={estilo.labelPicker}>Selecione um Bairro:</Text>
                <View style={estilo.wrapperPicker}>
                    <Picker
                        selectedValue={bairroAtivo}
                        onValueChange={(itemValue) => {
                            const bairroEncontrado = bairros.find(b => b.nome === itemValue);
                            abrirBairro(bairroEncontrado);
                        }}
                        style={estilo.picker}
                        dropdownIconColor="#F8FAFC"
                    >
                        {bairros.map((bairro) => (
                            <Picker.Item
                                key={bairro.nome}
                                label={bairro.nome}
                                value={bairro.nome}
                                color="#0F172A"
                            />
                        ))}
                    </Picker>
                </View>
            </View>

            <TouchableOpacity style={estilo.botaoCentro} onPress={irParaCentro} activeOpacity={0.85}>
                <Text style={estilo.textoBotaoCentro}>CARUTAPERA</Text>
            </TouchableOpacity>

            <View style={estilo.cardResumo}>
                <Text style={estilo.cardTitulo}>{selecionado.nome}</Text>
                <Text style={estilo.cardTexto}>{selecionado.descricao}</Text>
            </View>

            <StatusBar style="auto" />
        </View>
    );
}

const estilo = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#07111F',
    },
    cabecalho: {
        paddingHorizontal: 16,
        paddingTop: 18,
        paddingBottom: 10,
        backgroundColor: '#076ab6',
    },
    titulo: {
        color: '#F8FAFC',
        fontSize: 18,
        fontWeight: '800',
        textAlign: 'center',
    },
    subtitulo: {
        color: '#D9E3F2',
        fontSize: 12,
        textAlign: 'center',
        marginTop: 4,
    },
    mapa: {
        flex: 1,
    },
    listaBairros: {
        position: 'absolute',
        left: 10,
        right: 10,
        bottom: 140,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        borderRadius: 16,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: 'rgba(148, 163, 184, 0.18)',
    },
    chipAtivo: {
        backgroundColor: '#1D4ED8',
    },
    textoChip: {
        color: '#E5EEF9',
        fontSize: 11,
        fontWeight: '700',
    },
    textoChipAtivo: {
        color: '#EFF6FF',
    },
    botaoCentro: {
        position: 'absolute',
        top: 110,
        right: 14,
        backgroundColor: '#5c9304',
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingVertical: 10,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.18,
        shadowRadius: 8,
    },
    textoBotaoCentro: {
        color: '#EFF6FF',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1,
    },
    cardResumo: {
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: 20,
        backgroundColor: 'rgba(7, 106, 182, 1)',
        borderRadius: 20,
        padding: 14,
        borderWidth: 1,
        borderColor: 'rgba(148, 163, 184, 0.2)',
    },
    cardTitulo: {
        color: '#F8FAFC',
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 4,
    },
    cardTexto: {
        color: '#ffffff',
        fontSize: 16,
        lineHeight: 18,
    },
    botaoDetalhe: {
        marginTop: 10,
        alignSelf: 'flex-start',
        backgroundColor: '#22C55E',
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    textoBotaoDetalhe: {
        color: '#052E16',
        fontSize: 12,
        fontWeight: '800',
    },
    containerPicker: {
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: '85%', // Fica logo acima do card de informações
        backgroundColor: 'rgba(7, 106, 182, 1)',
        borderRadius: 14,
        padding: 10,
        borderWidth: 1,
        borderColor: 'rgba(75, 158, 221)',
    },
    labelPicker: {
        color: '#94A3B8',
        fontSize: 11,
        fontWeight: '700',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    wrapperPicker: {
        backgroundColor: 'rgba(75, 158, 221)',
        borderRadius: 8,
        overflow: 'hidden',
    },
    picker: {
        color: '#F8FAFC',
        height: 50,
        width: '100%',
    },
});
