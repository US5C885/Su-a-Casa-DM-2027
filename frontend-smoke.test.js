import test from 'node:test';
import assert from 'node:assert/strict';

const root = { innerHTML: '' };
const store = new Map();
globalThis.localStorage = {
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, String(value)),
};
globalThis.window = { confirm: () => true };
globalThis.document = {
  documentElement: { lang: '' },
  activeElement: null,
  visibilityState: 'visible',
  getElementById: (id) => id === 'app' ? root : null,
  querySelectorAll: () => [],
  addEventListener: () => {},
};
globalThis.setInterval = () => 1;
globalThis.fetch = async () => ({
  ok: true,
  json: async () => ({ activities: [{
    id: 'treino-funcional',
    name: { es: 'Entrenamiento funcional', pt: 'Treino Funcional', en: 'Functional Training' },
    spokenLanguages: ['PT', 'ES'],
    slots: [{ id: 'treino-funcional-0800', startTime: '08:00', capacity: 20, registered: 0, remaining: 20, isFull: false }],
  }] }),
});

test('renders the Spanish mobile registration shell with server activities', async () => {
  await import('../public/app.js');
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.match(root.innerHTML, /Elegí tu próxima actividad/);
  assert.match(root.innerHTML, /Entrenamiento funcional/);
  assert.match(root.innerHTML, /Nombre y apellido completos/);
  assert.equal(document.documentElement.lang, 'es');
});
