import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppDataProvider } from '../src/context/AppDataContext';
import '../global.css';

export default function RootLayout() {
  return (
    <AppDataProvider>
      <StatusBar style="light" />
      <Slot />
    </AppDataProvider>
  );
}
