import { View, Text } from "react-native"

const UserData = ({ name }) => {
  return (
    <View>
      <Text>Name:{name} : using Props</Text>
    </View>
  );
};
export default UserData;