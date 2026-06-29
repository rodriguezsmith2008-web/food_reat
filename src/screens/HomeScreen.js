import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { getComidas } from '../services/foodService'
import { ProductCard } from '../components/ProductCard'

export const HomeScreen = () => {

    const navigation = useNavigation()
    const route = useRoute()
    const usuario = route.params?.usuario

    const [comidas, setComidas] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(function() {
        getComidas()
            .then(function(data) {
                setComidas(data)
                setCargando(false)
            })
            .catch(function() {
                window.alert('No se pudieron cargar los productos')
                setCargando(false)
            })
    }, [])

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <View style={estilos.encabezado}>
                    <View>
                        <Text style={estilos.saludo}>Hola, {usuario?.name} 👋</Text>
                        <Text style={estilos.subtitulo}>¿Qué quieres comer hoy?</Text>
                    </View>
                    <Text style={estilos.emoji}>🍽️</Text>
                </View>
                {cargando ? (
                    <View style={estilos.contenedorCarga}>
                        <ActivityIndicator size="large" color="#1A1A1A" />
                        <Text style={estilos.textoCarga}>Cargando productos...</Text>
                    </View>
                ) : (
                    <FlatList
                        data={comidas}
                        keyExtractor={function(item) { return item.idMeal }}
                        contentContainerStyle={estilos.lista}
                        showsVerticalScrollIndicator={false}
                        renderItem={function({ item }) {
                            return (
                                <ProductCard
                                    meal={item}
                                    onPress={function() {
                                        navigation.navigate('Detail', { id: item.idMeal })
                                    }}
                                />
                            )
                        }}
                    />
                )}
                <View style={estilos.barraInferior} />
            </View>
        </View>
    )
}

const estilos = StyleSheet.create({
    fondoPantalla: {
        flex: 1,
        backgroundColor: '#D6D8DB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    celular: {
        width: 375,
        height: 760,
        backgroundColor: '#FFFFFF',
        borderRadius: 44,
        overflow: 'hidden',
        borderWidth: 8,
        borderColor: '#1A1A1A',
    },
    notch: {
        width: 120,
        height: 28,
        backgroundColor: '#1A1A1A',
        borderRadius: 20,
        alignSelf: 'center',
        marginTop: 8,
        marginBottom: 4,
    },
    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    saludo: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    subtitulo: {
        fontSize: 13,
        color: '#9E9E9E',
        marginTop: 2,
    },
    emoji: {
        fontSize: 28,
    },
    lista: {
        padding: 20,
    },
    contenedorCarga: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textoCarga: {
        color: '#9E9E9E',
        fontSize: 14,
        marginTop: 12,
    },
    barraInferior: {
        width: 120,
        height: 4,
        backgroundColor: '#1A1A1A',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 10,
        marginTop: 4,
        opacity: 0.2,
    },
})

export default HomeScreen