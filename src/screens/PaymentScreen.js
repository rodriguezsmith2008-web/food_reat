import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { vaciarCarrito } from '../data/carrito'

export const PaymentScreen = () => {

    const navigation = useNavigation()
    const route = useRoute()
    const total = route.params?.total || 0

    const [numeroTarjeta, setNumeroTarjeta] = useState('')
    const [nombre, setNombre] = useState('')
    const [vencimiento, setVencimiento] = useState('')
    const [cvv, setCvv] = useState('')
    const [metodo, setMetodo] = useState('tarjeta')

    const handlePagar = () => {
        if (metodo === 'tarjeta') {
            if (numeroTarjeta === '' || nombre === '' || vencimiento === '' || cvv === '') {
                window.alert('Por favor completa todos los campos')
                return
            }
        }
        vaciarCarrito()
        navigation.navigate('Confirmation', { total: total })
    }

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={estilos.encabezado}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Text style={estilos.volver}>← Volver</Text>
                        </TouchableOpacity>
                        <Text style={estilos.titulo}>Método de pago</Text>
                    </View>

                    <View style={estilos.contenido}>
                        <View style={estilos.totalBox}>
                            <Text style={estilos.textoTotal}>Total a pagar</Text>
                            <Text style={estilos.valorTotal}>${total.toLocaleString()}</Text>
                        </View>

                        <Text style={estilos.seccion}>Selecciona un método</Text>
                        <View style={estilos.metodos}>
                            <TouchableOpacity
                                style={[estilos.metodo, metodo === 'tarjeta' && estilos.metodoActivo]}
                                onPress={() => setMetodo('tarjeta')}
                            >
                                <Text style={estilos.emojiMetodo}>💳</Text>
                                <Text style={estilos.textoMetodo}>Tarjeta</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[estilos.metodo, metodo === 'efectivo' && estilos.metodoActivo]}
                                onPress={() => setMetodo('efectivo')}
                            >
                                <Text style={estilos.emojiMetodo}>💵</Text>
                                <Text style={estilos.textoMetodo}>Efectivo</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[estilos.metodo, metodo === 'nequi' && estilos.metodoActivo]}
                                onPress={() => setMetodo('nequi')}
                            >
                                <Text style={estilos.emojiMetodo}>📱</Text>
                                <Text style={estilos.textoMetodo}>Nequi</Text>
                            </TouchableOpacity>
                        </View>

                        {metodo === 'tarjeta' && (
                            <View style={estilos.formulario}>
                                <Text style={estilos.etiqueta}>Número de tarjeta</Text>
                                <TextInput
                                    style={estilos.input}
                                    placeholder="1234 5678 9012 3456"
                                    value={numeroTarjeta}
                                    onChangeText={setNumeroTarjeta}
                                    maxLength={19}
                                    keyboardType="numeric"
                                />
                                <Text style={estilos.etiqueta}>Nombre en la tarjeta</Text>
                                <TextInput
                                    style={estilos.input}
                                    placeholder="Juan Pérez"
                                    value={nombre}
                                    onChangeText={setNombre}
                                />
                                <View style={estilos.fila}>
                                    <View style={estilos.mitad}>
                                        <Text style={estilos.etiqueta}>Vencimiento</Text>
                                        <TextInput
                                            style={estilos.input}
                                            placeholder="MM/AA"
                                            value={vencimiento}
                                            onChangeText={setVencimiento}
                                            maxLength={5}
                                        />
                                    </View>
                                    <View style={estilos.mitad}>
                                        <Text style={estilos.etiqueta}>CVV</Text>
                                        <TextInput
                                            style={estilos.input}
                                            placeholder="123"
                                            value={cvv}
                                            onChangeText={setCvv}
                                            maxLength={3}
                                            keyboardType="numeric"
                                            secureTextEntry={true}
                                        />
                                    </View>
                                </View>
                            </View>
                        )}

                        {metodo === 'efectivo' && (
                            <View style={estilos.mensajeMetodo}>
                                <Text style={estilos.emojiGrande}>💵</Text>
                                <Text style={estilos.textoMensaje}>Paga en efectivo al recibir tu pedido</Text>
                            </View>
                        )}

                        {metodo === 'nequi' && (
                            <View style={estilos.mensajeMetodo}>
                                <Text style={estilos.emojiGrande}>📱</Text>
                                <Text style={estilos.textoMensaje}>Se enviará un cobro a tu número de Nequi registrado</Text>
                            </View>
                        )}

                        <TouchableOpacity style={estilos.boton} onPress={handlePagar}>
                            <Text style={estilos.textoBoton}>Confirmar pago</Text>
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
    encabezado: {
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    volver: {
        fontSize: 13,
        color: '#9E9E9E',
        marginBottom: 8,
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    contenido: {
        padding: 24,
    },
    totalBox: {
        backgroundColor: '#FAFAFA',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    textoTotal: {
        fontSize: 14,
        color: '#9E9E9E',
    },
    valorTotal: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    seccion: {
        fontSize: 13,
        fontWeight: '600',
        color: '#616161',
        marginBottom: 12,
    },
    metodos: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    metodo: {
        flex: 1,
        alignItems: 'center',
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FAFAFA',
    },
    metodoActivo: {
        borderColor: '#1A1A1A',
        backgroundColor: '#F5F5F5',
    },
    emojiMetodo: {
        fontSize: 22,
        marginBottom: 4,
    },
    textoMetodo: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    formulario: {
        marginBottom: 8,
    },
    etiqueta: {
        fontSize: 12,
        fontWeight: '600',
        color: '#616161',
        marginBottom: 6,
        marginTop: 14,
    },
    input: {
        backgroundColor: '#F7F7F7',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        padding: 14,
        fontSize: 15,
        color: '#1A1A1A',
    },
    fila: {
        flexDirection: 'row',
        gap: 12,
    },
    mitad: {
        flex: 1,
    },
    mensajeMetodo: {
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#FAFAFA',
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    emojiGrande: {
        fontSize: 36,
        marginBottom: 12,
    },
    textoMensaje: {
        fontSize: 14,
        color: '#9E9E9E',
        textAlign: 'center',
        lineHeight: 22,
    },
    boton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 24,
    },
    textoBoton: {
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
        marginBottom: 12,
        marginTop: 16,
        opacity: 0.2,
    },
})

export default PaymentScreen