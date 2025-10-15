import { StyleSheet, Text, TextProps } from "react-native";

type Variant = "title" | "subtitle" | "body" | "caption" | "text_button" | 'description' | 'small' | 'bigger' | 'bigcaption' | 'capitalize';
type Color = "primary_color" | "secondary_color" | "terciary_color" | "white_color" | "black_color";

interface CustomTextProps extends TextProps {
  children: React.ReactNode;
  variant?: Variant;
  color?: Color;
  bold?: boolean;
}

export default function TextComponent({
  children,
  variant = "body",
  color = "primary_color",
  bold = false,
  style,
  ...props
}: CustomTextProps) {
  return (
    <Text
      style={[
        styles[variant],
        bold && { fontWeight: "bold" },
        color && { color },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  capitalize: {
    fontSize: 32
  },
  bigger: {
    fontSize: 48,
  },
  description: {
    fontSize: 14,
  },
  title: {
    fontSize: 28,
  },
  body: {
    fontSize: 20,
  },
  caption: {
    fontSize: 24
  },
  bigcaption: {
    fontSize: 26
  },
  subtitle: {
    fontSize: 16
  },
  primary_color: {
    color: "#03050F",
  },
  text_button: {
    fontSize: 12
  },
  small: {
    fontSize: 10
  },
  secondary_color: {
    color: "#141938",
  },
  black_color: {
    color: "#0A051E",
  },
  terciary_color: {
    color: '#7981B2',
  },
  white_color: {
    color: "#FFFFFF",
  },
});
