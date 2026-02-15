import { View } from 'react-native';
import { db } from '@/utils';
import AuthScreen from '../components/screens/AuthScreen';
import { HomeScreen } from '../components/screens/HomeScreen';
function App() {
  return (
    <View style={{ flex: 1 }}>
      <db.SignedIn>
        <HomeScreen />
      </db.SignedIn>
      <db.SignedOut>
        <AuthScreen />
      </db.SignedOut>
    </View>
  )
}


export default App;