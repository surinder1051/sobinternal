interface SafariPrivateResult {
  isPrivate: boolean;
  method: string;
}

interface WindowExtended extends Window {
  openDatabase?: any;
}

declare const window: WindowExtended;

export class SafariPrivateDetector {
  static async detectSafariPrivate(): Promise<SafariPrivateResult> {
    return new Promise((resolve) => {
      let callbackSettled = false;

      function callback(isPrivate: boolean, method: string) {
        if (callbackSettled) return;
        callbackSettled = true;
        resolve({ isPrivate, method });
      }

      // Check if it's Safari first
      if (!this.isSafari()) {
        callback(false, 'Not Safari browser');
        return;
      }

      // Safari detection methods based on detectIncognito
      async function modernSafariTest(): Promise<void> {
        try {
          await navigator.storage?.getDirectory();
          callback(false, 'Modern Safari - storage.getDirectory() success');
        } catch (e) {
          const message = (e instanceof Error && typeof e.message === 'string') ? e.message : String(e);
          const isPrivate = message.includes('unknown transient reason');
          callback(isPrivate, `Modern Safari - storage.getDirectory() error: ${isPrivate ? 'Private' : 'Normal'}`);
        }
      }

      function safari13to18Test(): void {
        const tmp = String(Math.random());
        
        try {
          const dbReq = indexedDB.open(tmp, 1);
          
          dbReq.onupgradeneeded = (ev) => {
            const db = (ev.target as IDBOpenDBRequest).result;
            
            try {
              db.createObjectStore('t', { autoIncrement: true }).put(new Blob());
              callback(false, 'Safari 13-18 - IndexedDB Blob test passed (Normal mode)');
            } catch (err) {
              const message = (err instanceof Error && typeof err.message === 'string') ? err.message : String(err);
              const isPrivate = message.includes('are not yet supported');
              callback(isPrivate, `Safari 13-18 - IndexedDB Blob test: ${isPrivate ? 'Private (Blob not supported)' : 'Normal'}`);
            } finally {
              db.close();
              indexedDB.deleteDatabase(tmp);
            }
          };
          
          dbReq.onerror = () => callback(false, 'Safari 13-18 - IndexedDB open error (assuming normal)');
        } catch {
          callback(false, 'Safari 13-18 - IndexedDB exception (assuming normal)');
        }
      }

      function oldSafariTest(): void {
        const openDB = window.openDatabase;
        const storage = window.localStorage;
        
        try {
          openDB?.(null, null, null, null);
        } catch (e) {
          callback(true, 'Old Safari - openDatabase failed (Private mode)');
          return;
        }
        
        try {
          storage.setItem('safari_private_test', '1');
          storage.removeItem('safari_private_test');
          callback(false, 'Old Safari - localStorage test passed (Normal mode)');
        } catch (e) {
          callback(true, 'Old Safari - localStorage test failed (Private mode)');
        }
      }

      async function runSafariTest(): Promise<void> {
        if (typeof navigator.storage?.getDirectory === 'function') {
          // Modern Safari (Safari 17+)
          await modernSafariTest();
        } else if (navigator.maxTouchPoints !== undefined) {
          // Safari 13-18 (iOS/Touch devices)
          safari13to18Test();
        } else {
          // Older Safari versions
          oldSafariTest();
        }
      }

      runSafariTest().catch(() => {
        callback(false, 'Safari detection failed - assuming normal mode');
      });
    });
  }
  static isSafari(): boolean {
    let toFixedEngineID = 0;
    const neg = parseInt("-1");
    try {
      neg.toFixed(neg);
    } catch (e) {
      toFixedEngineID = (e as Error).message.length;
    }
    return toFixedEngineID === 44 || toFixedEngineID === 43;
  }
}

export async function detectSafariPrivate(): Promise<boolean> {
  try {
    const result = await SafariPrivateDetector.detectSafariPrivate();
    console.log(`Safari private detection: ${result.isPrivate} (${result.method})`);
    return result.isPrivate;
  } catch (error) {
    console.error('Safari private detection failed:', error);
    return true;
  }
}

export default SafariPrivateDetector;