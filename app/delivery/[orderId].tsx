import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, Text, View } from "react-native";

import { PrimaryButton } from "../../src/components/PrimaryButton";

export default function DeliveryScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  return (
    <SafeAreaView className="flex-1 bg-coffee-bg">
      <View className="flex-1 px-5 pt-2">
        <Pressable className="mb-4" onPress={() => router.back()}>
          <Text className="text-sm text-coffee-muted">← Back</Text>
        </Pressable>

        <View className="flex-1 items-center justify-center rounded-3xl border border-coffee-line bg-[#E7E0D7]">
          <Text className="text-2xl font-bold text-black">Delivery Map</Text>
          <Text className="mt-1 text-xs text-[#5D5348]">Integrate live tracking API next.</Text>
        </View>

        <View className="my-4 rounded-2xl border border-coffee-line bg-coffee-card p-4">
          <Text className="text-2xl font-bold text-white">10 minutes left</Text>
          <Text className="mt-1 text-xs text-coffee-muted">Order ID: {orderId}</Text>
          <View className="mt-3 h-2 overflow-hidden rounded-full bg-coffee-soft">
            <View className="h-full w-2/3 bg-coffee-success" />
          </View>
          <Text className="mt-3 text-xs leading-5 text-coffee-muted">
            Delivery partner is heading to your location. Updates will appear in real time.
          </Text>
        </View>
      </View>

      <View className="border-t border-coffee-line bg-coffee-card px-5 py-4">
        <PrimaryButton label="Back to Home" onPress={() => router.replace("/(tabs)/home")} />
      </View>
    </SafeAreaView>
  );
}
