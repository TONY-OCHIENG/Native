import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { TextInput } from "react-native-paper";


export default function AuthScreen(){
    return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? "padding" : "height"}>
        <View>
            <Text>Create Account</Text>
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
        </View>
    </KeyboardAvoidingView>
}