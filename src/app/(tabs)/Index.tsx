import {StyleSheet,Text, View } from 'react-native'
import { Button } from 'react-native-paper'
import { useAuth } from '../../../lib/auth-context'

export default function Index() {
  const {signout} = useAuth()
  return (
    <View
    style={styles.view}
    >
        <Text>Hello React Native</Text>  
        <Button mode='text' onPress={signout} icon={"logout"}>Sign out</Button>
    </View>
  )
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems:'center'    
  }
})
