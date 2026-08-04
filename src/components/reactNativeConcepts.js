import {
  StyleSheet,
  Text,
  Alert,
  TextInput,
  ScrollView,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Button,
  Platform,
  Linking,
  Modal,
} from 'react-native';
import UserData from '../components/userData';
import CompanyData from '../components/companyData';
import { useEffect, useState } from 'react';
import CustomButton from '../common/button';
import ButtonStyle from '../common/externalButtonCss';
import WebView from 'react-native-webview';
import AsyncStorage from "@react-native-async-storage/async-storage"
let age = 39;

const fruit = () => {
  return 'apple';
};
const openUrl = () => {
  Linking.openURL('https://tix.in.hrstop.com/');
};
const fruitList = [
  {
    id: 1,
    name: "Apple"
  },
  {
    id: 2,
    name: "Banana"
  },
  {
    id: 3,
    name: "Grapes"
  }]
function ReactNativeConcepts(props) {

  const setDataToAsyncStorage = async () => {
    await AsyncStorage.setItem("name", "John Doe:  Async Storage Data")
  }

  const removeDataToAsyncStorage = async () => {
    await AsyncStorage.removeItem("name")

  }

  const getDataToAsyncStorage = async () => {
    const name = await AsyncStorage.getItem("name")
    Alert.alert(name)
  }

  const name = 'John Doe';
  const [component, setComponent] = useState('');
  const [input, setInput] = useState('');
  const [selectedRadioButton, setSelectedRadioButton] = useState(1);
  const [showLoader, setShowLoader] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (component) {
      Alert.alert(`${component} Text Component`);
    }
    return () => {
      setComponent('');
    };
  }, [component]);
  const displayLoader = () => { setShowLoader(true) }
  const hideLoader = () => { setShowLoader(false) }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Platform : {Platform.OS}</Text>
      <Text>Platform : {JSON.stringify(Platform)}</Text>

      <Text style={styles.internalCss}>
        Hello Text Component : internal css
      </Text>
      <Text style={styles.text}> First Text Component </Text>
      <CustomButton
        title="Press Here : external Css"
        onPress={() => {
          setComponent('First');
        }}
        style={ButtonStyle}
      ></CustomButton>
      <Text style={styles.text}> Second Text Component </Text>
      <CustomButton
        title="Press Me Too : external Css"
        onPress={() => {
          setComponent('Second');
        }}
        style={ButtonStyle}
      ></CustomButton>
      <Text id="third" style={styles.text}>
        Third Text Component
      </Text>
      <CustomButton
        title="Press Me Too : external Css"
        onPress={() => {
          setComponent('Third');
        }}
        style={ButtonStyle}
      ></CustomButton>
      <TextInput
        placeholder="Enter your name"
        style={styles.input}
        value={input}
        onChangeText={text => {
          setInput(text);
        }}
      ></TextInput>
      <Text> Your name in Input box is {input} </Text>
      <CustomButton
        title="Clear Input : external Css"
        onPress={() => {
          setInput('');
        }}
        style={ButtonStyle}
      ></CustomButton>
      <CustomButton
        title="Redirect to class component page "
        onPress={() => {
          props.navigation.navigate("Profile", { name: "John DOe", age: "32", screen: "classComponent" })
        }}
        style={ButtonStyle}
      ></CustomButton>
      <CustomButton
        title="Open Modal and pass Data to modal"
        onPress={() => {
          setModalVisible(true)
        }}
        style={ButtonStyle}
      ></CustomButton>
      <Modal visible={!!modalVisible} transparent={true}>
        <View style={styles.modal}>
          <View style={{ backgroundColor: "white", padding: 40, borderRadius: 8, shadowOpacity: 0.80, elevation: 5 }}>
            <Text>Dummy Text</Text>
            <CustomButton
              title="Close"
              onPress={() => {
                setModalVisible(false)
              }}
              style={ButtonStyle}
            ></CustomButton>
          </View>
        </View>
      </Modal>
      <TouchableOpacity onPress={() => { setSelectedRadioButton(1) }}>
        {/* <View style={styles.radioBg}> */}
        <View style={styles.radioWrapper}>
          <View style={styles.radioButton}>
            {selectedRadioButton == 1 ?
              <View style={styles.radioBg}></View>
              : null
            }
          </View>
          <Text style={styles.radioText} >Radio1</Text>
        </View>
        {/* </View> */}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => { setSelectedRadioButton(2) }}>
        <View style={styles.radioWrapper}>
          <View style={styles.radioButton}>
            {selectedRadioButton == 2 ?
              <View style={styles.radioBg}></View>
              : null
            }
          </View>
          <Text style={styles.radioText}>Radio2</Text>
        </View>
      </TouchableOpacity >
      <Text style={styles.text}> {name} </Text>
      <Text style={{ fontSize: 30, color: 'red' }}> {age} : inline css</Text>
      <Text style={styles.text}> {fruit()} </Text>
      <Text style={styles.text}> {100 * 2} </Text>
      <Text style={styles.text}>{age == 39 ? 'above age' : 'below age'} </Text>

      <UserData name="John" />
      <CompanyData name="ABC company" />
      <CustomButton
        title="Set data from Async storage"
        onPress={() => { setDataToAsyncStorage() }}
        style={ButtonStyle}
      ></CustomButton>
      <CustomButton
        title="Remove data from Async storage"
        onPress={() => { removeDataToAsyncStorage() }}
        style={ButtonStyle}
      ></CustomButton>
      <CustomButton
        title="Get data from Async storage"
        onPress={() => { getDataToAsyncStorage() }}
        style={ButtonStyle}
      ></CustomButton>
      {/* if i have 1000 elements flatlist perform auto scroll when using map
      i must have to add scrollview component to see all the elements. */}
      {/* if i have more 1000 elements flatlist is remove other elements which are not in dom. so performance is increase and scroll smoothly */}
      {/* here i use scrollview so if i add flatview i got error so i commented flatlist here. */}
      {/* <FlatList data={fruitList} renderItem={({ item }) => <Text>{item.name}</Text>} keyExtractor={(item) => item.id} /> */}
      Map Function
      {
        fruitList.map((ele) => {
          return <Text key={ele.id}> {ele.name} </Text>
        })
      }
      {/* section List : for header or footer add in list.
      <SectionList
        sections={users}
        renderItem={({ item }) => <Text style={{ marginLeft: 13 }}>{item}</Text>}
        renderSectionHeader={({ section: { name } }) => <Text style={{ color: "red", }}>{name}</Text>}
      /> */}
      <Button title='show Loader' onPress={displayLoader}></Button>
      <View style={{ margin: 5 }}></View>

      <ActivityIndicator size={20} color="red" animating={showLoader} />
      <View style={{ margin: 5 }}></View>

      <Button title='hide Loader' onPress={hideLoader}></Button>
      <View style={{ margin: 5 }}></View>

      {showWebView && (
        <View style={{ height: 400 }}>
          <WebView source={{ uri: "https://tix.in.hrstop.com/" }} />
        </View>
      )}
      <View></View>      <View style={{ margin: 5 }}></View>

      <Button title='Open Url in same page' onPress={() => setShowWebView(true)} />
      <View style={{ margin: 5 }}></View>

      <Button title='Close Url in same page' onPress={() => setShowWebView(false)} />
      <View style={{ margin: 5 }}></View>

      <Button title="Open Url in diff tab or page " onPress={openUrl} />
    </ScrollView >
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    margin: 10,
  },
  text: { fontSize: 15 },
  internalCss: { fontSize: 15, color: 'red' },
  input: { borderColor: 'gray', borderRadius: 20, borderWidth: 3 },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 20,
    borderWidth: 2
  },
  radioWrapper: {
    flexDirection: "row"
  },
  radioBg: {
    height: 10,
    width: 10,
    borderRadius: 20,
    backgroundColor: "black",
    margin: 3
  },
  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "white",
    // height: 100,
    // width: 250
  }
});

export default ReactNativeConcepts;
