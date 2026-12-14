import { state } from '../state.js';
import { setupFileInputHandler } from './fileHandler.js';
import { loadToolLogic } from '../logic/index.js';
import { createIcons, icons } from '../lib/icons.js';

const SETUP_AFTER_UPLOAD = ['sign-pdf'];

/** Wires up a tool whose HTML is already in #tool-content (rendered at build time by Astro or by setupToolInterface). */
export async function mountTool(toolId: string) {
    state.activeTool = toolId;
    createIcons({ icons });

    const fileInput = document.getElementById('file-input');
    const processBtn = document.getElementById('process-btn');
    const logic = await loadToolLogic(toolId);

    if (!fileInput && processBtn && logic?.process) {
        processBtn.onclick = () => logic.process!();
    }

    if (logic?.setup && !SETUP_AFTER_UPLOAD.includes(toolId)) {
        logic.setup();
    }

    if (fileInput) {
        setupFileInputHandler(toolId);
    }
}
