/**
 * Tiny shared state channel between the colourway controls and the WebGL stage.
 * Module level only: never touches window/document, so it is SSR safe.
 */
type Listener = (index: number) => void;

const listeners = new Set<Listener>();
let current = 0;

export const stageBus = {
  set(index: number) {
    current = index;
    for (const listener of listeners) listener(index);
  },
  get() {
    return current;
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
