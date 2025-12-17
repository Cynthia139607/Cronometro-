import { registerRootComponent } from 'expo';

import App from './App';

// Suppress SSRProvider warning from React 18+ (it's a noop and harmless)
const originalWarn = console.warn;
console.warn = (...args) => {
  if (
    typeof args[0] === 'string' &&
    args[0].includes('SSRProvider is not necessary')
  ) {
    return; // Suppress this specific warning
  }
  originalWarn(...args);
};

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
