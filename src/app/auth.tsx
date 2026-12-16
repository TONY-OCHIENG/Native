import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";


export default function AuthScreen(){
    const [isSignup, setIsSignup] = useState<Boolean>(false)
    const handleSwitchMode = () => {
        setIsSignup(!isSignup)
    }
    return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? "padding" : "height"}>
        <View>
            <Text>{
             isSignup ? 'Welcome back' : 'Create Account'}
             </Text>
                <TextInput
                label='Email'
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="example@gmail.com"
                mode="outlined"
                />
                <TextInput
                label='Password'
                autoCapitalize="none"
                keyboardType="email-address"
                mode="outlined"
                />
                <Button onPress={handleSwitchMode} mode="contained">{isSignup ? 'Sign In' : 'Sign Up'}</Button>
                <Button> {isSignup ? 'Already have An account Sign In' : "Don't have An ccount Sign Up"}</Button>
        </View>
    </KeyboardAvoidingView>
}