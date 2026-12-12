import '@noir-ui/tokens/tokens.css';
import '@noir-ui/css/reset.css';
import '@noir-ui/css/components.css';
import { mount } from 'svelte';
import App from './App.svelte';

mount(App, {
  target: document.getElementById('app')!
});
