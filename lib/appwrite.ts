import { Account, Client, Databases } from 'react-native-appwrite'

export const client = new Client()
.setEndpoint(process.env.EXPO_ENDPOITN!)
.setProject(process.env.EXPO_ID!)
.setPlatform(process.env.EXPO_PLATFORM!)

export const account = new Account(client)


