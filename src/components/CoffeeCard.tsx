import { Image, Pressable, Text, View } from "react-native";

import type { Coffee } from "../types/coffee";
import { formatCurrency } from "../utils/currency";

type CoffeeCardProps = {
  coffee: Coffee;
  onPress: () => void;
};

export function CoffeeCard({ coffee, onPress }: CoffeeCardProps) {
  return (
    <Pressable className="w-[48%] rounded-2xl bg-coffee-card p-2 shadow-card" onPress={onPress}>
      <Image className="h-28 w-full rounded-xl" source={{ uri: coffee.image }} />

      <View className="mt-3">
        <Text className="text-sm font-bold text-white">{coffee.name}</Text>
        <Text className="mt-1 text-xs text-coffee-muted">{coffee.subtitle}</Text>
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <Text className="text-sm font-bold text-white">{formatCurrency(coffee.price)}</Text>
        <View className="h-7 w-7 items-center justify-center rounded-lg bg-coffee-primary">
          <Text className="text-base font-bold text-white">+</Text>
        </View>
      </View>
    </Pressable>
  );
}
