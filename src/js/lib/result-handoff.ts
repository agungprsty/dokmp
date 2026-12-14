// Stores the latest generated PDF Blob in IndexedDB so a dedicated download page can access it after navigation.
const DB_NAME = 'dokmp-results';
const STORE = 'files';
const KEY = 'latest';

export interface ResultPayload {
    blob: Blob;
    filename: string;
    pageCount?: number;
    toolId?: string;
    returnUrl: string;
    createdAt: number;
}

function openDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
            if (!req.result.objectStoreNames.contains(STORE)) {
                req.result.createObjectStore(STORE);
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

export async function saveResultHandoff(payload: ResultPayload): Promise<void> {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(payload, KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
    db.close();
}

export async function loadResultHandoff(): Promise<ResultPayload | undefined> {
    const db = await openDb();
    const data = await new Promise<ResultPayload | undefined>((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(KEY);
        req.onsuccess = () => resolve(req.result as ResultPayload | undefined);
        req.onerror = () => reject(req.error);
    });
    db.close();
    return data;
}
