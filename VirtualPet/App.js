
import { StatusBar } from 'expo-status-bar';
import PetScreen from './src/screens/PetScreen';


export default function App() {
  return (
    <>
      <PetScreen />
      <StatusBar style="auto" />
    </>
  );
}