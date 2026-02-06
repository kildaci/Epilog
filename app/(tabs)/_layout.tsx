import { Redirect, Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { isLoggedIn, isGuest } = useAuth();
  const { user } = useUser();

  // login değil, guest değil → welcome
  if (!isLoggedIn && !isGuest) {
    return <Redirect href="/welcome" />;
  }

  // login ama profil yok → edit-profile
  if (isLoggedIn && !isGuest && !user.hasProfile) {
    return <Redirect href="/edit-profile" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarLabelStyle: {
          fontFamily: "Playfair",
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="Epilog"
        options={{
          title: "Epilog",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="house.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="paperplane.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
