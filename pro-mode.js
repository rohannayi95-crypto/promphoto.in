/**
 * Global Simple (સાદું) vs Pro Studio (પ્રો સ્ટુડિયો) Controller for FormPhoto.in
 * Transforms visual UI into an executive corporate workbench & unlocks Pro features + Custom Presets.
 */
(function () {
    const MODE_KEY = 'formphoto_mode';
    const PRESETS_KEY = 'formphoto_pro_presets_v1';

    const MODE_LABELS = {
        gu: {
            simple: 'સાદું',
            pro: 'પ્રો સ્ટુડિયો',
            tip: 'સાદું અથવા પ્રો સ્ટુડિયો મોડ બદલો'
        },
        hi: {
            simple: 'सादा',
            pro: 'प्रो स्टूडियो',
            tip: 'सादा या प्रो स्टूडियो मोड बदलें'
        },
        en: {
            simple: 'Simple',
            pro: 'Pro Studio',
            tip: 'Switch Simple or Pro Studio Mode'
        }
    };

    function getMode() {
        return localStorage.getItem(MODE_KEY) === 'pro' ? 'pro' : 'simple';
    }

    function getLang() {
        return localStorage.getItem('formphoto_lang') || 'gu';
    }

    function injectStyles() {
        if (document.getElementById('fp-pro-style')) return;
        const st = document.createElement('style');
        st.id = 'fp-pro-style';
        st.textContent = `
            body.pro-ui {
                background-color: #f1f5f9 !important;
                color: #0f172a !important;
            }
            /* Executive Dark Topbar in Pro Mode */
            body.pro-ui header > div:first-child {
                background: #0f172a !important;
                border-color: #1e293b !important;
                border-radius: 14px !important;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18) !important;
                color: #f8fafc !important;
            }
            body.pro-ui header > div:first-child span.text-slate-900,
            body.pro-ui header > div:first-child a {
                color: #f8fafc !important;
            }
            body.pro-ui header > div:first-child .clay-pill {
                background: #1e293b !important;
                border-color: #334155 !important;
                color: #e2e8f0 !important;
            }
            body.pro-ui header > div:first-child .clay-pill button:not(.clay-btn-active) {
                color: #e2e8f0 !important;
            }
            body.pro-ui header > div:first-child .clay-btn-active {
                background: #2563eb !important;
                color: #ffffff !important;
                box-shadow: none !important;
            }
            body.pro-ui .clay-surface,
            body.pro-ui .clay-card,
            body.pro-ui .clay-box {
                border-radius: 12px !important;
                box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04) !important;
                border: 1px solid #cbd5e1 !important;
            }
            body.pro-ui .clay-card:hover {
                transform: translateY(-2px) !important;
                border-color: #2563eb !important;
                box-shadow: 0 10px 24px rgba(30, 64, 175, 0.12) !important;
            }
            body.pro-ui .clay-pill {
                border-radius: 8px !important;
                box-shadow: none !important;
                border: 1px solid #cbd5e1 !important;
                background: #f8fafc !important;
            }
            body.pro-ui .clay-pill.bg-blue-600,
            body.pro-ui .clay-pill.bg-indigo-600,
            body.pro-ui .clay-pill.bg-emerald-600,
            body.pro-ui .clay-pill.bg-rose-600,
            body.pro-ui .clay-pill.bg-sky-600,
            body.pro-ui .clay-pill.bg-violet-600,
            body.pro-ui .clay-pill.bg-red-600,
            body.pro-ui .clay-pill.text-white {
                background: #0f172a !important;
                border-color: #0f172a !important;
                color: #ffffff !important;
            }
            body.pro-ui .clay-icon-bubble {
                border-radius: 10px !important;
                box-shadow: none !important;
            }
            body.pro-ui .clay-action-btn,
            body.pro-ui .clay-preset-btn {
                border-radius: 10px !important;
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12) !important;
            }
            body.pro-ui .clay-dropzone {
                border-radius: 12px !important;
                border-style: dashed !important;
                border-color: #94a3b8 !important;
            }
            body.pro-ui .fp-emoji {
                display: none !important;
            }
            .pro-only { display: none; }
            body.pro-ui .pro-only { display: block; }
            .pro-only-flex { display: none; }
            body.pro-ui .pro-only-flex { display: flex; }
            .pro-only-grid { display: none; }
            body.pro-ui .pro-only-grid { display: grid; }
            body.pro-ui .simple-only { display: none !important; }
            #fp-mode-toggle {
                display: inline-flex;
                align-items: center;
                padding: 2px;
                border-radius: 10px;
                background: #e2e8f0;
                border: 1px solid #cbd5e1;
                gap: 2px;
            }
            body.pro-ui #fp-mode-toggle {
                background: #1e293b;
                border-color: #334155;
            }
            #fp-mode-toggle button {
                padding: 4px 9px;
                border-radius: 8px;
                font-size: 11px;
                font-weight: 800;
                line-height: 1.25;
                cursor: pointer;
                transition: all 0.15s ease;
                color: #475569;
                white-space: nowrap;
            }
            body.pro-ui #fp-mode-toggle button {
                color: #94a3b8;
            }
            #fp-mode-toggle button.fp-mode-active {
                background: #ffffff;
                color: #0f172a;
                box-shadow: 0 1px 3px rgba(15, 23, 42, 0.15);
            }
            #fp-mode-toggle button[data-mode="pro"].fp-mode-active {
                background: #2563eb;
                color: #ffffff;
            }
        `;
        document.head.appendChild(st);
    }

    function syncButtonLabels() {
        const wrap = document.getElementById('fp-mode-toggle');
        if (!wrap) return;
        const lang = getLang();
        const t = MODE_LABELS[lang] || MODE_LABELS.gu;
        const mode = getMode();
        wrap.title = t.tip;
        const sBtn = wrap.querySelector('[data-mode="simple"]');
        const pBtn = wrap.querySelector('[data-mode="pro"]');
        if (sBtn) {
            sBtn.textContent = t.simple;
            sBtn.classList.toggle('fp-mode-active', mode === 'simple');
        }
        if (pBtn) {
            pBtn.textContent = t.pro;
            pBtn.classList.toggle('fp-mode-active', mode === 'pro');
        }
    }

    function applyMode(mode, emitEvent) {
        const clean = mode === 'pro' ? 'pro' : 'simple';
        localStorage.setItem(MODE_KEY, clean);
        if (document.body) {
            document.body.classList.toggle('pro-ui', clean === 'pro');
        }
        syncButtonLabels();
        if (emitEvent) {
            window.dispatchEvent(new CustomEvent('formphoto:mode', { detail: { mode: clean } }));
        }
    }

    function mountHeaderToggle() {
        if (document.getElementById('fp-mode-toggle')) return;
        const headerRight = document.querySelector('header .max-w-6xl > div:last-child, header .max-w-5xl > div:last-child');
        if (!headerRight) return;

        const wrap = document.createElement('div');
        wrap.id = 'fp-mode-toggle';
        wrap.setAttribute('role', 'group');
        wrap.innerHTML = `
            <button type="button" data-mode="simple"></button>
            <button type="button" data-mode="pro"></button>
        `;
        wrap.querySelector('[data-mode="simple"]').addEventListener('click', () => applyMode('simple', true));
        wrap.querySelector('[data-mode="pro"]').addEventListener('click', () => applyMode('pro', true));
        headerRight.insertBefore(wrap, headerRight.firstChild);
        syncButtonLabels();
    }

    function loadPresets() {
        try { return JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]'); }
        catch (e) { return []; }
    }

    function savePreset(preset) {
        const list = loadPresets().filter(p => p.name !== preset.name);
        list.unshift(preset);
        localStorage.setItem(PRESETS_KEY, JSON.stringify(list.slice(0, 6)));
        return list;
    }

    function deletePreset(name) {
        const list = loadPresets().filter(p => p.name !== name);
        localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
        return list;
    }

    function init() {
        injectStyles();
        applyMode(getMode(), false);
        mountHeaderToggle();

        ['lang-gu', 'lang-hi', 'lang-en'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', () => setTimeout(syncButtonLabels, 20));
        });

        ['changeLanguage', 'applyLanguage', 'setLang'].forEach(fnName => {
            if (typeof window[fnName] === 'function' && !window[fnName].__fpWrapped) {
                const orig = window[fnName];
                const wrapped = function () {
                    const r = orig.apply(this, arguments);
                    setTimeout(syncButtonLabels, 0);
                    return r;
                };
                wrapped.__fpWrapped = true;
                window[fnName] = wrapped;
            }
        });

        if (window.MutationObserver && document.documentElement) {
            new MutationObserver(() => syncButtonLabels()).observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['lang']
            });
        }
    }

    window.FormPhotoMode = {
        get: getMode,
        set: (m) => applyMode(m, true),
        isPro: () => getMode() === 'pro',
        syncLabels: syncButtonLabels,
        loadPresets,
        savePreset,
        deletePreset
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
