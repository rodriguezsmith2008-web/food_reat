import { useState, useEffect } from 'react'
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { getDetalle } from '../services/foodService'
import { agregarAlCarrito } from '../data/carrito'

export const DetailScreen = () => {

    const navigation = useNavigation()
    const route = useRoute()
    const id = route.params.id

    const [comida, setComida] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [agregado, setAgregado] = useState(false)

    useEffect(function() {
        getDetalle(id)
            .then(function(data) {
                setComida(data)
                setCargando(false)
            })
            .catch(function() {
                window.alert('No se pudo cargar el detalle')
                setCargando(false)
            })
    }, [id])

    const handleAgregar = () => {
        agregarAlCarrito(comida)
        setAgregado(true)
        window.alert('Producto agregado al carrito')
    }

    if (cargando) {
        return (
            <View style={estilos.fondoPantalla}>
                <View style={estilos.celular}>
                    <View style={estilos.contenedorCarga}>
                        <ActivityIndicator size="large" color="#1A1A1A" />
                        <Text style={estilos.textoCarga}>Cargando...</Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Image
                        source={{ uri: comida?.strMealThumb }}
                        style={estilos.imagen}
                    />
                    <View style={estilos.contenido}>
                        <TouchableOpacity onPress={function() { navigation.goBack() }}>
                            <Text style={estilos.volver}>← Volver</Text>
                        </TouchableOpacity>
                        <Text style={estilos.nombre}>{comida?.strMeal}</Text>
                        <View style={estilos.fila}>
                            <View style={estilos.etiqueta}>
                                <Text style={estilos.textoEtiqueta}>🍽️ {comida?.strCategory}</Text>
                            </View>
                            <View style={estilos.etiqueta}>
                                <Text style={estilos.textoEtiqueta}>🌍 {comida?.strArea}</Text>
                            </View>
                        </View>
                        <Text style={estilos.precio}>$12.900</Text>
                        <View style={estilos.separador} />
                        <Text style={estilos.tituloSeccion}>Descripción</Text>
                        <Text style={estilos.descripcion}>
                            {comida?.strInstructions?.slice(0, 220)}...
                        </Text>
                        <TouchableOpacity
                            style={[estilos.boton, agregado && estilos.botonAgregado]}
                            onPress={handleAgregar}
                        >
                            <Text style={estilos.textoBoton}>
                                {agregado ? 'Agregado al carrito ✓' : 'Agregar al carrito 🛒'}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={estilos.botonCarrito}
                            onPress={() => navigation.navigate('Cart')}
                        >
                            <Text style={estilos.textoBotonCarrito}>Ver carrito</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={estilos.barraInferior} />
                </ScrollView>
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
    imagen: {
        width: '100%',
        height: 200,
    },
    contenido: {
        padding: 22,
    },
    volver: {
        fontSize: 13,
        color: '#9E9E9E',
        marginBottom: 12,
    },
    nombre: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 12,
        lineHeight: 28,
    },
    fila: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    etiqueta: {
        backgroundColor: '#F5F5F5',
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textoEtiqueta: {
        fontSize: 12,
        color: '#616161',
    },
    precio: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    separador: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginBottom: 16,
    },
    tituloSeccion: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    descripcion: {
        fontSize: 13,
        color: '#757575',
        lineHeight: 22,
        marginBottom: 24,
    },
    boton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginBottom: 10,
    },
    botonAgregado: {
        backgroundColor: '#4CAF50',
    },
    textoBoton: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    botonCarrito: {
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textoBotonCarrito: {
        color: '#1A1A1A',
        fontSize: 15,
        fontWeight: '600',
    },
    barraInferior: {
        width: 120,
        height: 4,
        backgroundColor: '#1A1A1A',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 12,
        marginTop: 16,
        opacity: 0.2,
    },
})

export default DetailScreen