import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native'

export const ProductCard = ({ meal, onPress }) => {
    return (
        <TouchableOpacity style={estilos.tarjeta} onPress={onPress}>
            <Image
                source={{ uri: meal.strMealThumb }}
                style={estilos.imagen}
            />
            <View style={estilos.informacion}>
                <Text style={estilos.nombre} numberOfLines={2}>
                    {meal.strMeal}
                </Text>
                <Text style={estilos.categoria}>Plato especial del día</Text>
                <View style={estilos.fila}>
                    <Text style={estilos.precio}>$12.900</Text>
                    <View style={estilos.botonVer}>
                        <Text style={estilos.textoBoton}>Ver más</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const estilos = StyleSheet.create({
    tarjeta: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: 16,
        flexDirection: 'row',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    imagen: {
        width: 110,
        height: 120,
    },
    informacion: {
        flex: 1,
        padding: 16,
        justifyContent: 'space-between',
    },
    nombre: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        lineHeight: 20,
    },
    categoria: {
        fontSize: 12,
        color: '#BDBDBD',
        marginTop: 6,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    precio: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    botonVer: {
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textoBoton: {
        color: '#1A1A1A',
        fontSize: 12,
        fontWeight: '600',
    },
})