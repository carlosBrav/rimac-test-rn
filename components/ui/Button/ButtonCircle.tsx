import { Image } from 'expo-image';
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

interface ButtonCircleProps {
  onPress: () => void
}

export default function ButtonCircle({
  onPress
}: ButtonCircleProps){

  return <View style={styles.button_circle_container}>
    <Pressable onPress={onPress} style={{width: '100%', height: '100%', display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'}}>
      <Image 
        source={require("../../../assets/images/back_arrow_grey.png")}
        alt="back_arrow"
        style={{width: 10, height: 10}}
        />
    </Pressable>
  </View>
}


const styles = StyleSheet.create({
  button_circle_container: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#A9AFD9',
    
  }
})