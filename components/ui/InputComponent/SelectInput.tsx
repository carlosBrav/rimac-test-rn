import { SelectType } from "@/types/select-types";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface SelectInputProps {
  valueSelect: string;
  onSelect: (value: string) => void;
  valueInput: string;
  onChangeInput: (value: string) => void;
  selectList: SelectType[];
  label: string
  maxLength: number
}

export default function SelectInputComponent({
  valueSelect = "",
  valueInput = "",
  onChangeInput,
  onSelect,
  selectList = [],
  label = "",
  maxLength = 8
}: SelectInputProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left_input}>
        <Dropdown
          style={[styles.dropdown]}
          //placeholderStyle={styles.placeholderStyle}
          //selectedTextStyle={styles.selectedTextStyle}
          //inputSearchStyle={styles.inputSearchStyle}
          //iconStyle={styles.iconStyle}
          data={selectList}
          maxHeight={300}
          labelField="label"
          valueField="value"
          //placeholder={!isFocus ? 'Select item' : '...'}
          searchPlaceholder="Search..."
          value={valueSelect}
          //onFocus={() => setIsFocus(true)}
          //onBlur={() => setIsFocus(false)}
          /* onChange={item => {
            setValue(item.value);
            setIsFocus(false);
          }} */
          onChange={(item) => onSelect(item)}
        />
      </View>
      <View style={styles.rigth_input}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={styles.text}
          onChangeText={(text) => onChangeInput(text)}
          value={valueInput}
          maxLength={maxLength}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#5E6488",
    display: 'flex',
    flexDirection: 'row',
    borderRadius: 8,
    height: 56,
  },
  left_input: {
    borderRightWidth: 1,
    borderRightColor: "#5E6488",
    padding: 15,
    flex: 1, 
    display: 'flex', 
    flexDirection: 'row', 
    justifyContent: 'center' 
  },
  rigth_input: {
    flex: 2,
    padding: 15,
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center',
    alignItems: 'flex-start' 
  },
  dropdown: {
    height: "100%",
    borderWidth: 0,
    width: '100%',
  },
  text: {
    fontSize: 16,
    color: "#03050F",
  },
  label: {
    fontSize: 12,
    color: "#5E6488",
  },
});
