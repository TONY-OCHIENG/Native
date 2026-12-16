import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { Button, TextInput, useTheme } from "react-native-paper";
import { useAuth } from "./auth-context";
import { useRouter } from "expo-router";


export default function AuthScreen(){
    const [isSignup, setIsSignup] = useState<Boolean>(false)
    const [email,setEmail] = useState<string>("")
    const [password,setPassword] = useState<string>("")
    const [error,setError] = useState<string | null> ("")
    const theme = useTheme()
    const handleSwitchMode = () => {
        setIsSignup(!isSignup)
    }
    const router = useRouter()

    const { signin, signup } = useAuth()

    const handleAuthentication = async () => {
        if (!email || !password) {
            setError("Fill all fields")
            return
        }

        if (password.length < 6) {
            setError ("Password must be at least 6 characters")
            return
        }

        if (isSignup) {
            const error = await signup(email,password)
            if (error) {
                setError(error)
                return;
            } else {
                const error = await signin(email,password)
                if(error) {
                    setError(error)
                    return;
                }
            }

            router.replace('/Index')
        }

        setError(null)
    }
    return <KeyboardAvoidingView style={style.container} behavior={Platform.OS === 'ios' ? "padding" : "height"}>
        <View style={style.views}>
            <Text style={style.title}>{
             isSignup ? 'Welcome back' : 'Create Account'}
             </Text>
                <TextInput
                style={style.inputs}
                label='Email'
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="example@gmail.com"
                mode="outlined"
                onChangeText={setEmail}
                />
                <TextInput
                style={style.inputs}
                label='Password'
                autoCapitalize="none"
                secureTextEntry
                mode="outlined"
                onChangeText={setPassword}
                />
                {error && <Text style={{color: theme.colors.error}}>{error}</Text>}
                <Button onPress={handleAuthentication} style={style.buttons}  mode="contained">{isSignup ? 'Sign In' : 'Sign Up'}</Button>
                <Button onPress={handleSwitchMode}> {isSignup ? "Don't have An account Sign Up ": "Already have An account Sign In"}</Button>
        </View>
    </KeyboardAvoidingView>
}

const style = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#F5F5F5'
    },
    views: {
        flex:1,
        justifyContent:'center',
        padding:16
    },
    title: {
        textAlign:'center',
        marginBottom:10,
        fontSize:20
    },
    inputs: {
      marginBottom:8
    },
    buttons: {
        marginTop:4
    }
})