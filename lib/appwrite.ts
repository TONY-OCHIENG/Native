import { Account, Client, Databases } from 'react-native-appwrite'

const client = new Client()
.setEndpoint(process.env.EXPO_ENDPOITN!)
.setProject(process.env.EXPO_ID!)
.setPlatform(process.env.EXPO_PLATFORM!)



