const BASE = 'https://turkanime.to';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const DEBUG = false;

const MONTHS = {
    'Ocak': '01', 'Şubat': '02', 'Mart': '03', 'Nisan': '04',
    'Mayıs': '05', 'Haziran': '06', 'Temmuz': '07', 'Ağustos': '08',
    'Eylül': '09', 'Ekim': '10', 'Kasım': '11', 'Aralık': '12'
};

function safeLog(msg) {
    if (!DEBUG) return;
    try { if (typeof console !== 'undefined' && console.log) console.log('[TurkAnime] ' + msg); } catch (e) {}
}

function safeError(msg) {
    try { if (typeof console !== 'undefined' && console.error) console.error('[TurkAnime ERROR] ' + msg); } catch (e) {}
}

async function soraFetch(url, options = { headers: {}, method: 'GET', body: null }) {
    try {
        let res;
        try { res = await fetchv2(url, options.headers ?? {}, options.method ?? 'GET', options.body ?? null); }
        catch (e) { res = await fetch(url, options); }
        if (!res) return null;
        if (typeof res === 'string') return res;
        if (typeof res.text === 'function') return await res.text();
        return String(res);
    } catch (error) { safeError('soraFetch error: ' + error); return null; }
}


function md5Hex(str) {
    function md5cycle(x, k) {
        var a = x[0], b = x[1], c = x[2], d = x[3];
        a = ff(a, b, c, d, k[0], 7, -680876936);
        d = ff(d, a, b, c, k[1], 12, -389564586);
        c = ff(c, d, a, b, k[2], 17, 606105819);
        b = ff(b, c, d, a, k[3], 22, -1044525330);
        a = ff(a, b, c, d, k[4], 7, -176418897);
        d = ff(d, a, b, c, k[5], 12, 1200080426);
        c = ff(c, d, a, b, k[6], 17, -1473231341);
        b = ff(b, c, d, a, k[7], 22, -45705983);
        a = ff(a, b, c, d, k[8], 7, 1770035416);
        d = ff(d, a, b, c, k[9], 12, -1958414417);
        c = ff(c, d, a, b, k[10], 17, -42063);
        b = ff(b, c, d, a, k[11], 22, -1990404162);
        a = ff(a, b, c, d, k[12], 7, 1804603682);
        d = ff(d, a, b, c, k[13], 12, -40341101);
        c = ff(c, d, a, b, k[14], 17, -1502002290);
        b = ff(b, c, d, a, k[15], 22, 1236535329);
        a = gg(a, b, c, d, k[1], 5, -165796510);
        d = gg(d, a, b, c, k[6], 9, -1069501632);
        c = gg(c, d, a, b, k[11], 14, 643717713);
        b = gg(b, c, d, a, k[0], 20, -373897302);
        a = gg(a, b, c, d, k[5], 5, -701558691);
        d = gg(d, a, b, c, k[10], 9, 38016083);
        c = gg(c, d, a, b, k[15], 14, -660478335);
        b = gg(b, c, d, a, k[4], 20, -405537848);
        a = gg(a, b, c, d, k[9], 5, 568446438);
        d = gg(d, a, b, c, k[14], 9, -1019803690);
        c = gg(c, d, a, b, k[3], 14, -187363961);
        b = gg(b, c, d, a, k[8], 20, 1163531501);
        a = gg(a, b, c, d, k[13], 5, -1444681467);
        d = gg(d, a, b, c, k[2], 9, -51403784);
        c = gg(c, d, a, b, k[7], 14, 1735328473);
        b = gg(b, c, d, a, k[12], 20, -1926607734);
        a = hh(a, b, c, d, k[5], 4, -378558);
        d = hh(d, a, b, c, k[8], 11, -2022574463);
        c = hh(c, d, a, b, k[11], 16, 1839030562);
        b = hh(b, c, d, a, k[14], 23, -35309556);
        a = hh(a, b, c, d, k[1], 4, -1530992060);
        d = hh(d, a, b, c, k[4], 11, 1272893353);
        c = hh(c, d, a, b, k[7], 16, -155497632);
        b = hh(b, c, d, a, k[10], 23, -1094730640);
        a = hh(a, b, c, d, k[13], 4, 681279174);
        d = hh(d, a, b, c, k[0], 11, -358537222);
        c = hh(c, d, a, b, k[3], 16, -722521979);
        b = hh(b, c, d, a, k[6], 23, 76029189);
        a = hh(a, b, c, d, k[9], 4, -640364487);
        d = hh(d, a, b, c, k[12], 11, -421815835);
        c = hh(c, d, a, b, k[15], 16, 530742520);
        b = hh(b, c, d, a, k[2], 23, -995338651);
        a = ii(a, b, c, d, k[0], 6, -198630844);
        d = ii(d, a, b, c, k[7], 10, 1126891415);
        c = ii(c, d, a, b, k[14], 15, -1416354905);
        b = ii(b, c, d, a, k[5], 21, -57434055);
        a = ii(a, b, c, d, k[12], 6, 1700485571);
        d = ii(d, a, b, c, k[3], 10, -1894986606);
        c = ii(c, d, a, b, k[10], 15, -1051523);
        b = ii(b, c, d, a, k[1], 21, -2054922799);
        a = ii(a, b, c, d, k[8], 6, 1873313359);
        d = ii(d, a, b, c, k[15], 10, -30611744);
        c = ii(c, d, a, b, k[6], 15, -1560198380);
        b = ii(b, c, d, a, k[13], 21, 1309151649);
        a = ii(a, b, c, d, k[4], 6, -145523070);
        d = ii(d, a, b, c, k[11], 10, -1120210379);
        c = ii(c, d, a, b, k[2], 15, 718787259);
        b = ii(b, c, d, a, k[9], 21, -343485551);
        x[0] = add32(a, x[0]); x[1] = add32(b, x[1]); x[2] = add32(c, x[2]); x[3] = add32(d, x[3]);
    }
    function cmn(q, a, b, x, s, t) { a = add32(add32(a, q), add32(x, t)); return add32((a << s) | (a >>> (32 - s)), b); }
    function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
    function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
    function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
    function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
    function md5blk(s) { var md5blks = [], i; for (i=0; i<64; i+=4) { md5blks[i>>2] = s.charCodeAt(i)+(s.charCodeAt(i+1)<<8)+(s.charCodeAt(i+2)<<16)+(s.charCodeAt(i+3)<<24); } return md5blks; }
    var hex_chr = '0123456789abcdef'.split('');
    function rhex(n) { var s='', j=0; for(; j<4; j++) s += hex_chr[(n >> (j * 8 + 4)) & 0x0F] + hex_chr[(n >> (j * 8)) & 0x0F]; return s; }
    function hex(x) { for (var i=0; i<x.length; i++) x[i] = rhex(x[i]); return x.join(''); }
    function add32(a, b) { return (a + b) & 0xFFFFFFFF; }
    function md5one(s) { var n = s.length, state = [1732584193, -271733879, -1732584194, 271733878], i; for (i=64; i<=n; i+=64) { md5cycle(state, md5blk(s.substring(i-64, i))); } s = s.substring(i-64); var tail = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]; for (i=0; i<s.length; i++) tail[i>>2] |= s.charCodeAt(i) << ((i%4) << 3); tail[i>>2] |= 0x80 << ((i%4) << 3); if (i > 55) { md5cycle(state, tail); tail = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]; } tail[14] = n*8; md5cycle(state, tail); return state; }
    return hex(md5one(str));
}

const SBOX = [
    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
];

const RCON = [0x01,0x02,0x04,0x08,0x10,0x20,0x40,0x80,0x1b,0x36,0x6c,0xd8,0xab,0x4d,0x9a,0x2f,0x5e,0xbc,0x63,0xc6,0x97,0x35,0x6a,0xd4,0xb3,0x7d,0xfa,0xef,0xc5,0x91,0x39,0x72,0xe4,0xd3,0xbd,0x61,0xc2,0x9f,0x25,0x4a,0x94,0x33,0x66,0xcc,0x83,0x1d,0x3a,0x74,0xe8,0xcb,0x8d,0x01];

function gmul(a, b) {
    let p = 0;
    for (let i = 0; i < 8; i++) {
        if (b & 1) p ^= a;
        const hi = a & 0x80;
        a = (a << 1) & 0xff;
        if (hi) a ^= 0x1b;
        b >>= 1;
    }
    return p & 0xff;
}

function keyExpansion(key32) {
    const Nk = 8, Nr = 14, total = 4 * (Nr + 1);
    const w = [];
    for (let i = 0; i < Nk; i++) w[i] = [key32[i*4], key32[i*4+1], key32[i*4+2], key32[i*4+3]];
    for (let i = Nk; i < total; i++) {
        let t = w[i-1].slice();
        if (i % Nk === 0) {
            t = [t[1], t[2], t[3], t[0]];
            t = [SBOX[t[0]], SBOX[t[1]], SBOX[t[2]], SBOX[t[3]]];
            t[0] ^= RCON[i/Nk - 1];
        } else if (Nk > 6 && i % Nk === 4) {
            t = [SBOX[t[0]], SBOX[t[1]], SBOX[t[2]], SBOX[t[3]]];
        }
        w[i] = [w[i-Nk][0]^t[0], w[i-Nk][1]^t[1], w[i-Nk][2]^t[2], w[i-Nk][3]^t[3]];
    }
    return w;
}

function aesEncryptBlock(block, w) {
    const state = [block[0],block[1],block[2],block[3],block[4],block[5],block[6],block[7],block[8],block[9],block[10],block[11],block[12],block[13],block[14],block[15]];
    const Nr = 14;
    const addRoundKey = (r) => { for (let c=0;c<4;c++) for (let rr=0;rr<4;rr++) state[rr+4*c] ^= w[r*4+c][rr]; };
    addRoundKey(0);
    for (let round = 1; round < Nr; round++) {
        for (let i = 0; i < 16; i++) state[i] = SBOX[state[i]];
        const s = state.slice();
        for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) s[rr+4*c] = state[rr+4*((c+rr)%4)];
        for (let i = 0; i < 16; i++) state[i] = s[i];
        for (let c = 0; c < 4; c++) {
            const a0=state[4*c], a1=state[4*c+1], a2=state[4*c+2], a3=state[4*c+3];
            state[4*c] = gmul(2,a0)^gmul(3,a1)^a2^a3;
            state[4*c+1] = a0^gmul(2,a1)^gmul(3,a2)^a3;
            state[4*c+2] = a0^a1^gmul(2,a2)^gmul(3,a3);
            state[4*c+3] = gmul(3,a0)^a1^a2^gmul(2,a3);
        }
        addRoundKey(round);
    }
    for (let i = 0; i < 16; i++) state[i] = SBOX[state[i]];
    const s2 = state.slice();
    for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) s2[rr+4*c] = state[rr+4*((c+rr)%4)];
    for (let i = 0; i < 16; i++) state[i] = s2[i];
    addRoundKey(Nr);
    return state;
}

function aes256CtrEncrypt(key32, input, iv16) {
    const w = keyExpansion(key32);
    const counter = iv16.slice();
    const out = [];
    const n = input.length;
    for (let off = 0; off < n; off += 16) {
        const ks = aesEncryptBlock(counter.slice(), w);
        for (let j = 0; j < 16 && off+j < n; j++) out[off+j] = (input[off+j] ^ ks[j]) & 0xff;
        for (let k = 15; k >= 0; k--) { counter[k] = (counter[k] + 1) & 0xff; if (counter[k] !== 0) break; }
    }
    return out;
}

function hexToBytes(hex) {
    const bytes = [];
    for (let i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.substr(i, 2), 16));
    return bytes;
}


function utf8ToBytes(str) {
    const out = [];
    for (let i = 0; i < str.length; i++) {
        let c = str.charCodeAt(i);
        if (c < 128) out.push(c);
        else if (c < 2048) { out.push(192|(c>>6), 128|(c&63)); }
        else if (c < 55296 || c >= 57344) { out.push(224|(c>>12), 128|((c>>6)&63), 128|(c&63)); }
        else { i++; c = 65536+(((c&1023)<<10)|(str.charCodeAt(i)&1023)); out.push(240|(c>>18), 128|((c>>12)&63), 128|((c>>6)&63), 128|(c&63)); }
    }
    return out;
}

function latin1ToBytes(str) {
    const out = [];
    for (let i = 0; i < str.length; i++) out.push(str.charCodeAt(i) & 0xff);
    return out;
}

function utf8FromBytes(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; ) {
        const b = bytes[i];
        if (b < 128) { s += String.fromCharCode(b); i++; }
        else if (b < 224) { s += String.fromCharCode(((b&31)<<6)|(bytes[i+1]&63)); i += 2; }
        else if (b < 240) { s += String.fromCharCode(((b&15)<<12)|((bytes[i+1]&63)<<6)|(bytes[i+2]&63)); i += 3; }
        else { let cp = ((b&7)<<18)|((bytes[i+1]&63)<<12)|((bytes[i+2]&63)<<6)|(bytes[i+3]&63); cp -= 65536; s += String.fromCharCode(55296+(cp>>10), 56320+(cp&1023)); i += 4; }
    }
    return s;
}

function latin1FromBytes(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i] & 0xff);
    return s;
}

function b64decode(str) {
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    str = str.replace(/[^A-Za-z0-9+/=]/g, '');
    const bytes = [];
    let bits = 0, val = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === '=') break;
        const c = CH.indexOf(str[i]);
        if (c < 0) continue;
        val = (val << 6) | c;
        bits += 6;
        if (bits >= 8) { bits -= 8; bytes.push((val >> bits) & 0xff); }
    }
    return bytes;
}

function b64encode(bytes) {
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let out = '';
    for (let i = 0; i < bytes.length; i += 3) {
        const b0 = bytes[i], b1 = bytes[i+1] || 0, b2 = bytes[i+2] || 0;
        const n = (b0 << 16) | (b1 << 8) | b2;
        out += CH[(n >> 18) & 63] + CH[(n >> 12) & 63] + (i+1 < bytes.length ? CH[(n >> 6) & 63] : '=') + (i+2 < bytes.length ? CH[n & 63] : '=');
    }
    return out;
}


function cryptoSelfTest() {
    const m1 = md5Hex('');
    const m2 = md5Hex('abc');
    safeLog('SELFTEST md5("") = ' + m1 + ' (beklenen: d41d8cd98f00b204e9800998ecf8427e) ' + (m1==='d41d8cd98f00b204e9800998ecf8427e'?'OK':'HATALI'));
    safeLog('SELFTEST md5("abc") = ' + m2 + ' (beklenen: 900150983cd24fb0d6963f7d28e17f72) ' + (m2==='900150983cd24fb0d6963f7d28e17f72'?'OK':'HATALI'));
    const key = hexToBytes('000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f');
    const w = keyExpansion(key);
    const pt = hexToBytes('00112233445566778899aabbccddeeff');
    const ct = aesEncryptBlock(pt, w);
    let hex = '';
    for (const b of ct) hex += (b<16?'0':'') + b.toString(16);
    safeLog('SELFTEST aes256 = ' + hex + ' (beklenen: 8ea2b7ca516745bfeafc49904b496089) ' + (hex==='8ea2b7ca516745bfeafc49904b496089'?'OK':'HATALI'));
}


function buildSoraToken(key32, path) {
    try {
        const cipher = aes256CtrEncrypt(key32, utf8ToBytes(path), key32.slice(0, 16));
        const first = b64encode(cipher).replace(/=/g, '');
        const second = b64encode(utf8ToBytes(first)).replace(/=/g, '');
        return second;
    } catch(e) { return null; }
}

function soraKeyBytes(sizeStr) {
    const seed = [];
    for (let i = 0; i < sizeStr.length; i++) {
        const c = sizeStr.charCodeAt(i);
        seed.push(c >= 48 && c <= 57 ? (c - 48) : c);
    }
    return utf8ToBytes(md5Hex(String.fromCharCode.apply(null, seed)));
}

async function resolveAbyss(iframeUrl, playReferer) {
    safeLog('resolveAbyss: Starting for ' + iframeUrl);
    try {
        let slug = null;
        const m1 = iframeUrl.match(/abyssplayer\.com\/([A-Za-z0-9_\-]+)/i);
        const m2 = iframeUrl.match(/[?&]v=([A-Za-z0-9_\-]+)/i);
        const m3 = iframeUrl.match(/\/(?:embed|video)\/([A-Za-z0-9_\-]+)/i);
        slug = m1 ? m1[1] : (m2 ? m2[1] : (m3 ? m3[1] : null));
        if (!slug) { safeLog('resolveAbyss: no slug'); return []; }
        safeLog('resolveAbyss: slug = ' + slug);

        const cdnUrl = 'https://abysscdn.com/?v=' + slug;
        const html = await soraFetch(cdnUrl, { headers: { 'User-Agent': UA, 'Referer': playReferer || BASE + '/' } });
        if (!html) { safeLog('resolveAbyss: empty abysscdn html'); return []; }
        safeLog('resolveAbyss: abysscdn length = ' + html.length);

        const datasMatch = html.match(/const\s+datas\s*=\s*"([^"]+)"/);
        if (!datasMatch) { safeLog('resolveAbyss: no datas var'); return []; }
        
        const rawBytes = b64decode(datasMatch[1]);
        const metaStr = latin1FromBytes(rawBytes);
        let meta;
        try { meta = JSON.parse(metaStr); } catch(e) { safeLog('resolveAbyss: meta parse fail - ' + e.message); return []; }
        
        const slugV = meta.slug || slug;
        const userId = String(meta.user_id ?? '');
        const md5Id = String(meta.md5_id ?? '');
        const mediaStr = meta.media || '';
        safeLog('resolveAbyss: meta slug='+slugV+' user='+userId+' md5='+md5Id+' mediaLen='+mediaStr.length);
        if (!mediaStr) return [];

        const cipherBytes = latin1ToBytes(mediaStr);
        const keyStr = userId + ':' + slugV + ':' + md5Id;
        const keyHash = md5Hex(keyStr);
        const key32 = utf8ToBytes(keyHash);
        const iv16 = key32.slice(0, 16);
        
        safeLog('resolveAbyss: keyStr = ' + keyStr);
        safeLog('resolveAbyss: keyHash = ' + keyHash);

        const decrypted = aes256CtrEncrypt(key32, cipherBytes, iv16);
        const mediaJson = utf8FromBytes(decrypted);
        safeLog('resolveAbyss: media head = ' + mediaJson.substring(0, 200).replace(/\s+/g, ' '));

        let mp;
        try { mp = JSON.parse(mediaJson); } catch(e) { safeLog('resolveAbyss: media json parse fail'); return []; }
        
        const mp4 = mp && mp.mp4;
        if (!mp4) return [];
        const domains = Array.isArray(mp4.domains) ? mp4.domains : [];
        const sources = Array.isArray(mp4.sources) ? mp4.sources : [];

        const results = [];
        const seen = {};
        for (const s of sources) {
            if (!s) continue;
            if (s.codec && String(s.codec).toLowerCase() === 'av1') continue;
            const size = s.size != null ? String(s.size) : '';
            if (!size || size === '0') continue;
            const resId = s.res_id != null ? String(s.res_id) : '';
            const sub = s.sub || '';
            if (!resId || !sub || domains.length === 0) continue;
            const domain = domains.find(d => d && d.toLowerCase().includes(sub.toLowerCase()));
            if (!domain) continue;
            const soraPath = '/mp4/' + md5Id + '/' + resId + '/' + size + '?v=' + slugV;
            const soraKey = soraKeyBytes(size);
            const token = buildSoraToken(soraKey, soraPath);
            if (!token) continue;
            const url = 'https://' + domain.replace(/\/+$/, '') + '/sora/' + size + '/' + token;
            if (seen[url]) continue;
            seen[url] = true;
            results.push({ key: (s.label || size), url, headers: { 'Referer': 'https://player.abyssplayer.com/', 'User-Agent': UA } });
        }
        safeLog('resolveAbyss: total real streams = ' + results.length);
        return results;
    } catch (e) { safeError('resolveAbyss error: ' + e); return []; }
}

 
async function resolveMailru(iframeUrl) {
    try {
        safeLog('resolveMailru: URL = ' + iframeUrl);
        const mm2 = iframeUrl.match(/\/videos\/embed\/mail\/([^\/]+)\/(\d+)\/(\d+)\.html/i);
        if (!mm2) { safeLog('resolveMailru: not mail.ru embed format'); return null; }
        const user = mm2[1], album = mm2[2], video = mm2[3];

      
        const embedHtml = await soraFetch(iframeUrl, { headers: { 'User-Agent': UA, 'Referer': 'https://my.mail.ru/' } });
        if (!embedHtml) { safeLog('resolveMailru: empty embed page'); return null; }
        
        
        const allNumbers = embedHtml.match(/\b\d{16,}\b/g) || [];
        safeLog('resolveMailru: found ' + allNumbers.length + ' long numbers');
        for (let i = 0; i < Math.min(10, allNumbers.length); i++) {
            safeLog('resolveMailru: number[' + i + '] = ' + allNumbers[i]);
        }
        const numericId = allNumbers[0] || null;
        if (!numericId) { safeLog('resolveMailru: no numeric ID found'); return null; }
        safeLog('resolveMailru: using numeric ID = ' + numericId);

        
        const metaUrl = 'https://my.mail.ru/+/video/meta/' + numericId;
        const raw = await soraFetch(metaUrl, { 
            headers: { 'User-Agent': UA, 'Referer': 'https://my.mail.ru/', 'Accept': 'application/json' } 
        });
        if (!raw) { safeLog('resolveMailru: empty meta response'); return null; }
        safeLog('resolveMailru: meta response length = ' + raw.length);
        safeLog('resolveMailru: RAW = ' + raw.substring(0, 600));

        
        const qualityOrder = { '1080p': 4, '720p': 3, '480p': 2, '360p': 1, '240p': 0 };
        const videos = [];
        
        
        const keyRegex = /key\s+"([^"]+)"/g;
        const urlRegex = /url\s+"([^"]+\.mp4[^"]*)"/g;
        
        let keyMatch, urlMatch;
        const keys = [], urls = [];
        while ((keyMatch = keyRegex.exec(raw)) !== null) keys.push(keyMatch[1]);
        while ((urlMatch = urlRegex.exec(raw)) !== null) urls.push(urlMatch[1]);
        
        
        for (let i = 0; i < Math.min(keys.length, urls.length); i++) {
            if (urls[i].includes('.mp4') || urls[i].includes('cdn')) {
                videos.push({ key: keys[i], url: urls[i] });
            }
        }
        
        safeLog('resolveMailru: found ' + videos.length + ' video qualities');
        
        if (videos.length) {
            videos.sort((a, b) => (qualityOrder[b.key] || 0) - (qualityOrder[a.key] || 0));
            const best = videos[0];
            let finalUrl = best.url;
            
            
            if (finalUrl.startsWith('//')) finalUrl = 'https:' + finalUrl;
            
            safeLog('resolveMailru: ✅ ' + best.key + ' = ' + finalUrl.substring(0, 80));
            return { url: finalUrl, headers: { 'Referer': 'https://my.mail.ru/', 'User-Agent': UA } };
        }
        
        safeLog('resolveMailru: no videos found');
        return null;
    } catch (e) { safeError('resolveMailru error: ' + e); return null; }
}

async function resolveMp4uploadAll(iframeUrl) {
    try {
        const html = await soraFetch(iframeUrl, { headers: { 'User-Agent': UA, 'Referer': BASE + '/' } });
        if (!html) return [];
        const res = [];
        const pats = [/<video[^>]*src\s*=\s*["']([^"']+\.mp4[^"']*)["']/gi, /<source[^>]*src\s*=\s*["']([^"']+\.mp4[^"']*)["']/gi, /src\s*:\s*["']([^"']+\.mp4[^"']*)["']/gi];
        for (const rx of pats) { let m; while ((m = rx.exec(html)) !== null) { res.push({ key: 'MP4', url: m[1], headers: { 'Referer': 'https://www.mp4upload.com/', 'User-Agent': UA } }); } }
        const seen = {};
        return res.filter(r => { if (seen[r.url]) return false; seen[r.url] = true; return true; });
    } catch (e) { return []; }
}

function extractEvalCall(text) {
    const s = text.indexOf('eval(');
    if (s < 0) return null;
    let d = 0, s1 = false, s2 = false;
    for (let i = s + 4; i < text.length; i++) {
        const ch = text[i], pv = text[i - 1];
        if (!s2 && ch === "'" && pv !== '\\') s1 = !s1;
        else if (!s1 && ch === '"' && pv !== '\\') s2 = !s2;
        else if (!s1 && !s2) { if (ch === '(') d++; else if (ch === ')') { d--; if (d === 0) return text.substring(s, i + 1); } }
    }
    return null;
}

function unpack(packed) {
    try {
        const m = packed.match(/\}\s*\(\s*['"]([\s\S]*?)['"]\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*['"]([\s\S]*?)['"]\s*\.\s*split\s*\(\s*['"]\|['"]\s*\)\s*\)/);
        if (!m) return null;
        const payload = m[1], radix = parseInt(m[2], 10), count = parseInt(m[3], 10), sym = m[4].split('|');
        
        const dict = {};
        for (let i = 0; i < count; i++) {
            if (sym[i]) {
                dict[encodeBaseN(i, radix)] = sym[i];
            }
        }
        
        return payload.replace(/\b\w+\b/g, (match) => {
            return dict[match] !== undefined ? dict[match] : match;
        });
    } catch (e) { return null; }
}

function encodeBaseN(num, radix) {
    if (num === 0) return '0';
    let s = '';
    while (num > 0) { const d = num % radix; s = (d > 35 ? String.fromCharCode(d + 29) : d.toString(36)) + s; num = Math.floor(num / radix); }
    return s;
}

function parseM3u8Variants(text, baseUrl) {
    const v = [];
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('#EXT-X-STREAM-INF')) {
            const bw = line.match(/BANDWIDTH=(\d+)/i);
            const res = line.match(/RESOLUTION=(\d+)x(\d+)/i);
            const nm = line.match(/NAME="([^"]+)"/i);
            let url = null;
            for (let j = i + 1; j < lines.length; j++) { const nx = lines[j].trim(); if (nx && !nx.startsWith('#')) { url = nx; break; } }
            if (url) {
                if (url.startsWith('/')) { const u = new URL(baseUrl); url = u.origin + url; }
                else if (!url.startsWith('http')) { url = baseUrl.substring(0, baseUrl.lastIndexOf('/') + 1) + url; }
                const h = res ? parseInt(res[2], 10) : 0;
                const b = bw ? parseInt(bw[1], 10) : 0;
                const label = nm ? nm[1] : (h ? h + 'p' : Math.round(b / 1000) + 'kbps');
                v.push({ label, url, bandwidth: b, height: h });
            }
        }
    }
    v.sort((a, b) => (b.height || b.bandwidth) - (a.height || a.bandwidth));
    return v;
}

async function resolveUqloadAll(iframeUrl) {
    try {
        const html = await soraFetch(iframeUrl, { headers: { 'User-Agent': UA, 'Referer': 'https://uqload.vc/' } });
        if (!html) return [];
        if (html.length < 1000 || html.includes('no longer available')) return [];
        let unpacked = null;
        const ei = html.indexOf('eval(function');
        if (ei >= 0) { const pk = extractEvalCall(html.substring(ei)); if (pk) unpacked = unpack(pk); }
        const st = (unpacked || '') + '\n' + html;
        let m3u8 = null;
        const mm = st.match(/["'](https?:\/\/[^"']+\.m3u8[^"']*)["']/i);
        if (mm) m3u8 = mm[1].replace(/\\\//g, '/');
        if (!m3u8) { const mp4 = st.match(/["'](https?:\/\/[^"']+\.mp4[^"']*)["']/i); if (mp4) return [{ key: 'MP4', url: mp4[1].replace(/\\\//g, '/'), headers: { 'Referer': 'https://uqload.vc/', 'Origin': 'https://uqload.vc', 'User-Agent': UA } }]; return []; }
        const txt = await soraFetch(m3u8, { headers: { 'User-Agent': UA, 'Referer': 'https://uqload.vc/', 'Origin': 'https://uqload.vc' } });
        if (!txt) return [{ key: 'HLS', url: m3u8, headers: { 'Referer': 'https://uqload.vc/', 'Origin': 'https://uqload.vc', 'User-Agent': UA } }];
        const v = parseM3u8Variants(txt, m3u8);
        if (v.length) return v.map(x => ({ key: x.label, url: x.url, headers: { 'Referer': 'https://uqload.vc/', 'Origin': 'https://uqload.vc', 'User-Agent': UA } }));
        return [{ key: 'HLS', url: m3u8, headers: { 'Referer': 'https://uqload.vc/', 'Origin': 'https://uqload.vc', 'User-Agent': UA } }];
    } catch (e) { return []; }
}

async function resolveGoogleDrive(iframeUrl) {
    try {
        const id = iframeUrl.match(/\/file\/d\/([^\/]+)/i);
        if (!id) return null;
        const fid = id[1];
        const uc = 'https://drive.usercontent.google.com/download?id=' + fid + '&export=download';
        const r = await soraFetch(uc, { headers: { 'User-Agent': UA, 'Referer': 'https://drive.google.com/' } });
        if (r) {
            const isHtml = r.trim().startsWith('<!DOCTYPE') || r.trim().startsWith('<html') || r.includes('<form');
            if (isHtml) {
                const cf = r.match(/name="confirm"\s+value="([^"]+)"/i);
                const uu = r.match(/name="uuid"\s+value="([^"]+)"/i);
                if (cf) { const f = 'https://drive.usercontent.google.com/download?id=' + fid + '&export=download&confirm=' + cf[1] + (uu ? '&uuid=' + uu[1] : ''); return { url: f, headers: { 'Referer': 'https://drive.google.com/', 'User-Agent': UA } }; }
            } else return { url: uc, headers: { 'Referer': 'https://drive.google.com/', 'User-Agent': UA } };
        }
        const u2 = 'https://drive.google.com/uc?export=download&id=' + fid;
        const r2 = await soraFetch(u2, { headers: { 'User-Agent': UA, 'Referer': 'https://drive.google.com/' } });
        if (r2) { const isHtml = r2.trim().startsWith('<!DOCTYPE') || r2.trim().startsWith('<html'); if (!isHtml) return { url: u2, headers: { 'Referer': 'https://drive.google.com/', 'User-Agent': UA } }; }
        return null;
    } catch (e) { return null; }
}

function extractJsonBalanced(text, startIdx, oc, cc) {
    let d = 0, inS = false, esc = false;
    for (let i = startIdx; i < text.length; i++) {
        const ch = text[i];
        if (inS) { if (esc) { esc = false; continue; } if (ch === '\\') { esc = true; continue; } if (ch === '"') inS = false; continue; }
        if (ch === '"') { inS = true; continue; }
        if (ch === oc) d++;
        else if (ch === cc) { d--; if (d === 0) return text.substring(startIdx, i + 1); }
    }
    return null;
}

async function resolveVkAll(iframeUrl) {
    try {
        const html = await soraFetch(iframeUrl, { headers: { 'User-Agent': UA, 'Referer': BASE + '/' } });
        if (!html) return [];
        const clean = iframeUrl.replace(/&amp;/g, '&');
        const oidM = clean.match(/[?&]oid=([^&]+)/i);
        const idM = clean.match(/[?&]id=([^&]+)/i);
        const hashM = clean.match(/[?&]hash=([^&]+)/i);
        const oid = oidM ? oidM[1] : null;
        const vid = idM ? idM[1] : null;
        const ah = hashM ? hashM[1] : null;
        let csrf = null, vh = null;
        const ci = html.indexOf('apiPrefetchCache');
        if (ci >= 0) {
            let si = -1, oc = '', cc = '';
            for (let i = ci; i < Math.min(html.length, ci + 300); i++) {
                const ch = html[i];
                if (ch === '[') { si = i; oc = '['; cc = ']'; break; }
                if (ch === '{') { si = i; oc = '{'; cc = '}'; break; }
            }
            if (si >= 0) {
                const js = extractJsonBalanced(html, si, oc, cc);
                if (js) {
                    try {
                        const cache = JSON.parse(js);
                        const arr = Array.isArray(cache) ? cache : [cache];
                        for (const e of arr) { if (e && e.method === 'video.getHashes' && e.response) { csrf = e.response.csrf || null; vh = e.response.video || null; break; } }
                    } catch (x) {}
                }
            }
        }
        if (!oid || !vid) return [];
        const vk = oid + '_' + vid;
        const tm = html.match(/"access_token"\s*:\s*"([^"]+)"/);
        const cm = html.match(/anonymCookie\s*:\s*"([^"]+)"/);
        const at = tm ? tm[1] : null;
        const ac = cm ? cm[1] : null;
        const body = 'act=show&al=1&video=' + encodeURIComponent(vk) + (csrf ? '&csrf=' + encodeURIComponent(csrf) : '') + '&hash=' + encodeURIComponent(vh || ah || '');
        const headers = { 'User-Agent': UA, 'Referer': iframeUrl, 'Origin': 'https://vk.com', 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/x-www-form-urlencoded' };
        if (ac) headers['Cookie'] = 'remixanonym=' + ac;
        if (at) headers['Authorization'] = 'Bearer ' + at;
        const api = await soraFetch('https://vk.com/al_video.php?act=show', { method: 'POST', headers, body });
        if (!api) return [];
        const um = [];
        const ur = /"url(\d+)"\s*:\s*"([^"]+)"/g;
        let m;
        while ((m = ur.exec(api)) !== null) { um.push({ key: 'url' + m[1], url: m[2].replace(/\\\//g, '/') }); }
        const hm = api.match(/"hls"\s*:\s*"([^"]+)"/);
        if (hm) um.push({ key: 'hls', url: hm[1].replace(/\\\//g, '/') });
        um.sort((a, b) => {
            const r = k => { if (k === 'url1080') return 100; if (k === 'hls') return 90; if (k === 'url720') return 80; if (k === 'url480') return 60; if (k === 'url360') return 40; if (k === 'url240') return 20; if (k === 'url144') return 10; return 0; };
            return r(b.key) - r(a.key);
        });
        const seen = {};
        const uq = [];
        for (const it of um) { const lb = it.key.replace('url', '') + 'p'; if (seen[lb]) continue; seen[lb] = true; uq.push({ key: lb, url: it.url, headers: { 'Referer': 'https://vk.com/', 'Origin': 'https://vk.com', 'User-Agent': UA } }); }
        return uq;
    } catch (e) { return []; }
}

async function resolveEmbed(embedUrl, playReferer) {
    try {
        if (embedUrl.includes('my.mail.ru') || embedUrl.includes('mail.ru')) {
            safeLog('resolveEmbed: MailRu detected, resolving directly');
            return await resolveMailru(embedUrl);
        }
        const embedHtml = await soraFetch(embedUrl, { headers: { 'User-Agent': UA, 'Referer': playReferer || BASE + '/' } });
        if (!embedHtml) return null;
        const im = embedHtml.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
        if (!im) return null;
        const iframeUrl = im[1];
        if (iframeUrl.includes('abyssplayer.com') || iframeUrl.includes('abysscdn.com') || iframeUrl.includes('abyss.to')) {
            const ab = await resolveAbyss(iframeUrl, playReferer);
            if (ab.length) return { url: ab[0].url, headers: ab[0].headers };
            return null;
        }
        if (iframeUrl.includes('my.mail.ru') || iframeUrl.includes('mail.ru')) return await resolveMailru(iframeUrl);
        return null;
    } catch (e) { return null; }
}

function parsePlayers(html) {
    const fansubMap = {};
    const fr = /<button[^>]*data-fansub-sec\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/button>/gi;
    let fm;
    while ((fm = fr.exec(html)) !== null) {
        const id = fm[1];
        const name = fm[2].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
        if (id && name) fansubMap[id] = name;
    }
    const players = [];
    const br = /<button[^>]*class="[^"]*izle-kaynak-btn[^"]*"[^>]*data-source\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/button>/gi;
    let match;

    
    const SUPPORTED_PLAYERS = new Set(['clone', 'mailru', 'mail.ru', 'vk', 'mp4upload', 'google drive', 'uqload']);
    const DISPLAY_NAMES = {
        'clone': 'Clone',
        'mailru': 'MailRu',
        'mail.ru': 'MailRu',
        'vk': 'VK',
        'mp4upload': 'MP4Upload',
        'google drive': 'Google Drive',
        'uqload': 'Uqload'
    };

    while ((match = br.exec(html)) !== null) {
        const full = match[0];
        const source = match[1].replace(/&amp;/g, '&');
        const rawName = match[2].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
        const normalizedName = rawName.toLowerCase();

        const fidM = full.match(/data-fansub\s*=\s*"([^"]*)"/i);
        const fid = fidM ? fidM[1] : '';
        const fname = fansubMap[fid] || (fid ? 'Fansub ' + fid : '');

        if (!source) continue;

        if (!SUPPORTED_PLAYERS.has(normalizedName)) {
            safeLog(`parsePlayers: Desteklenmeyen player atlandı: ${rawName}`);
            continue;
        }

        players.push({ name: DISPLAY_NAMES[normalizedName] || rawName, url: source, fansub: fname, fansubId: fid });
    }
    players.sort((a, b) => {
        const p = n => { const x = n.toUpperCase(); if (x === 'VK') return 0; if (x === 'MP4UPLOAD') return 1; if (x === 'GOOGLE DRIVE') return 2; if (x === 'UQLOAD') return 3; if (x === 'CLONE') return 4; if (x === 'MAILRU') return 5; return 6; };
        return p(a.name) - p(b.name);
    });
    return players;
}

async function extractStreamUrl(url) {
    try {
        const html = await soraFetch(url, { headers: { 'User-Agent': UA } });
        if (!html) return JSON.stringify({ streams: [], subtitle: null });
        const players = parsePlayers(html);
        if (players.length === 0) return JSON.stringify({ streams: [], subtitle: null });
        
        const streamPromises = players.map(async (p) => {
            const prefix = p.fansub ? p.fansub + ' · ' : '';
            try {
                if (/^clone$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    const ab = await resolveAbyss(im[1], url);
                    return ab.map(s => ({ title: prefix + 'Clone · ' + s.key, streamUrl: s.url, headers: s.headers }));
                } else if (/^mailru$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    const stream = await resolveMailru(im[1]);
                    return (stream && stream.url) ? [{ title: prefix + 'MailRu', streamUrl: stream.url, headers: stream.headers }] : [];
                } else if (/^vk$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    if (!im[1].includes('vk.com') && !im[1].includes('vkvideo.ru')) return [];
                    const vkStreams = await resolveVkAll(im[1]);
                    return vkStreams.map(s => ({ title: prefix + 'VK · ' + s.key, streamUrl: s.url, headers: s.headers }));
                } else if (/^mp4upload$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    if (!im[1].includes('mp4upload.com')) return [];
                    const mp4Streams = await resolveMp4uploadAll(im[1]);
                    return mp4Streams.map(s => ({ title: prefix + 'MP4Upload · ' + s.key, streamUrl: s.url, headers: s.headers }));
                } else if (/^google drive$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    if (!im[1].includes('drive.google.com')) return [];
                    const st = await resolveGoogleDrive(im[1]);
                    return (st && st.url) ? [{ title: prefix + 'Google Drive', streamUrl: st.url, headers: st.headers }] : [];
                } else if (/^uqload$/i.test(p.name)) {
                    const eh = await soraFetch(p.url, { headers: { 'User-Agent': UA, 'Referer': url } });
                    if (!eh) return [];
                    const im = eh.match(/<iframe[^>]*src\s*=\s*["']([^"']+)["']/i);
                    if (!im) return [];
                    if (!im[1].includes('uqload')) return [];
                    const uqStreams = await resolveUqloadAll(im[1]);
                    return uqStreams.map(s => ({ title: prefix + 'Uqload · ' + s.key, streamUrl: s.url, headers: s.headers }));
                } else {
                    const st = await resolveEmbed(p.url, url);
                    return (st && st.url && st.url.startsWith('http')) ? [{ title: prefix + p.name, streamUrl: st.url, headers: st.headers }] : [];
                }
            } catch (e) {
                safeError('Player çözümlenirken hata (' + p.name + '): ' + e);
                return [];
            }
        });

        const results = await Promise.all(streamPromises);
        const streams = results.flat();
        
        safeLog('extractStreamUrl: found ' + streams.length + ' streams');
        return JSON.stringify({ streams, subtitle: null });
    } catch (e) { safeError('extractStreamUrl error: ' + e); return JSON.stringify({ streams: [], subtitle: null }); }
}

async function searchResults(keyword) {
    try {
        const url = BASE + '/ara?q=' + encodeURIComponent(keyword);
        const html = await soraFetch(url, { headers: { 'User-Agent': UA } });
        if (!html) return JSON.stringify([]);
        const results = [];
        const parts = html.split(/<div class="panel-body kart-govde">/i);
        for (let i = 1; i < parts.length; i++) {
            const c = parts[i];
            const tm = c.match(/<span class="media-heading kart-baslik">[\s\S]*?<a href="([^"]+)"[^>]*>([^<]+)<\/a>/i);
            const im = c.match(/<img[^>]*class="[^"]*kart-afis-gorsel[^"]*"[^>]*src="([^"]+)"/i);
            if (tm) results.push({ title: tm[2].trim(), image: im ? im[1] : '', href: tm[1] });
        }
        return JSON.stringify(results);
    } catch (e) { return JSON.stringify([]); }
}

async function extractDetails(url) {
    try {
        const html = await soraFetch(url, { headers: { 'User-Agent': UA } });
        if (!html) return JSON.stringify([{ description: 'N/A', aliases: 'N/A', airdate: 'N/A' }]);
        let description = 'No description available.';
        const sm = html.match(/<b>\s*Özet;?\s*<\/b>[\s\S]*?<p[^>]*class="[^"]*summary[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
        if (sm) description = decodeEntities(stripTags(sm[1])).replace(/\s+/g, ' ').trim();
        else { const fb = html.match(/<p[^>]*class="[^"]*summary[^"]*"[^>]*>([\s\S]*?)<\/p>/i); if (fb) description = decodeEntities(stripTags(fb[1])).replace(/\s+/g, ' ').trim(); }
        let aliases = 'N/A';
        const am = html.match(/<b>\s*Diğer Adları\s*<\/b>[\s\S]*?<td[^>]*>([^<]+)<\/td>/i);
        if (am) aliases = decodeEntities(am[1]).trim();
        let airdate = 'N/A';
        const ai = html.indexOf('Başlama Tarihi');
        if (ai >= 0) { const af = html.substring(ai, ai + 600); const tds = af.match(/<td[^>]*>([\s\S]*?)<\/td>/gi); if (tds && tds.length >= 2) airdate = decodeEntities(stripTags(tds[tds.length - 1])).replace(/\s+/g, ' ').trim(); }
        const dm = airdate.match(/(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+(\d{4})/);
        if (dm) { const d = dm[1].padStart(2, '0'); const mo = MONTHS[dm[2]] || '01'; airdate = dm[3] + '-' + mo + '-' + d; }
        return JSON.stringify([{ description, aliases, airdate }]);
    } catch (e) { return JSON.stringify([{ description: 'Error', aliases: 'N/A', airdate: 'N/A' }]); }
}

async function extractEpisodes(url) {
    try {
        const html = await soraFetch(url, { headers: { 'User-Agent': UA } });
        if (!html) return JSON.stringify([]);
        const eps = [];
        const er = /<a href="(https:\/\/turkanime\.to\/video\/[^"]+)"[^>]*class="[^"]*menum-satir[^"]*"[^>]*>[\s\S]*?<span class="menum-ad">([^<]+)<\/span>/gi;
        let m;
        while ((m = er.exec(html)) !== null) {
            const href = m[1];
            const label = m[2].trim();
            const nm = label.match(/(\d+)/);
            const num = nm ? parseInt(nm[1], 10) : eps.length + 1;
            eps.push({ href, number: num });
        }
        return JSON.stringify(eps);
    } catch (e) { return JSON.stringify([]); }
}

function stripTags(s) { return s.replace(/<[^>]*>/g, ''); }
function decodeEntities(s) { return s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10))).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' '); }

if (DEBUG) cryptoSelfTest();
