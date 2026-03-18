import { Redirect } from 'expo-router';

// Entry point: always start with onboarding
export default function Index() {
  return <Redirect href="/onboarding" />;
}
