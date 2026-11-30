/* Web Worker for Smart Sync merge (Pha 2). Import sync-merge.js (pure helpers). */
importScripts('./sync-merge.js');

self.onmessage = function (e) {
  const { token, op, payload } = e.data || {};
  let result = null;
  try {
    const M = self.SyncMerge || globalThis.SyncMerge;
    if (!M) throw new Error('SyncMerge not available');
    if (op === 'mergeMessages') {
      result = M.mergeMessages(payload.localHis, payload.remoteHis, payload.pruneFn);
    } else if (op === 'mergeSessions') {
      result = M.mergeSessions(payload.localSessions, payload.remoteSessions, payload.opts || {});
    } else if (op === 'mergeMedications') {
      result = M.mergeMedications(payload.localMeds, payload.remoteMeds, payload.opts || {});
    } else if (op === 'mergeMedHistory') {
      result = M.mergeMedHistory(payload.localHist, payload.remoteHist, payload.opts || {});
    } else {
      throw new Error('Unknown op: ' + op);
    }
  } catch (err) {
    result = { __error: String(err && err.message ? err.message : err) };
  }
  self.postMessage({ token, result });
};
