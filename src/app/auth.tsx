import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";


export default function AuthScreen(){
    const [isSignup, setIsSignup] = useState<Boolean>(false)
    const handleSwitchMode = () => {
        setIsSignup(!isSignup)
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
                />
                <TextInput
                style={style.inputs}
                label='Password'
                autoCapitalize="none"
                keyboardType="email-address"
                mode="outlined"
                />
                <Button style={style.buttons} onPress={handleSwitchMode} mode="contained">{isSignup ? 'Sign In' : 'Sign Up'}</Button>
                <Button> {isSignup ? 'Already have An account Sign In' : "Don't have An account Sign Up"}</Button>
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
        marginBottom:10
    },
    inputs: {
      marginBottom:8
    },
    buttons: {
        marginTop:4
    }
})