import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "../../lib/auth-context";

function RoutGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user } = useAuth()
  const segments = useSegments()

  useEffect(() => {
    const inAuthGroup = segments[0] === "auth"
    if (!user) {
      router.replace("/auth");
    } else if (user && inAuthGroup) {
      router.replace('/Index')
    }
  },[user,segments]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RoutGuard>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </RoutGuard>
    </AuthProvider>
  );
}
