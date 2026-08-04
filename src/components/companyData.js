import { View, Text } from "react-native"

const CompanyData = ({ name }) => {
  return (
    <View>
      <Text>Name:{name} : using Props</Text>
    </View>
  );
};
export default CompanyData;