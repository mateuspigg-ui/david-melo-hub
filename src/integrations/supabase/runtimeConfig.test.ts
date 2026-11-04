import { describe, expect, it } from 'vitest';
import { getBackendConfig } from './runtimeConfig';

describe('backend connection', () => {
  it('uses the connected Cloud instead of the retired backend', () => {
    expect(getBackendConfig({
      VITE_SUPABASE_URL: 'https://mvpzmklogavzncqlqjla.supabase.co',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'configured-public-key',
    })).toEqual({
      url: 'https://mvpzmklogavzncqlqjla.supabase.co',
      publishableKey: 'configured-public-key',
    });
  });

  it('does not fall back to another backend when configuration is missing', () => {
    expect(() => getBackendConfig({})).toThrow('A conexão do Lovable Cloud não está configurada.');
  });
});