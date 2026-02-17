import type { Coffee } from "../types/coffee";

export const coffees: Coffee[] = [
  {
    id: "coffee-1",
    name: "Caffe Mocha",
    subtitle: "Deep Foam",
    description:
      "A rich espresso with steamed milk and a smooth chocolate profile that keeps every sip warm and balanced.",
    category: "Macchiato",
    rating: 4.8,
    price: 4.53,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "coffee-2",
    name: "Flat White",
    subtitle: "Espresso",
    description:
      "Double espresso folded into velvety micro-foam for a creamy mouthfeel with a robust finish.",
    category: "Latte",
    rating: 4.6,
    price: 3.53,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "coffee-3",
    name: "Caramel Americano",
    subtitle: "Classic Blend",
    description:
      "Bold americano with subtle caramel notes, crafted for a clean body and deep aroma.",
    category: "Americano",
    rating: 4.7,
    price: 4.12,
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1f760?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "coffee-4",
    name: "Latte Premium",
    subtitle: "Milk Foam",
    description:
      "Silky steamed milk and espresso blend finished with thick foam for a gentle sweet aftertaste.",
    category: "Latte",
    rating: 4.9,
    price: 4.99,
    image:
      "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80",
  },
];
