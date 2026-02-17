import { SafeAreaView, Text, View } from "react-native";

export default function FavoritesScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-coffee-bg px-8">
      <View className="rounded-2xl border border-coffee-line bg-coffee-card p-5">
        <Text className="text-center text-2xl font-bold text-white">Favorites</Text>
        <Text className="mt-2 text-center text-sm text-coffee-muted">
          Your saved coffees will appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}
