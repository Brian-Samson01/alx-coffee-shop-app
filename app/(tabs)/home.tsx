import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from "react-native";

import { CoffeeCard } from "../../src/components/CoffeeCard";
import { coffees } from "../../src/data/coffees";

const categories = ["All Coffee", "Macchiato", "Latte", "Americano"] as const;
type Category = (typeof categories)[number];

export default function HomeScreen() {
  const [category, setCategory] = useState<Category>("All Coffee");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return coffees.filter((coffee) => {
      const matchesCategory = category === "All Coffee" || coffee.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        coffee.name.toLowerCase().includes(query.toLowerCase()) ||
        coffee.subtitle.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <SafeAreaView className="flex-1 bg-coffee-bg">
      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-8">
        <View className="pt-2">
          <Text className="text-xs text-coffee-muted">Location</Text>
          <Text className="mt-1 text-sm font-semibold text-white">Bilzen, Tanjungbalai</Text>
        </View>

        <View className="mt-4 flex-row items-center gap-2">
          <TextInput
            className="flex-1 rounded-xl border border-coffee-line bg-coffee-card px-4 py-3 text-sm text-white"
            placeholder="Search coffee"
            placeholderTextColor="#8A8279"
            value={query}
            onChangeText={setQuery}
          />
          <Pressable className="h-11 w-11 items-center justify-center rounded-xl bg-coffee-primary">
            <Text className="text-lg text-white">⚙</Text>
          </Pressable>
        </View>

        <View className="mt-5 rounded-2xl bg-coffee-soft p-4">
          <Text className="w-20 rounded-md bg-black/30 px-2 py-1 text-center text-xs font-semibold text-white">
            Promo
          </Text>
          <Text className="mt-3 text-xl font-bold text-white">Buy 1 get 1 free</Text>
          <Text className="mt-1 text-sm text-coffee-muted">
            Special blend for your evening routine.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="mt-5 gap-2"
        >
          {categories.map((item) => {
            const active = item === category;
            return (
              <Pressable
                key={item}
                className={`rounded-xl px-4 py-2 ${active ? "bg-coffee-primary" : "bg-coffee-card"}`}
                onPress={() => setCategory(item)}
              >
                <Text className={`text-xs font-semibold ${active ? "text-white" : "text-coffee-muted"}`}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View className="mt-5 flex-row flex-wrap justify-between gap-y-4">
          {filtered.map((coffee) => (
            <CoffeeCard
              key={coffee.id}
              coffee={coffee}
              onPress={() =>
                router.push({
                  pathname: "/detail/[coffeeId]",
                  params: { coffeeId: coffee.id },
                })
              }
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
