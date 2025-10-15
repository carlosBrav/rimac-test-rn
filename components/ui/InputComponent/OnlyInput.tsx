import { StyleSheet, Text, TextInput, View } from "react-native";

interface OnlyInputInterface {
  label: string
  onChange: (value: string) => void
  value: string
  maxLength: number
}

export default function OnlyInput({
  label = "",
  onChange,
  value = "",
  maxLength = 8
}: OnlyInputInterface) {

  return <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
        style={styles.text}
        onChangeText={(text) => onChange(text)}
        value={value}
        maxLength={maxLength}
      />
  </View>
}

const styles = StyleSheet.create({
  container:{
    width: '100%',
    borderWidth: 1,
    borderColor: '#5E6488',
    borderRadius: 8,
    padding: 16,
    height: 56
  },
  text: {
    fontSize: 16,
    color: '#03050F'
  },
  label:{
    fontSize: 12,
    color: '#5E6488'
  }
})