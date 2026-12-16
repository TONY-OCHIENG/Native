import { Stack } from "expo-router";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { AuthProvider } from "./auth-context";

function RoutGuard({ children }: { children: React.ReactNode}) {
    const router = useRouter()
    const isAuth = false 

    useEffect(() => {
        if (isAuth) {
            router.replace('/auth')
        }
    })

    return <>{children}</>
}

export default function RootLayout(){
  return( 
    <AuthProvider>
      <RoutGuard>
        <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
      </Stack>
      </RoutGuard>
    </AuthProvider>
  )
}