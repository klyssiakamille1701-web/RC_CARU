import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Tela1 from './telas/tela1';
import Tela2 from './telas/tela2';
import Tela3 from './telas/tela3';
import Tela4 from './telas/tela4';
import Tela5 from './telas/tela5';
import Tela6 from './telas/tela6';
import Tela7 from './telas/tela7';
import TelaMapa from './telas/telaMapa';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={Tela1} />
        <Stack.Screen name=" " component={Tela2} />
        <Stack.Screen name="SUSTENTABILIDADE" component={Tela3} />
        <Stack.Screen name="DESCARTE" component={Tela4} />
        <Stack.Screen name="MOTIVACAO" component={Tela5} />
        <Stack.Screen name="ENTENDA" component={Tela6} />
        <Stack.Screen name="OUVIDORIA" component={Tela7} />
        <Stack.Screen name="MAPA" component={TelaMapa} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}