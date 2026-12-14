import { loadResultHandoff } from './lib/result-handoff.js';
import { downloadFile, formatBytes } from './utils/helpers.js';

const init = async () => {
    const readyBox = document.getElementById('download-ready');
    const emptyBox = document.getElementById('download-empty');
    const continueSection = document.getElementById('download-continue');
    const nameEl = document.getElementById('download-filename');
    const metaEl = document.getElementById('download-meta');
    const downloadBtn = document.getElementById('download-btn');
    const gdriveBtn = document.getElementById('gdrive-btn');
    const dropboxBtn = document.getElementById('dropbox-btn');
    const statusEl = document.getElementById('download-status');
    const backBtn = document.getElementById('back-tool-btn') as HTMLAnchorElement | null;

    if (!readyBox || !emptyBox) return;

    try {
        const payload = await loadResultHandoff();
        if (!payload?.blob) {
            emptyBox.classList.remove('hidden');
            return;
        }

        const { blob, filename, pageCount, toolId, returnUrl } = payload;

        if (continueSection && toolId && continueSection.dataset.related) {
            try {
                const map = JSON.parse(continueSection.dataset.related) as Record<string, { name: string; subtitle: string; href: string }[]>;
                const items = map[toolId];
                const grid = continueSection.querySelector('.download-continue-grid');
                if (items?.length && grid) {
                    grid.textContent = '';
                    for (const item of items) {
                        const a = document.createElement('a');
                        a.href = item.href;
                        a.className = 'download-continue-card';
                        const nameSpan = document.createElement('span');
                        nameSpan.className = 'download-continue-name';
                        nameSpan.textContent = item.name;
                        const descSpan = document.createElement('span');
                        descSpan.className = 'download-continue-desc';
                        descSpan.textContent = item.subtitle;
                        a.append(nameSpan, descSpan);
                        grid.appendChild(a);
                    }
                }
            } catch { /* fall back to server-rendered default cards */ }
        }

        if (nameEl) nameEl.textContent = filename;
        if (metaEl) {
            const pagesLabel = metaEl.dataset.pagesLabel ?? 'hlm';
            metaEl.textContent = pageCount
                ? `${formatBytes(blob.size)} • ${pageCount} ${pagesLabel}`
                : formatBytes(blob.size);
        }
        if (backBtn) {
            if (returnUrl) backBtn.href = returnUrl;
            const tpl = backBtn.dataset.backTemplate;
            const namesJson = backBtn.dataset.toolNames;
            if (toolId && tpl && namesJson) {
                try {
                    const names = JSON.parse(namesJson) as Record<string, string>;
                    if (names[toolId]) backBtn.textContent = `← ${tpl.replace('{name}', names[toolId])}`;
                } catch { /* keep fallback text */ }
            }
        }

        const showStatus = (msg: string) => {
            if (!statusEl) return;
            statusEl.textContent = msg;
            statusEl.classList.remove('hidden');
        };

        downloadBtn?.addEventListener('click', () => {
            downloadFile(blob, filename);
            showStatus(downloadBtn.dataset.doneMsg ?? '');
        });

        const saveToCloud = async (cloudUrl: string, msg: string) => {
            const file = new File([blob], filename, { type: blob.type || 'application/pdf' });
            if (navigator.canShare?.({ files: [file] })) {
                try {
                    await navigator.share({ files: [file], title: filename });
                    return;
                } catch (err: any) {
                    if (err?.name === 'AbortError') return;
                }
            }
            downloadFile(blob, filename);
            showStatus(msg);
            setTimeout(() => window.open(cloudUrl, '_blank', 'noopener,noreferrer'), 250);
        };

        gdriveBtn?.addEventListener('click', () =>
            saveToCloud('https://drive.google.com/drive/my-drive', gdriveBtn.dataset.hint ?? ''));

        dropboxBtn?.addEventListener('click', () =>
            saveToCloud('https://www.dropbox.com/home', dropboxBtn.dataset.hint ?? ''));

        readyBox.classList.remove('hidden');
        continueSection?.classList.remove('hidden');

        // Auto-download once on arrival; manual button remains available as fallback.
        downloadFile(blob, filename);
    } catch {
        emptyBox.classList.remove('hidden');
    }
};

document.addEventListener('DOMContentLoaded', init);
