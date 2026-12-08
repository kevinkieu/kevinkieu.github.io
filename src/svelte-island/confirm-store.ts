import { writable } from 'svelte/store';

export type ConfirmType = 'confirm' | 'prompt';

export interface ConfirmJob {
  id: number;
  type: ConfirmType;
  message: string;
  defaultValue?: string;
  resolve: (value: boolean | string | null) => void;
}

export const confirmQueue = writable<ConfirmJob[]>([]);

let seq = 0;

export function enqueueConfirm(type: ConfirmType, message: string, defaultValue?: string) {
  return new Promise<boolean | string | null>(resolve => {
    confirmQueue.update(q => [
      ...q,
      { id: ++seq, type, message, defaultValue, resolve },
    ]);
  });
}

export function settleCurrent(value: boolean | string | null) {
  confirmQueue.update(q => {
    const [, ...rest] = q;
    const current = q[0];
    if (current) current.resolve(value);
    return rest;
  });
}
