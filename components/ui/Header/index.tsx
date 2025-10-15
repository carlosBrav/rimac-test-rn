import { StyleSheet, View } from "react-native";

interface ImageWithNodeProps {
  elementLeft: React.ReactNode;
  elementRight: React.ReactNode;
}

export default function HeaderComponent({
  elementLeft,
  elementRight
}: ImageWithNodeProps){

  return <View style={styles.header_container}>
    {elementLeft && elementLeft}
    {elementRight && elementRight}
  </View>
}

const styles = StyleSheet.create({
  header_container: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  }
})