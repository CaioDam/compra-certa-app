import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ListaComprasScreen from '../screens/ListaComprasScreen';
import FavoritosScreen from '../screens/FavoritosScreen';
import PerfilScreen from '../screens/PerfilScreen';
import IconeBootstrap from '../componentes/IconeBootstrap';
import { cores } from '../theme/cores';

const Abas = createBottomTabNavigator();

export default function AbasPrincipais() {
  return (
    <Abas.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.verdeEscuro,
        tabBarInactiveTintColor: cores.cinza,
        tabBarActiveBackgroundColor: cores.verdeClaro,
        tabBarLabelPosition: Platform.OS === 'web' ? 'beside-icon' : 'below-icon',
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
        tabBarItemStyle: Platform.OS === 'web'
          ? { borderRadius: 14, marginHorizontal: 6, marginVertical: 10, paddingHorizontal: 12 }
          : undefined,
        tabBarStyle: Platform.OS === 'web'
          ? {
            position: 'absolute',
            top: 0,
            bottom: 'auto',
            left: 0,
            right: 0,
            height: 72,
            paddingHorizontal: 24,
            backgroundColor: cores.branco,
            borderTopWidth: 0,
            borderBottomWidth: 1,
            borderBottomColor: cores.cinzaClaro,
            elevation: 0,
            zIndex: 10,
          }
          : { height: 62, paddingBottom: 8, paddingTop: 6 },
      }}
    >
      <Abas.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => <IconeBootstrap nome="casa" tamanho={18} cor={color} />,
        }}
      />
      <Abas.Screen
        name="Lista"
        component={ListaComprasScreen}
        options={{
          title: 'Lista',
          tabBarIcon: ({ color }) => <IconeBootstrap nome="cesta" tamanho={18} cor={color} />,
        }}
      />
      <Abas.Screen
        name="Favoritos"
        component={FavoritosScreen}
        options={{
          title: 'Favoritos',
          tabBarIcon: ({ color }) => <IconeBootstrap nome="estrela" tamanho={18} cor={color} />,
        }}
      />
      <Abas.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <IconeBootstrap nome="pessoa" tamanho={18} cor={color} />,
        }}
      />
    </Abas.Navigator>
  );
}
