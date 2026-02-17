import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { PrimaryButton } from "../../src/components/PrimaryButton";
import { coffees } from "../../src/data/coffees";
import { formatCurrency } from "../../src/utils/currency";

const sizes = ["S", "M", "L"] as const;
type Size = (typeof sizes)[number];

export default function DetailScreen() {
  const [size, setSize] = useState<Size>("M");
  const { coffeeId } = useLocalSearchParams<{ coffeeId: string }>();

  const coffee = useMemo(() => coffees.find((item) => item.id === coffeeId), [coffeeId]);

  if (!coffee) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-coffee-bg px-6">
        <Text className="text-xl font-bold text-white">Coffee not found</Text>
        <Pressable
          className="mt-4 rounded-xl bg-coffee-primary px-4 py-3"
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text className="text-sm font-semibold text-white">Back to home</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-coffee-bg">
      <ScrollView className="flex-1 px-5" contentContainerClassName="pb-6">
        <Pressable className="mb-4 mt-2" onPress={() => router.back()}>
          <Text className="text-sm text-coffee-muted">← Back</Text>
        </Pressable>

        <Image className="h-56 w-full rounded-2xl" source={{ uri: coffee.image }} />

        <Text className="mt-5 text-2xl font-bold text-white">{coffee.name}</Text>
        <Text className="mt-1 text-sm text-coffee-muted">{coffee.subtitle}</Text>
        <Text className="mt-2 text-sm font-semibold text-coffee-primary">⭐ {coffee.rating} (230)</Text>

        <Text className="mt-6 text-base font-bold text-white">Description</Text>
        <Text className="mt-2 text-sm leading-6 text-coffee-muted">{coffee.description}</Text>

        <Text className="mt-6 text-base font-bold text-white">Size</Text>
        <View className="mt-3 flex-row gap-2">
          {sizes.map((option) => {
            const active = option === size;
            return (
              <Pressable
                key={option}
                className={`flex-1 rounded-xl border px-4 py-2 ${active ? "border-coffee-primary bg-coffee-primarySoft" : "border-coffee-line bg-coffee-card"}`}
                onPress={() => setSize(option)}
              >
                <Text className={`text-center font-semibold ${active ? "text-coffee-primary" : "text-coffee-muted"}`}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View className="flex-row items-center justify-between border-t border-coffee-line bg-coffee-card px-5 py-4">
        <View>
          <Text className="text-xs text-coffee-muted">Price</Text>
          <Text className="mt-1 text-2xl font-bold text-coffee-primary">
            {formatCurrency(coffee.price)}
          </Text>
        </View>
        <PrimaryButton
          className="min-w-40"
          label="Buy Now"
          onPress={() =>
            router.push({
              pathname: "/order/checkout",
              params: { coffeeId: coffee.id, size },
            })
          }
        />
      </View>
    </SafeAreaView>
  );
}
