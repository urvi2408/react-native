import { Button, Text, TouchableOpacity, View } from 'react-native';
import ReactNativeConcepts from './src/components/reactNativeConcepts';
import ClassComponent from './src/components/classComponent';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Toast from 'react-native-toast-message';

const TopTabs = createMaterialTopTabNavigator();
const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const Login = () => {
  return <Text>Login</Text>;
};

const Signup = () => {
  return <Text>Signup</Text>;
};
const toastConfig = {
  withClose: (
    { text1, text2 }: any, // ✅ simplest fix
  ) => (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#333',
        padding: 15,
        borderRadius: 10,
        marginHorizontal: 10,
        alignItems: 'center',
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {text1 || ''}
        </Text>
        <Text style={{ color: 'white' }}>{text2 || ''}</Text>
      </View>

      <TouchableOpacity onPress={() => Toast.hide()}>
        <Text style={{ color: 'white', fontSize: 20 }}>✖</Text>
      </TouchableOpacity>
    </View>
  ),
};
const TopTabScreen = () => {
  return (
    <TopTabs.Navigator>
      <TopTabs.Screen name="Login" component={Login} />
      <TopTabs.Screen name="Signup" component={Signup} />
      <TopTabs.Screen name="classComponent" component={ClassComponent} />
    </TopTabs.Navigator>
  );
};
const Home = () => {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Login" component={Login} />
      <Tabs.Screen name="Signup" component={Signup} />
      <Tabs.Screen name="Concepts" component={ReactNativeConcepts} />
    </Tabs.Navigator>
  );
};

function App() {
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Profile"
          screenOptions={{
            headerStyle: { backgroundColor: 'yellow' },
            headerTintColor: 'blue',
            headerTitleStyle: { fontSize: 10 },
          }}
        >
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Profile"
            component={TopTabScreen}
            options={{
              headerStyle: { backgroundColor: 'skyblue' },
              headerTintColor: 'white',
              headerTitleStyle: { fontSize: 25 },
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast config={toastConfig} />
    </>
  );
}

export default App;
