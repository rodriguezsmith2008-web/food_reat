import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'

export const ConfirmationScreen = () => {

    const navigation = useNavigation()
    const route = useRoute()
    const total = route.params?.total || 0

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <View style={estilos.contenido}>
                    <Text style={estilos.emoji}>✅</Text>
                    <Text style={estilos.titulo}>¡Pedido confirmado!</Text>
                    <Text style={estilos.subtitulo}>Tu pedido ha sido recibido y está siendo preparado</Text>

                    <View style={estilos.tarjeta}>
                        <View style={estilos.fila}>
                            <Text style={estilos.etiqueta}>Número de pedido</Text>
                            <Text style={estilos.valor}>#FD-{Math.floor(Math.random() * 9000) + 1000}</Text>
                        </View>
                        <View style={estilos.separador} />
                        <View style={estilos.fila}>
                            <Text style={estilos.etiqueta}>Total pagado</Text>
                            <Text style={estilos.valor}>${total.toLocaleString()}</Text>
                        </View>
                        <View style={estilos.separador} />
                        <View style={estilos.fila}>
                            <Text style={estilos.etiqueta}>Tiempo estimado</Text>
                            <Text style={estilos.valor}>30 - 45 min</Text>
                        </View>
                        <View style={estilos.separador} />
                        <View style={estilos.fila}>
                            <Text style={estilos.etiqueta}>Estado</Text>
                            <View style={estilos.badge}>
                                <Text style={estilos.textoBadge}>En preparación</Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={estilos.boton}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Text style={estilos.textoBoton}>Volver al inicio</Text>
                    </TouchableOpacity>
                </View>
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
    contenido: {
        flex: 1,
        padding: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emoji: {
        fontSize: 56,
        marginBottom: 16,
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitulo: {
        fontSize: 14,
        color: '#9E9E9E',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 28,
    },
    tarjeta: {
        width: '100%',
        backgroundColor: '#FAFAFA',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        marginBottom: 28,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    etiqueta: {
        fontSize: 13,
        color: '#9E9E9E',
    },
    valor: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    separador: {
        height: 1,
        backgroundColor: '#F0F0F0',
    },
    badge: {
        backgroundColor: '#E8F5E9',
        borderRadius: 20,
        paddingVertical: 4,
        paddingHorizontal: 12,
    },
    textoBadge: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
    },
    boton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        width: '100%',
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
        opacity: 0.2,
    },
})

export default ConfirmationScreen