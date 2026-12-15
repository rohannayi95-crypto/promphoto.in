/**
 * Shared Rotate, Flip, Brightness & Contrast toolbar for FormPhoto.in tools.
 * Renders an offscreen transformed canvas only when adjustments are active.
 */
(function () {
    const LABELS = {
        gu: {
            rotate: '↻ 90° ફેરવો',
            flip: '⇄ ફ્લિપ',
            brightness: '☀️ અજવાળું (Brightness)',
            contrast: '🌗 કોન્ટ્રાસ્ટ (Contrast)',
            reset: 'રીસેટ',
            change: 'બીજો ફોટો પસંદ કરો'
        },
        hi: {
            rotate: '↻ 90° घुमाएँ',
            flip: '⇄ फ्लिप',
            brightness: '☀️ चमक (Brightness)',
            contrast: '🌗 कंट्रास्ट (Contrast)',
            reset: 'रीसेट',
            change: 'दूसरी फोटो चुनें'
        },
        en: {
            rotate: '↻ Rotate 90°',
            flip: '⇄ Flip',
            brightness: '☀️ Brightness',
            contrast: '🌗 Contrast',
            reset: 'Reset',
            change: 'Change Photo'
        }
    };

    let rawImage = null;
    let rotation = 0;
    let flipH = false;
    let brightness = 100;
    let contrast = 100;
    let onChangeCb = null;
    let barEl = null;
    let showTone = true;
    let pickBtnSelector = null;

    function getLang() {
        return localStorage.getItem('formphoto_lang') || 'gu';
    }

    function buildTransformed() {
        if (!rawImage) return null;
        if (rotation === 0 && !flipH && brightness === 100 && contrast === 100) {
            return rawImage;
        }
        const srcW = rawImage.naturalWidth || rawImage.width;
        const srcH = rawImage.naturalHeight || rawImage.height;
        const swapped = rotation === 90 || rotation === 270;
        const outW = swapped ? srcH : srcW;
        const outH = swapped ? srcW : srcH;

        const c = document.createElement('canvas');
        c.width = outW;
        c.height = outH;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);

        if ('filter' in ctx && (brightness !== 100 || contrast !== 100)) {
            ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        }

        ctx.save();
        ctx.translate(outW / 2, outH / 2);
        if (rotation) ctx.rotate((rotation * Math.PI) / 180);
        if (flipH) ctx.scale(-1, 1);
        ctx.drawImage(rawImage, -srcW / 2, -srcH / 2, srcW, srcH);
        ctx.restore();
        return c;
    }

    function syncUI() {
        if (!barEl) return;
        const t = LABELS[getLang()] || LABELS.gu;
        const rotBtn = barEl.querySelector('[data-fp="rotate"]');
        const flipBtn = barEl.querySelector('[data-fp="flip"]');
        const rstBtn = barEl.querySelector('[data-fp="reset"]');
        const chgBtn = barEl.querySelector('[data-fp="change"]');
        const brLbl = barEl.querySelector('[data-fp="br-lbl"]');
        const ctLbl = barEl.querySelector('[data-fp="ct-lbl"]');
        const brVal = barEl.querySelector('[data-fp="br-val"]');
        const ctVal = barEl.querySelector('[data-fp="ct-val"]');
        const brSlider = barEl.querySelector('[data-fp="br-slider"]');
        const ctSlider = barEl.querySelector('[data-fp="ct-slider"]');

        if (rotBtn) rotBtn.textContent = t.rotate + (rotation ? ` (${rotation}°)` : '');
        if (flipBtn) flipBtn.textContent = t.flip;
        if (rstBtn) rstBtn.textContent = t.reset;
        if (chgBtn) chgBtn.textContent = t.change;
        if (brLbl) brLbl.textContent = t.brightness;
        if (ctLbl) ctLbl.textContent = t.contrast;
        if (brVal) brVal.textContent = `${brightness}%`;
        if (ctVal) ctVal.textContent = `${contrast}%`;
        if (brSlider) brSlider.value = brightness;
        if (ctSlider) ctSlider.value = contrast;
    }

    function emitChange() {
        syncUI();
        if (typeof onChangeCb === 'function' && rawImage) {
            onChangeCb(buildTransformed());
        }
    }

    function createBar(anchorEl) {
        if (barEl) return;
        barEl = document.createElement('div');
        barEl.id = 'fp-adjust-bar';
        barEl.className = 'hidden bg-white rounded-2xl p-3.5 sm:p-4 space-y-3 border border-slate-200/80 shadow-sm';

        const toneHtml = showTone ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div class="space-y-1">
                    <div class="flex justify-between text-[11px] font-bold text-slate-700">
                        <span data-fp="br-lbl"></span>
                        <span data-fp="br-val" class="text-blue-700">100%</span>
                    </div>
                    <input type="range" data-fp="br-slider" min="75" max="125" step="2" value="100" class="w-full cursor-pointer accent-blue-600">
                </div>
                <div class="space-y-1">
                    <div class="flex justify-between text-[11px] font-bold text-slate-700">
                        <span data-fp="ct-lbl"></span>
                        <span data-fp="ct-val" class="text-blue-700">100%</span>
                    </div>
                    <input type="range" data-fp="ct-slider" min="75" max="125" step="2" value="100" class="w-full cursor-pointer accent-blue-600">
                </div>
            </div>` : '';

        const changeHtml = pickBtnSelector
            ? `<button type="button" data-fp="change" class="px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold cursor-pointer transition"></button>`
            : '';

        barEl.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-1.5">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-fp="rotate" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-800 text-[11px] font-bold cursor-pointer transition"></button>
                    <button type="button" data-fp="flip" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-800 text-[11px] font-bold cursor-pointer transition"></button>
                    ${changeHtml}
                </div>
                <button type="button" data-fp="reset" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-[11px] font-bold cursor-pointer transition"></button>
            </div>
            ${toneHtml}
        `;

        anchorEl.insertAdjacentElement('afterend', barEl);

        barEl.querySelector('[data-fp="rotate"]').addEventListener('click', () => {
            rotation = (rotation + 90) % 360;
            emitChange();
        });
        barEl.querySelector('[data-fp="flip"]').addEventListener('click', () => {
            flipH = !flipH;
            emitChange();
        });
        barEl.querySelector('[data-fp="reset"]').addEventListener('click', () => {
            rotation = 0;
            flipH = false;
            brightness = 100;
            contrast = 100;
            emitChange();
        });
        if (pickBtnSelector) {
            const cb = barEl.querySelector('[data-fp="change"]');
            if (cb) cb.addEventListener('click', () => {
                const inp = document.querySelector(pickBtnSelector);
                if (inp) inp.click();
            });
        }
        if (showTone) {
            barEl.querySelector('[data-fp="br-slider"]').addEventListener('input', e => {
                brightness = parseInt(e.target.value, 10) || 100;
                emitChange();
            });
            barEl.querySelector('[data-fp="ct-slider"]').addEventListener('input', e => {
                contrast = parseInt(e.target.value, 10) || 100;
                emitChange();
            });
        }
        syncUI();
    }

    window.FormPhotoAdjust = {
        init(opts) {
            showTone = opts.showToneControls !== false;
            onChangeCb = opts.onChange;
            pickBtnSelector = opts.fileInputSelector || null;
            if (opts.anchorEl) createBar(opts.anchorEl);
        },
        setSource(img, cb) {
            rawImage = img;
            rotation = 0;
            flipH = false;
            brightness = 100;
            contrast = 100;
            if (cb) onChangeCb = cb;
            if (barEl) barEl.classList.remove('hidden');
            syncUI();
        },
        updateLang() {
            syncUI();
        }
    };
})();
