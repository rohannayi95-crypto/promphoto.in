/**
 * Pure-JS client-side utilities:
 * 1. JPEG JFIF DPI metadata injector (200 / 300 DPI)
 * 2. Pure-JS STORE ZIP archive builder (CRC-32)
 * 3. Pure-JS JPEG-to-PDF 1.4 builder
 */
(function () {
    // --- 1. JPEG DPI Metadata Setter ---
    function setJpegDpiBytes(jpegBytes, dpi) {
        if (!dpi || dpi <= 0 || jpegBytes.length < 20) return jpegBytes;
        if (jpegBytes[0] !== 0xFF || jpegBytes[1] !== 0xD8) return jpegBytes;

        const hi = (dpi >> 8) & 0xFF;
        const lo = dpi & 0xFF;

        // Check if APP0 JFIF exists right after SOI (offset 2)
        if (
            jpegBytes[2] === 0xFF &&
            jpegBytes[3] === 0xE0 &&
            jpegBytes[6] === 0x4A && // 'J'
            jpegBytes[7] === 0x46 && // 'F'
            jpegBytes[8] === 0x49 && // 'I'
            jpegBytes[9] === 0x46 && // 'F'
            jpegBytes[10] === 0x00
        ) {
            const out = new Uint8Array(jpegBytes);
            out[13] = 1; // units = dots per inch
            out[14] = hi;
            out[15] = lo;
            out[16] = hi;
            out[17] = lo;
            return out;
        }

        // Insert fresh APP0 JFIF header after FF D8
        const app0 = new Uint8Array([
            0xFF, 0xE0, 0x00, 0x10,
            0x4A, 0x46, 0x49, 0x46, 0x00,
            0x01, 0x01, 0x01,
            hi, lo, hi, lo,
            0x00, 0x00
        ]);
        const out = new Uint8Array(jpegBytes.length + app0.length);
        out.set(jpegBytes.slice(0, 2), 0);
        out.set(app0, 2);
        out.set(jpegBytes.slice(2), 2 + app0.length);
        return out;
    }

    function base64ToUint8(b64) {
        const bin = atob(b64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return arr;
    }

    function uint8ToBase64(bytes) {
        let bin = '';
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
            bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        return btoa(bin);
    }

    async function applyDpiToResult(result, dpi) {
        if (!dpi || dpi <= 0) return result;
        let bytes;
        if (result.blob) {
            bytes = new Uint8Array(await result.blob.arrayBuffer());
        } else if (result.url && result.url.startsWith('data:image/jpeg;base64,')) {
            bytes = base64ToUint8(result.url.slice(23));
        } else {
            return result;
        }
        const updated = setJpegDpiBytes(bytes, dpi);
        if (result.blob) {
            const newBlob = new Blob([updated], { type: 'image/jpeg' });
            return { bytes: newBlob.size, url: null, blob: newBlob };
        }
        const newUrl = 'data:image/jpeg;base64,' + uint8ToBase64(updated);
        return { bytes: updated.length, url: newUrl, blob: null };
    }

    // --- 2. Pure-JS STORE ZIP Builder (CRC-32) ---
    const CRC_TABLE = (() => {
        const t = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            t[n] = c >>> 0;
        }
        return t;
    })();

    function crc32(bytes) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        }
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function buildZip(files) {
        // files: [{ name: string, data: Uint8Array }]
        const enc = new TextEncoder();
        const localParts = [];
        const centralParts = [];
        let offset = 0;

        for (const f of files) {
            const nameBytes = enc.encode(f.name);
            const data = f.data;
            const crc = crc32(data);

            const lh = new Uint8Array(30 + nameBytes.length);
            const lv = new DataView(lh.buffer);
            lv.setUint32(0, 0x04034B50, true);
            lv.setUint16(4, 20, true);
            lv.setUint16(6, 0x0800, true); // UTF-8
            lv.setUint16(8, 0, true); // STORE
            lv.setUint16(10, 0, true);
            lv.setUint16(12, 0, true);
            lv.setUint32(14, crc, true);
            lv.setUint32(18, data.length, true);
            lv.setUint32(22, data.length, true);
            lv.setUint16(26, nameBytes.length, true);
            lv.setUint16(28, 0, true);
            lh.set(nameBytes, 30);

            localParts.push(lh, data);

            const ch = new Uint8Array(46 + nameBytes.length);
            const cv = new DataView(ch.buffer);
            cv.setUint32(0, 0x02014B50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint16(12, 0, true);
            cv.setUint16(14, 0, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, data.length, true);
            cv.setUint32(24, data.length, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint16(30, 0, true);
            cv.setUint16(32, 0, true);
            cv.setUint16(34, 0, true);
            cv.setUint16(36, 0, true);
            cv.setUint32(38, 0, true);
            cv.setUint32(42, offset, true);
            ch.set(nameBytes, 46);

            centralParts.push(ch);
            offset += lh.length + data.length;
        }

        const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054B50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, files.length, true);
        ev.setUint16(10, files.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);

        return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
    }

    // --- 3. Pure-JS JPEG-to-PDF 1.4 Builder ---
    function assemblePdfFromJpegs(encodedPages, fixedSize) {
        // encodedPages: [{ jpeg: Uint8Array, w: number, h: number }]
        // fixedSize (optional): { pageW, pageH } in pt
        const enc = new TextEncoder();
        const chunks = [];
        let offset = 0;
        const pushStr = (s) => { const b = enc.encode(s); chunks.push(b); offset += b.length; };
        const pushBytes = (b) => { chunks.push(b); offset += b.length; };

        const objOffsets = [0];
        const totalObjs = 2 + encodedPages.length * 3;
        const kidsRefs = [];
        for (let i = 0; i < encodedPages.length; i++) kidsRefs.push(`${3 + i * 3} 0 R`);

        pushStr('%PDF-1.4\n');
        pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

        objOffsets[1] = offset;
        pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

        objOffsets[2] = offset;
        pushStr(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs.join(' ')}] /Count ${encodedPages.length} >>\nendobj\n`);

        for (let i = 0; i < encodedPages.length; i++) {
            const { jpeg, w, h } = encodedPages[i];
            const pageId = 3 + i * 3;
            const contentId = 4 + i * 3;
            const imgId = 5 + i * 3;

            let pageW, pageH, margin = 24;
            if (fixedSize) {
                pageW = fixedSize.pageW;
                pageH = fixedSize.pageH;
                margin = 0;
            } else {
                const landscape = w > h;
                pageW = landscape ? 841.89 : 595.28;
                pageH = landscape ? 595.28 : 841.89;
            }

            const availW = pageW - margin;
            const availH = pageH - margin;
            const scale = Math.min(availW / w, availH / h);
            const drawW = (w * scale).toFixed(2);
            const drawH = (h * scale).toFixed(2);
            const x = ((pageW - parseFloat(drawW)) / 2).toFixed(2);
            const y = ((pageH - parseFloat(drawH)) / 2).toFixed(2);

            const streamCmd = `q ${drawW} 0 0 ${drawH} ${x} ${y} cm /Im0 Do Q\n`;
            const streamBytes = enc.encode(streamCmd);

            objOffsets[pageId] = offset;
            pushStr(`${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`);

            objOffsets[contentId] = offset;
            pushStr(`${contentId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
            pushBytes(streamBytes);
            pushStr('endstream\nendobj\n');

            objOffsets[imgId] = offset;
            pushStr(`${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
            pushBytes(jpeg);
            pushStr('\nendstream\nendobj\n');
        }

        const xrefOffset = offset;
        pushStr(`xref\n0 ${totalObjs + 1}\n`);
        pushStr('0000000000 65535 f \n');
        for (let k = 1; k <= totalObjs; k++) {
            pushStr(`${String(objOffsets[k]).padStart(10, '0')} 00000 n \n`);
        }
        pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

        const out = new Uint8Array(offset);
        let pos = 0;
        for (const c of chunks) {
            out.set(c, pos);
            pos += c.length;
        }
        return new Blob([out], { type: 'application/pdf' });
    }

    window.FormPhotoUtils = {
        setJpegDpiBytes,
        applyDpiToResult,
        buildZip,
        assemblePdfFromJpegs,
        base64ToUint8
    };
})();
