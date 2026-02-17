import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Image, Pressable, SafeAreaView, Text, View } from "react-native";

import { PrimaryButton } from "../../src/components/PrimaryButton";
import { coffees } from "../../src/data/coffees";
import { formatCurrency } from "../../src/utils/currency";

export default function CheckoutScreen() {
  const [qty, setQty] = useState(1);
  const { coffeeId, size } = useLocalSearchParams<{ coffeeId: string; size?: string }>();

  const coffee = useMemo(() => coffees.find((item) => item.id === coffeeId), [coffeeId]);

  if (!coffee) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-coffee-bg px-6">
        <Text className="text-xl font-bold text-white">Order data missing</Text>
        <Pressable
          className="mt-4 rounded-xl bg-coffee-primary px-4 py-3"
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text className="text-sm font-semibold text-white">Back to home</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const subtotal = coffee.price * qty;
  const delivery = 1;
  const total = subtotal + delivery;

  return (
    <SafeAreaView className="flex-1 bg-coffee-bg">
      <View className="flex-1 px-5">
        <Pressable className="mb-4 mt-2" onPress={() => router.back()}>
          <Text className="text-sm text-coffee-muted">← Back</Text>
        </Pressable>

        <Text className="text-3xl font-bold text-white">Order</Text>

        <View className="mt-5 rounded-2xl border border-coffee-line bg-coffee-card p-4">
          <Text className="text-sm font-bold text-white">Delivery Address</Text>
          <Text className="mt-2 text-sm text-white">Jl. Kpg Sutoyo</Text>
          <Text className="mt-1 text-xs text-coffee-muted">Kpg. Sutoyo No.620, Bilzen</Text>
        </View>

        <View className="mt-4 flex-row items-center rounded-2xl border border-coffee-line bg-coffee-card p-3">
          <Image className="h-14 w-14 rounded-xl" source={{ uri: coffee.image }} />
          <View className="ml-3 flex-1">
            <Text className="text-sm font-bold text-white">{coffee.name}</Text>
            <Text className="mt-1 text-xs text-coffee-muted">
              {coffee.subtitle} · Size {size ?? "M"}
            </Text>
          </View>

          <View className="flex-row items-center gap-2">
            <Pressable
              className="h-8 w-8 items-center justify-center rounded-lg border border-coffee-line"
              onPress={() => setQty((prev) => Math.max(1, prev - 1))}
            >
              <Text className="text-base font-bold text-white">-</Text>
            </Pressable>
            <Text className="w-4 text-center text-sm font-semibold text-white">{qty}</Text>
            <Pressable
              className="h-8 w-8 items-center justify-center rounded-lg border border-coffee-line"
              onPress={() => setQty((prev) => prev + 1)}
            >
              <Text className="text-base font-bold text-white">+</Text>
            </Pressable>
          </View>
        </View>

        <View className="mt-4 rounded-2xl border border-coffee-line bg-coffee-card p-4">
          <Text className="text-sm font-bold text-white">Payment Summary</Text>
          <View className="mt-4 flex-row justify-between">
            <Text className="text-sm text-coffee-muted">Price</Text>
            <Text className="text-sm text-white">{formatCurrency(subtotal)}</Text>
          </View>
          <View className="mt-3 flex-row justify-between">
            <Text className="text-sm text-coffee-muted">Delivery Fee</Text>
            <Text className="text-sm text-white">{formatCurrency(delivery)}</Text>
          </View>
          <View className="mt-4 border-t border-coffee-line pt-3">
            <View className="flex-row justify-between">
              <Text className="text-sm font-bold text-white">Total</Text>
              <Text className="text-sm font-bold text-coffee-primary">{formatCurrency(total)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="border-t border-coffee-line bg-coffee-card px-5 py-4">
        <PrimaryButton
          label="Order"
          onPress={() =>
            router.push({
              pathname: "/delivery/[orderId]",
              params: { orderId: "cof-1001" },
            })
          }
        />
      </View>
    </SafeAreaView>
  );
}
