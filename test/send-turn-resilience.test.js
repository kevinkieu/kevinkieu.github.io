import { describe, it, expect, vi } from 'vitest';
import { createSendTurnResilience } from '../js/send-turn-resilience.js';

describe('Google key-first failover', () => {
  it.each([
    [403, 'Free-tier quota exceeded'],
    [429, 'Too many requests'],
    [400, 'API key not valid'],
  ])('retries a different Google key for %s without changing model', (status, message) => {
    let model = 'gemini-3.5-flash-lite';
    let key = 'bad-key';
    const setModel = vi.fn(next => (model = next));
    const setGoogleKey = vi.fn(next => (key = next));
    const showToast = vi.fn();
    window.JarvisFailover = {
      isFailoverable: () => true,
      withinBudget: () => true,
      nextTarget: () => 'gemini-3.1-flash-lite',
    };
    const resilience = createSendTurnResilience({
      getModel: () => model,
      getModelProvider: () => 'google',
      initialModel: model,
      initialTtftStart: performance.now(),
      setModel,
      setGoogleKey,
      getGoogleKey: () => key,
      setForceStreamEngine: vi.fn(),
      getAbortController: () => new AbortController(),
      getBubble: () => null,
      getSession: () => null,
      getApiKeys: () => ['bad-key', 'good-key'],
      getSessionApiKey: () => '',
      modelLabelOf: id => id,
      showToast,
    });

    expect(resilience.switchToFailoverModel(status, message)).toBe(true);
    expect(key).toBe('good-key');
    expect(model).toBe('gemini-3.5-flash-lite');
    expect(setModel).not.toHaveBeenCalled();
    expect(showToast).toHaveBeenCalled();
  });
});
