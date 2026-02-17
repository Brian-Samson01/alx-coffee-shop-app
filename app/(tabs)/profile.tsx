import { SafeAreaView, Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-coffee-bg px-8">
      <View className="rounded-2xl border border-coffee-line bg-coffee-card p-5">
        <Text className="text-center text-2xl font-bold text-white">Profile</Text>
        <Text className="mt-2 text-center text-sm text-coffee-muted">
          Account and payment settings are managed here.
        </Text>
      </View>
    </SafeAreaView>
  );
}
