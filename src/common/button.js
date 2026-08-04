import { Button, TouchableOpacity, Text } from "react-native"
const CustomButton = ({ title, onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={style.button}
      activeOpacity={0.7}
    >
      <Text style={style.text}>{title}</Text>
    </TouchableOpacity>
  )
}
export default CustomButton;