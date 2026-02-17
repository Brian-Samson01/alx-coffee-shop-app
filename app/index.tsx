import { router } from "expo-router";
import { ImageBackground, Pressable, SafeAreaView, Text, View } from "react-native";

const heroImage =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80";

export default function OnboardingScreen() {
  return (
    <ImageBackground className="flex-1 bg-black" resizeMode="cover" source={{ uri: heroImage }}>
      <View className="absolute inset-0 bg-black/55" />
      <SafeAreaView className="flex-1 justify-end px-6 pb-10">
        <Text className="text-center text-4xl font-extrabold leading-tight text-white">
          Fall in Love with Coffee in Blissful Delight!
        </Text>
        <Text className="mt-3 px-2 text-center text-sm leading-6 text-coffee-muted">
          Welcome to your cozy coffee corner, where every cup becomes your daily boost.
        </Text>
        <Pressable
          className="mt-8 rounded-2xl bg-coffee-primary py-4"
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text className="text-center text-base font-bold text-white">Get Started</Text>
        </Pressable>
      </SafeAreaView>
    </ImageBackground>
  );
}
