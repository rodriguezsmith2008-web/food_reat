import { useState } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { carrito, vaciarCarrito } from '../data/carrito'

export const CartScreen = () => {

    const navigation = useNavigation()
    const [items, setItems] = useState([...carrito])

    const eliminarItem = (index) => {
        carrito.splice(index, 1)
        setItems([...carrito])
    }

    const calcularTotal = () => {
        return items.length * 12900
    }

    const handlePago = () => {
        if (items.length === 0) {
            window.alert('Tu carrito está vacío')
            return
        }
        navigation.navigate('Payment', { total: calcularTotal() })
    }

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <View style={estilos.encabezado}>
                    <Text style={estilos.titulo}>Mi Carrito 🛒</Text>
                    <Text style={estilos.subtitulo}>{items.length} productos</Text>
                </View>

                {items.length === 0 ? (
                    <View style={estilos.vacio}>
                        <Text style={estilos.emojiVacio}>🛒</Text>
                        <Text style={estilos.textoVacio}>Tu carrito está vacío</Text>
                        <TouchableOpacity style={estilos.botonIr} onPress={() => navigation.navigate('Home')}>
                            <Text style={estilos.textoBotonIr}>Ver productos</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={estilos.contenedor}>
                        <FlatList
                            data={items}
                            keyExtractor={function(item, index) { return index.toString() }}
                            style={estilos.lista}
                            showsVerticalScrollIndicator={false}
                            renderItem={function({ item, index }) {
                                return (
                                    <View style={estilos.itemCarrito}>
                                        <View style={estilos.infoItem}>
                                            <Text style={estilos.nombreItem} numberOfLines={1}>{item.strMeal}</Text>
                                            <Text style={estilos.precioItem}>$12.900</Text>
                                        </View>
                                        <TouchableOpacity onPress={() => eliminarItem(index)} style={estilos.botonEliminar}>
                                            <Text style={estilos.textoEliminar}>✕</Text>
                                        </TouchableOpacity>
                                    </View>
                                )
                            }}
                        />
                        <View style={estilos.resumen}>
                            <View style={estilos.filaTotal}>
                                <Text style={estilos.textoTotal}>Subtotal</Text>
                                <Text style={estilos.valorTotal}>${calcularTotal().toLocaleString()}</Text>
                            </View>
                            <View style={estilos.filaTotal}>
                                <Text style={estilos.textoTotal}>Envío</Text>
                                <Text style={estilos.envioGratis}>Gratis</Text>
                            </View>
                            <View style={estilos.separador} />
                            <View style={estilos.filaTotal}>
                                <Text style={estilos.textoTotalFinal}>Total</Text>
                                <Text style={estilos.valorTotalFinal}>${calcularTotal().toLocaleString()}</Text>
                            </View>
                            <TouchableOpacity style={estilos.botonPagar} onPress={handlePago}>
                                <Text style={estilos.textoBotonPagar}>Proceder al pago</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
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
        paddingHorizontal: 24,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    subtitulo: {
        fontSize: 13,
        color: '#9E9E9E',
        marginTop: 2,
    },
    vacio: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emojiVacio: {
        fontSize: 48,
        marginBottom: 12,
    },
    textoVacio: {
        fontSize: 16,
        color: '#9E9E9E',
        marginBottom: 24,
    },
    botonIr: {
        backgroundColor: '#1A1A1A',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 28,
    },
    textoBotonIr: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    contenedor: {
        flex: 1,
    },
    lista: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    itemCarrito: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FAFAFA',
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    infoItem: {
        flex: 1,
    },
    nombreItem: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    precioItem: {
        fontSize: 13,
        color: '#9E9E9E',
        marginTop: 4,
    },
    botonEliminar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textoEliminar: {
        fontSize: 12,
        color: '#9E9E9E',
        fontWeight: '600',
    },
    resumen: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    filaTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    textoTotal: {
        fontSize: 14,
        color: '#9E9E9E',
    },
    valorTotal: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    envioGratis: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: '500',
    },
    separador: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginBottom: 10,
    },
    textoTotalFinal: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    valorTotalFinal: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    botonPagar: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 16,
    },
    textoBotonPagar: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    barraInferior: {
        width: 120,
        height: 4,
        backgroundColor: '#1A1A1A',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 10,
        opacity: 0.2,
    },
})

export default CartScreen