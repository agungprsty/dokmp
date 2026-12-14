// Client entry for standalone tool pages (/id/<slug>, /en/<slug>). The tool UI is already in the HTML (rendered by Astro).
import { mountTool } from './handlers/mountTool.js';
import { dom, hideAlert, setGridRequestHandler } from './ui.js';
import { resetState } from './state.js';
import { setMessages } from '../i18n/runtime.js';

const toolId = document.getElementById('tool-interface')!.dataset.toolId!;
const initialHtml = dom.toolContent.innerHTML;

dom.alertOkBtn.addEventListener('click', hideAlert);

// Code that used to "go back to the grid" after an error now resets the tool in place.
setGridRequestHandler(() => {
    resetState();
    dom.toolContent.innerHTML = initialHtml;
    mountTool(toolId);
});

(async () => {
    // Indonesian is the source language of every t() call; only English needs a dictionary.
    if (document.documentElement.lang === 'en') {
        setMessages((await import('../i18n/messages-en.js')).messagesEn);
    }
    await mountTool(toolId);
})();
