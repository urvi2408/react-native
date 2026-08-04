import React from 'react';
import { Alert, Button, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CustomButton from '../common/button';
import Toast from 'react-native-toast-message';

class ClassComponent extends React.Component {
  fruit = () => {
    Toast.show({
      type: 'success', // default toast
      text1: 'Hello',
      text2: this.state.name,
    });
  }
  customToast = () => {
    Toast.show({
      type: 'withClose', // custom toast
      text1: 'Hello',
      text2: this.state.name,
      autoHide: false,
    });
  }
  constructor() {
    super();
    this.state = {
      name: "John Doe"
    }
  }
  updateName(text) {
    this.setState({ name: text })
  }
  render() {
    return (
      <View>
        <Text>Class Components</Text>
        <TextInput placeholder='Enter your name' onChangeText={(text) => this.updateName(text)} ></TextInput>
        <Text>{this.state.name}</Text>
        <Text>Route state params: {JSON.stringify(this.props.route.params)}</Text>
        <TouchableOpacity style={{ margin: 25, backgroundColor: "gray", borderRadius: 12 }} onPress={this.fruit}>
          <Text style={{ textAlign: 'center', margin: 15, }}>inbuilt toast message</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ margin: 25, backgroundColor: "gray", borderRadius: 12 }} onPress={this.customToast}>
          <Text style={{ textAlign: 'center', margin: 15, }}>custom toast message</Text>
        </TouchableOpacity>
        <Student name={this.state.name} />
        <Button
          title="Redirect to Basic Concept page "
          onPress={() => {
            this.props.navigation.navigate("Home", {
              screen: "Concepts",
            })
          }}
        // style={ButtonStyle}
        ></Button>
      </View>
    )
  }
}

class Student extends React.Component {
  render() {
    Alert.alert(this.props.name)
  }
}
export default ClassComponent;

