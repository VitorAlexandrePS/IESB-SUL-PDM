import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import GerenciarDespesa from './screens/GerenciarDespesa';
import DespesaRecentes from './screens/DespesaRecentes';
import TodasDespesas from './screens/Todas Despesas';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function App() {
const Tab = createBottomTabNavigator();

function BottonTabScreen() {
  const navigation = useNavigation();

  return(
    <Tab.Navigator
    screenOptions={{ headerRight: () => <IconButton
    icon="add" size={24} onPress={() => {
      navigation.navigate('GerenciarDespesa')
    }} /> }}>
      
      <Tab.Screen name="DespesaRecentes" component={DespesaRecentes}
      options={{tabBarIcon: ({color, size}) => (<Ionicons name="hourglass"
      size={size} color={color} />),
      tabBarLabel: 'Recentes',
      title: 'Despesas Recentes',
      tabBarLabelStyle: { fontSize: 12 }}}
      />
      <Tab.Screen name="TodasDespesas" component={TodasDespesas} 
      options={{tabBarIcon: ({color, size}) => (<Ionicons name="wallet-outline"
      size={size} color={color} />),
      tabBarLabel: 'Todas',
      title: 'Todas as Despesas',
      tabBarLabelStyle: { fontSize: 12 }}}
      />

    </Tab.Navigator>
  )
}

const Stack = createNativeStackNavigator();
return (
  <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Despesas" component={BottonTabScreen}
            options = {{headerShown:false}}/>
        <Stack.Screen name="GerenciarDespesa" component={GerenciarDespesa} />
      </Stack.Navigator>
    </NavigationContainer>
    );
}

const styles = StyleSheet.create({ container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


/*    <View style={styles.container}>
      <Text>{titulo}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    margin: 20,
  }
});
*/