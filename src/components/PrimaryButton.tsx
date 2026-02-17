import type { PressableProps } from "react-native";
import { Pressable, Text } from "react-native";

type PrimaryButtonProps = PressableProps & {
  label: string;
  className?: string;
};

export function PrimaryButton({ label, className, ...rest }: PrimaryButtonProps) {
  return (
    <Pressable className={`rounded-2xl bg-coffee-primary py-4 ${className ?? ""}`} {...rest}>
      <Text className="text-center text-base font-bold text-white">{label}</Text>
    </Pressable>
  );
}
