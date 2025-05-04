// Allows TypeScript to understand `.vue` Single File Components as valid modules
// Without this, importing `.vue` files causes TypeScript to fall back to `any` and throw errors
// This file acts as a type bridge between Vue’s SFC compiler and TypeScript

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
