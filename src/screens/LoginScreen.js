import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { usuarios } from '../data/usuarios'

export const LoginScreen = () => {

    const navigation = useNavigation()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = () => {
        if (email === '' || password === '') {
            window.alert('Por favor completa todos los campos')
            return
        }

        const usuarioEncontrado = usuarios.find(function(u) {
            return u.email === email && u.password === password
        })

        if (!usuarioEncontrado) {
            window.alert('El email o la contraseña son incorrectos')
            return
        }

        navigation.navigate('Home', { usuario: usuarioEncontrado })
    }

    return (
        <View style={estilos.fondoPantalla}>
            <View style={estilos.celular}>
                <View style={estilos.notch} />
                <View style={estilos.encabezado}>
                    <Text style={estilos.emoji}>🍽️</Text>
                    <Text style={estilos.titulo}>FoodStore</Text>
                    <Text style={estilos.subtitulo}>Inicia sesión para continuar</Text>
                </View>
                <View style={estilos.formulario}>
                    <Text style={estilos.etiqueta}>Email</Text>
                    <TextInput
                        style={estilos.input}
                        placeholder="tu@email.com"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <Text style={estilos.etiqueta}>Contraseña</Text>
                    <TextInput
                        style={estilos.input}
                        placeholder="Tu contraseña"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                    />
                    <TouchableOpacity style={estilos.boton} onPress={handleLogin}>
                        <Text style={estilos.textoBoton}>Ingresar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                        <Text style={estilos.enlace}>¿No tienes cuenta? Regístrate aquí</Text>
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
        minHeight: 720,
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
        backgroundColor: '#FAFAFA',
        paddingVertical: 32,
        paddingHorizontal: 24,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    emoji: {
        fontSize: 40,
        marginBottom: 8,
    },
    titulo: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    subtitulo: {
        fontSize: 13,
        color: '#9E9E9E',
        marginTop: 4,
    },
    formulario: {
        padding: 28,
    },
    etiqueta: {
        fontSize: 13,
        fontWeight: '600',
        color: '#616161',
        marginBottom: 6,
        marginTop: 16,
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
    boton: {
        backgroundColor: '#1A1A1A',
        borderRadius: 10,
        padding: 16,
        alignItems: 'center',
        marginTop: 28,
    },
    textoBoton: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    enlace: {
        color: '#9E9E9E',
        fontSize: 13,
        textAlign: 'center',
        marginTop: 20,
    },
    barraInferior: {
        width: 120,
        height: 4,
        backgroundColor: '#1A1A1A',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 12,
        marginTop: 24,
        opacity: 0.2,
    },
})

export default LoginScreen