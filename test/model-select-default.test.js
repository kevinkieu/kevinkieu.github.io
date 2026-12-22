import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadModule(relativePath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relativePath), 'utf8');
  eval(code);
}

describe('rebuildModelSelect — default model guard', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '<select id="model-select"></select>';
    loadModule('js/provider-registry.js');
    loadModule('js/model-registry.js');
    loadModule('js/dynamic-providers-crud.js');
    loadModule('js/dynamic-providers-config-sync.js');
    loadModule('js/dynamic-providers-runtime.js');
    loadModule('js/dynamic-providers.js');
  });

  it('uses global default model instead of hydrogen when select is empty', () => {
    localStorage.setItem('jarvis_global_model', 'gemini-3.6-flash');
    localStorage.setItem('jarvis_global_model_provider', 'google');
    window.DynamicProviders.init();
    const sel = document.getElementById('model-select');
    // selectModelOption should have selected gemini-3.6-flash
    expect(sel.value).toBe('gemini-3.6-flash');
  });

  it('falls back to hydrogen when no global default', () => {
    window.DynamicProviders.init();
    const sel = document.getElementById('model-select');
    expect(sel.value).toBe('gemini-4-hydrogen');
  });
});
