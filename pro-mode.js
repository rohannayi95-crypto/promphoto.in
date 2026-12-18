/**
 * Global Simple (સાદું) vs Pro (પ્રોફેશનલ) Mode Controller for FormPhoto.in
 * Injects a clean Mode Toggle into <header> and applies Corporate Pro UI CSS + Pro feature toggles.
 */
(function () {
    const MODE_KEY = 'formphoto_mode';

    const MODE_LABELS = {
        gu: { simple: 'સાદું', pro: 'Pro', tip: 'સાદું અથવા પ્રોફેશનલ મોડ બદલો' },
        hi: { simple: 'सादा', pro: 'Pro', tip: 'सादा या प्रोफेशनल मोड बदलें' },
        en: { simple: 'Simple', pro: 'Pro', tip: 'Switch Simple or Pro Mode' }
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
            body.pro-ui .clay-surface,
            body.pro-ui .clay-card,
            body.pro-ui .clay-box {
                border-radius: 14px !important;
                box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04) !important;
                border: 1px solid #cbd5e1 !important;
            }
            body.pro-ui .clay-card:hover {
                transform: translateY(-2px) !important;
                border-color: #3b82f6 !important;
                box-shadow: 0 8px 20px rgba(30, 64, 175, 0.12) !important;
            }
            body.pro-ui .clay-pill {
                border-radius: 10px !important;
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
            body.pro-ui .clay-pill.text-white {
                background: #0f172a !important;
                border-color: #0f172a !important;
                color: #ffffff !important;
            }
            body.pro-ui .clay-icon-bubble {
                border-radius: 12px !important;
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12) !important;
            }
            body.pro-ui .clay-action-btn,
            body.pro-ui .clay-preset-btn {
                border-radius: 10px !important;
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12) !important;
            }
            body.pro-ui .clay-dropzone {
                border-radius: 14px !important;
                border-style: dashed !important;
                border-color: #94a3b8 !important;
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
                border-radius: 12px;
                background: #e2e8f0;
                border: 1px solid #cbd5e1;
                gap: 2px;
            }
            #fp-mode-toggle button {
                padding: 4px 10px;
                border-radius: 9px;
                font-size: 11px;
                font-weight: 800;
                line-height: 1.25;
                cursor: pointer;
                transition: all 0.15s ease;
                color: #475569;
                white-space: nowrap;
            }
            #fp-mode-toggle button.fp-mode-active {
                background: #ffffff;
                color: #0f172a;
                box-shadow: 0 1px 3px rgba(15, 23, 42, 0.15);
            }
            #fp-mode-toggle button[data-mode="pro"].fp-mode-active {
                background: #0f172a;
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

    function init() {
        injectStyles();
        applyMode(getMode(), false);
        mountHeaderToggle();

        // Keep labels synced when page language switches
        ['lang-gu', 'lang-hi', 'en', 'lang-en'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', () => setTimeout(syncButtonLabels, 20));
        });
    }

    window.FormPhotoMode = {
        get: getMode,
        set: (m) => applyMode(m, true),
        isPro: () => getMode() === 'pro',
        syncLabels: syncButtonLabels
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
