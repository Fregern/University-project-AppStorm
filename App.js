import { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import MenuScreen from './screens/MenuScreen';
import CartScreen from './screens/CartScreen';
import { menu } from './data/menu';
import { colors } from './styles/colors';

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [cart, setCart] = useState({});

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));

  const remove = (id) =>
    setCart((c) => {
      const next = { ...c };
      if (next[id] > 1) next[id] -= 1;
      else delete next[id];
      return next;
    });

  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const total = menu.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" />
      {screen === 'menu' ? (
        <MenuScreen
          cart={cart}
          onAdd={add}
          onRemove={remove}
          count={count}
          total={total}
          onOpenCart={() => setScreen('cart')}
        />
      ) : (
        <CartScreen
          cart={cart}
          total={total}
          onBack={() => setScreen('menu')}
          onClear={() => setCart({})}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
});
