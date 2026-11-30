// Baseline type declarations for the browser-global, IIFE-style modules.
// `window` carries many runtime globals published by js/globals.js and js/app.js;
// keep them permissive so checkJs can focus on local logic instead of cross-module typing.
interface Window {
  [key: string]: any;
}
declare const $: any;
declare const $$: any;
declare const ls: Storage;
declare const ss: Storage;
declare var chatHistory: any[];
declare var sessions: any[];
declare var activeId: string;
declare var DOM: any;
declare var apiKeys: any[];
declare var SAFETY: any;
declare var GoogleGenAI: any;
declare var marked: any;
declare var hljs: any;
declare var katex: any;