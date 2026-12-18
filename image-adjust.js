/**
 * Shared Rotate, Flip, Brightness, Contrast & Performance Scheduler for FormPhoto.in tools.
 */
(function () {
    const LABELS = {
        gu: {
            rotate: '↻ 90° ફેરવો',
            flip: '⇄ ફ્લિપ',
            crop: '✂️ ક્રોપ',
            brightness: 'અજવાળું (Brightness)',
            contrast: 'કોન્ટ્રાસ્ટ (Contrast)',
            saturation: 'રંગ (Saturation)',
            sharpness: 'સ્પષ્ટતા (Sharpness)',
            warmth: 'ટૉન (Warmth)',
            borderLbl: 'ફોટો બોર્ડર:',
            bNone: 'બોર્ડર વગર',
            bBlack: 'પાતળી કાળી બોર્ડર',
            bWhite: 'સફેદ સ્ટુડિયો બોર્ડર',
            proBtn: 'પ્રો સ્ટુડિયો',
            autoPro: 'ઓટો સ્ટુડિયો',
            compare: 'મૂળ જુઓ',
            splitCompare: 'મૂળ ↔ એડિટ સરખાવો',
            splitLeft: 'મૂળ ફોટો',
            splitRight: 'પ્રો એડિટ',
            closeBtn: 'બંધ કરો',
            histoLbl: 'એક્સપોઝર હિસ્ટોગ્રામ',
            reset: 'રીસેટ',
            change: 'બીજો ફોટો પસંદ કરો',
            cropTitle: 'ફોટો ક્રોપ કરો (ખૂણા ખેંચો)',
            cropApply: '✓ ક્રોપ લાગુ કરો',
            cropCancel: 'રદ કરો',
            cropFree: 'ફ્રી (Free)',
            cropPass: 'પાસપોર્ટ',
            cropSq: '1:1 ચોરસ',
            cropSign: 'સહી',
            chkOk: '✓ ક્વોલિટી પરફેક્ટ: અજવાળું અને સ્પષ્ટતા યોગ્ય છે',
            chkDark: '⚠️ ફોટો અંધારો છે — નીચેથી Brightness વધારો',
            chkBright: '⚠️ ફોટો વધુ તેજ છે — Brightness થોડું ઘટાડો',
            chkBlur: '⚠️ ફોટો થોડો બ્લર/ઝાંખો લાગે છે — સ્પષ્ટ ફોટો વાપરો',
            chkLowRes: '⚠️ રિઝોલ્યુશન નાનું છે — સ્પષ્ટ HD ફોટો અપલોડ કરો'
        },
        hi: {
            rotate: '↻ 90° घुमाएँ',
            flip: '⇄ फ्लिप',
            crop: '✂️ क्रॉप',
            brightness: 'चमक (Brightness)',
            contrast: 'कंट्रास्ट (Contrast)',
            saturation: 'रंग (Saturation)',
            sharpness: 'स्पष्टता (Sharpness)',
            warmth: 'वॉर्म टोन (Warmth)',
            borderLbl: 'फ़ोटो बॉर्डर:',
            bNone: 'बिना बॉर्डर',
            bBlack: 'पतली काली बॉर्डर',
            bWhite: 'सफ़ेद स्टूडियो बॉर्डर',
            proBtn: 'प्रो स्टूडियो',
            autoPro: 'ऑटो स्टूडियो',
            compare: 'मूल देखें',
            splitCompare: 'मूल ↔ एडिट तुलना',
            splitLeft: 'मूल फ़ोटो',
            splitRight: 'प्रो एडिट',
            closeBtn: 'बंद करें',
            histoLbl: 'एक्सपोज़र हिस्टोग्राम',
            reset: 'रीसेट',
            change: 'दूसरी फोटो चुनें',
            cropTitle: 'फोटो क्रॉप करें (कोने खींचें)',
            cropApply: '✓ क्रॉप लागू करें',
            cropCancel: 'रद्द करें',
            cropFree: 'फ्री (Free)',
            cropPass: 'पासपोर्ट',
            cropSq: '1:1 वर्ग',
            cropSign: 'हस्ताक्षर',
            chkOk: '✓ क्वालिटी परफेक्ट: रोशनी और स्पष्टता सही है',
            chkDark: '⚠️ फोटो अंधेरा है — नीचे से Brightness बढ़ाएँ',
            chkBright: '⚠️ फोटो बहुत चमकीला है — Brightness कम करें',
            chkBlur: '⚠️ फोटो थोड़ा धुंधला (Blur) लगता है — स्पष्ट फोटो चुनें',
            chkLowRes: '⚠️ रेजोल्यूशन कम है — स्पष्ट HD फोटो अपलोड करें'
        },
        en: {
            rotate: 'Rotate 90°',
            flip: 'Flip',
            crop: 'Crop',
            brightness: 'Brightness',
            contrast: 'Contrast',
            saturation: 'Saturation',
            sharpness: 'Sharpness',
            warmth: 'Color Warmth',
            borderLbl: 'Photo Frame:',
            bNone: 'No Frame',
            bBlack: 'Thin Black Border',
            bWhite: 'White Studio Margin',
            proBtn: 'Pro Studio',
            autoPro: 'Auto Studio',
            compare: 'Original Preview',
            splitCompare: 'Split Before / After',
            splitLeft: 'Original',
            splitRight: 'Pro Edited',
            closeBtn: 'Close',
            histoLbl: 'Exposure Histogram',
            reset: 'Reset',
            change: 'Change Photo',
            cropTitle: 'Crop Image (Drag Corners)',
            cropApply: '✓ Apply Crop',
            cropCancel: 'Cancel',
            cropFree: 'Free',
            cropPass: 'Passport',
            cropSq: '1:1 Square',
            cropSign: 'Signature',
            chkOk: '✓ Quality OK: Good lighting & sharpness',
            chkDark: '⚠️ Photo looks dark — increase Brightness below',
            chkBright: '⚠️ Photo is overexposed — reduce Brightness slightly',
            chkBlur: '⚠️ Photo looks slightly blurry — try a sharper photo',
            chkLowRes: '⚠️ Low resolution — upload a clearer HD image'
        }
    };

    let baseRawImage = null;
    let rawImage = null;
    let rotation = 0;
    let flipH = false;
    let brightness = 100;
    let contrast = 100;
    let saturation = 100;
    let sharpnessAmt = 0;
    let warmthAmt = 0;
    let frameMode = 'none';
    let proPanelOpen = localStorage.getItem('formphoto_mode') === 'pro';
    let comparingOrig = false;
    let onChangeCb = null;
    let barEl = null;
    let showTone = true;
    let pickBtnSelector = null;
    let maxPreviewDim = 0;
    let toneDebounceTimer = null;
    let precheckEl = null;

    function getLang() {
        return localStorage.getItem('formphoto_lang') || 'gu';
    }

    function prescaleIfNeeded(img) {
        if (!maxPreviewDim || !img) return img;
        const sw = img.naturalWidth || img.width;
        const sh = img.naturalHeight || img.height;
        const longest = Math.max(sw, sh);
        if (longest <= maxPreviewDim) return img;
        const scale = maxPreviewDim / longest;
        const w = Math.max(1, Math.round(sw * scale));
        const h = Math.max(1, Math.round(sh * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        return c;
    }

    function applyQuickSharpen(ctx, w, h, amountPct) {
        if (!amountPct || amountPct <= 0 || w * h > 2500000) return;
        try {
            const k = (amountPct / 100) * 0.45;
            const imgData = ctx.getImageData(0, 0, w, h);
            const buf = new Uint8ClampedArray(imgData.data);
            const d = imgData.data;
            const c = 1 + 4 * k;
            for (let y = 1; y < h - 1; y++) {
                const row = y * w;
                for (let x = 1; x < w - 1; x++) {
                    const idx = (row + x) * 4;
                    for (let ch = 0; ch < 3; ch++) {
                        const top = buf[((y - 1) * w + x) * 4 + ch];
                        const bot = buf[((y + 1) * w + x) * 4 + ch];
                        const lft = buf[(row + x - 1) * 4 + ch];
                        const rgt = buf[(row + x + 1) * 4 + ch];
                        const val = buf[idx + ch] * c - (top + bot + lft + rgt) * k;
                        d[idx + ch] = val < 0 ? 0 : (val > 255 ? 255 : val);
                    }
                }
            }
            ctx.putImageData(imgData, 0, 0);
        } catch (e) {}
    }

    function buildTransformed(forceSkipFilters) {
        if (!rawImage) return null;
        const skipFilters = forceSkipFilters || comparingOrig;
        if (skipFilters && rotation === 0 && !flipH) return rawImage;
        if (!skipFilters && rotation === 0 && !flipH && brightness === 100 && contrast === 100 && saturation === 100 && sharpnessAmt === 0 && warmthAmt === 0 && frameMode === 'none') {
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

        if (!skipFilters && 'filter' in ctx && (brightness !== 100 || contrast !== 100 || saturation !== 100 || warmthAmt !== 0)) {
            const filters = [`brightness(${brightness}%)`, `contrast(${contrast}%)`, `saturate(${saturation}%)`];
            if (warmthAmt > 0) filters.push(`sepia(${Math.min(35, warmthAmt)}%)`);
            else if (warmthAmt < 0) filters.push(`hue-rotate(${warmthAmt}deg)`);
            ctx.filter = filters.join(' ');
        }

        ctx.save();
        ctx.translate(outW / 2, outH / 2);
        if (rotation) ctx.rotate((rotation * Math.PI) / 180);
        if (flipH) ctx.scale(-1, 1);
        ctx.drawImage(rawImage, -srcW / 2, -srcH / 2, srcW, srcH);
        ctx.restore();
        if (!skipFilters && sharpnessAmt > 0) {
            ctx.filter = 'none';
            applyQuickSharpen(ctx, outW, outH, sharpnessAmt);
        }
        if (!skipFilters && frameMode !== 'none') {
            ctx.filter = 'none';
            const bw = frameMode === 'white' ? Math.max(4, Math.round(Math.min(outW, outH) * 0.02)) : Math.max(2, Math.round(Math.min(outW, outH) * 0.008));
            ctx.strokeStyle = frameMode === 'white' ? '#ffffff' : '#0f172a';
            ctx.lineWidth = bw * 2;
            ctx.strokeRect(0, 0, outW, outH);
        }
        return c;
    }

    function drawHistogram(srcCanvas) {
        if (!barEl) return;
        const hc = barEl.querySelector('[data-fp="histo"]');
        if (!hc || !srcCanvas || !proPanelOpen) return;
        try {
            const tmp = document.createElement('canvas');
            tmp.width = 64; tmp.height = 64;
            const tctx = tmp.getContext('2d', { willReadFrequently: true });
            tctx.drawImage(srcCanvas, 0, 0, 64, 64);
            const data = tctx.getImageData(0, 0, 64, 64).data;
            const bins = new Uint16Array(32);
            for (let i = 0; i < data.length; i += 4) {
                const lum = Math.min(255, Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]));
                bins[Math.min(31, lum >> 3)]++;
            }
            const maxB = Math.max(1, ...bins);
            const hctx = hc.getContext('2d');
            hctx.clearRect(0, 0, hc.width, hc.height);
            hctx.fillStyle = '#0f172a';
            hctx.fillRect(0, 0, hc.width, hc.height);
            const barW = hc.width / 32;
            hctx.fillStyle = '#60a5fa';
            for (let b = 0; b < 32; b++) {
                const bh = Math.round((bins[b] / maxB) * (hc.height - 4));
                hctx.fillRect(b * barW + 0.5, hc.height - bh, Math.max(1, barW - 1), bh);
            }
        } catch (e) {}
    }

    function openSplitCompareModal() {
        if (!rawImage) return;
        const t = LABELS[getLang()] || LABELS.gu;
        const origCan = buildTransformed(true);
        const editCan = buildTransformed(false);
        const w = editCan.naturalWidth || editCan.width;
        const h = editCan.naturalHeight || editCan.height;

        const modal = document.createElement('div');
        modal.id = 'fp-split-modal';
        modal.className = 'fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-xl w-full p-4 space-y-3 shadow-2xl border border-slate-200">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs sm:text-sm font-extrabold text-slate-900">${t.splitCompare}</span>
                    <button type="button" id="fp-split-close" class="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer">${t.closeBtn}</button>
                </div>
                <div class="flex justify-between text-[11px] font-bold">
                    <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">${t.splitLeft}</span>
                    <span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700">${t.splitRight}</span>
                </div>
                <div class="relative bg-slate-100 rounded-xl overflow-hidden flex justify-center">
                    <canvas id="fp-split-canvas" class="max-w-full max-h-[60vh] block cursor-ew-resize touch-none"></canvas>
                </div>
                <input type="range" id="fp-split-range" min="5" max="95" value="50" class="w-full accent-blue-600 cursor-pointer">
            </div>
        `;
        document.body.appendChild(modal);

        const sc = modal.querySelector('#fp-split-canvas');
        const maxD = 520;
        const scale = Math.min(1, maxD / Math.max(w, h));
        sc.width = Math.max(60, Math.round(w * scale));
        sc.height = Math.max(60, Math.round(h * scale));
        const sctx = sc.getContext('2d');
        const range = modal.querySelector('#fp-split-range');

        function renderWipe() {
            const splitX = Math.round((parseInt(range.value, 10) / 100) * sc.width);
            sctx.clearRect(0, 0, sc.width, sc.height);
            sctx.drawImage(editCan, 0, 0, sc.width, sc.height);
            sctx.save();
            sctx.beginPath();
            sctx.rect(0, 0, splitX, sc.height);
            sctx.clip();
            sctx.drawImage(origCan, 0, 0, sc.width, sc.height);
            sctx.restore();
            sctx.strokeStyle = '#ffffff';
            sctx.lineWidth = 3;
            sctx.beginPath(); sctx.moveTo(splitX, 0); sctx.lineTo(splitX, sc.height); sctx.stroke();
        }
        range.addEventListener('input', renderWipe);
        sc.addEventListener('pointermove', e => {
            if (e.buttons !== 1 && e.pointerType === 'mouse') return;
            const r = sc.getBoundingClientRect();
            range.value = Math.max(5, Math.min(95, Math.round(((e.clientX - r.left) / Math.max(1, r.width)) * 100)));
            renderWipe();
        });
        modal.querySelector('#fp-split-close').addEventListener('click', () => modal.remove());
        renderWipe();
    }

    function syncUI() {
        if (!barEl) return;
        const t = LABELS[getLang()] || LABELS.gu;
        const rotBtn = barEl.querySelector('[data-fp="rotate"]');
        const flipBtn = barEl.querySelector('[data-fp="flip"]');
        const cropBtn = barEl.querySelector('[data-fp="crop"]');
        const rstBtn = barEl.querySelector('[data-fp="reset"]');
        const chgBtn = barEl.querySelector('[data-fp="change"]');
        const brLbl = barEl.querySelector('[data-fp="br-lbl"]');
        const ctLbl = barEl.querySelector('[data-fp="ct-lbl"]');
        const brVal = barEl.querySelector('[data-fp="br-val"]');
        const ctVal = barEl.querySelector('[data-fp="ct-val"]');
        const brSlider = barEl.querySelector('[data-fp="br-slider"]');
        const ctSlider = barEl.querySelector('[data-fp="ct-slider"]');
        const satLbl = barEl.querySelector('[data-fp="sat-lbl"]');
        const satVal = barEl.querySelector('[data-fp="sat-val"]');
        const satSlider = barEl.querySelector('[data-fp="sat-slider"]');
        const shLbl = barEl.querySelector('[data-fp="sh-lbl"]');
        const shVal = barEl.querySelector('[data-fp="sh-val"]');
        const shSlider = barEl.querySelector('[data-fp="sh-slider"]');
        const wmLbl = barEl.querySelector('[data-fp="wm-lbl"]');
        const wmVal = barEl.querySelector('[data-fp="wm-val"]');
        const wmSlider = barEl.querySelector('[data-fp="wm-slider"]');
        const brdLbl = barEl.querySelector('[data-fp="brd-lbl"]');
        const brdSel = barEl.querySelector('[data-fp="brd-sel"]');
        const histoLbl = barEl.querySelector('[data-fp="histo-lbl"]');
        const proBtn = barEl.querySelector('[data-fp="pro-toggle"]');
        const autoBtn = barEl.querySelector('[data-fp="auto-pro"]');
        const cmpBtn = barEl.querySelector('[data-fp="compare"]');
        const splitBtn = barEl.querySelector('[data-fp="split-btn"]');
        const toneWrap = barEl.querySelector('[data-fp="tone-wrap"]');

        if (rotBtn) rotBtn.textContent = t.rotate + (rotation ? ` (${rotation}°)` : '');
        if (flipBtn) flipBtn.textContent = t.flip;
        if (cropBtn) cropBtn.textContent = t.crop;
        if (rstBtn) rstBtn.textContent = t.reset;
        if (chgBtn) chgBtn.textContent = t.change;
        if (proBtn) {
            proBtn.textContent = t.proBtn;
            proBtn.className = proPanelOpen
                ? 'px-2.5 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-bold cursor-pointer transition'
                : 'px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer transition';
        }
        if (autoBtn) autoBtn.textContent = t.autoPro;
        if (splitBtn) splitBtn.textContent = t.splitCompare;
        if (cmpBtn) {
            cmpBtn.textContent = t.compare;
            cmpBtn.className = comparingOrig
                ? 'px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] font-bold cursor-pointer transition'
                : 'px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold cursor-pointer transition';
        }
        if (toneWrap) toneWrap.classList.toggle('hidden', !proPanelOpen);
        if (brLbl) brLbl.textContent = t.brightness;
        if (ctLbl) ctLbl.textContent = t.contrast;
        if (satLbl) satLbl.textContent = t.saturation;
        if (shLbl) shLbl.textContent = t.sharpness;
        if (wmLbl) wmLbl.textContent = t.warmth;
        if (brdLbl) brdLbl.textContent = t.borderLbl;
        if (histoLbl) histoLbl.textContent = t.histoLbl;
        if (brdSel) {
            brdSel.options[0].textContent = t.bNone;
            brdSel.options[1].textContent = t.bBlack;
            brdSel.options[2].textContent = t.bWhite;
            brdSel.value = frameMode;
        }
        if (brVal) brVal.textContent = `${brightness}%`;
        if (ctVal) ctVal.textContent = `${contrast}%`;
        if (satVal) satVal.textContent = `${saturation}%`;
        if (shVal) shVal.textContent = `${sharpnessAmt}%`;
        if (wmVal) wmVal.textContent = (warmthAmt > 0 ? `+${warmthAmt}` : `${warmthAmt}`);
        if (brSlider) brSlider.value = brightness;
        if (ctSlider) ctSlider.value = contrast;
        if (satSlider) satSlider.value = saturation;
        if (shSlider) shSlider.value = sharpnessAmt;
        if (wmSlider) wmSlider.value = warmthAmt;
        if (rawImage) {
            runPreCheck();
            drawHistogram(buildTransformed(false));
        }
    }

    function emitChange(immediate) {
        syncUI();
        if (typeof onChangeCb !== 'function' || !rawImage) return;
        if (immediate) {
            clearTimeout(toneDebounceTimer);
            const transformed = buildTransformed();
            onChangeCb(transformed);
            runPreCheck(transformed);
        } else {
            clearTimeout(toneDebounceTimer);
            toneDebounceTimer = setTimeout(() => {
                if (rawImage) {
                    const transformed = buildTransformed();
                    onChangeCb(transformed);
                    runPreCheck(transformed);
                }
            }, 90);
        }
    }

    function createBar(anchorEl) {
        if (barEl) return;
        barEl = document.createElement('div');
        barEl.id = 'fp-adjust-bar';
        barEl.className = 'hidden bg-white rounded-2xl p-3.5 sm:p-4 space-y-3 border border-slate-200/80 shadow-sm';

        const toneHtml = showTone ? `
            <div data-fp="tone-wrap" class="${proPanelOpen ? '' : 'hidden'} space-y-2.5 pt-2.5 border-t border-slate-200">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <button type="button" data-fp="auto-pro" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold cursor-pointer transition"></button>
                        <button type="button" data-fp="split-btn" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-[11px] font-bold cursor-pointer transition"></button>
                    </div>
                    <button type="button" data-fp="compare" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold cursor-pointer transition"></button>
                </div>
                <div class="bg-slate-900 rounded-xl p-2 flex items-center justify-between gap-3">
                    <span data-fp="histo-lbl" class="text-[10px] font-bold text-slate-300 uppercase tracking-wider"></span>
                    <canvas data-fp="histo" width="160" height="34" class="rounded"></canvas>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    <div class="space-y-1">
                        <div class="flex justify-between text-[11px] font-bold text-slate-700">
                            <span data-fp="sat-lbl"></span>
                            <span data-fp="sat-val" class="text-blue-700">100%</span>
                        </div>
                        <input type="range" data-fp="sat-slider" min="60" max="150" step="2" value="100" class="w-full cursor-pointer accent-blue-600">
                    </div>
                    <div class="space-y-1">
                        <div class="flex justify-between text-[11px] font-bold text-slate-700">
                            <span data-fp="sh-lbl"></span>
                            <span data-fp="sh-val" class="text-blue-700">0%</span>
                        </div>
                        <input type="range" data-fp="sh-slider" min="0" max="100" step="5" value="0" class="w-full cursor-pointer accent-blue-600">
                    </div>
                    <div class="space-y-1">
                        <div class="flex justify-between text-[11px] font-bold text-slate-700">
                            <span data-fp="wm-lbl"></span>
                            <span data-fp="wm-val" class="text-blue-700">0</span>
                        </div>
                        <input type="range" data-fp="wm-slider" min="-20" max="25" step="2" value="0" class="w-full cursor-pointer accent-blue-600">
                    </div>
                    <div class="space-y-1">
                        <span data-fp="brd-lbl" class="block text-[11px] font-bold text-slate-700"></span>
                        <select data-fp="brd-sel" class="w-full p-1 border border-slate-300 rounded-lg bg-slate-50 text-[11px] font-bold text-slate-800 cursor-pointer">
                            <option value="none"></option>
                            <option value="black"></option>
                            <option value="white"></option>
                        </select>
                    </div>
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
                    <button type="button" data-fp="crop" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold cursor-pointer transition"></button>
                    ${changeHtml}
                    ${showTone ? '<button type="button" data-fp="pro-toggle" class="px-2.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-[11px] font-bold cursor-pointer transition"></button>' : ''}
                </div>
                <button type="button" data-fp="reset" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-[11px] font-bold cursor-pointer transition"></button>
            </div>
            ${toneHtml}
            <div id="fp-precheck-pill" data-fp="precheck" class="hidden text-[11px] font-bold px-3 py-1.5 rounded-xl border"></div>
        `;

        anchorEl.insertAdjacentElement('afterend', barEl);
        precheckEl = barEl.querySelector('[data-fp="precheck"]');

        barEl.querySelector('[data-fp="rotate"]').addEventListener('click', () => {
            rotation = (rotation + 90) % 360;
            emitChange(true);
        });
        barEl.querySelector('[data-fp="flip"]').addEventListener('click', () => {
            flipH = !flipH;
            emitChange(true);
        });
        barEl.querySelector('[data-fp="crop"]').addEventListener('click', () => {
            openCropModal();
        });
        barEl.querySelector('[data-fp="reset"]').addEventListener('click', () => {
            if (baseRawImage) rawImage = baseRawImage;
            rotation = 0;
            flipH = false;
            brightness = 100;
            contrast = 100;
            saturation = 100;
            sharpnessAmt = 0;
            warmthAmt = 0;
            frameMode = 'none';
            comparingOrig = false;
            emitChange(true);
        });
        const proBtn = barEl.querySelector('[data-fp="pro-toggle"]');
        if (proBtn) {
            proBtn.addEventListener('click', () => {
                proPanelOpen = !proPanelOpen;
                syncUI();
            });
        }
        window.addEventListener('formphoto:mode', e => {
            if (e && e.detail) {
                proPanelOpen = e.detail.mode === 'pro';
                syncUI();
            }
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
                comparingOrig = false;
                emitChange(false);
            });
            barEl.querySelector('[data-fp="ct-slider"]').addEventListener('input', e => {
                contrast = parseInt(e.target.value, 10) || 100;
                comparingOrig = false;
                emitChange(false);
            });
            barEl.querySelector('[data-fp="sat-slider"]').addEventListener('input', e => {
                saturation = parseInt(e.target.value, 10) || 100;
                comparingOrig = false;
                emitChange(false);
            });
            barEl.querySelector('[data-fp="sh-slider"]').addEventListener('input', e => {
                sharpnessAmt = parseInt(e.target.value, 10) || 0;
                comparingOrig = false;
                emitChange(false);
            });
            barEl.querySelector('[data-fp="wm-slider"]').addEventListener('input', e => {
                warmthAmt = parseInt(e.target.value, 10) || 0;
                comparingOrig = false;
                emitChange(false);
            });
            barEl.querySelector('[data-fp="brd-sel"]').addEventListener('change', e => {
                frameMode = e.target.value || 'none';
                comparingOrig = false;
                emitChange(true);
            });
            barEl.querySelector('[data-fp="split-btn"]').addEventListener('click', openSplitCompareModal);
            barEl.querySelector('[data-fp="auto-pro"]').addEventListener('click', () => {
                brightness = 104;
                contrast = 108;
                saturation = 108;
                sharpnessAmt = 35;
                warmthAmt = 4;
                comparingOrig = false;
                emitChange(true);
            });
            barEl.querySelector('[data-fp="compare"]').addEventListener('click', () => {
                comparingOrig = !comparingOrig;
                emitChange(true);
            });
        }
        syncUI();
    }

    /**
     * Two-phase scheduler: 60fps instant preview + debounced serialized compression.
     */
    function createScheduler({ onPreview, onCompress, delay = 140 }) {
        let timer = null;
        let rafPending = false;
        let running = false;
        let rerun = false;

        async function execCompress() {
            if (running) {
                rerun = true;
                return;
            }
            running = true;
            try {
                await onCompress();
            } finally {
                running = false;
                if (rerun) {
                    rerun = false;
                    setTimeout(execCompress, 0);
                }
            }
        }

        return {
            schedule() {
                if (onPreview && !rafPending) {
                    rafPending = true;
                    requestAnimationFrame(() => {
                        rafPending = false;
                        onPreview();
                    });
                }
                clearTimeout(timer);
                timer = setTimeout(execCompress, delay);
            },
            runNow() {
                clearTimeout(timer);
                return execCompress();
            }
        };
    }

    /**
     * Fast 8-step MozJPEG binary search + 1 trellis polish pass (~4x faster, identical precision).
     */
    async function fastEncodeMozJPEG(imgData, maxAllowedBytes, lowStart, highStart, extraOpts) {
        if (typeof window.encodeMozJPEG !== 'function') return null;
        let lowQ = lowStart;
        let highQ = highStart;
        let bestResult = null;
        const baseOpts = Object.assign({
            baseline: true,
            progressive: false,
            trellis_multipass: false,
            trellis_opt_zero: true,
            trellis_opt_table: true,
            trellis_loops: 1,
            auto_subsample: false,
            chroma_subsample: 2
        }, extraOpts || {});

        for (let step = 0; step < 8; step++) {
            const midQ = Math.round(((lowQ + highQ) / 2) * 100) / 100;
            const opts = Object.assign({}, baseOpts, { quality: midQ });
            if (baseOpts.separate_chroma_quality) {
                opts.chroma_quality = Math.max(50, Math.round(midQ - 8));
            }
            const res = await window.encodeMozJPEG(imgData, opts);
            if (res && res.sizeBytes <= maxAllowedBytes) {
                bestResult = { ...res, quality: midQ };
                lowQ = midQ;
            } else {
                highQ = midQ;
            }
        }

        if (bestResult) {
            const polishOpts = Object.assign({}, baseOpts, {
                quality: bestResult.quality,
                trellis_multipass: true,
                trellis_loops: 2
            });
            if (baseOpts.separate_chroma_quality) {
                polishOpts.chroma_quality = Math.max(50, Math.round(bestResult.quality - 8));
            }
            const polished = await window.encodeMozJPEG(imgData, polishOpts);
            if (polished && polished.sizeBytes <= maxAllowedBytes) {
                return { ...polished, quality: bestResult.quality };
            }
        }
        return bestResult;
    }

    function runPreCheck(sourceOverride) {
        if (!precheckEl) return;
        const src = sourceOverride || buildTransformed();
        if (!src) {
            precheckEl.classList.add('hidden');
            return;
        }
        const t = LABELS[getLang()] || LABELS.gu;
        const sw = src.naturalWidth || src.width;
        const sh = src.naturalHeight || src.height;
        const maxD = 96;
        const scale = Math.min(1, maxD / Math.max(sw, sh));
        const w = Math.max(8, Math.round(sw * scale));
        const h = Math.max(8, Math.round(sh * scale));

        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(src, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;

        const gray = new Float32Array(w * h);
        let lumSum = 0;
        for (let i = 0, p = 0; i < data.length; i += 4, p++) {
            const g = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            gray[p] = g;
            lumSum += g;
        }
        const avgLum = lumSum / (w * h);

        let lapSum = 0;
        let lapCount = 0;
        const x0 = Math.max(1, Math.floor(w * 0.15));
        const x1 = Math.min(w - 2, Math.ceil(w * 0.85));
        const y0 = Math.max(1, Math.floor(h * 0.15));
        const y1 = Math.min(h - 2, Math.ceil(h * 0.85));
        for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
                const idx = y * w + x;
                const lap = Math.abs(4 * gray[idx] - gray[idx - 1] - gray[idx + 1] - gray[idx - w] - gray[idx + w]);
                lapSum += lap;
                lapCount++;
            }
        }
        const sharpness = lapCount ? lapSum / lapCount : 10;

        const warnings = [];
        if (Math.min(sw, sh) < 120) warnings.push(t.chkLowRes);
        if (avgLum < 72) warnings.push(t.chkDark);
        else if (avgLum > 235 && sharpness < 18) warnings.push(t.chkBright);
        if (sharpness < 5.5) warnings.push(t.chkBlur);

        precheckEl.classList.remove('hidden');
        if (warnings.length === 0) {
            precheckEl.className = 'text-[11px] font-bold px-3 py-1.5 rounded-xl border bg-emerald-50 text-emerald-800 border-emerald-200';
            precheckEl.textContent = t.chkOk;
        } else {
            precheckEl.className = 'text-[11px] font-bold px-3 py-1.5 rounded-xl border bg-amber-50 text-amber-900 border-amber-200 space-y-0.5';
            precheckEl.innerHTML = warnings.map(msg => `<div>${msg}</div>`).join('');
        }
    }

    function openCropModal() {
        if (!rawImage) return;
        const t = LABELS[getLang()] || LABELS.gu;
        const srcW = rawImage.naturalWidth || rawImage.width;
        const srcH = rawImage.naturalHeight || rawImage.height;
        const swapped = rotation === 90 || rotation === 270;
        const workW = swapped ? srcH : srcW;
        const workH = swapped ? srcW : srcH;

        const workCanvas = document.createElement('canvas');
        workCanvas.width = workW;
        workCanvas.height = workH;
        const wCtx = workCanvas.getContext('2d');
        wCtx.fillStyle = '#ffffff';
        wCtx.fillRect(0, 0, workW, workH);
        wCtx.save();
        wCtx.translate(workW / 2, workH / 2);
        if (rotation) wCtx.rotate((rotation * Math.PI) / 180);
        if (flipH) wCtx.scale(-1, 1);
        wCtx.drawImage(rawImage, -srcW / 2, -srcH / 2, srcW, srcH);
        wCtx.restore();

        const old = document.getElementById('fp-crop-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'fp-crop-modal';
        modal.className = 'fixed inset-0 z-[9999] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6';
        modal.innerHTML = `
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-4 sm:p-5 space-y-3 border border-slate-200">
                <div class="flex items-center justify-between gap-2">
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900">${t.cropTitle}</h3>
                    <span id="fp-crop-dims" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">${workW} × ${workH} px</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-ratio="0" class="fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-blue-600 text-white cursor-pointer">${t.cropFree}</button>
                    <button type="button" data-ratio="0.7778" class="fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-700 cursor-pointer">${t.cropPass}</button>
                    <button type="button" data-ratio="1" class="fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-700 cursor-pointer">${t.cropSq}</button>
                    <button type="button" data-ratio="2.8" class="fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-700 cursor-pointer">${t.cropSign}</button>
                </div>
                <div class="bg-slate-950 rounded-2xl p-2 flex items-center justify-center overflow-hidden">
                    <canvas id="fp-crop-canvas" class="max-w-full max-h-[55vh] touch-none select-none cursor-crosshair"></canvas>
                </div>
                <div class="flex justify-end gap-2 pt-1">
                    <button type="button" id="fp-crop-cancel" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer">${t.cropCancel}</button>
                    <button type="button" id="fp-crop-apply" class="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer shadow">${t.cropApply}</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const c = modal.querySelector('#fp-crop-canvas');
        const dimsEl = modal.querySelector('#fp-crop-dims');
        const maxDisp = 680;
        const scale = Math.min(1, maxDisp / Math.max(workW, workH));
        const cw = Math.max(60, Math.round(workW * scale));
        const ch = Math.max(60, Math.round(workH * scale));
        c.width = cw;
        c.height = ch;
        const cctx = c.getContext('2d');

        let box = { x: Math.round(cw * 0.08), y: Math.round(ch * 0.08), w: Math.round(cw * 0.84), h: Math.round(ch * 0.84) };
        let lockRatio = 0;
        let dragMode = null;
        let startPt = null;
        let startBox = null;
        const minSize = 24;

        function clampBox(b) {
            b.w = Math.max(minSize, Math.min(cw, b.w));
            b.h = Math.max(minSize, Math.min(ch, b.h));
            if (lockRatio > 0) {
                b.h = Math.round(b.w / lockRatio);
                if (b.y + b.h > ch) {
                    b.h = ch - b.y;
                    b.w = Math.round(b.h * lockRatio);
                }
                if (b.x + b.w > cw) {
                    b.w = cw - b.x;
                    b.h = Math.round(b.w / lockRatio);
                }
            }
            b.x = Math.max(0, Math.min(cw - b.w, b.x));
            b.y = Math.max(0, Math.min(ch - b.h, b.y));
            return b;
        }

        function renderCrop() {
            cctx.clearRect(0, 0, cw, ch);
            cctx.drawImage(workCanvas, 0, 0, cw, ch);
            cctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
            cctx.fillRect(0, 0, cw, box.y);
            cctx.fillRect(0, box.y + box.h, cw, ch - (box.y + box.h));
            cctx.fillRect(0, box.y, box.x, box.h);
            cctx.fillRect(box.x + box.w, box.y, cw - (box.x + box.w), box.h);

            cctx.strokeStyle = '#ffffff';
            cctx.lineWidth = 2;
            cctx.strokeRect(box.x, box.y, box.w, box.h);

            cctx.strokeStyle = 'rgba(255,255,255,0.35)';
            cctx.lineWidth = 1;
            for (let i = 1; i <= 2; i++) {
                const gx = box.x + (box.w * i) / 3;
                const gy = box.y + (box.h * i) / 3;
                cctx.beginPath(); cctx.moveTo(gx, box.y); cctx.lineTo(gx, box.y + box.h); cctx.stroke();
                cctx.beginPath(); cctx.moveTo(box.x, gy); cctx.lineTo(box.x + box.w, gy); cctx.stroke();
            }

            const corners = [[box.x, box.y], [box.x + box.w, box.y], [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]];
            corners.forEach(([hx, hy]) => {
                cctx.fillStyle = '#2563eb';
                cctx.strokeStyle = '#ffffff';
                cctx.lineWidth = 2;
                cctx.beginPath();
                cctx.arc(hx, hy, 7, 0, Math.PI * 2);
                cctx.fill();
                cctx.stroke();
            });

            const outW = Math.max(10, Math.round(box.w / scale));
            const outH = Math.max(10, Math.round(box.h / scale));
            dimsEl.textContent = `${outW} × ${outH} px`;
        }

        function getPt(e) {
            const rect = c.getBoundingClientRect();
            return {
                x: ((e.clientX - rect.left) * cw) / Math.max(1, rect.width),
                y: ((e.clientY - rect.top) * ch) / Math.max(1, rect.height)
            };
        }

        c.addEventListener('pointerdown', (e) => {
            const p = getPt(e);
            const hit = 20;
            const handles = [
                ['nw', box.x, box.y],
                ['ne', box.x + box.w, box.y],
                ['sw', box.x, box.y + box.h],
                ['se', box.x + box.w, box.y + box.h]
            ];
            dragMode = null;
            for (const [m, hx, hy] of handles) {
                if (Math.hypot(p.x - hx, p.y - hy) <= hit) { dragMode = m; break; }
            }
            if (!dragMode && p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h) {
                dragMode = 'move';
            }
            if (dragMode) {
                startPt = p;
                startBox = { ...box };
                if (c.setPointerCapture) c.setPointerCapture(e.pointerId);
            }
        });

        c.addEventListener('pointermove', (e) => {
            if (!dragMode || !startPt) return;
            const p = getPt(e);
            const dx = p.x - startPt.x;
            const dy = p.y - startPt.y;
            const nb = { ...startBox };
            if (dragMode === 'move') {
                nb.x = Math.max(0, Math.min(cw - startBox.w, startBox.x + dx));
                nb.y = Math.max(0, Math.min(ch - startBox.h, startBox.y + dy));
            } else {
                if (dragMode.includes('w')) {
                    const maxX = startBox.x + startBox.w - minSize;
                    nb.x = Math.max(0, Math.min(maxX, startBox.x + dx));
                    nb.w = startBox.x + startBox.w - nb.x;
                }
                if (dragMode.includes('e')) {
                    nb.w = Math.max(minSize, Math.min(cw - startBox.x, startBox.w + dx));
                }
                if (dragMode.includes('n')) {
                    const maxY = startBox.y + startBox.h - minSize;
                    nb.y = Math.max(0, Math.min(maxY, startBox.y + dy));
                    nb.h = startBox.y + startBox.h - nb.y;
                }
                if (dragMode.includes('s')) {
                    nb.h = Math.max(minSize, Math.min(ch - startBox.y, startBox.h + dy));
                }
                if (lockRatio > 0) clampBox(nb);
            }
            box = nb;
            renderCrop();
        });

        c.addEventListener('pointerup', () => { dragMode = null; });

        modal.querySelectorAll('.fp-ratio-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                lockRatio = parseFloat(btn.getAttribute('data-ratio')) || 0;
                modal.querySelectorAll('.fp-ratio-btn').forEach(b => {
                    b.className = b === btn
                        ? 'fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-blue-600 text-white cursor-pointer'
                        : 'fp-ratio-btn px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-700 cursor-pointer';
                });
                if (lockRatio > 0) {
                    box = clampBox({ ...box });
                    renderCrop();
                }
            });
        });

        modal.querySelector('#fp-crop-cancel').addEventListener('click', () => modal.remove());
        modal.querySelector('#fp-crop-apply').addEventListener('click', () => {
            const sx = Math.max(0, Math.round(box.x / scale));
            const sy = Math.max(0, Math.round(box.y / scale));
            const sw = Math.max(10, Math.min(workW - sx, Math.round(box.w / scale)));
            const sh = Math.max(10, Math.min(workH - sy, Math.round(box.h / scale)));
            const out = document.createElement('canvas');
            out.width = sw;
            out.height = sh;
            out.getContext('2d').drawImage(workCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
            rawImage = out;
            rotation = 0;
            flipH = false;
            modal.remove();
            emitChange(true);
        });

        renderCrop();
    }

    window.FormPhotoAdjust = {
        init(opts) {
            showTone = opts.showToneControls !== false;
            onChangeCb = opts.onChange;
            pickBtnSelector = opts.fileInputSelector || null;
            maxPreviewDim = opts.maxDim || 0;
            if (opts.anchorEl) createBar(opts.anchorEl);
        },
        setSource(img, cb) {
            baseRawImage = prescaleIfNeeded(img);
            rawImage = baseRawImage;
            rotation = 0;
            flipH = false;
            brightness = 100;
            contrast = 100;
            saturation = 100;
            sharpnessAmt = 0;
            warmthAmt = 0;
            frameMode = 'none';
            comparingOrig = false;
            if (cb) onChangeCb = cb;
            if (barEl) barEl.classList.remove('hidden');
            syncUI();
            return rawImage;
        },
        updateLang() {
            syncUI();
        },
        openCrop: openCropModal,
        runPreCheck,
        createScheduler,
        fastEncodeMozJPEG
    };
})();
