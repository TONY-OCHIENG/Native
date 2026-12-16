import { Tabs } from "expo-router";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{
            headerStyle: {backgroundColor:'#F5F5F5'},
            headerShadowVisible: false,
            tabBarStyle:{
                backgroundColor: '#F5F5F5',
                borderTopWidth:0,
                elevation: 0,
                shadowOpacity: 0
            },
            tabBarActiveTintColor: '#6200EE',
            tabBarInactiveTintColor: '#66666'
            }}>
            <Tabs.Screen
                name="Index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome5 name="home" size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="Login"
                options={{ title: "Login" }}
            />
        </Tabs>
    );
}  