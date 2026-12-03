// Baseline type declarations for the browser-global, IIFE-style modules.
// Các biến lõi ($, $$, ls, ss, sessions, activeId, chatHistory, apiKeys, SAFETY,
// GoogleGenAI, DOM…) do js/globals.js khai báo trực tiếp ở classic-script scope,
// nên KHÔNG khai báo lại ở đây (TS6200 trùng tên). File này chỉ giữ Window index.
interface Window {
  [key: string]: any;
}
