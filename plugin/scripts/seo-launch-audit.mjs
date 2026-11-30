#!/usr/bin/env node
// SEO Launch Kit auditor, bundled from ./audit by scripts/build-plugin.mjs. Do not edit.
// source-hash: 0a7c96652ee69024
import { createRequire as __seoKitCreateRequire } from 'node:module';
const require = __seoKitCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/picocolors/picocolors.js
var require_picocolors = __commonJS({
  "node_modules/picocolors/picocolors.js"(exports, module) {
    var p = process || {};
    var argv = p.argv || [];
    var env = p.env || {};
    var isColorSupported = !(!!env.NO_COLOR || argv.includes("--no-color")) && (!!env.FORCE_COLOR || argv.includes("--color") || p.platform === "win32" || (p.stdout || {}).isTTY && env.TERM !== "dumb" || !!env.CI);
    var formatter = (open, close, replace = open) => (input) => {
      let string = "" + input, index = string.indexOf(close, open.length);
      return ~index ? open + replaceClose(string, close, replace, index) + close : open + string + close;
    };
    var replaceClose = (string, close, replace, index) => {
      let result = "", cursor = 0;
      do {
        result += string.substring(cursor, index) + replace;
        cursor = index + close.length;
        index = string.indexOf(close, cursor);
      } while (~index);
      return result + string.substring(cursor);
    };
    var createColors = (enabled = isColorSupported) => {
      let f = enabled ? formatter : () => String;
      return {
        isColorSupported: enabled,
        reset: f("\x1B[0m", "\x1B[0m"),
        bold: f("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
        dim: f("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
        italic: f("\x1B[3m", "\x1B[23m"),
        underline: f("\x1B[4m", "\x1B[24m"),
        inverse: f("\x1B[7m", "\x1B[27m"),
        hidden: f("\x1B[8m", "\x1B[28m"),
        strikethrough: f("\x1B[9m", "\x1B[29m"),
        black: f("\x1B[30m", "\x1B[39m"),
        red: f("\x1B[31m", "\x1B[39m"),
        green: f("\x1B[32m", "\x1B[39m"),
        yellow: f("\x1B[33m", "\x1B[39m"),
        blue: f("\x1B[34m", "\x1B[39m"),
        magenta: f("\x1B[35m", "\x1B[39m"),
        cyan: f("\x1B[36m", "\x1B[39m"),
        white: f("\x1B[37m", "\x1B[39m"),
        gray: f("\x1B[90m", "\x1B[39m"),
        bgBlack: f("\x1B[40m", "\x1B[49m"),
        bgRed: f("\x1B[41m", "\x1B[49m"),
        bgGreen: f("\x1B[42m", "\x1B[49m"),
        bgYellow: f("\x1B[43m", "\x1B[49m"),
        bgBlue: f("\x1B[44m", "\x1B[49m"),
        bgMagenta: f("\x1B[45m", "\x1B[49m"),
        bgCyan: f("\x1B[46m", "\x1B[49m"),
        bgWhite: f("\x1B[47m", "\x1B[49m"),
        blackBright: f("\x1B[90m", "\x1B[39m"),
        redBright: f("\x1B[91m", "\x1B[39m"),
        greenBright: f("\x1B[92m", "\x1B[39m"),
        yellowBright: f("\x1B[93m", "\x1B[39m"),
        blueBright: f("\x1B[94m", "\x1B[39m"),
        magentaBright: f("\x1B[95m", "\x1B[39m"),
        cyanBright: f("\x1B[96m", "\x1B[39m"),
        whiteBright: f("\x1B[97m", "\x1B[39m"),
        bgBlackBright: f("\x1B[100m", "\x1B[49m"),
        bgRedBright: f("\x1B[101m", "\x1B[49m"),
        bgGreenBright: f("\x1B[102m", "\x1B[49m"),
        bgYellowBright: f("\x1B[103m", "\x1B[49m"),
        bgBlueBright: f("\x1B[104m", "\x1B[49m"),
        bgMagentaBright: f("\x1B[105m", "\x1B[49m"),
        bgCyanBright: f("\x1B[106m", "\x1B[49m"),
        bgWhiteBright: f("\x1B[107m", "\x1B[49m")
      };
    };
    module.exports = createColors();
    module.exports.createColors = createColors;
  }
});

// node_modules/he/he.js
var require_he = __commonJS({
  "node_modules/he/he.js"(exports, module) {
    (function(root) {
      var freeExports = typeof exports == "object" && exports;
      var freeModule = typeof module == "object" && module && module.exports == freeExports && module;
      var freeGlobal = typeof global == "object" && global;
      if (freeGlobal.global === freeGlobal || freeGlobal.window === freeGlobal) {
        root = freeGlobal;
      }
      var regexAstralSymbols = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
      var regexAsciiWhitelist = /[\x01-\x7F]/g;
      var regexBmpWhitelist = /[\x01-\t\x0B\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g;
      var regexEncodeNonAscii = /<\u20D2|=\u20E5|>\u20D2|\u205F\u200A|\u219D\u0338|\u2202\u0338|\u2220\u20D2|\u2229\uFE00|\u222A\uFE00|\u223C\u20D2|\u223D\u0331|\u223E\u0333|\u2242\u0338|\u224B\u0338|\u224D\u20D2|\u224E\u0338|\u224F\u0338|\u2250\u0338|\u2261\u20E5|\u2264\u20D2|\u2265\u20D2|\u2266\u0338|\u2267\u0338|\u2268\uFE00|\u2269\uFE00|\u226A\u0338|\u226A\u20D2|\u226B\u0338|\u226B\u20D2|\u227F\u0338|\u2282\u20D2|\u2283\u20D2|\u228A\uFE00|\u228B\uFE00|\u228F\u0338|\u2290\u0338|\u2293\uFE00|\u2294\uFE00|\u22B4\u20D2|\u22B5\u20D2|\u22D8\u0338|\u22D9\u0338|\u22DA\uFE00|\u22DB\uFE00|\u22F5\u0338|\u22F9\u0338|\u2933\u0338|\u29CF\u0338|\u29D0\u0338|\u2A6D\u0338|\u2A70\u0338|\u2A7D\u0338|\u2A7E\u0338|\u2AA1\u0338|\u2AA2\u0338|\u2AAC\uFE00|\u2AAD\uFE00|\u2AAF\u0338|\u2AB0\u0338|\u2AC5\u0338|\u2AC6\u0338|\u2ACB\uFE00|\u2ACC\uFE00|\u2AFD\u20E5|[\xA0-\u0113\u0116-\u0122\u0124-\u012B\u012E-\u014D\u0150-\u017E\u0192\u01B5\u01F5\u0237\u02C6\u02C7\u02D8-\u02DD\u0311\u0391-\u03A1\u03A3-\u03A9\u03B1-\u03C9\u03D1\u03D2\u03D5\u03D6\u03DC\u03DD\u03F0\u03F1\u03F5\u03F6\u0401-\u040C\u040E-\u044F\u0451-\u045C\u045E\u045F\u2002-\u2005\u2007-\u2010\u2013-\u2016\u2018-\u201A\u201C-\u201E\u2020-\u2022\u2025\u2026\u2030-\u2035\u2039\u203A\u203E\u2041\u2043\u2044\u204F\u2057\u205F-\u2063\u20AC\u20DB\u20DC\u2102\u2105\u210A-\u2113\u2115-\u211E\u2122\u2124\u2127-\u2129\u212C\u212D\u212F-\u2131\u2133-\u2138\u2145-\u2148\u2153-\u215E\u2190-\u219B\u219D-\u21A7\u21A9-\u21AE\u21B0-\u21B3\u21B5-\u21B7\u21BA-\u21DB\u21DD\u21E4\u21E5\u21F5\u21FD-\u2205\u2207-\u2209\u220B\u220C\u220F-\u2214\u2216-\u2218\u221A\u221D-\u2238\u223A-\u2257\u2259\u225A\u225C\u225F-\u2262\u2264-\u228B\u228D-\u229B\u229D-\u22A5\u22A7-\u22B0\u22B2-\u22BB\u22BD-\u22DB\u22DE-\u22E3\u22E6-\u22F7\u22F9-\u22FE\u2305\u2306\u2308-\u2310\u2312\u2313\u2315\u2316\u231C-\u231F\u2322\u2323\u232D\u232E\u2336\u233D\u233F\u237C\u23B0\u23B1\u23B4-\u23B6\u23DC-\u23DF\u23E2\u23E7\u2423\u24C8\u2500\u2502\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2550-\u256C\u2580\u2584\u2588\u2591-\u2593\u25A1\u25AA\u25AB\u25AD\u25AE\u25B1\u25B3-\u25B5\u25B8\u25B9\u25BD-\u25BF\u25C2\u25C3\u25CA\u25CB\u25EC\u25EF\u25F8-\u25FC\u2605\u2606\u260E\u2640\u2642\u2660\u2663\u2665\u2666\u266A\u266D-\u266F\u2713\u2717\u2720\u2736\u2758\u2772\u2773\u27C8\u27C9\u27E6-\u27ED\u27F5-\u27FA\u27FC\u27FF\u2902-\u2905\u290C-\u2913\u2916\u2919-\u2920\u2923-\u292A\u2933\u2935-\u2939\u293C\u293D\u2945\u2948-\u294B\u294E-\u2976\u2978\u2979\u297B-\u297F\u2985\u2986\u298B-\u2996\u299A\u299C\u299D\u29A4-\u29B7\u29B9\u29BB\u29BC\u29BE-\u29C5\u29C9\u29CD-\u29D0\u29DC-\u29DE\u29E3-\u29E5\u29EB\u29F4\u29F6\u2A00-\u2A02\u2A04\u2A06\u2A0C\u2A0D\u2A10-\u2A17\u2A22-\u2A27\u2A29\u2A2A\u2A2D-\u2A31\u2A33-\u2A3C\u2A3F\u2A40\u2A42-\u2A4D\u2A50\u2A53-\u2A58\u2A5A-\u2A5D\u2A5F\u2A66\u2A6A\u2A6D-\u2A75\u2A77-\u2A9A\u2A9D-\u2AA2\u2AA4-\u2AB0\u2AB3-\u2AC8\u2ACB\u2ACC\u2ACF-\u2ADB\u2AE4\u2AE6-\u2AE9\u2AEB-\u2AF3\u2AFD\uFB00-\uFB04]|\uD835[\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDCCF\uDD04\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDD6B]/g;
      var encodeMap = { "\xAD": "shy", "\u200C": "zwnj", "\u200D": "zwj", "\u200E": "lrm", "\u2063": "ic", "\u2062": "it", "\u2061": "af", "\u200F": "rlm", "\u200B": "ZeroWidthSpace", "\u2060": "NoBreak", "\u0311": "DownBreve", "\u20DB": "tdot", "\u20DC": "DotDot", "	": "Tab", "\n": "NewLine", "\u2008": "puncsp", "\u205F": "MediumSpace", "\u2009": "thinsp", "\u200A": "hairsp", "\u2004": "emsp13", "\u2002": "ensp", "\u2005": "emsp14", "\u2003": "emsp", "\u2007": "numsp", "\xA0": "nbsp", "\u205F\u200A": "ThickSpace", "\u203E": "oline", "_": "lowbar", "\u2010": "dash", "\u2013": "ndash", "\u2014": "mdash", "\u2015": "horbar", ",": "comma", ";": "semi", "\u204F": "bsemi", ":": "colon", "\u2A74": "Colone", "!": "excl", "\xA1": "iexcl", "?": "quest", "\xBF": "iquest", ".": "period", "\u2025": "nldr", "\u2026": "mldr", "\xB7": "middot", "'": "apos", "\u2018": "lsquo", "\u2019": "rsquo", "\u201A": "sbquo", "\u2039": "lsaquo", "\u203A": "rsaquo", '"': "quot", "\u201C": "ldquo", "\u201D": "rdquo", "\u201E": "bdquo", "\xAB": "laquo", "\xBB": "raquo", "(": "lpar", ")": "rpar", "[": "lsqb", "]": "rsqb", "{": "lcub", "}": "rcub", "\u2308": "lceil", "\u2309": "rceil", "\u230A": "lfloor", "\u230B": "rfloor", "\u2985": "lopar", "\u2986": "ropar", "\u298B": "lbrke", "\u298C": "rbrke", "\u298D": "lbrkslu", "\u298E": "rbrksld", "\u298F": "lbrksld", "\u2990": "rbrkslu", "\u2991": "langd", "\u2992": "rangd", "\u2993": "lparlt", "\u2994": "rpargt", "\u2995": "gtlPar", "\u2996": "ltrPar", "\u27E6": "lobrk", "\u27E7": "robrk", "\u27E8": "lang", "\u27E9": "rang", "\u27EA": "Lang", "\u27EB": "Rang", "\u27EC": "loang", "\u27ED": "roang", "\u2772": "lbbrk", "\u2773": "rbbrk", "\u2016": "Vert", "\xA7": "sect", "\xB6": "para", "@": "commat", "*": "ast", "/": "sol", "undefined": null, "&": "amp", "#": "num", "%": "percnt", "\u2030": "permil", "\u2031": "pertenk", "\u2020": "dagger", "\u2021": "Dagger", "\u2022": "bull", "\u2043": "hybull", "\u2032": "prime", "\u2033": "Prime", "\u2034": "tprime", "\u2057": "qprime", "\u2035": "bprime", "\u2041": "caret", "`": "grave", "\xB4": "acute", "\u02DC": "tilde", "^": "Hat", "\xAF": "macr", "\u02D8": "breve", "\u02D9": "dot", "\xA8": "die", "\u02DA": "ring", "\u02DD": "dblac", "\xB8": "cedil", "\u02DB": "ogon", "\u02C6": "circ", "\u02C7": "caron", "\xB0": "deg", "\xA9": "copy", "\xAE": "reg", "\u2117": "copysr", "\u2118": "wp", "\u211E": "rx", "\u2127": "mho", "\u2129": "iiota", "\u2190": "larr", "\u219A": "nlarr", "\u2192": "rarr", "\u219B": "nrarr", "\u2191": "uarr", "\u2193": "darr", "\u2194": "harr", "\u21AE": "nharr", "\u2195": "varr", "\u2196": "nwarr", "\u2197": "nearr", "\u2198": "searr", "\u2199": "swarr", "\u219D": "rarrw", "\u219D\u0338": "nrarrw", "\u219E": "Larr", "\u219F": "Uarr", "\u21A0": "Rarr", "\u21A1": "Darr", "\u21A2": "larrtl", "\u21A3": "rarrtl", "\u21A4": "mapstoleft", "\u21A5": "mapstoup", "\u21A6": "map", "\u21A7": "mapstodown", "\u21A9": "larrhk", "\u21AA": "rarrhk", "\u21AB": "larrlp", "\u21AC": "rarrlp", "\u21AD": "harrw", "\u21B0": "lsh", "\u21B1": "rsh", "\u21B2": "ldsh", "\u21B3": "rdsh", "\u21B5": "crarr", "\u21B6": "cularr", "\u21B7": "curarr", "\u21BA": "olarr", "\u21BB": "orarr", "\u21BC": "lharu", "\u21BD": "lhard", "\u21BE": "uharr", "\u21BF": "uharl", "\u21C0": "rharu", "\u21C1": "rhard", "\u21C2": "dharr", "\u21C3": "dharl", "\u21C4": "rlarr", "\u21C5": "udarr", "\u21C6": "lrarr", "\u21C7": "llarr", "\u21C8": "uuarr", "\u21C9": "rrarr", "\u21CA": "ddarr", "\u21CB": "lrhar", "\u21CC": "rlhar", "\u21D0": "lArr", "\u21CD": "nlArr", "\u21D1": "uArr", "\u21D2": "rArr", "\u21CF": "nrArr", "\u21D3": "dArr", "\u21D4": "iff", "\u21CE": "nhArr", "\u21D5": "vArr", "\u21D6": "nwArr", "\u21D7": "neArr", "\u21D8": "seArr", "\u21D9": "swArr", "\u21DA": "lAarr", "\u21DB": "rAarr", "\u21DD": "zigrarr", "\u21E4": "larrb", "\u21E5": "rarrb", "\u21F5": "duarr", "\u21FD": "loarr", "\u21FE": "roarr", "\u21FF": "hoarr", "\u2200": "forall", "\u2201": "comp", "\u2202": "part", "\u2202\u0338": "npart", "\u2203": "exist", "\u2204": "nexist", "\u2205": "empty", "\u2207": "Del", "\u2208": "in", "\u2209": "notin", "\u220B": "ni", "\u220C": "notni", "\u03F6": "bepsi", "\u220F": "prod", "\u2210": "coprod", "\u2211": "sum", "+": "plus", "\xB1": "pm", "\xF7": "div", "\xD7": "times", "<": "lt", "\u226E": "nlt", "<\u20D2": "nvlt", "=": "equals", "\u2260": "ne", "=\u20E5": "bne", "\u2A75": "Equal", ">": "gt", "\u226F": "ngt", ">\u20D2": "nvgt", "\xAC": "not", "|": "vert", "\xA6": "brvbar", "\u2212": "minus", "\u2213": "mp", "\u2214": "plusdo", "\u2044": "frasl", "\u2216": "setmn", "\u2217": "lowast", "\u2218": "compfn", "\u221A": "Sqrt", "\u221D": "prop", "\u221E": "infin", "\u221F": "angrt", "\u2220": "ang", "\u2220\u20D2": "nang", "\u2221": "angmsd", "\u2222": "angsph", "\u2223": "mid", "\u2224": "nmid", "\u2225": "par", "\u2226": "npar", "\u2227": "and", "\u2228": "or", "\u2229": "cap", "\u2229\uFE00": "caps", "\u222A": "cup", "\u222A\uFE00": "cups", "\u222B": "int", "\u222C": "Int", "\u222D": "tint", "\u2A0C": "qint", "\u222E": "oint", "\u222F": "Conint", "\u2230": "Cconint", "\u2231": "cwint", "\u2232": "cwconint", "\u2233": "awconint", "\u2234": "there4", "\u2235": "becaus", "\u2236": "ratio", "\u2237": "Colon", "\u2238": "minusd", "\u223A": "mDDot", "\u223B": "homtht", "\u223C": "sim", "\u2241": "nsim", "\u223C\u20D2": "nvsim", "\u223D": "bsim", "\u223D\u0331": "race", "\u223E": "ac", "\u223E\u0333": "acE", "\u223F": "acd", "\u2240": "wr", "\u2242": "esim", "\u2242\u0338": "nesim", "\u2243": "sime", "\u2244": "nsime", "\u2245": "cong", "\u2247": "ncong", "\u2246": "simne", "\u2248": "ap", "\u2249": "nap", "\u224A": "ape", "\u224B": "apid", "\u224B\u0338": "napid", "\u224C": "bcong", "\u224D": "CupCap", "\u226D": "NotCupCap", "\u224D\u20D2": "nvap", "\u224E": "bump", "\u224E\u0338": "nbump", "\u224F": "bumpe", "\u224F\u0338": "nbumpe", "\u2250": "doteq", "\u2250\u0338": "nedot", "\u2251": "eDot", "\u2252": "efDot", "\u2253": "erDot", "\u2254": "colone", "\u2255": "ecolon", "\u2256": "ecir", "\u2257": "cire", "\u2259": "wedgeq", "\u225A": "veeeq", "\u225C": "trie", "\u225F": "equest", "\u2261": "equiv", "\u2262": "nequiv", "\u2261\u20E5": "bnequiv", "\u2264": "le", "\u2270": "nle", "\u2264\u20D2": "nvle", "\u2265": "ge", "\u2271": "nge", "\u2265\u20D2": "nvge", "\u2266": "lE", "\u2266\u0338": "nlE", "\u2267": "gE", "\u2267\u0338": "ngE", "\u2268\uFE00": "lvnE", "\u2268": "lnE", "\u2269": "gnE", "\u2269\uFE00": "gvnE", "\u226A": "ll", "\u226A\u0338": "nLtv", "\u226A\u20D2": "nLt", "\u226B": "gg", "\u226B\u0338": "nGtv", "\u226B\u20D2": "nGt", "\u226C": "twixt", "\u2272": "lsim", "\u2274": "nlsim", "\u2273": "gsim", "\u2275": "ngsim", "\u2276": "lg", "\u2278": "ntlg", "\u2277": "gl", "\u2279": "ntgl", "\u227A": "pr", "\u2280": "npr", "\u227B": "sc", "\u2281": "nsc", "\u227C": "prcue", "\u22E0": "nprcue", "\u227D": "sccue", "\u22E1": "nsccue", "\u227E": "prsim", "\u227F": "scsim", "\u227F\u0338": "NotSucceedsTilde", "\u2282": "sub", "\u2284": "nsub", "\u2282\u20D2": "vnsub", "\u2283": "sup", "\u2285": "nsup", "\u2283\u20D2": "vnsup", "\u2286": "sube", "\u2288": "nsube", "\u2287": "supe", "\u2289": "nsupe", "\u228A\uFE00": "vsubne", "\u228A": "subne", "\u228B\uFE00": "vsupne", "\u228B": "supne", "\u228D": "cupdot", "\u228E": "uplus", "\u228F": "sqsub", "\u228F\u0338": "NotSquareSubset", "\u2290": "sqsup", "\u2290\u0338": "NotSquareSuperset", "\u2291": "sqsube", "\u22E2": "nsqsube", "\u2292": "sqsupe", "\u22E3": "nsqsupe", "\u2293": "sqcap", "\u2293\uFE00": "sqcaps", "\u2294": "sqcup", "\u2294\uFE00": "sqcups", "\u2295": "oplus", "\u2296": "ominus", "\u2297": "otimes", "\u2298": "osol", "\u2299": "odot", "\u229A": "ocir", "\u229B": "oast", "\u229D": "odash", "\u229E": "plusb", "\u229F": "minusb", "\u22A0": "timesb", "\u22A1": "sdotb", "\u22A2": "vdash", "\u22AC": "nvdash", "\u22A3": "dashv", "\u22A4": "top", "\u22A5": "bot", "\u22A7": "models", "\u22A8": "vDash", "\u22AD": "nvDash", "\u22A9": "Vdash", "\u22AE": "nVdash", "\u22AA": "Vvdash", "\u22AB": "VDash", "\u22AF": "nVDash", "\u22B0": "prurel", "\u22B2": "vltri", "\u22EA": "nltri", "\u22B3": "vrtri", "\u22EB": "nrtri", "\u22B4": "ltrie", "\u22EC": "nltrie", "\u22B4\u20D2": "nvltrie", "\u22B5": "rtrie", "\u22ED": "nrtrie", "\u22B5\u20D2": "nvrtrie", "\u22B6": "origof", "\u22B7": "imof", "\u22B8": "mumap", "\u22B9": "hercon", "\u22BA": "intcal", "\u22BB": "veebar", "\u22BD": "barvee", "\u22BE": "angrtvb", "\u22BF": "lrtri", "\u22C0": "Wedge", "\u22C1": "Vee", "\u22C2": "xcap", "\u22C3": "xcup", "\u22C4": "diam", "\u22C5": "sdot", "\u22C6": "Star", "\u22C7": "divonx", "\u22C8": "bowtie", "\u22C9": "ltimes", "\u22CA": "rtimes", "\u22CB": "lthree", "\u22CC": "rthree", "\u22CD": "bsime", "\u22CE": "cuvee", "\u22CF": "cuwed", "\u22D0": "Sub", "\u22D1": "Sup", "\u22D2": "Cap", "\u22D3": "Cup", "\u22D4": "fork", "\u22D5": "epar", "\u22D6": "ltdot", "\u22D7": "gtdot", "\u22D8": "Ll", "\u22D8\u0338": "nLl", "\u22D9": "Gg", "\u22D9\u0338": "nGg", "\u22DA\uFE00": "lesg", "\u22DA": "leg", "\u22DB": "gel", "\u22DB\uFE00": "gesl", "\u22DE": "cuepr", "\u22DF": "cuesc", "\u22E6": "lnsim", "\u22E7": "gnsim", "\u22E8": "prnsim", "\u22E9": "scnsim", "\u22EE": "vellip", "\u22EF": "ctdot", "\u22F0": "utdot", "\u22F1": "dtdot", "\u22F2": "disin", "\u22F3": "isinsv", "\u22F4": "isins", "\u22F5": "isindot", "\u22F5\u0338": "notindot", "\u22F6": "notinvc", "\u22F7": "notinvb", "\u22F9": "isinE", "\u22F9\u0338": "notinE", "\u22FA": "nisd", "\u22FB": "xnis", "\u22FC": "nis", "\u22FD": "notnivc", "\u22FE": "notnivb", "\u2305": "barwed", "\u2306": "Barwed", "\u230C": "drcrop", "\u230D": "dlcrop", "\u230E": "urcrop", "\u230F": "ulcrop", "\u2310": "bnot", "\u2312": "profline", "\u2313": "profsurf", "\u2315": "telrec", "\u2316": "target", "\u231C": "ulcorn", "\u231D": "urcorn", "\u231E": "dlcorn", "\u231F": "drcorn", "\u2322": "frown", "\u2323": "smile", "\u232D": "cylcty", "\u232E": "profalar", "\u2336": "topbot", "\u233D": "ovbar", "\u233F": "solbar", "\u237C": "angzarr", "\u23B0": "lmoust", "\u23B1": "rmoust", "\u23B4": "tbrk", "\u23B5": "bbrk", "\u23B6": "bbrktbrk", "\u23DC": "OverParenthesis", "\u23DD": "UnderParenthesis", "\u23DE": "OverBrace", "\u23DF": "UnderBrace", "\u23E2": "trpezium", "\u23E7": "elinters", "\u2423": "blank", "\u2500": "boxh", "\u2502": "boxv", "\u250C": "boxdr", "\u2510": "boxdl", "\u2514": "boxur", "\u2518": "boxul", "\u251C": "boxvr", "\u2524": "boxvl", "\u252C": "boxhd", "\u2534": "boxhu", "\u253C": "boxvh", "\u2550": "boxH", "\u2551": "boxV", "\u2552": "boxdR", "\u2553": "boxDr", "\u2554": "boxDR", "\u2555": "boxdL", "\u2556": "boxDl", "\u2557": "boxDL", "\u2558": "boxuR", "\u2559": "boxUr", "\u255A": "boxUR", "\u255B": "boxuL", "\u255C": "boxUl", "\u255D": "boxUL", "\u255E": "boxvR", "\u255F": "boxVr", "\u2560": "boxVR", "\u2561": "boxvL", "\u2562": "boxVl", "\u2563": "boxVL", "\u2564": "boxHd", "\u2565": "boxhD", "\u2566": "boxHD", "\u2567": "boxHu", "\u2568": "boxhU", "\u2569": "boxHU", "\u256A": "boxvH", "\u256B": "boxVh", "\u256C": "boxVH", "\u2580": "uhblk", "\u2584": "lhblk", "\u2588": "block", "\u2591": "blk14", "\u2592": "blk12", "\u2593": "blk34", "\u25A1": "squ", "\u25AA": "squf", "\u25AB": "EmptyVerySmallSquare", "\u25AD": "rect", "\u25AE": "marker", "\u25B1": "fltns", "\u25B3": "xutri", "\u25B4": "utrif", "\u25B5": "utri", "\u25B8": "rtrif", "\u25B9": "rtri", "\u25BD": "xdtri", "\u25BE": "dtrif", "\u25BF": "dtri", "\u25C2": "ltrif", "\u25C3": "ltri", "\u25CA": "loz", "\u25CB": "cir", "\u25EC": "tridot", "\u25EF": "xcirc", "\u25F8": "ultri", "\u25F9": "urtri", "\u25FA": "lltri", "\u25FB": "EmptySmallSquare", "\u25FC": "FilledSmallSquare", "\u2605": "starf", "\u2606": "star", "\u260E": "phone", "\u2640": "female", "\u2642": "male", "\u2660": "spades", "\u2663": "clubs", "\u2665": "hearts", "\u2666": "diams", "\u266A": "sung", "\u2713": "check", "\u2717": "cross", "\u2720": "malt", "\u2736": "sext", "\u2758": "VerticalSeparator", "\u27C8": "bsolhsub", "\u27C9": "suphsol", "\u27F5": "xlarr", "\u27F6": "xrarr", "\u27F7": "xharr", "\u27F8": "xlArr", "\u27F9": "xrArr", "\u27FA": "xhArr", "\u27FC": "xmap", "\u27FF": "dzigrarr", "\u2902": "nvlArr", "\u2903": "nvrArr", "\u2904": "nvHarr", "\u2905": "Map", "\u290C": "lbarr", "\u290D": "rbarr", "\u290E": "lBarr", "\u290F": "rBarr", "\u2910": "RBarr", "\u2911": "DDotrahd", "\u2912": "UpArrowBar", "\u2913": "DownArrowBar", "\u2916": "Rarrtl", "\u2919": "latail", "\u291A": "ratail", "\u291B": "lAtail", "\u291C": "rAtail", "\u291D": "larrfs", "\u291E": "rarrfs", "\u291F": "larrbfs", "\u2920": "rarrbfs", "\u2923": "nwarhk", "\u2924": "nearhk", "\u2925": "searhk", "\u2926": "swarhk", "\u2927": "nwnear", "\u2928": "toea", "\u2929": "tosa", "\u292A": "swnwar", "\u2933": "rarrc", "\u2933\u0338": "nrarrc", "\u2935": "cudarrr", "\u2936": "ldca", "\u2937": "rdca", "\u2938": "cudarrl", "\u2939": "larrpl", "\u293C": "curarrm", "\u293D": "cularrp", "\u2945": "rarrpl", "\u2948": "harrcir", "\u2949": "Uarrocir", "\u294A": "lurdshar", "\u294B": "ldrushar", "\u294E": "LeftRightVector", "\u294F": "RightUpDownVector", "\u2950": "DownLeftRightVector", "\u2951": "LeftUpDownVector", "\u2952": "LeftVectorBar", "\u2953": "RightVectorBar", "\u2954": "RightUpVectorBar", "\u2955": "RightDownVectorBar", "\u2956": "DownLeftVectorBar", "\u2957": "DownRightVectorBar", "\u2958": "LeftUpVectorBar", "\u2959": "LeftDownVectorBar", "\u295A": "LeftTeeVector", "\u295B": "RightTeeVector", "\u295C": "RightUpTeeVector", "\u295D": "RightDownTeeVector", "\u295E": "DownLeftTeeVector", "\u295F": "DownRightTeeVector", "\u2960": "LeftUpTeeVector", "\u2961": "LeftDownTeeVector", "\u2962": "lHar", "\u2963": "uHar", "\u2964": "rHar", "\u2965": "dHar", "\u2966": "luruhar", "\u2967": "ldrdhar", "\u2968": "ruluhar", "\u2969": "rdldhar", "\u296A": "lharul", "\u296B": "llhard", "\u296C": "rharul", "\u296D": "lrhard", "\u296E": "udhar", "\u296F": "duhar", "\u2970": "RoundImplies", "\u2971": "erarr", "\u2972": "simrarr", "\u2973": "larrsim", "\u2974": "rarrsim", "\u2975": "rarrap", "\u2976": "ltlarr", "\u2978": "gtrarr", "\u2979": "subrarr", "\u297B": "suplarr", "\u297C": "lfisht", "\u297D": "rfisht", "\u297E": "ufisht", "\u297F": "dfisht", "\u299A": "vzigzag", "\u299C": "vangrt", "\u299D": "angrtvbd", "\u29A4": "ange", "\u29A5": "range", "\u29A6": "dwangle", "\u29A7": "uwangle", "\u29A8": "angmsdaa", "\u29A9": "angmsdab", "\u29AA": "angmsdac", "\u29AB": "angmsdad", "\u29AC": "angmsdae", "\u29AD": "angmsdaf", "\u29AE": "angmsdag", "\u29AF": "angmsdah", "\u29B0": "bemptyv", "\u29B1": "demptyv", "\u29B2": "cemptyv", "\u29B3": "raemptyv", "\u29B4": "laemptyv", "\u29B5": "ohbar", "\u29B6": "omid", "\u29B7": "opar", "\u29B9": "operp", "\u29BB": "olcross", "\u29BC": "odsold", "\u29BE": "olcir", "\u29BF": "ofcir", "\u29C0": "olt", "\u29C1": "ogt", "\u29C2": "cirscir", "\u29C3": "cirE", "\u29C4": "solb", "\u29C5": "bsolb", "\u29C9": "boxbox", "\u29CD": "trisb", "\u29CE": "rtriltri", "\u29CF": "LeftTriangleBar", "\u29CF\u0338": "NotLeftTriangleBar", "\u29D0": "RightTriangleBar", "\u29D0\u0338": "NotRightTriangleBar", "\u29DC": "iinfin", "\u29DD": "infintie", "\u29DE": "nvinfin", "\u29E3": "eparsl", "\u29E4": "smeparsl", "\u29E5": "eqvparsl", "\u29EB": "lozf", "\u29F4": "RuleDelayed", "\u29F6": "dsol", "\u2A00": "xodot", "\u2A01": "xoplus", "\u2A02": "xotime", "\u2A04": "xuplus", "\u2A06": "xsqcup", "\u2A0D": "fpartint", "\u2A10": "cirfnint", "\u2A11": "awint", "\u2A12": "rppolint", "\u2A13": "scpolint", "\u2A14": "npolint", "\u2A15": "pointint", "\u2A16": "quatint", "\u2A17": "intlarhk", "\u2A22": "pluscir", "\u2A23": "plusacir", "\u2A24": "simplus", "\u2A25": "plusdu", "\u2A26": "plussim", "\u2A27": "plustwo", "\u2A29": "mcomma", "\u2A2A": "minusdu", "\u2A2D": "loplus", "\u2A2E": "roplus", "\u2A2F": "Cross", "\u2A30": "timesd", "\u2A31": "timesbar", "\u2A33": "smashp", "\u2A34": "lotimes", "\u2A35": "rotimes", "\u2A36": "otimesas", "\u2A37": "Otimes", "\u2A38": "odiv", "\u2A39": "triplus", "\u2A3A": "triminus", "\u2A3B": "tritime", "\u2A3C": "iprod", "\u2A3F": "amalg", "\u2A40": "capdot", "\u2A42": "ncup", "\u2A43": "ncap", "\u2A44": "capand", "\u2A45": "cupor", "\u2A46": "cupcap", "\u2A47": "capcup", "\u2A48": "cupbrcap", "\u2A49": "capbrcup", "\u2A4A": "cupcup", "\u2A4B": "capcap", "\u2A4C": "ccups", "\u2A4D": "ccaps", "\u2A50": "ccupssm", "\u2A53": "And", "\u2A54": "Or", "\u2A55": "andand", "\u2A56": "oror", "\u2A57": "orslope", "\u2A58": "andslope", "\u2A5A": "andv", "\u2A5B": "orv", "\u2A5C": "andd", "\u2A5D": "ord", "\u2A5F": "wedbar", "\u2A66": "sdote", "\u2A6A": "simdot", "\u2A6D": "congdot", "\u2A6D\u0338": "ncongdot", "\u2A6E": "easter", "\u2A6F": "apacir", "\u2A70": "apE", "\u2A70\u0338": "napE", "\u2A71": "eplus", "\u2A72": "pluse", "\u2A73": "Esim", "\u2A77": "eDDot", "\u2A78": "equivDD", "\u2A79": "ltcir", "\u2A7A": "gtcir", "\u2A7B": "ltquest", "\u2A7C": "gtquest", "\u2A7D": "les", "\u2A7D\u0338": "nles", "\u2A7E": "ges", "\u2A7E\u0338": "nges", "\u2A7F": "lesdot", "\u2A80": "gesdot", "\u2A81": "lesdoto", "\u2A82": "gesdoto", "\u2A83": "lesdotor", "\u2A84": "gesdotol", "\u2A85": "lap", "\u2A86": "gap", "\u2A87": "lne", "\u2A88": "gne", "\u2A89": "lnap", "\u2A8A": "gnap", "\u2A8B": "lEg", "\u2A8C": "gEl", "\u2A8D": "lsime", "\u2A8E": "gsime", "\u2A8F": "lsimg", "\u2A90": "gsiml", "\u2A91": "lgE", "\u2A92": "glE", "\u2A93": "lesges", "\u2A94": "gesles", "\u2A95": "els", "\u2A96": "egs", "\u2A97": "elsdot", "\u2A98": "egsdot", "\u2A99": "el", "\u2A9A": "eg", "\u2A9D": "siml", "\u2A9E": "simg", "\u2A9F": "simlE", "\u2AA0": "simgE", "\u2AA1": "LessLess", "\u2AA1\u0338": "NotNestedLessLess", "\u2AA2": "GreaterGreater", "\u2AA2\u0338": "NotNestedGreaterGreater", "\u2AA4": "glj", "\u2AA5": "gla", "\u2AA6": "ltcc", "\u2AA7": "gtcc", "\u2AA8": "lescc", "\u2AA9": "gescc", "\u2AAA": "smt", "\u2AAB": "lat", "\u2AAC": "smte", "\u2AAC\uFE00": "smtes", "\u2AAD": "late", "\u2AAD\uFE00": "lates", "\u2AAE": "bumpE", "\u2AAF": "pre", "\u2AAF\u0338": "npre", "\u2AB0": "sce", "\u2AB0\u0338": "nsce", "\u2AB3": "prE", "\u2AB4": "scE", "\u2AB5": "prnE", "\u2AB6": "scnE", "\u2AB7": "prap", "\u2AB8": "scap", "\u2AB9": "prnap", "\u2ABA": "scnap", "\u2ABB": "Pr", "\u2ABC": "Sc", "\u2ABD": "subdot", "\u2ABE": "supdot", "\u2ABF": "subplus", "\u2AC0": "supplus", "\u2AC1": "submult", "\u2AC2": "supmult", "\u2AC3": "subedot", "\u2AC4": "supedot", "\u2AC5": "subE", "\u2AC5\u0338": "nsubE", "\u2AC6": "supE", "\u2AC6\u0338": "nsupE", "\u2AC7": "subsim", "\u2AC8": "supsim", "\u2ACB\uFE00": "vsubnE", "\u2ACB": "subnE", "\u2ACC\uFE00": "vsupnE", "\u2ACC": "supnE", "\u2ACF": "csub", "\u2AD0": "csup", "\u2AD1": "csube", "\u2AD2": "csupe", "\u2AD3": "subsup", "\u2AD4": "supsub", "\u2AD5": "subsub", "\u2AD6": "supsup", "\u2AD7": "suphsub", "\u2AD8": "supdsub", "\u2AD9": "forkv", "\u2ADA": "topfork", "\u2ADB": "mlcp", "\u2AE4": "Dashv", "\u2AE6": "Vdashl", "\u2AE7": "Barv", "\u2AE8": "vBar", "\u2AE9": "vBarv", "\u2AEB": "Vbar", "\u2AEC": "Not", "\u2AED": "bNot", "\u2AEE": "rnmid", "\u2AEF": "cirmid", "\u2AF0": "midcir", "\u2AF1": "topcir", "\u2AF2": "nhpar", "\u2AF3": "parsim", "\u2AFD": "parsl", "\u2AFD\u20E5": "nparsl", "\u266D": "flat", "\u266E": "natur", "\u266F": "sharp", "\xA4": "curren", "\xA2": "cent", "$": "dollar", "\xA3": "pound", "\xA5": "yen", "\u20AC": "euro", "\xB9": "sup1", "\xBD": "half", "\u2153": "frac13", "\xBC": "frac14", "\u2155": "frac15", "\u2159": "frac16", "\u215B": "frac18", "\xB2": "sup2", "\u2154": "frac23", "\u2156": "frac25", "\xB3": "sup3", "\xBE": "frac34", "\u2157": "frac35", "\u215C": "frac38", "\u2158": "frac45", "\u215A": "frac56", "\u215D": "frac58", "\u215E": "frac78", "\u{1D4B6}": "ascr", "\u{1D552}": "aopf", "\u{1D51E}": "afr", "\u{1D538}": "Aopf", "\u{1D504}": "Afr", "\u{1D49C}": "Ascr", "\xAA": "ordf", "\xE1": "aacute", "\xC1": "Aacute", "\xE0": "agrave", "\xC0": "Agrave", "\u0103": "abreve", "\u0102": "Abreve", "\xE2": "acirc", "\xC2": "Acirc", "\xE5": "aring", "\xC5": "angst", "\xE4": "auml", "\xC4": "Auml", "\xE3": "atilde", "\xC3": "Atilde", "\u0105": "aogon", "\u0104": "Aogon", "\u0101": "amacr", "\u0100": "Amacr", "\xE6": "aelig", "\xC6": "AElig", "\u{1D4B7}": "bscr", "\u{1D553}": "bopf", "\u{1D51F}": "bfr", "\u{1D539}": "Bopf", "\u212C": "Bscr", "\u{1D505}": "Bfr", "\u{1D520}": "cfr", "\u{1D4B8}": "cscr", "\u{1D554}": "copf", "\u212D": "Cfr", "\u{1D49E}": "Cscr", "\u2102": "Copf", "\u0107": "cacute", "\u0106": "Cacute", "\u0109": "ccirc", "\u0108": "Ccirc", "\u010D": "ccaron", "\u010C": "Ccaron", "\u010B": "cdot", "\u010A": "Cdot", "\xE7": "ccedil", "\xC7": "Ccedil", "\u2105": "incare", "\u{1D521}": "dfr", "\u2146": "dd", "\u{1D555}": "dopf", "\u{1D4B9}": "dscr", "\u{1D49F}": "Dscr", "\u{1D507}": "Dfr", "\u2145": "DD", "\u{1D53B}": "Dopf", "\u010F": "dcaron", "\u010E": "Dcaron", "\u0111": "dstrok", "\u0110": "Dstrok", "\xF0": "eth", "\xD0": "ETH", "\u2147": "ee", "\u212F": "escr", "\u{1D522}": "efr", "\u{1D556}": "eopf", "\u2130": "Escr", "\u{1D508}": "Efr", "\u{1D53C}": "Eopf", "\xE9": "eacute", "\xC9": "Eacute", "\xE8": "egrave", "\xC8": "Egrave", "\xEA": "ecirc", "\xCA": "Ecirc", "\u011B": "ecaron", "\u011A": "Ecaron", "\xEB": "euml", "\xCB": "Euml", "\u0117": "edot", "\u0116": "Edot", "\u0119": "eogon", "\u0118": "Eogon", "\u0113": "emacr", "\u0112": "Emacr", "\u{1D523}": "ffr", "\u{1D557}": "fopf", "\u{1D4BB}": "fscr", "\u{1D509}": "Ffr", "\u{1D53D}": "Fopf", "\u2131": "Fscr", "\uFB00": "fflig", "\uFB03": "ffilig", "\uFB04": "ffllig", "\uFB01": "filig", "fj": "fjlig", "\uFB02": "fllig", "\u0192": "fnof", "\u210A": "gscr", "\u{1D558}": "gopf", "\u{1D524}": "gfr", "\u{1D4A2}": "Gscr", "\u{1D53E}": "Gopf", "\u{1D50A}": "Gfr", "\u01F5": "gacute", "\u011F": "gbreve", "\u011E": "Gbreve", "\u011D": "gcirc", "\u011C": "Gcirc", "\u0121": "gdot", "\u0120": "Gdot", "\u0122": "Gcedil", "\u{1D525}": "hfr", "\u210E": "planckh", "\u{1D4BD}": "hscr", "\u{1D559}": "hopf", "\u210B": "Hscr", "\u210C": "Hfr", "\u210D": "Hopf", "\u0125": "hcirc", "\u0124": "Hcirc", "\u210F": "hbar", "\u0127": "hstrok", "\u0126": "Hstrok", "\u{1D55A}": "iopf", "\u{1D526}": "ifr", "\u{1D4BE}": "iscr", "\u2148": "ii", "\u{1D540}": "Iopf", "\u2110": "Iscr", "\u2111": "Im", "\xED": "iacute", "\xCD": "Iacute", "\xEC": "igrave", "\xCC": "Igrave", "\xEE": "icirc", "\xCE": "Icirc", "\xEF": "iuml", "\xCF": "Iuml", "\u0129": "itilde", "\u0128": "Itilde", "\u0130": "Idot", "\u012F": "iogon", "\u012E": "Iogon", "\u012B": "imacr", "\u012A": "Imacr", "\u0133": "ijlig", "\u0132": "IJlig", "\u0131": "imath", "\u{1D4BF}": "jscr", "\u{1D55B}": "jopf", "\u{1D527}": "jfr", "\u{1D4A5}": "Jscr", "\u{1D50D}": "Jfr", "\u{1D541}": "Jopf", "\u0135": "jcirc", "\u0134": "Jcirc", "\u0237": "jmath", "\u{1D55C}": "kopf", "\u{1D4C0}": "kscr", "\u{1D528}": "kfr", "\u{1D4A6}": "Kscr", "\u{1D542}": "Kopf", "\u{1D50E}": "Kfr", "\u0137": "kcedil", "\u0136": "Kcedil", "\u{1D529}": "lfr", "\u{1D4C1}": "lscr", "\u2113": "ell", "\u{1D55D}": "lopf", "\u2112": "Lscr", "\u{1D50F}": "Lfr", "\u{1D543}": "Lopf", "\u013A": "lacute", "\u0139": "Lacute", "\u013E": "lcaron", "\u013D": "Lcaron", "\u013C": "lcedil", "\u013B": "Lcedil", "\u0142": "lstrok", "\u0141": "Lstrok", "\u0140": "lmidot", "\u013F": "Lmidot", "\u{1D52A}": "mfr", "\u{1D55E}": "mopf", "\u{1D4C2}": "mscr", "\u{1D510}": "Mfr", "\u{1D544}": "Mopf", "\u2133": "Mscr", "\u{1D52B}": "nfr", "\u{1D55F}": "nopf", "\u{1D4C3}": "nscr", "\u2115": "Nopf", "\u{1D4A9}": "Nscr", "\u{1D511}": "Nfr", "\u0144": "nacute", "\u0143": "Nacute", "\u0148": "ncaron", "\u0147": "Ncaron", "\xF1": "ntilde", "\xD1": "Ntilde", "\u0146": "ncedil", "\u0145": "Ncedil", "\u2116": "numero", "\u014B": "eng", "\u014A": "ENG", "\u{1D560}": "oopf", "\u{1D52C}": "ofr", "\u2134": "oscr", "\u{1D4AA}": "Oscr", "\u{1D512}": "Ofr", "\u{1D546}": "Oopf", "\xBA": "ordm", "\xF3": "oacute", "\xD3": "Oacute", "\xF2": "ograve", "\xD2": "Ograve", "\xF4": "ocirc", "\xD4": "Ocirc", "\xF6": "ouml", "\xD6": "Ouml", "\u0151": "odblac", "\u0150": "Odblac", "\xF5": "otilde", "\xD5": "Otilde", "\xF8": "oslash", "\xD8": "Oslash", "\u014D": "omacr", "\u014C": "Omacr", "\u0153": "oelig", "\u0152": "OElig", "\u{1D52D}": "pfr", "\u{1D4C5}": "pscr", "\u{1D561}": "popf", "\u2119": "Popf", "\u{1D513}": "Pfr", "\u{1D4AB}": "Pscr", "\u{1D562}": "qopf", "\u{1D52E}": "qfr", "\u{1D4C6}": "qscr", "\u{1D4AC}": "Qscr", "\u{1D514}": "Qfr", "\u211A": "Qopf", "\u0138": "kgreen", "\u{1D52F}": "rfr", "\u{1D563}": "ropf", "\u{1D4C7}": "rscr", "\u211B": "Rscr", "\u211C": "Re", "\u211D": "Ropf", "\u0155": "racute", "\u0154": "Racute", "\u0159": "rcaron", "\u0158": "Rcaron", "\u0157": "rcedil", "\u0156": "Rcedil", "\u{1D564}": "sopf", "\u{1D4C8}": "sscr", "\u{1D530}": "sfr", "\u{1D54A}": "Sopf", "\u{1D516}": "Sfr", "\u{1D4AE}": "Sscr", "\u24C8": "oS", "\u015B": "sacute", "\u015A": "Sacute", "\u015D": "scirc", "\u015C": "Scirc", "\u0161": "scaron", "\u0160": "Scaron", "\u015F": "scedil", "\u015E": "Scedil", "\xDF": "szlig", "\u{1D531}": "tfr", "\u{1D4C9}": "tscr", "\u{1D565}": "topf", "\u{1D4AF}": "Tscr", "\u{1D517}": "Tfr", "\u{1D54B}": "Topf", "\u0165": "tcaron", "\u0164": "Tcaron", "\u0163": "tcedil", "\u0162": "Tcedil", "\u2122": "trade", "\u0167": "tstrok", "\u0166": "Tstrok", "\u{1D4CA}": "uscr", "\u{1D566}": "uopf", "\u{1D532}": "ufr", "\u{1D54C}": "Uopf", "\u{1D518}": "Ufr", "\u{1D4B0}": "Uscr", "\xFA": "uacute", "\xDA": "Uacute", "\xF9": "ugrave", "\xD9": "Ugrave", "\u016D": "ubreve", "\u016C": "Ubreve", "\xFB": "ucirc", "\xDB": "Ucirc", "\u016F": "uring", "\u016E": "Uring", "\xFC": "uuml", "\xDC": "Uuml", "\u0171": "udblac", "\u0170": "Udblac", "\u0169": "utilde", "\u0168": "Utilde", "\u0173": "uogon", "\u0172": "Uogon", "\u016B": "umacr", "\u016A": "Umacr", "\u{1D533}": "vfr", "\u{1D567}": "vopf", "\u{1D4CB}": "vscr", "\u{1D519}": "Vfr", "\u{1D54D}": "Vopf", "\u{1D4B1}": "Vscr", "\u{1D568}": "wopf", "\u{1D4CC}": "wscr", "\u{1D534}": "wfr", "\u{1D4B2}": "Wscr", "\u{1D54E}": "Wopf", "\u{1D51A}": "Wfr", "\u0175": "wcirc", "\u0174": "Wcirc", "\u{1D535}": "xfr", "\u{1D4CD}": "xscr", "\u{1D569}": "xopf", "\u{1D54F}": "Xopf", "\u{1D51B}": "Xfr", "\u{1D4B3}": "Xscr", "\u{1D536}": "yfr", "\u{1D4CE}": "yscr", "\u{1D56A}": "yopf", "\u{1D4B4}": "Yscr", "\u{1D51C}": "Yfr", "\u{1D550}": "Yopf", "\xFD": "yacute", "\xDD": "Yacute", "\u0177": "ycirc", "\u0176": "Ycirc", "\xFF": "yuml", "\u0178": "Yuml", "\u{1D4CF}": "zscr", "\u{1D537}": "zfr", "\u{1D56B}": "zopf", "\u2128": "Zfr", "\u2124": "Zopf", "\u{1D4B5}": "Zscr", "\u017A": "zacute", "\u0179": "Zacute", "\u017E": "zcaron", "\u017D": "Zcaron", "\u017C": "zdot", "\u017B": "Zdot", "\u01B5": "imped", "\xFE": "thorn", "\xDE": "THORN", "\u0149": "napos", "\u03B1": "alpha", "\u0391": "Alpha", "\u03B2": "beta", "\u0392": "Beta", "\u03B3": "gamma", "\u0393": "Gamma", "\u03B4": "delta", "\u0394": "Delta", "\u03B5": "epsi", "\u03F5": "epsiv", "\u0395": "Epsilon", "\u03DD": "gammad", "\u03DC": "Gammad", "\u03B6": "zeta", "\u0396": "Zeta", "\u03B7": "eta", "\u0397": "Eta", "\u03B8": "theta", "\u03D1": "thetav", "\u0398": "Theta", "\u03B9": "iota", "\u0399": "Iota", "\u03BA": "kappa", "\u03F0": "kappav", "\u039A": "Kappa", "\u03BB": "lambda", "\u039B": "Lambda", "\u03BC": "mu", "\xB5": "micro", "\u039C": "Mu", "\u03BD": "nu", "\u039D": "Nu", "\u03BE": "xi", "\u039E": "Xi", "\u03BF": "omicron", "\u039F": "Omicron", "\u03C0": "pi", "\u03D6": "piv", "\u03A0": "Pi", "\u03C1": "rho", "\u03F1": "rhov", "\u03A1": "Rho", "\u03C3": "sigma", "\u03A3": "Sigma", "\u03C2": "sigmaf", "\u03C4": "tau", "\u03A4": "Tau", "\u03C5": "upsi", "\u03A5": "Upsilon", "\u03D2": "Upsi", "\u03C6": "phi", "\u03D5": "phiv", "\u03A6": "Phi", "\u03C7": "chi", "\u03A7": "Chi", "\u03C8": "psi", "\u03A8": "Psi", "\u03C9": "omega", "\u03A9": "ohm", "\u0430": "acy", "\u0410": "Acy", "\u0431": "bcy", "\u0411": "Bcy", "\u0432": "vcy", "\u0412": "Vcy", "\u0433": "gcy", "\u0413": "Gcy", "\u0453": "gjcy", "\u0403": "GJcy", "\u0434": "dcy", "\u0414": "Dcy", "\u0452": "djcy", "\u0402": "DJcy", "\u0435": "iecy", "\u0415": "IEcy", "\u0451": "iocy", "\u0401": "IOcy", "\u0454": "jukcy", "\u0404": "Jukcy", "\u0436": "zhcy", "\u0416": "ZHcy", "\u0437": "zcy", "\u0417": "Zcy", "\u0455": "dscy", "\u0405": "DScy", "\u0438": "icy", "\u0418": "Icy", "\u0456": "iukcy", "\u0406": "Iukcy", "\u0457": "yicy", "\u0407": "YIcy", "\u0439": "jcy", "\u0419": "Jcy", "\u0458": "jsercy", "\u0408": "Jsercy", "\u043A": "kcy", "\u041A": "Kcy", "\u045C": "kjcy", "\u040C": "KJcy", "\u043B": "lcy", "\u041B": "Lcy", "\u0459": "ljcy", "\u0409": "LJcy", "\u043C": "mcy", "\u041C": "Mcy", "\u043D": "ncy", "\u041D": "Ncy", "\u045A": "njcy", "\u040A": "NJcy", "\u043E": "ocy", "\u041E": "Ocy", "\u043F": "pcy", "\u041F": "Pcy", "\u0440": "rcy", "\u0420": "Rcy", "\u0441": "scy", "\u0421": "Scy", "\u0442": "tcy", "\u0422": "Tcy", "\u045B": "tshcy", "\u040B": "TSHcy", "\u0443": "ucy", "\u0423": "Ucy", "\u045E": "ubrcy", "\u040E": "Ubrcy", "\u0444": "fcy", "\u0424": "Fcy", "\u0445": "khcy", "\u0425": "KHcy", "\u0446": "tscy", "\u0426": "TScy", "\u0447": "chcy", "\u0427": "CHcy", "\u045F": "dzcy", "\u040F": "DZcy", "\u0448": "shcy", "\u0428": "SHcy", "\u0449": "shchcy", "\u0429": "SHCHcy", "\u044A": "hardcy", "\u042A": "HARDcy", "\u044B": "ycy", "\u042B": "Ycy", "\u044C": "softcy", "\u042C": "SOFTcy", "\u044D": "ecy", "\u042D": "Ecy", "\u044E": "yucy", "\u042E": "YUcy", "\u044F": "yacy", "\u042F": "YAcy", "\u2135": "aleph", "\u2136": "beth", "\u2137": "gimel", "\u2138": "daleth" };
      var regexEscape = /["&'<>`]/g;
      var escapeMap = {
        '"': "&quot;",
        "&": "&amp;",
        "'": "&#x27;",
        "<": "&lt;",
        // See https://mathiasbynens.be/notes/ambiguous-ampersands: in HTML, the
        // following is not strictly necessary unless it’s part of a tag or an
        // unquoted attribute value. We’re only escaping it to support those
        // situations, and for XML support.
        ">": "&gt;",
        // In Internet Explorer ≤ 8, the backtick character can be used
        // to break out of (un)quoted attribute values or HTML comments.
        // See http://html5sec.org/#102, http://html5sec.org/#108, and
        // http://html5sec.org/#133.
        "`": "&#x60;"
      };
      var regexInvalidEntity = /&#(?:[xX][^a-fA-F0-9]|[^0-9xX])/;
      var regexInvalidRawCodePoint = /[\0-\x08\x0B\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]|[\uD83F\uD87F\uD8BF\uD8FF\uD93F\uD97F\uD9BF\uD9FF\uDA3F\uDA7F\uDABF\uDAFF\uDB3F\uDB7F\uDBBF\uDBFF][\uDFFE\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
      var regexDecode = /&(CounterClockwiseContourIntegral|DoubleLongLeftRightArrow|ClockwiseContourIntegral|NotNestedGreaterGreater|NotSquareSupersetEqual|DiacriticalDoubleAcute|NotRightTriangleEqual|NotSucceedsSlantEqual|NotPrecedesSlantEqual|CloseCurlyDoubleQuote|NegativeVeryThinSpace|DoubleContourIntegral|FilledVerySmallSquare|CapitalDifferentialD|OpenCurlyDoubleQuote|EmptyVerySmallSquare|NestedGreaterGreater|DoubleLongRightArrow|NotLeftTriangleEqual|NotGreaterSlantEqual|ReverseUpEquilibrium|DoubleLeftRightArrow|NotSquareSubsetEqual|NotDoubleVerticalBar|RightArrowLeftArrow|NotGreaterFullEqual|NotRightTriangleBar|SquareSupersetEqual|DownLeftRightVector|DoubleLongLeftArrow|leftrightsquigarrow|LeftArrowRightArrow|NegativeMediumSpace|blacktriangleright|RightDownVectorBar|PrecedesSlantEqual|RightDoubleBracket|SucceedsSlantEqual|NotLeftTriangleBar|RightTriangleEqual|SquareIntersection|RightDownTeeVector|ReverseEquilibrium|NegativeThickSpace|longleftrightarrow|Longleftrightarrow|LongLeftRightArrow|DownRightTeeVector|DownRightVectorBar|GreaterSlantEqual|SquareSubsetEqual|LeftDownVectorBar|LeftDoubleBracket|VerticalSeparator|rightleftharpoons|NotGreaterGreater|NotSquareSuperset|blacktriangleleft|blacktriangledown|NegativeThinSpace|LeftDownTeeVector|NotLessSlantEqual|leftrightharpoons|DoubleUpDownArrow|DoubleVerticalBar|LeftTriangleEqual|FilledSmallSquare|twoheadrightarrow|NotNestedLessLess|DownLeftTeeVector|DownLeftVectorBar|RightAngleBracket|NotTildeFullEqual|NotReverseElement|RightUpDownVector|DiacriticalTilde|NotSucceedsTilde|circlearrowright|NotPrecedesEqual|rightharpoondown|DoubleRightArrow|NotSucceedsEqual|NonBreakingSpace|NotRightTriangle|LessEqualGreater|RightUpTeeVector|LeftAngleBracket|GreaterFullEqual|DownArrowUpArrow|RightUpVectorBar|twoheadleftarrow|GreaterEqualLess|downharpoonright|RightTriangleBar|ntrianglerighteq|NotSupersetEqual|LeftUpDownVector|DiacriticalAcute|rightrightarrows|vartriangleright|UpArrowDownArrow|DiacriticalGrave|UnderParenthesis|EmptySmallSquare|LeftUpVectorBar|leftrightarrows|DownRightVector|downharpoonleft|trianglerighteq|ShortRightArrow|OverParenthesis|DoubleLeftArrow|DoubleDownArrow|NotSquareSubset|bigtriangledown|ntrianglelefteq|UpperRightArrow|curvearrowright|vartriangleleft|NotLeftTriangle|nleftrightarrow|LowerRightArrow|NotHumpDownHump|NotGreaterTilde|rightthreetimes|LeftUpTeeVector|NotGreaterEqual|straightepsilon|LeftTriangleBar|rightsquigarrow|ContourIntegral|rightleftarrows|CloseCurlyQuote|RightDownVector|LeftRightVector|nLeftrightarrow|leftharpoondown|circlearrowleft|SquareSuperset|OpenCurlyQuote|hookrightarrow|HorizontalLine|DiacriticalDot|NotLessGreater|ntriangleright|DoubleRightTee|InvisibleComma|InvisibleTimes|LowerLeftArrow|DownLeftVector|NotSubsetEqual|curvearrowleft|trianglelefteq|NotVerticalBar|TildeFullEqual|downdownarrows|NotGreaterLess|RightTeeVector|ZeroWidthSpace|looparrowright|LongRightArrow|doublebarwedge|ShortLeftArrow|ShortDownArrow|RightVectorBar|GreaterGreater|ReverseElement|rightharpoonup|LessSlantEqual|leftthreetimes|upharpoonright|rightarrowtail|LeftDownVector|Longrightarrow|NestedLessLess|UpperLeftArrow|nshortparallel|leftleftarrows|leftrightarrow|Leftrightarrow|LeftRightArrow|longrightarrow|upharpoonleft|RightArrowBar|ApplyFunction|LeftTeeVector|leftarrowtail|NotEqualTilde|varsubsetneqq|varsupsetneqq|RightTeeArrow|SucceedsEqual|SucceedsTilde|LeftVectorBar|SupersetEqual|hookleftarrow|DifferentialD|VerticalTilde|VeryThinSpace|blacktriangle|bigtriangleup|LessFullEqual|divideontimes|leftharpoonup|UpEquilibrium|ntriangleleft|RightTriangle|measuredangle|shortparallel|longleftarrow|Longleftarrow|LongLeftArrow|DoubleLeftTee|Poincareplane|PrecedesEqual|triangleright|DoubleUpArrow|RightUpVector|fallingdotseq|looparrowleft|PrecedesTilde|NotTildeEqual|NotTildeTilde|smallsetminus|Proportional|triangleleft|triangledown|UnderBracket|NotHumpEqual|exponentiale|ExponentialE|NotLessTilde|HilbertSpace|RightCeiling|blacklozenge|varsupsetneq|HumpDownHump|GreaterEqual|VerticalLine|LeftTeeArrow|NotLessEqual|DownTeeArrow|LeftTriangle|varsubsetneq|Intersection|NotCongruent|DownArrowBar|LeftUpVector|LeftArrowBar|risingdotseq|GreaterTilde|RoundImplies|SquareSubset|ShortUpArrow|NotSuperset|quaternions|precnapprox|backepsilon|preccurlyeq|OverBracket|blacksquare|MediumSpace|VerticalBar|circledcirc|circleddash|CircleMinus|CircleTimes|LessGreater|curlyeqprec|curlyeqsucc|diamondsuit|UpDownArrow|Updownarrow|RuleDelayed|Rrightarrow|updownarrow|RightVector|nRightarrow|nrightarrow|eqslantless|LeftCeiling|Equilibrium|SmallCircle|expectation|NotSucceeds|thickapprox|GreaterLess|SquareUnion|NotPrecedes|NotLessLess|straightphi|succnapprox|succcurlyeq|SubsetEqual|sqsupseteq|Proportion|Laplacetrf|ImaginaryI|supsetneqq|NotGreater|gtreqqless|NotElement|ThickSpace|TildeEqual|TildeTilde|Fouriertrf|rmoustache|EqualTilde|eqslantgtr|UnderBrace|LeftVector|UpArrowBar|nLeftarrow|nsubseteqq|subsetneqq|nsupseteqq|nleftarrow|succapprox|lessapprox|UpTeeArrow|upuparrows|curlywedge|lesseqqgtr|varepsilon|varnothing|RightFloor|complement|CirclePlus|sqsubseteq|Lleftarrow|circledast|RightArrow|Rightarrow|rightarrow|lmoustache|Bernoullis|precapprox|mapstoleft|mapstodown|longmapsto|dotsquare|downarrow|DoubleDot|nsubseteq|supsetneq|leftarrow|nsupseteq|subsetneq|ThinSpace|ngeqslant|subseteqq|HumpEqual|NotSubset|triangleq|NotCupCap|lesseqgtr|heartsuit|TripleDot|Leftarrow|Coproduct|Congruent|varpropto|complexes|gvertneqq|LeftArrow|LessTilde|supseteqq|MinusPlus|CircleDot|nleqslant|NotExists|gtreqless|nparallel|UnionPlus|LeftFloor|checkmark|CenterDot|centerdot|Mellintrf|gtrapprox|bigotimes|OverBrace|spadesuit|therefore|pitchfork|rationals|PlusMinus|Backslash|Therefore|DownBreve|backsimeq|backprime|DownArrow|nshortmid|Downarrow|lvertneqq|eqvparsl|imagline|imagpart|infintie|integers|Integral|intercal|LessLess|Uarrocir|intlarhk|sqsupset|angmsdaf|sqsubset|llcorner|vartheta|cupbrcap|lnapprox|Superset|SuchThat|succnsim|succneqq|angmsdag|biguplus|curlyvee|trpezium|Succeeds|NotTilde|bigwedge|angmsdah|angrtvbd|triminus|cwconint|fpartint|lrcorner|smeparsl|subseteq|urcorner|lurdshar|laemptyv|DDotrahd|approxeq|ldrushar|awconint|mapstoup|backcong|shortmid|triangle|geqslant|gesdotol|timesbar|circledR|circledS|setminus|multimap|naturals|scpolint|ncongdot|RightTee|boxminus|gnapprox|boxtimes|andslope|thicksim|angmsdaa|varsigma|cirfnint|rtriltri|angmsdab|rppolint|angmsdac|barwedge|drbkarow|clubsuit|thetasym|bsolhsub|capbrcup|dzigrarr|doteqdot|DotEqual|dotminus|UnderBar|NotEqual|realpart|otimesas|ulcorner|hksearow|hkswarow|parallel|PartialD|elinters|emptyset|plusacir|bbrktbrk|angmsdad|pointint|bigoplus|angmsdae|Precedes|bigsqcup|varkappa|notindot|supseteq|precneqq|precnsim|profalar|profline|profsurf|leqslant|lesdotor|raemptyv|subplus|notnivb|notnivc|subrarr|zigrarr|vzigzag|submult|subedot|Element|between|cirscir|larrbfs|larrsim|lotimes|lbrksld|lbrkslu|lozenge|ldrdhar|dbkarow|bigcirc|epsilon|simrarr|simplus|ltquest|Epsilon|luruhar|gtquest|maltese|npolint|eqcolon|npreceq|bigodot|ddagger|gtrless|bnequiv|harrcir|ddotseq|equivDD|backsim|demptyv|nsqsube|nsqsupe|Upsilon|nsubset|upsilon|minusdu|nsucceq|swarrow|nsupset|coloneq|searrow|boxplus|napprox|natural|asympeq|alefsym|congdot|nearrow|bigstar|diamond|supplus|tritime|LeftTee|nvinfin|triplus|NewLine|nvltrie|nvrtrie|nwarrow|nexists|Diamond|ruluhar|Implies|supmult|angzarr|suplarr|suphsub|questeq|because|digamma|Because|olcross|bemptyv|omicron|Omicron|rotimes|NoBreak|intprod|angrtvb|orderof|uwangle|suphsol|lesdoto|orslope|DownTee|realine|cudarrl|rdldhar|OverBar|supedot|lessdot|supdsub|topfork|succsim|rbrkslu|rbrksld|pertenk|cudarrr|isindot|planckh|lessgtr|pluscir|gesdoto|plussim|plustwo|lesssim|cularrp|rarrsim|Cayleys|notinva|notinvb|notinvc|UpArrow|Uparrow|uparrow|NotLess|dwangle|precsim|Product|curarrm|Cconint|dotplus|rarrbfs|ccupssm|Cedilla|cemptyv|notniva|quatint|frac35|frac38|frac45|frac56|frac58|frac78|tridot|xoplus|gacute|gammad|Gammad|lfisht|lfloor|bigcup|sqsupe|gbreve|Gbreve|lharul|sqsube|sqcups|Gcedil|apacir|llhard|lmidot|Lmidot|lmoust|andand|sqcaps|approx|Abreve|spades|circeq|tprime|divide|topcir|Assign|topbot|gesdot|divonx|xuplus|timesd|gesles|atilde|solbar|SOFTcy|loplus|timesb|lowast|lowbar|dlcorn|dlcrop|softcy|dollar|lparlt|thksim|lrhard|Atilde|lsaquo|smashp|bigvee|thinsp|wreath|bkarow|lsquor|lstrok|Lstrok|lthree|ltimes|ltlarr|DotDot|simdot|ltrPar|weierp|xsqcup|angmsd|sigmav|sigmaf|zeetrf|Zcaron|zcaron|mapsto|vsupne|thetav|cirmid|marker|mcomma|Zacute|vsubnE|there4|gtlPar|vsubne|bottom|gtrarr|SHCHcy|shchcy|midast|midcir|middot|minusb|minusd|gtrdot|bowtie|sfrown|mnplus|models|colone|seswar|Colone|mstpos|searhk|gtrsim|nacute|Nacute|boxbox|telrec|hairsp|Tcedil|nbumpe|scnsim|ncaron|Ncaron|ncedil|Ncedil|hamilt|Scedil|nearhk|hardcy|HARDcy|tcedil|Tcaron|commat|nequiv|nesear|tcaron|target|hearts|nexist|varrho|scedil|Scaron|scaron|hellip|Sacute|sacute|hercon|swnwar|compfn|rtimes|rthree|rsquor|rsaquo|zacute|wedgeq|homtht|barvee|barwed|Barwed|rpargt|horbar|conint|swarhk|roplus|nltrie|hslash|hstrok|Hstrok|rmoust|Conint|bprime|hybull|hyphen|iacute|Iacute|supsup|supsub|supsim|varphi|coprod|brvbar|agrave|Supset|supset|igrave|Igrave|notinE|Agrave|iiiint|iinfin|copysr|wedbar|Verbar|vangrt|becaus|incare|verbar|inodot|bullet|drcorn|intcal|drcrop|cularr|vellip|Utilde|bumpeq|cupcap|dstrok|Dstrok|CupCap|cupcup|cupdot|eacute|Eacute|supdot|iquest|easter|ecaron|Ecaron|ecolon|isinsv|utilde|itilde|Itilde|curarr|succeq|Bumpeq|cacute|ulcrop|nparsl|Cacute|nprcue|egrave|Egrave|nrarrc|nrarrw|subsup|subsub|nrtrie|jsercy|nsccue|Jsercy|kappav|kcedil|Kcedil|subsim|ulcorn|nsimeq|egsdot|veebar|kgreen|capand|elsdot|Subset|subset|curren|aacute|lacute|Lacute|emptyv|ntilde|Ntilde|lagran|lambda|Lambda|capcap|Ugrave|langle|subdot|emsp13|numero|emsp14|nvdash|nvDash|nVdash|nVDash|ugrave|ufisht|nvHarr|larrfs|nvlArr|larrhk|larrlp|larrpl|nvrArr|Udblac|nwarhk|larrtl|nwnear|oacute|Oacute|latail|lAtail|sstarf|lbrace|odblac|Odblac|lbrack|udblac|odsold|eparsl|lcaron|Lcaron|ograve|Ograve|lcedil|Lcedil|Aacute|ssmile|ssetmn|squarf|ldquor|capcup|ominus|cylcty|rharul|eqcirc|dagger|rfloor|rfisht|Dagger|daleth|equals|origof|capdot|equest|dcaron|Dcaron|rdquor|oslash|Oslash|otilde|Otilde|otimes|Otimes|urcrop|Ubreve|ubreve|Yacute|Uacute|uacute|Rcedil|rcedil|urcorn|parsim|Rcaron|Vdashl|rcaron|Tstrok|percnt|period|permil|Exists|yacute|rbrack|rbrace|phmmat|ccaron|Ccaron|planck|ccedil|plankv|tstrok|female|plusdo|plusdu|ffilig|plusmn|ffllig|Ccedil|rAtail|dfisht|bernou|ratail|Rarrtl|rarrtl|angsph|rarrpl|rarrlp|rarrhk|xwedge|xotime|forall|ForAll|Vvdash|vsupnE|preceq|bigcap|frac12|frac13|frac14|primes|rarrfs|prnsim|frac15|Square|frac16|square|lesdot|frac18|frac23|propto|prurel|rarrap|rangle|puncsp|frac25|Racute|qprime|racute|lesges|frac34|abreve|AElig|eqsim|utdot|setmn|urtri|Equal|Uring|seArr|uring|searr|dashv|Dashv|mumap|nabla|iogon|Iogon|sdote|sdotb|scsim|napid|napos|equiv|natur|Acirc|dblac|erarr|nbump|iprod|erDot|ucirc|awint|esdot|angrt|ncong|isinE|scnap|Scirc|scirc|ndash|isins|Ubrcy|nearr|neArr|isinv|nedot|ubrcy|acute|Ycirc|iukcy|Iukcy|xutri|nesim|caret|jcirc|Jcirc|caron|twixt|ddarr|sccue|exist|jmath|sbquo|ngeqq|angst|ccaps|lceil|ngsim|UpTee|delta|Delta|rtrif|nharr|nhArr|nhpar|rtrie|jukcy|Jukcy|kappa|rsquo|Kappa|nlarr|nlArr|TSHcy|rrarr|aogon|Aogon|fflig|xrarr|tshcy|ccirc|nleqq|filig|upsih|nless|dharl|nlsim|fjlig|ropar|nltri|dharr|robrk|roarr|fllig|fltns|roang|rnmid|subnE|subne|lAarr|trisb|Ccirc|acirc|ccups|blank|VDash|forkv|Vdash|langd|cedil|blk12|blk14|laquo|strns|diams|notin|vDash|larrb|blk34|block|disin|uplus|vdash|vBarv|aelig|starf|Wedge|check|xrArr|lates|lbarr|lBarr|notni|lbbrk|bcong|frasl|lbrke|frown|vrtri|vprop|vnsup|gamma|Gamma|wedge|xodot|bdquo|srarr|doteq|ldquo|boxdl|boxdL|gcirc|Gcirc|boxDl|boxDL|boxdr|boxdR|boxDr|TRADE|trade|rlhar|boxDR|vnsub|npart|vltri|rlarr|boxhd|boxhD|nprec|gescc|nrarr|nrArr|boxHd|boxHD|boxhu|boxhU|nrtri|boxHu|clubs|boxHU|times|colon|Colon|gimel|xlArr|Tilde|nsime|tilde|nsmid|nspar|THORN|thorn|xlarr|nsube|nsubE|thkap|xhArr|comma|nsucc|boxul|boxuL|nsupe|nsupE|gneqq|gnsim|boxUl|boxUL|grave|boxur|boxuR|boxUr|boxUR|lescc|angle|bepsi|boxvh|varpi|boxvH|numsp|Theta|gsime|gsiml|theta|boxVh|boxVH|boxvl|gtcir|gtdot|boxvL|boxVl|boxVL|crarr|cross|Cross|nvsim|boxvr|nwarr|nwArr|sqsup|dtdot|Uogon|lhard|lharu|dtrif|ocirc|Ocirc|lhblk|duarr|odash|sqsub|Hacek|sqcup|llarr|duhar|oelig|OElig|ofcir|boxvR|uogon|lltri|boxVr|csube|uuarr|ohbar|csupe|ctdot|olarr|olcir|harrw|oline|sqcap|omacr|Omacr|omega|Omega|boxVR|aleph|lneqq|lnsim|loang|loarr|rharu|lobrk|hcirc|operp|oplus|rhard|Hcirc|orarr|Union|order|ecirc|Ecirc|cuepr|szlig|cuesc|breve|reals|eDDot|Breve|hoarr|lopar|utrif|rdquo|Umacr|umacr|efDot|swArr|ultri|alpha|rceil|ovbar|swarr|Wcirc|wcirc|smtes|smile|bsemi|lrarr|aring|parsl|lrhar|bsime|uhblk|lrtri|cupor|Aring|uharr|uharl|slarr|rbrke|bsolb|lsime|rbbrk|RBarr|lsimg|phone|rBarr|rbarr|icirc|lsquo|Icirc|emacr|Emacr|ratio|simne|plusb|simlE|simgE|simeq|pluse|ltcir|ltdot|empty|xharr|xdtri|iexcl|Alpha|ltrie|rarrw|pound|ltrif|xcirc|bumpe|prcue|bumpE|asymp|amacr|cuvee|Sigma|sigma|iiint|udhar|iiota|ijlig|IJlig|supnE|imacr|Imacr|prime|Prime|image|prnap|eogon|Eogon|rarrc|mdash|mDDot|cuwed|imath|supne|imped|Amacr|udarr|prsim|micro|rarrb|cwint|raquo|infin|eplus|range|rangd|Ucirc|radic|minus|amalg|veeeq|rAarr|epsiv|ycirc|quest|sharp|quot|zwnj|Qscr|race|qscr|Qopf|qopf|qint|rang|Rang|Zscr|zscr|Zopf|zopf|rarr|rArr|Rarr|Pscr|pscr|prop|prod|prnE|prec|ZHcy|zhcy|prap|Zeta|zeta|Popf|popf|Zdot|plus|zdot|Yuml|yuml|phiv|YUcy|yucy|Yscr|yscr|perp|Yopf|yopf|part|para|YIcy|Ouml|rcub|yicy|YAcy|rdca|ouml|osol|Oscr|rdsh|yacy|real|oscr|xvee|andd|rect|andv|Xscr|oror|ordm|ordf|xscr|ange|aopf|Aopf|rHar|Xopf|opar|Oopf|xopf|xnis|rhov|oopf|omid|xmap|oint|apid|apos|ogon|ascr|Ascr|odot|odiv|xcup|xcap|ocir|oast|nvlt|nvle|nvgt|nvge|nvap|Wscr|wscr|auml|ntlg|ntgl|nsup|nsub|nsim|Nscr|nscr|nsce|Wopf|ring|npre|wopf|npar|Auml|Barv|bbrk|Nopf|nopf|nmid|nLtv|beta|ropf|Ropf|Beta|beth|nles|rpar|nleq|bnot|bNot|nldr|NJcy|rscr|Rscr|Vscr|vscr|rsqb|njcy|bopf|nisd|Bopf|rtri|Vopf|nGtv|ngtr|vopf|boxh|boxH|boxv|nges|ngeq|boxV|bscr|scap|Bscr|bsim|Vert|vert|bsol|bull|bump|caps|cdot|ncup|scnE|ncap|nbsp|napE|Cdot|cent|sdot|Vbar|nang|vBar|chcy|Mscr|mscr|sect|semi|CHcy|Mopf|mopf|sext|circ|cire|mldr|mlcp|cirE|comp|shcy|SHcy|vArr|varr|cong|copf|Copf|copy|COPY|malt|male|macr|lvnE|cscr|ltri|sime|ltcc|simg|Cscr|siml|csub|Uuml|lsqb|lsim|uuml|csup|Lscr|lscr|utri|smid|lpar|cups|smte|lozf|darr|Lopf|Uscr|solb|lopf|sopf|Sopf|lneq|uscr|spar|dArr|lnap|Darr|dash|Sqrt|LJcy|ljcy|lHar|dHar|Upsi|upsi|diam|lesg|djcy|DJcy|leqq|dopf|Dopf|dscr|Dscr|dscy|ldsh|ldca|squf|DScy|sscr|Sscr|dsol|lcub|late|star|Star|Uopf|Larr|lArr|larr|uopf|dtri|dzcy|sube|subE|Lang|lang|Kscr|kscr|Kopf|kopf|KJcy|kjcy|KHcy|khcy|DZcy|ecir|edot|eDot|Jscr|jscr|succ|Jopf|jopf|Edot|uHar|emsp|ensp|Iuml|iuml|eopf|isin|Iscr|iscr|Eopf|epar|sung|epsi|escr|sup1|sup2|sup3|Iota|iota|supe|supE|Iopf|iopf|IOcy|iocy|Escr|esim|Esim|imof|Uarr|QUOT|uArr|uarr|euml|IEcy|iecy|Idot|Euml|euro|excl|Hscr|hscr|Hopf|hopf|TScy|tscy|Tscr|hbar|tscr|flat|tbrk|fnof|hArr|harr|half|fopf|Fopf|tdot|gvnE|fork|trie|gtcc|fscr|Fscr|gdot|gsim|Gscr|gscr|Gopf|gopf|gneq|Gdot|tosa|gnap|Topf|topf|geqq|toea|GJcy|gjcy|tint|gesl|mid|Sfr|ggg|top|ges|gla|glE|glj|geq|gne|gEl|gel|gnE|Gcy|gcy|gap|Tfr|tfr|Tcy|tcy|Hat|Tau|Ffr|tau|Tab|hfr|Hfr|ffr|Fcy|fcy|icy|Icy|iff|ETH|eth|ifr|Ifr|Eta|eta|int|Int|Sup|sup|ucy|Ucy|Sum|sum|jcy|ENG|ufr|Ufr|eng|Jcy|jfr|els|ell|egs|Efr|efr|Jfr|uml|kcy|Kcy|Ecy|ecy|kfr|Kfr|lap|Sub|sub|lat|lcy|Lcy|leg|Dot|dot|lEg|leq|les|squ|div|die|lfr|Lfr|lgE|Dfr|dfr|Del|deg|Dcy|dcy|lne|lnE|sol|loz|smt|Cup|lrm|cup|lsh|Lsh|sim|shy|map|Map|mcy|Mcy|mfr|Mfr|mho|gfr|Gfr|sfr|cir|Chi|chi|nap|Cfr|vcy|Vcy|cfr|Scy|scy|ncy|Ncy|vee|Vee|Cap|cap|nfr|scE|sce|Nfr|nge|ngE|nGg|vfr|Vfr|ngt|bot|nGt|nis|niv|Rsh|rsh|nle|nlE|bne|Bfr|bfr|nLl|nlt|nLt|Bcy|bcy|not|Not|rlm|wfr|Wfr|npr|nsc|num|ocy|ast|Ocy|ofr|xfr|Xfr|Ofr|ogt|ohm|apE|olt|Rho|ape|rho|Rfr|rfr|ord|REG|ang|reg|orv|And|and|AMP|Rcy|amp|Afr|ycy|Ycy|yen|yfr|Yfr|rcy|par|pcy|Pcy|pfr|Pfr|phi|Phi|afr|Acy|acy|zcy|Zcy|piv|acE|acd|zfr|Zfr|pre|prE|psi|Psi|qfr|Qfr|zwj|Or|ge|Gg|gt|gg|el|oS|lt|Lt|LT|Re|lg|gl|eg|ne|Im|it|le|DD|wp|wr|nu|Nu|dd|lE|Sc|sc|pi|Pi|ee|af|ll|Ll|rx|gE|xi|pm|Xi|ic|pr|Pr|in|ni|mp|mu|ac|Mu|or|ap|Gt|GT|ii);|&(Aacute|Agrave|Atilde|Ccedil|Eacute|Egrave|Iacute|Igrave|Ntilde|Oacute|Ograve|Oslash|Otilde|Uacute|Ugrave|Yacute|aacute|agrave|atilde|brvbar|ccedil|curren|divide|eacute|egrave|frac12|frac14|frac34|iacute|igrave|iquest|middot|ntilde|oacute|ograve|oslash|otilde|plusmn|uacute|ugrave|yacute|AElig|Acirc|Aring|Ecirc|Icirc|Ocirc|THORN|Ucirc|acirc|acute|aelig|aring|cedil|ecirc|icirc|iexcl|laquo|micro|ocirc|pound|raquo|szlig|thorn|times|ucirc|Auml|COPY|Euml|Iuml|Ouml|QUOT|Uuml|auml|cent|copy|euml|iuml|macr|nbsp|ordf|ordm|ouml|para|quot|sect|sup1|sup2|sup3|uuml|yuml|AMP|ETH|REG|amp|deg|eth|not|reg|shy|uml|yen|GT|LT|gt|lt)(?!;)([=a-zA-Z0-9]?)|&#([0-9]+)(;?)|&#[xX]([a-fA-F0-9]+)(;?)|&([0-9a-zA-Z]+)/g;
      var decodeMap = { "aacute": "\xE1", "Aacute": "\xC1", "abreve": "\u0103", "Abreve": "\u0102", "ac": "\u223E", "acd": "\u223F", "acE": "\u223E\u0333", "acirc": "\xE2", "Acirc": "\xC2", "acute": "\xB4", "acy": "\u0430", "Acy": "\u0410", "aelig": "\xE6", "AElig": "\xC6", "af": "\u2061", "afr": "\u{1D51E}", "Afr": "\u{1D504}", "agrave": "\xE0", "Agrave": "\xC0", "alefsym": "\u2135", "aleph": "\u2135", "alpha": "\u03B1", "Alpha": "\u0391", "amacr": "\u0101", "Amacr": "\u0100", "amalg": "\u2A3F", "amp": "&", "AMP": "&", "and": "\u2227", "And": "\u2A53", "andand": "\u2A55", "andd": "\u2A5C", "andslope": "\u2A58", "andv": "\u2A5A", "ang": "\u2220", "ange": "\u29A4", "angle": "\u2220", "angmsd": "\u2221", "angmsdaa": "\u29A8", "angmsdab": "\u29A9", "angmsdac": "\u29AA", "angmsdad": "\u29AB", "angmsdae": "\u29AC", "angmsdaf": "\u29AD", "angmsdag": "\u29AE", "angmsdah": "\u29AF", "angrt": "\u221F", "angrtvb": "\u22BE", "angrtvbd": "\u299D", "angsph": "\u2222", "angst": "\xC5", "angzarr": "\u237C", "aogon": "\u0105", "Aogon": "\u0104", "aopf": "\u{1D552}", "Aopf": "\u{1D538}", "ap": "\u2248", "apacir": "\u2A6F", "ape": "\u224A", "apE": "\u2A70", "apid": "\u224B", "apos": "'", "ApplyFunction": "\u2061", "approx": "\u2248", "approxeq": "\u224A", "aring": "\xE5", "Aring": "\xC5", "ascr": "\u{1D4B6}", "Ascr": "\u{1D49C}", "Assign": "\u2254", "ast": "*", "asymp": "\u2248", "asympeq": "\u224D", "atilde": "\xE3", "Atilde": "\xC3", "auml": "\xE4", "Auml": "\xC4", "awconint": "\u2233", "awint": "\u2A11", "backcong": "\u224C", "backepsilon": "\u03F6", "backprime": "\u2035", "backsim": "\u223D", "backsimeq": "\u22CD", "Backslash": "\u2216", "Barv": "\u2AE7", "barvee": "\u22BD", "barwed": "\u2305", "Barwed": "\u2306", "barwedge": "\u2305", "bbrk": "\u23B5", "bbrktbrk": "\u23B6", "bcong": "\u224C", "bcy": "\u0431", "Bcy": "\u0411", "bdquo": "\u201E", "becaus": "\u2235", "because": "\u2235", "Because": "\u2235", "bemptyv": "\u29B0", "bepsi": "\u03F6", "bernou": "\u212C", "Bernoullis": "\u212C", "beta": "\u03B2", "Beta": "\u0392", "beth": "\u2136", "between": "\u226C", "bfr": "\u{1D51F}", "Bfr": "\u{1D505}", "bigcap": "\u22C2", "bigcirc": "\u25EF", "bigcup": "\u22C3", "bigodot": "\u2A00", "bigoplus": "\u2A01", "bigotimes": "\u2A02", "bigsqcup": "\u2A06", "bigstar": "\u2605", "bigtriangledown": "\u25BD", "bigtriangleup": "\u25B3", "biguplus": "\u2A04", "bigvee": "\u22C1", "bigwedge": "\u22C0", "bkarow": "\u290D", "blacklozenge": "\u29EB", "blacksquare": "\u25AA", "blacktriangle": "\u25B4", "blacktriangledown": "\u25BE", "blacktriangleleft": "\u25C2", "blacktriangleright": "\u25B8", "blank": "\u2423", "blk12": "\u2592", "blk14": "\u2591", "blk34": "\u2593", "block": "\u2588", "bne": "=\u20E5", "bnequiv": "\u2261\u20E5", "bnot": "\u2310", "bNot": "\u2AED", "bopf": "\u{1D553}", "Bopf": "\u{1D539}", "bot": "\u22A5", "bottom": "\u22A5", "bowtie": "\u22C8", "boxbox": "\u29C9", "boxdl": "\u2510", "boxdL": "\u2555", "boxDl": "\u2556", "boxDL": "\u2557", "boxdr": "\u250C", "boxdR": "\u2552", "boxDr": "\u2553", "boxDR": "\u2554", "boxh": "\u2500", "boxH": "\u2550", "boxhd": "\u252C", "boxhD": "\u2565", "boxHd": "\u2564", "boxHD": "\u2566", "boxhu": "\u2534", "boxhU": "\u2568", "boxHu": "\u2567", "boxHU": "\u2569", "boxminus": "\u229F", "boxplus": "\u229E", "boxtimes": "\u22A0", "boxul": "\u2518", "boxuL": "\u255B", "boxUl": "\u255C", "boxUL": "\u255D", "boxur": "\u2514", "boxuR": "\u2558", "boxUr": "\u2559", "boxUR": "\u255A", "boxv": "\u2502", "boxV": "\u2551", "boxvh": "\u253C", "boxvH": "\u256A", "boxVh": "\u256B", "boxVH": "\u256C", "boxvl": "\u2524", "boxvL": "\u2561", "boxVl": "\u2562", "boxVL": "\u2563", "boxvr": "\u251C", "boxvR": "\u255E", "boxVr": "\u255F", "boxVR": "\u2560", "bprime": "\u2035", "breve": "\u02D8", "Breve": "\u02D8", "brvbar": "\xA6", "bscr": "\u{1D4B7}", "Bscr": "\u212C", "bsemi": "\u204F", "bsim": "\u223D", "bsime": "\u22CD", "bsol": "\\", "bsolb": "\u29C5", "bsolhsub": "\u27C8", "bull": "\u2022", "bullet": "\u2022", "bump": "\u224E", "bumpe": "\u224F", "bumpE": "\u2AAE", "bumpeq": "\u224F", "Bumpeq": "\u224E", "cacute": "\u0107", "Cacute": "\u0106", "cap": "\u2229", "Cap": "\u22D2", "capand": "\u2A44", "capbrcup": "\u2A49", "capcap": "\u2A4B", "capcup": "\u2A47", "capdot": "\u2A40", "CapitalDifferentialD": "\u2145", "caps": "\u2229\uFE00", "caret": "\u2041", "caron": "\u02C7", "Cayleys": "\u212D", "ccaps": "\u2A4D", "ccaron": "\u010D", "Ccaron": "\u010C", "ccedil": "\xE7", "Ccedil": "\xC7", "ccirc": "\u0109", "Ccirc": "\u0108", "Cconint": "\u2230", "ccups": "\u2A4C", "ccupssm": "\u2A50", "cdot": "\u010B", "Cdot": "\u010A", "cedil": "\xB8", "Cedilla": "\xB8", "cemptyv": "\u29B2", "cent": "\xA2", "centerdot": "\xB7", "CenterDot": "\xB7", "cfr": "\u{1D520}", "Cfr": "\u212D", "chcy": "\u0447", "CHcy": "\u0427", "check": "\u2713", "checkmark": "\u2713", "chi": "\u03C7", "Chi": "\u03A7", "cir": "\u25CB", "circ": "\u02C6", "circeq": "\u2257", "circlearrowleft": "\u21BA", "circlearrowright": "\u21BB", "circledast": "\u229B", "circledcirc": "\u229A", "circleddash": "\u229D", "CircleDot": "\u2299", "circledR": "\xAE", "circledS": "\u24C8", "CircleMinus": "\u2296", "CirclePlus": "\u2295", "CircleTimes": "\u2297", "cire": "\u2257", "cirE": "\u29C3", "cirfnint": "\u2A10", "cirmid": "\u2AEF", "cirscir": "\u29C2", "ClockwiseContourIntegral": "\u2232", "CloseCurlyDoubleQuote": "\u201D", "CloseCurlyQuote": "\u2019", "clubs": "\u2663", "clubsuit": "\u2663", "colon": ":", "Colon": "\u2237", "colone": "\u2254", "Colone": "\u2A74", "coloneq": "\u2254", "comma": ",", "commat": "@", "comp": "\u2201", "compfn": "\u2218", "complement": "\u2201", "complexes": "\u2102", "cong": "\u2245", "congdot": "\u2A6D", "Congruent": "\u2261", "conint": "\u222E", "Conint": "\u222F", "ContourIntegral": "\u222E", "copf": "\u{1D554}", "Copf": "\u2102", "coprod": "\u2210", "Coproduct": "\u2210", "copy": "\xA9", "COPY": "\xA9", "copysr": "\u2117", "CounterClockwiseContourIntegral": "\u2233", "crarr": "\u21B5", "cross": "\u2717", "Cross": "\u2A2F", "cscr": "\u{1D4B8}", "Cscr": "\u{1D49E}", "csub": "\u2ACF", "csube": "\u2AD1", "csup": "\u2AD0", "csupe": "\u2AD2", "ctdot": "\u22EF", "cudarrl": "\u2938", "cudarrr": "\u2935", "cuepr": "\u22DE", "cuesc": "\u22DF", "cularr": "\u21B6", "cularrp": "\u293D", "cup": "\u222A", "Cup": "\u22D3", "cupbrcap": "\u2A48", "cupcap": "\u2A46", "CupCap": "\u224D", "cupcup": "\u2A4A", "cupdot": "\u228D", "cupor": "\u2A45", "cups": "\u222A\uFE00", "curarr": "\u21B7", "curarrm": "\u293C", "curlyeqprec": "\u22DE", "curlyeqsucc": "\u22DF", "curlyvee": "\u22CE", "curlywedge": "\u22CF", "curren": "\xA4", "curvearrowleft": "\u21B6", "curvearrowright": "\u21B7", "cuvee": "\u22CE", "cuwed": "\u22CF", "cwconint": "\u2232", "cwint": "\u2231", "cylcty": "\u232D", "dagger": "\u2020", "Dagger": "\u2021", "daleth": "\u2138", "darr": "\u2193", "dArr": "\u21D3", "Darr": "\u21A1", "dash": "\u2010", "dashv": "\u22A3", "Dashv": "\u2AE4", "dbkarow": "\u290F", "dblac": "\u02DD", "dcaron": "\u010F", "Dcaron": "\u010E", "dcy": "\u0434", "Dcy": "\u0414", "dd": "\u2146", "DD": "\u2145", "ddagger": "\u2021", "ddarr": "\u21CA", "DDotrahd": "\u2911", "ddotseq": "\u2A77", "deg": "\xB0", "Del": "\u2207", "delta": "\u03B4", "Delta": "\u0394", "demptyv": "\u29B1", "dfisht": "\u297F", "dfr": "\u{1D521}", "Dfr": "\u{1D507}", "dHar": "\u2965", "dharl": "\u21C3", "dharr": "\u21C2", "DiacriticalAcute": "\xB4", "DiacriticalDot": "\u02D9", "DiacriticalDoubleAcute": "\u02DD", "DiacriticalGrave": "`", "DiacriticalTilde": "\u02DC", "diam": "\u22C4", "diamond": "\u22C4", "Diamond": "\u22C4", "diamondsuit": "\u2666", "diams": "\u2666", "die": "\xA8", "DifferentialD": "\u2146", "digamma": "\u03DD", "disin": "\u22F2", "div": "\xF7", "divide": "\xF7", "divideontimes": "\u22C7", "divonx": "\u22C7", "djcy": "\u0452", "DJcy": "\u0402", "dlcorn": "\u231E", "dlcrop": "\u230D", "dollar": "$", "dopf": "\u{1D555}", "Dopf": "\u{1D53B}", "dot": "\u02D9", "Dot": "\xA8", "DotDot": "\u20DC", "doteq": "\u2250", "doteqdot": "\u2251", "DotEqual": "\u2250", "dotminus": "\u2238", "dotplus": "\u2214", "dotsquare": "\u22A1", "doublebarwedge": "\u2306", "DoubleContourIntegral": "\u222F", "DoubleDot": "\xA8", "DoubleDownArrow": "\u21D3", "DoubleLeftArrow": "\u21D0", "DoubleLeftRightArrow": "\u21D4", "DoubleLeftTee": "\u2AE4", "DoubleLongLeftArrow": "\u27F8", "DoubleLongLeftRightArrow": "\u27FA", "DoubleLongRightArrow": "\u27F9", "DoubleRightArrow": "\u21D2", "DoubleRightTee": "\u22A8", "DoubleUpArrow": "\u21D1", "DoubleUpDownArrow": "\u21D5", "DoubleVerticalBar": "\u2225", "downarrow": "\u2193", "Downarrow": "\u21D3", "DownArrow": "\u2193", "DownArrowBar": "\u2913", "DownArrowUpArrow": "\u21F5", "DownBreve": "\u0311", "downdownarrows": "\u21CA", "downharpoonleft": "\u21C3", "downharpoonright": "\u21C2", "DownLeftRightVector": "\u2950", "DownLeftTeeVector": "\u295E", "DownLeftVector": "\u21BD", "DownLeftVectorBar": "\u2956", "DownRightTeeVector": "\u295F", "DownRightVector": "\u21C1", "DownRightVectorBar": "\u2957", "DownTee": "\u22A4", "DownTeeArrow": "\u21A7", "drbkarow": "\u2910", "drcorn": "\u231F", "drcrop": "\u230C", "dscr": "\u{1D4B9}", "Dscr": "\u{1D49F}", "dscy": "\u0455", "DScy": "\u0405", "dsol": "\u29F6", "dstrok": "\u0111", "Dstrok": "\u0110", "dtdot": "\u22F1", "dtri": "\u25BF", "dtrif": "\u25BE", "duarr": "\u21F5", "duhar": "\u296F", "dwangle": "\u29A6", "dzcy": "\u045F", "DZcy": "\u040F", "dzigrarr": "\u27FF", "eacute": "\xE9", "Eacute": "\xC9", "easter": "\u2A6E", "ecaron": "\u011B", "Ecaron": "\u011A", "ecir": "\u2256", "ecirc": "\xEA", "Ecirc": "\xCA", "ecolon": "\u2255", "ecy": "\u044D", "Ecy": "\u042D", "eDDot": "\u2A77", "edot": "\u0117", "eDot": "\u2251", "Edot": "\u0116", "ee": "\u2147", "efDot": "\u2252", "efr": "\u{1D522}", "Efr": "\u{1D508}", "eg": "\u2A9A", "egrave": "\xE8", "Egrave": "\xC8", "egs": "\u2A96", "egsdot": "\u2A98", "el": "\u2A99", "Element": "\u2208", "elinters": "\u23E7", "ell": "\u2113", "els": "\u2A95", "elsdot": "\u2A97", "emacr": "\u0113", "Emacr": "\u0112", "empty": "\u2205", "emptyset": "\u2205", "EmptySmallSquare": "\u25FB", "emptyv": "\u2205", "EmptyVerySmallSquare": "\u25AB", "emsp": "\u2003", "emsp13": "\u2004", "emsp14": "\u2005", "eng": "\u014B", "ENG": "\u014A", "ensp": "\u2002", "eogon": "\u0119", "Eogon": "\u0118", "eopf": "\u{1D556}", "Eopf": "\u{1D53C}", "epar": "\u22D5", "eparsl": "\u29E3", "eplus": "\u2A71", "epsi": "\u03B5", "epsilon": "\u03B5", "Epsilon": "\u0395", "epsiv": "\u03F5", "eqcirc": "\u2256", "eqcolon": "\u2255", "eqsim": "\u2242", "eqslantgtr": "\u2A96", "eqslantless": "\u2A95", "Equal": "\u2A75", "equals": "=", "EqualTilde": "\u2242", "equest": "\u225F", "Equilibrium": "\u21CC", "equiv": "\u2261", "equivDD": "\u2A78", "eqvparsl": "\u29E5", "erarr": "\u2971", "erDot": "\u2253", "escr": "\u212F", "Escr": "\u2130", "esdot": "\u2250", "esim": "\u2242", "Esim": "\u2A73", "eta": "\u03B7", "Eta": "\u0397", "eth": "\xF0", "ETH": "\xD0", "euml": "\xEB", "Euml": "\xCB", "euro": "\u20AC", "excl": "!", "exist": "\u2203", "Exists": "\u2203", "expectation": "\u2130", "exponentiale": "\u2147", "ExponentialE": "\u2147", "fallingdotseq": "\u2252", "fcy": "\u0444", "Fcy": "\u0424", "female": "\u2640", "ffilig": "\uFB03", "fflig": "\uFB00", "ffllig": "\uFB04", "ffr": "\u{1D523}", "Ffr": "\u{1D509}", "filig": "\uFB01", "FilledSmallSquare": "\u25FC", "FilledVerySmallSquare": "\u25AA", "fjlig": "fj", "flat": "\u266D", "fllig": "\uFB02", "fltns": "\u25B1", "fnof": "\u0192", "fopf": "\u{1D557}", "Fopf": "\u{1D53D}", "forall": "\u2200", "ForAll": "\u2200", "fork": "\u22D4", "forkv": "\u2AD9", "Fouriertrf": "\u2131", "fpartint": "\u2A0D", "frac12": "\xBD", "frac13": "\u2153", "frac14": "\xBC", "frac15": "\u2155", "frac16": "\u2159", "frac18": "\u215B", "frac23": "\u2154", "frac25": "\u2156", "frac34": "\xBE", "frac35": "\u2157", "frac38": "\u215C", "frac45": "\u2158", "frac56": "\u215A", "frac58": "\u215D", "frac78": "\u215E", "frasl": "\u2044", "frown": "\u2322", "fscr": "\u{1D4BB}", "Fscr": "\u2131", "gacute": "\u01F5", "gamma": "\u03B3", "Gamma": "\u0393", "gammad": "\u03DD", "Gammad": "\u03DC", "gap": "\u2A86", "gbreve": "\u011F", "Gbreve": "\u011E", "Gcedil": "\u0122", "gcirc": "\u011D", "Gcirc": "\u011C", "gcy": "\u0433", "Gcy": "\u0413", "gdot": "\u0121", "Gdot": "\u0120", "ge": "\u2265", "gE": "\u2267", "gel": "\u22DB", "gEl": "\u2A8C", "geq": "\u2265", "geqq": "\u2267", "geqslant": "\u2A7E", "ges": "\u2A7E", "gescc": "\u2AA9", "gesdot": "\u2A80", "gesdoto": "\u2A82", "gesdotol": "\u2A84", "gesl": "\u22DB\uFE00", "gesles": "\u2A94", "gfr": "\u{1D524}", "Gfr": "\u{1D50A}", "gg": "\u226B", "Gg": "\u22D9", "ggg": "\u22D9", "gimel": "\u2137", "gjcy": "\u0453", "GJcy": "\u0403", "gl": "\u2277", "gla": "\u2AA5", "glE": "\u2A92", "glj": "\u2AA4", "gnap": "\u2A8A", "gnapprox": "\u2A8A", "gne": "\u2A88", "gnE": "\u2269", "gneq": "\u2A88", "gneqq": "\u2269", "gnsim": "\u22E7", "gopf": "\u{1D558}", "Gopf": "\u{1D53E}", "grave": "`", "GreaterEqual": "\u2265", "GreaterEqualLess": "\u22DB", "GreaterFullEqual": "\u2267", "GreaterGreater": "\u2AA2", "GreaterLess": "\u2277", "GreaterSlantEqual": "\u2A7E", "GreaterTilde": "\u2273", "gscr": "\u210A", "Gscr": "\u{1D4A2}", "gsim": "\u2273", "gsime": "\u2A8E", "gsiml": "\u2A90", "gt": ">", "Gt": "\u226B", "GT": ">", "gtcc": "\u2AA7", "gtcir": "\u2A7A", "gtdot": "\u22D7", "gtlPar": "\u2995", "gtquest": "\u2A7C", "gtrapprox": "\u2A86", "gtrarr": "\u2978", "gtrdot": "\u22D7", "gtreqless": "\u22DB", "gtreqqless": "\u2A8C", "gtrless": "\u2277", "gtrsim": "\u2273", "gvertneqq": "\u2269\uFE00", "gvnE": "\u2269\uFE00", "Hacek": "\u02C7", "hairsp": "\u200A", "half": "\xBD", "hamilt": "\u210B", "hardcy": "\u044A", "HARDcy": "\u042A", "harr": "\u2194", "hArr": "\u21D4", "harrcir": "\u2948", "harrw": "\u21AD", "Hat": "^", "hbar": "\u210F", "hcirc": "\u0125", "Hcirc": "\u0124", "hearts": "\u2665", "heartsuit": "\u2665", "hellip": "\u2026", "hercon": "\u22B9", "hfr": "\u{1D525}", "Hfr": "\u210C", "HilbertSpace": "\u210B", "hksearow": "\u2925", "hkswarow": "\u2926", "hoarr": "\u21FF", "homtht": "\u223B", "hookleftarrow": "\u21A9", "hookrightarrow": "\u21AA", "hopf": "\u{1D559}", "Hopf": "\u210D", "horbar": "\u2015", "HorizontalLine": "\u2500", "hscr": "\u{1D4BD}", "Hscr": "\u210B", "hslash": "\u210F", "hstrok": "\u0127", "Hstrok": "\u0126", "HumpDownHump": "\u224E", "HumpEqual": "\u224F", "hybull": "\u2043", "hyphen": "\u2010", "iacute": "\xED", "Iacute": "\xCD", "ic": "\u2063", "icirc": "\xEE", "Icirc": "\xCE", "icy": "\u0438", "Icy": "\u0418", "Idot": "\u0130", "iecy": "\u0435", "IEcy": "\u0415", "iexcl": "\xA1", "iff": "\u21D4", "ifr": "\u{1D526}", "Ifr": "\u2111", "igrave": "\xEC", "Igrave": "\xCC", "ii": "\u2148", "iiiint": "\u2A0C", "iiint": "\u222D", "iinfin": "\u29DC", "iiota": "\u2129", "ijlig": "\u0133", "IJlig": "\u0132", "Im": "\u2111", "imacr": "\u012B", "Imacr": "\u012A", "image": "\u2111", "ImaginaryI": "\u2148", "imagline": "\u2110", "imagpart": "\u2111", "imath": "\u0131", "imof": "\u22B7", "imped": "\u01B5", "Implies": "\u21D2", "in": "\u2208", "incare": "\u2105", "infin": "\u221E", "infintie": "\u29DD", "inodot": "\u0131", "int": "\u222B", "Int": "\u222C", "intcal": "\u22BA", "integers": "\u2124", "Integral": "\u222B", "intercal": "\u22BA", "Intersection": "\u22C2", "intlarhk": "\u2A17", "intprod": "\u2A3C", "InvisibleComma": "\u2063", "InvisibleTimes": "\u2062", "iocy": "\u0451", "IOcy": "\u0401", "iogon": "\u012F", "Iogon": "\u012E", "iopf": "\u{1D55A}", "Iopf": "\u{1D540}", "iota": "\u03B9", "Iota": "\u0399", "iprod": "\u2A3C", "iquest": "\xBF", "iscr": "\u{1D4BE}", "Iscr": "\u2110", "isin": "\u2208", "isindot": "\u22F5", "isinE": "\u22F9", "isins": "\u22F4", "isinsv": "\u22F3", "isinv": "\u2208", "it": "\u2062", "itilde": "\u0129", "Itilde": "\u0128", "iukcy": "\u0456", "Iukcy": "\u0406", "iuml": "\xEF", "Iuml": "\xCF", "jcirc": "\u0135", "Jcirc": "\u0134", "jcy": "\u0439", "Jcy": "\u0419", "jfr": "\u{1D527}", "Jfr": "\u{1D50D}", "jmath": "\u0237", "jopf": "\u{1D55B}", "Jopf": "\u{1D541}", "jscr": "\u{1D4BF}", "Jscr": "\u{1D4A5}", "jsercy": "\u0458", "Jsercy": "\u0408", "jukcy": "\u0454", "Jukcy": "\u0404", "kappa": "\u03BA", "Kappa": "\u039A", "kappav": "\u03F0", "kcedil": "\u0137", "Kcedil": "\u0136", "kcy": "\u043A", "Kcy": "\u041A", "kfr": "\u{1D528}", "Kfr": "\u{1D50E}", "kgreen": "\u0138", "khcy": "\u0445", "KHcy": "\u0425", "kjcy": "\u045C", "KJcy": "\u040C", "kopf": "\u{1D55C}", "Kopf": "\u{1D542}", "kscr": "\u{1D4C0}", "Kscr": "\u{1D4A6}", "lAarr": "\u21DA", "lacute": "\u013A", "Lacute": "\u0139", "laemptyv": "\u29B4", "lagran": "\u2112", "lambda": "\u03BB", "Lambda": "\u039B", "lang": "\u27E8", "Lang": "\u27EA", "langd": "\u2991", "langle": "\u27E8", "lap": "\u2A85", "Laplacetrf": "\u2112", "laquo": "\xAB", "larr": "\u2190", "lArr": "\u21D0", "Larr": "\u219E", "larrb": "\u21E4", "larrbfs": "\u291F", "larrfs": "\u291D", "larrhk": "\u21A9", "larrlp": "\u21AB", "larrpl": "\u2939", "larrsim": "\u2973", "larrtl": "\u21A2", "lat": "\u2AAB", "latail": "\u2919", "lAtail": "\u291B", "late": "\u2AAD", "lates": "\u2AAD\uFE00", "lbarr": "\u290C", "lBarr": "\u290E", "lbbrk": "\u2772", "lbrace": "{", "lbrack": "[", "lbrke": "\u298B", "lbrksld": "\u298F", "lbrkslu": "\u298D", "lcaron": "\u013E", "Lcaron": "\u013D", "lcedil": "\u013C", "Lcedil": "\u013B", "lceil": "\u2308", "lcub": "{", "lcy": "\u043B", "Lcy": "\u041B", "ldca": "\u2936", "ldquo": "\u201C", "ldquor": "\u201E", "ldrdhar": "\u2967", "ldrushar": "\u294B", "ldsh": "\u21B2", "le": "\u2264", "lE": "\u2266", "LeftAngleBracket": "\u27E8", "leftarrow": "\u2190", "Leftarrow": "\u21D0", "LeftArrow": "\u2190", "LeftArrowBar": "\u21E4", "LeftArrowRightArrow": "\u21C6", "leftarrowtail": "\u21A2", "LeftCeiling": "\u2308", "LeftDoubleBracket": "\u27E6", "LeftDownTeeVector": "\u2961", "LeftDownVector": "\u21C3", "LeftDownVectorBar": "\u2959", "LeftFloor": "\u230A", "leftharpoondown": "\u21BD", "leftharpoonup": "\u21BC", "leftleftarrows": "\u21C7", "leftrightarrow": "\u2194", "Leftrightarrow": "\u21D4", "LeftRightArrow": "\u2194", "leftrightarrows": "\u21C6", "leftrightharpoons": "\u21CB", "leftrightsquigarrow": "\u21AD", "LeftRightVector": "\u294E", "LeftTee": "\u22A3", "LeftTeeArrow": "\u21A4", "LeftTeeVector": "\u295A", "leftthreetimes": "\u22CB", "LeftTriangle": "\u22B2", "LeftTriangleBar": "\u29CF", "LeftTriangleEqual": "\u22B4", "LeftUpDownVector": "\u2951", "LeftUpTeeVector": "\u2960", "LeftUpVector": "\u21BF", "LeftUpVectorBar": "\u2958", "LeftVector": "\u21BC", "LeftVectorBar": "\u2952", "leg": "\u22DA", "lEg": "\u2A8B", "leq": "\u2264", "leqq": "\u2266", "leqslant": "\u2A7D", "les": "\u2A7D", "lescc": "\u2AA8", "lesdot": "\u2A7F", "lesdoto": "\u2A81", "lesdotor": "\u2A83", "lesg": "\u22DA\uFE00", "lesges": "\u2A93", "lessapprox": "\u2A85", "lessdot": "\u22D6", "lesseqgtr": "\u22DA", "lesseqqgtr": "\u2A8B", "LessEqualGreater": "\u22DA", "LessFullEqual": "\u2266", "LessGreater": "\u2276", "lessgtr": "\u2276", "LessLess": "\u2AA1", "lesssim": "\u2272", "LessSlantEqual": "\u2A7D", "LessTilde": "\u2272", "lfisht": "\u297C", "lfloor": "\u230A", "lfr": "\u{1D529}", "Lfr": "\u{1D50F}", "lg": "\u2276", "lgE": "\u2A91", "lHar": "\u2962", "lhard": "\u21BD", "lharu": "\u21BC", "lharul": "\u296A", "lhblk": "\u2584", "ljcy": "\u0459", "LJcy": "\u0409", "ll": "\u226A", "Ll": "\u22D8", "llarr": "\u21C7", "llcorner": "\u231E", "Lleftarrow": "\u21DA", "llhard": "\u296B", "lltri": "\u25FA", "lmidot": "\u0140", "Lmidot": "\u013F", "lmoust": "\u23B0", "lmoustache": "\u23B0", "lnap": "\u2A89", "lnapprox": "\u2A89", "lne": "\u2A87", "lnE": "\u2268", "lneq": "\u2A87", "lneqq": "\u2268", "lnsim": "\u22E6", "loang": "\u27EC", "loarr": "\u21FD", "lobrk": "\u27E6", "longleftarrow": "\u27F5", "Longleftarrow": "\u27F8", "LongLeftArrow": "\u27F5", "longleftrightarrow": "\u27F7", "Longleftrightarrow": "\u27FA", "LongLeftRightArrow": "\u27F7", "longmapsto": "\u27FC", "longrightarrow": "\u27F6", "Longrightarrow": "\u27F9", "LongRightArrow": "\u27F6", "looparrowleft": "\u21AB", "looparrowright": "\u21AC", "lopar": "\u2985", "lopf": "\u{1D55D}", "Lopf": "\u{1D543}", "loplus": "\u2A2D", "lotimes": "\u2A34", "lowast": "\u2217", "lowbar": "_", "LowerLeftArrow": "\u2199", "LowerRightArrow": "\u2198", "loz": "\u25CA", "lozenge": "\u25CA", "lozf": "\u29EB", "lpar": "(", "lparlt": "\u2993", "lrarr": "\u21C6", "lrcorner": "\u231F", "lrhar": "\u21CB", "lrhard": "\u296D", "lrm": "\u200E", "lrtri": "\u22BF", "lsaquo": "\u2039", "lscr": "\u{1D4C1}", "Lscr": "\u2112", "lsh": "\u21B0", "Lsh": "\u21B0", "lsim": "\u2272", "lsime": "\u2A8D", "lsimg": "\u2A8F", "lsqb": "[", "lsquo": "\u2018", "lsquor": "\u201A", "lstrok": "\u0142", "Lstrok": "\u0141", "lt": "<", "Lt": "\u226A", "LT": "<", "ltcc": "\u2AA6", "ltcir": "\u2A79", "ltdot": "\u22D6", "lthree": "\u22CB", "ltimes": "\u22C9", "ltlarr": "\u2976", "ltquest": "\u2A7B", "ltri": "\u25C3", "ltrie": "\u22B4", "ltrif": "\u25C2", "ltrPar": "\u2996", "lurdshar": "\u294A", "luruhar": "\u2966", "lvertneqq": "\u2268\uFE00", "lvnE": "\u2268\uFE00", "macr": "\xAF", "male": "\u2642", "malt": "\u2720", "maltese": "\u2720", "map": "\u21A6", "Map": "\u2905", "mapsto": "\u21A6", "mapstodown": "\u21A7", "mapstoleft": "\u21A4", "mapstoup": "\u21A5", "marker": "\u25AE", "mcomma": "\u2A29", "mcy": "\u043C", "Mcy": "\u041C", "mdash": "\u2014", "mDDot": "\u223A", "measuredangle": "\u2221", "MediumSpace": "\u205F", "Mellintrf": "\u2133", "mfr": "\u{1D52A}", "Mfr": "\u{1D510}", "mho": "\u2127", "micro": "\xB5", "mid": "\u2223", "midast": "*", "midcir": "\u2AF0", "middot": "\xB7", "minus": "\u2212", "minusb": "\u229F", "minusd": "\u2238", "minusdu": "\u2A2A", "MinusPlus": "\u2213", "mlcp": "\u2ADB", "mldr": "\u2026", "mnplus": "\u2213", "models": "\u22A7", "mopf": "\u{1D55E}", "Mopf": "\u{1D544}", "mp": "\u2213", "mscr": "\u{1D4C2}", "Mscr": "\u2133", "mstpos": "\u223E", "mu": "\u03BC", "Mu": "\u039C", "multimap": "\u22B8", "mumap": "\u22B8", "nabla": "\u2207", "nacute": "\u0144", "Nacute": "\u0143", "nang": "\u2220\u20D2", "nap": "\u2249", "napE": "\u2A70\u0338", "napid": "\u224B\u0338", "napos": "\u0149", "napprox": "\u2249", "natur": "\u266E", "natural": "\u266E", "naturals": "\u2115", "nbsp": "\xA0", "nbump": "\u224E\u0338", "nbumpe": "\u224F\u0338", "ncap": "\u2A43", "ncaron": "\u0148", "Ncaron": "\u0147", "ncedil": "\u0146", "Ncedil": "\u0145", "ncong": "\u2247", "ncongdot": "\u2A6D\u0338", "ncup": "\u2A42", "ncy": "\u043D", "Ncy": "\u041D", "ndash": "\u2013", "ne": "\u2260", "nearhk": "\u2924", "nearr": "\u2197", "neArr": "\u21D7", "nearrow": "\u2197", "nedot": "\u2250\u0338", "NegativeMediumSpace": "\u200B", "NegativeThickSpace": "\u200B", "NegativeThinSpace": "\u200B", "NegativeVeryThinSpace": "\u200B", "nequiv": "\u2262", "nesear": "\u2928", "nesim": "\u2242\u0338", "NestedGreaterGreater": "\u226B", "NestedLessLess": "\u226A", "NewLine": "\n", "nexist": "\u2204", "nexists": "\u2204", "nfr": "\u{1D52B}", "Nfr": "\u{1D511}", "nge": "\u2271", "ngE": "\u2267\u0338", "ngeq": "\u2271", "ngeqq": "\u2267\u0338", "ngeqslant": "\u2A7E\u0338", "nges": "\u2A7E\u0338", "nGg": "\u22D9\u0338", "ngsim": "\u2275", "ngt": "\u226F", "nGt": "\u226B\u20D2", "ngtr": "\u226F", "nGtv": "\u226B\u0338", "nharr": "\u21AE", "nhArr": "\u21CE", "nhpar": "\u2AF2", "ni": "\u220B", "nis": "\u22FC", "nisd": "\u22FA", "niv": "\u220B", "njcy": "\u045A", "NJcy": "\u040A", "nlarr": "\u219A", "nlArr": "\u21CD", "nldr": "\u2025", "nle": "\u2270", "nlE": "\u2266\u0338", "nleftarrow": "\u219A", "nLeftarrow": "\u21CD", "nleftrightarrow": "\u21AE", "nLeftrightarrow": "\u21CE", "nleq": "\u2270", "nleqq": "\u2266\u0338", "nleqslant": "\u2A7D\u0338", "nles": "\u2A7D\u0338", "nless": "\u226E", "nLl": "\u22D8\u0338", "nlsim": "\u2274", "nlt": "\u226E", "nLt": "\u226A\u20D2", "nltri": "\u22EA", "nltrie": "\u22EC", "nLtv": "\u226A\u0338", "nmid": "\u2224", "NoBreak": "\u2060", "NonBreakingSpace": "\xA0", "nopf": "\u{1D55F}", "Nopf": "\u2115", "not": "\xAC", "Not": "\u2AEC", "NotCongruent": "\u2262", "NotCupCap": "\u226D", "NotDoubleVerticalBar": "\u2226", "NotElement": "\u2209", "NotEqual": "\u2260", "NotEqualTilde": "\u2242\u0338", "NotExists": "\u2204", "NotGreater": "\u226F", "NotGreaterEqual": "\u2271", "NotGreaterFullEqual": "\u2267\u0338", "NotGreaterGreater": "\u226B\u0338", "NotGreaterLess": "\u2279", "NotGreaterSlantEqual": "\u2A7E\u0338", "NotGreaterTilde": "\u2275", "NotHumpDownHump": "\u224E\u0338", "NotHumpEqual": "\u224F\u0338", "notin": "\u2209", "notindot": "\u22F5\u0338", "notinE": "\u22F9\u0338", "notinva": "\u2209", "notinvb": "\u22F7", "notinvc": "\u22F6", "NotLeftTriangle": "\u22EA", "NotLeftTriangleBar": "\u29CF\u0338", "NotLeftTriangleEqual": "\u22EC", "NotLess": "\u226E", "NotLessEqual": "\u2270", "NotLessGreater": "\u2278", "NotLessLess": "\u226A\u0338", "NotLessSlantEqual": "\u2A7D\u0338", "NotLessTilde": "\u2274", "NotNestedGreaterGreater": "\u2AA2\u0338", "NotNestedLessLess": "\u2AA1\u0338", "notni": "\u220C", "notniva": "\u220C", "notnivb": "\u22FE", "notnivc": "\u22FD", "NotPrecedes": "\u2280", "NotPrecedesEqual": "\u2AAF\u0338", "NotPrecedesSlantEqual": "\u22E0", "NotReverseElement": "\u220C", "NotRightTriangle": "\u22EB", "NotRightTriangleBar": "\u29D0\u0338", "NotRightTriangleEqual": "\u22ED", "NotSquareSubset": "\u228F\u0338", "NotSquareSubsetEqual": "\u22E2", "NotSquareSuperset": "\u2290\u0338", "NotSquareSupersetEqual": "\u22E3", "NotSubset": "\u2282\u20D2", "NotSubsetEqual": "\u2288", "NotSucceeds": "\u2281", "NotSucceedsEqual": "\u2AB0\u0338", "NotSucceedsSlantEqual": "\u22E1", "NotSucceedsTilde": "\u227F\u0338", "NotSuperset": "\u2283\u20D2", "NotSupersetEqual": "\u2289", "NotTilde": "\u2241", "NotTildeEqual": "\u2244", "NotTildeFullEqual": "\u2247", "NotTildeTilde": "\u2249", "NotVerticalBar": "\u2224", "npar": "\u2226", "nparallel": "\u2226", "nparsl": "\u2AFD\u20E5", "npart": "\u2202\u0338", "npolint": "\u2A14", "npr": "\u2280", "nprcue": "\u22E0", "npre": "\u2AAF\u0338", "nprec": "\u2280", "npreceq": "\u2AAF\u0338", "nrarr": "\u219B", "nrArr": "\u21CF", "nrarrc": "\u2933\u0338", "nrarrw": "\u219D\u0338", "nrightarrow": "\u219B", "nRightarrow": "\u21CF", "nrtri": "\u22EB", "nrtrie": "\u22ED", "nsc": "\u2281", "nsccue": "\u22E1", "nsce": "\u2AB0\u0338", "nscr": "\u{1D4C3}", "Nscr": "\u{1D4A9}", "nshortmid": "\u2224", "nshortparallel": "\u2226", "nsim": "\u2241", "nsime": "\u2244", "nsimeq": "\u2244", "nsmid": "\u2224", "nspar": "\u2226", "nsqsube": "\u22E2", "nsqsupe": "\u22E3", "nsub": "\u2284", "nsube": "\u2288", "nsubE": "\u2AC5\u0338", "nsubset": "\u2282\u20D2", "nsubseteq": "\u2288", "nsubseteqq": "\u2AC5\u0338", "nsucc": "\u2281", "nsucceq": "\u2AB0\u0338", "nsup": "\u2285", "nsupe": "\u2289", "nsupE": "\u2AC6\u0338", "nsupset": "\u2283\u20D2", "nsupseteq": "\u2289", "nsupseteqq": "\u2AC6\u0338", "ntgl": "\u2279", "ntilde": "\xF1", "Ntilde": "\xD1", "ntlg": "\u2278", "ntriangleleft": "\u22EA", "ntrianglelefteq": "\u22EC", "ntriangleright": "\u22EB", "ntrianglerighteq": "\u22ED", "nu": "\u03BD", "Nu": "\u039D", "num": "#", "numero": "\u2116", "numsp": "\u2007", "nvap": "\u224D\u20D2", "nvdash": "\u22AC", "nvDash": "\u22AD", "nVdash": "\u22AE", "nVDash": "\u22AF", "nvge": "\u2265\u20D2", "nvgt": ">\u20D2", "nvHarr": "\u2904", "nvinfin": "\u29DE", "nvlArr": "\u2902", "nvle": "\u2264\u20D2", "nvlt": "<\u20D2", "nvltrie": "\u22B4\u20D2", "nvrArr": "\u2903", "nvrtrie": "\u22B5\u20D2", "nvsim": "\u223C\u20D2", "nwarhk": "\u2923", "nwarr": "\u2196", "nwArr": "\u21D6", "nwarrow": "\u2196", "nwnear": "\u2927", "oacute": "\xF3", "Oacute": "\xD3", "oast": "\u229B", "ocir": "\u229A", "ocirc": "\xF4", "Ocirc": "\xD4", "ocy": "\u043E", "Ocy": "\u041E", "odash": "\u229D", "odblac": "\u0151", "Odblac": "\u0150", "odiv": "\u2A38", "odot": "\u2299", "odsold": "\u29BC", "oelig": "\u0153", "OElig": "\u0152", "ofcir": "\u29BF", "ofr": "\u{1D52C}", "Ofr": "\u{1D512}", "ogon": "\u02DB", "ograve": "\xF2", "Ograve": "\xD2", "ogt": "\u29C1", "ohbar": "\u29B5", "ohm": "\u03A9", "oint": "\u222E", "olarr": "\u21BA", "olcir": "\u29BE", "olcross": "\u29BB", "oline": "\u203E", "olt": "\u29C0", "omacr": "\u014D", "Omacr": "\u014C", "omega": "\u03C9", "Omega": "\u03A9", "omicron": "\u03BF", "Omicron": "\u039F", "omid": "\u29B6", "ominus": "\u2296", "oopf": "\u{1D560}", "Oopf": "\u{1D546}", "opar": "\u29B7", "OpenCurlyDoubleQuote": "\u201C", "OpenCurlyQuote": "\u2018", "operp": "\u29B9", "oplus": "\u2295", "or": "\u2228", "Or": "\u2A54", "orarr": "\u21BB", "ord": "\u2A5D", "order": "\u2134", "orderof": "\u2134", "ordf": "\xAA", "ordm": "\xBA", "origof": "\u22B6", "oror": "\u2A56", "orslope": "\u2A57", "orv": "\u2A5B", "oS": "\u24C8", "oscr": "\u2134", "Oscr": "\u{1D4AA}", "oslash": "\xF8", "Oslash": "\xD8", "osol": "\u2298", "otilde": "\xF5", "Otilde": "\xD5", "otimes": "\u2297", "Otimes": "\u2A37", "otimesas": "\u2A36", "ouml": "\xF6", "Ouml": "\xD6", "ovbar": "\u233D", "OverBar": "\u203E", "OverBrace": "\u23DE", "OverBracket": "\u23B4", "OverParenthesis": "\u23DC", "par": "\u2225", "para": "\xB6", "parallel": "\u2225", "parsim": "\u2AF3", "parsl": "\u2AFD", "part": "\u2202", "PartialD": "\u2202", "pcy": "\u043F", "Pcy": "\u041F", "percnt": "%", "period": ".", "permil": "\u2030", "perp": "\u22A5", "pertenk": "\u2031", "pfr": "\u{1D52D}", "Pfr": "\u{1D513}", "phi": "\u03C6", "Phi": "\u03A6", "phiv": "\u03D5", "phmmat": "\u2133", "phone": "\u260E", "pi": "\u03C0", "Pi": "\u03A0", "pitchfork": "\u22D4", "piv": "\u03D6", "planck": "\u210F", "planckh": "\u210E", "plankv": "\u210F", "plus": "+", "plusacir": "\u2A23", "plusb": "\u229E", "pluscir": "\u2A22", "plusdo": "\u2214", "plusdu": "\u2A25", "pluse": "\u2A72", "PlusMinus": "\xB1", "plusmn": "\xB1", "plussim": "\u2A26", "plustwo": "\u2A27", "pm": "\xB1", "Poincareplane": "\u210C", "pointint": "\u2A15", "popf": "\u{1D561}", "Popf": "\u2119", "pound": "\xA3", "pr": "\u227A", "Pr": "\u2ABB", "prap": "\u2AB7", "prcue": "\u227C", "pre": "\u2AAF", "prE": "\u2AB3", "prec": "\u227A", "precapprox": "\u2AB7", "preccurlyeq": "\u227C", "Precedes": "\u227A", "PrecedesEqual": "\u2AAF", "PrecedesSlantEqual": "\u227C", "PrecedesTilde": "\u227E", "preceq": "\u2AAF", "precnapprox": "\u2AB9", "precneqq": "\u2AB5", "precnsim": "\u22E8", "precsim": "\u227E", "prime": "\u2032", "Prime": "\u2033", "primes": "\u2119", "prnap": "\u2AB9", "prnE": "\u2AB5", "prnsim": "\u22E8", "prod": "\u220F", "Product": "\u220F", "profalar": "\u232E", "profline": "\u2312", "profsurf": "\u2313", "prop": "\u221D", "Proportion": "\u2237", "Proportional": "\u221D", "propto": "\u221D", "prsim": "\u227E", "prurel": "\u22B0", "pscr": "\u{1D4C5}", "Pscr": "\u{1D4AB}", "psi": "\u03C8", "Psi": "\u03A8", "puncsp": "\u2008", "qfr": "\u{1D52E}", "Qfr": "\u{1D514}", "qint": "\u2A0C", "qopf": "\u{1D562}", "Qopf": "\u211A", "qprime": "\u2057", "qscr": "\u{1D4C6}", "Qscr": "\u{1D4AC}", "quaternions": "\u210D", "quatint": "\u2A16", "quest": "?", "questeq": "\u225F", "quot": '"', "QUOT": '"', "rAarr": "\u21DB", "race": "\u223D\u0331", "racute": "\u0155", "Racute": "\u0154", "radic": "\u221A", "raemptyv": "\u29B3", "rang": "\u27E9", "Rang": "\u27EB", "rangd": "\u2992", "range": "\u29A5", "rangle": "\u27E9", "raquo": "\xBB", "rarr": "\u2192", "rArr": "\u21D2", "Rarr": "\u21A0", "rarrap": "\u2975", "rarrb": "\u21E5", "rarrbfs": "\u2920", "rarrc": "\u2933", "rarrfs": "\u291E", "rarrhk": "\u21AA", "rarrlp": "\u21AC", "rarrpl": "\u2945", "rarrsim": "\u2974", "rarrtl": "\u21A3", "Rarrtl": "\u2916", "rarrw": "\u219D", "ratail": "\u291A", "rAtail": "\u291C", "ratio": "\u2236", "rationals": "\u211A", "rbarr": "\u290D", "rBarr": "\u290F", "RBarr": "\u2910", "rbbrk": "\u2773", "rbrace": "}", "rbrack": "]", "rbrke": "\u298C", "rbrksld": "\u298E", "rbrkslu": "\u2990", "rcaron": "\u0159", "Rcaron": "\u0158", "rcedil": "\u0157", "Rcedil": "\u0156", "rceil": "\u2309", "rcub": "}", "rcy": "\u0440", "Rcy": "\u0420", "rdca": "\u2937", "rdldhar": "\u2969", "rdquo": "\u201D", "rdquor": "\u201D", "rdsh": "\u21B3", "Re": "\u211C", "real": "\u211C", "realine": "\u211B", "realpart": "\u211C", "reals": "\u211D", "rect": "\u25AD", "reg": "\xAE", "REG": "\xAE", "ReverseElement": "\u220B", "ReverseEquilibrium": "\u21CB", "ReverseUpEquilibrium": "\u296F", "rfisht": "\u297D", "rfloor": "\u230B", "rfr": "\u{1D52F}", "Rfr": "\u211C", "rHar": "\u2964", "rhard": "\u21C1", "rharu": "\u21C0", "rharul": "\u296C", "rho": "\u03C1", "Rho": "\u03A1", "rhov": "\u03F1", "RightAngleBracket": "\u27E9", "rightarrow": "\u2192", "Rightarrow": "\u21D2", "RightArrow": "\u2192", "RightArrowBar": "\u21E5", "RightArrowLeftArrow": "\u21C4", "rightarrowtail": "\u21A3", "RightCeiling": "\u2309", "RightDoubleBracket": "\u27E7", "RightDownTeeVector": "\u295D", "RightDownVector": "\u21C2", "RightDownVectorBar": "\u2955", "RightFloor": "\u230B", "rightharpoondown": "\u21C1", "rightharpoonup": "\u21C0", "rightleftarrows": "\u21C4", "rightleftharpoons": "\u21CC", "rightrightarrows": "\u21C9", "rightsquigarrow": "\u219D", "RightTee": "\u22A2", "RightTeeArrow": "\u21A6", "RightTeeVector": "\u295B", "rightthreetimes": "\u22CC", "RightTriangle": "\u22B3", "RightTriangleBar": "\u29D0", "RightTriangleEqual": "\u22B5", "RightUpDownVector": "\u294F", "RightUpTeeVector": "\u295C", "RightUpVector": "\u21BE", "RightUpVectorBar": "\u2954", "RightVector": "\u21C0", "RightVectorBar": "\u2953", "ring": "\u02DA", "risingdotseq": "\u2253", "rlarr": "\u21C4", "rlhar": "\u21CC", "rlm": "\u200F", "rmoust": "\u23B1", "rmoustache": "\u23B1", "rnmid": "\u2AEE", "roang": "\u27ED", "roarr": "\u21FE", "robrk": "\u27E7", "ropar": "\u2986", "ropf": "\u{1D563}", "Ropf": "\u211D", "roplus": "\u2A2E", "rotimes": "\u2A35", "RoundImplies": "\u2970", "rpar": ")", "rpargt": "\u2994", "rppolint": "\u2A12", "rrarr": "\u21C9", "Rrightarrow": "\u21DB", "rsaquo": "\u203A", "rscr": "\u{1D4C7}", "Rscr": "\u211B", "rsh": "\u21B1", "Rsh": "\u21B1", "rsqb": "]", "rsquo": "\u2019", "rsquor": "\u2019", "rthree": "\u22CC", "rtimes": "\u22CA", "rtri": "\u25B9", "rtrie": "\u22B5", "rtrif": "\u25B8", "rtriltri": "\u29CE", "RuleDelayed": "\u29F4", "ruluhar": "\u2968", "rx": "\u211E", "sacute": "\u015B", "Sacute": "\u015A", "sbquo": "\u201A", "sc": "\u227B", "Sc": "\u2ABC", "scap": "\u2AB8", "scaron": "\u0161", "Scaron": "\u0160", "sccue": "\u227D", "sce": "\u2AB0", "scE": "\u2AB4", "scedil": "\u015F", "Scedil": "\u015E", "scirc": "\u015D", "Scirc": "\u015C", "scnap": "\u2ABA", "scnE": "\u2AB6", "scnsim": "\u22E9", "scpolint": "\u2A13", "scsim": "\u227F", "scy": "\u0441", "Scy": "\u0421", "sdot": "\u22C5", "sdotb": "\u22A1", "sdote": "\u2A66", "searhk": "\u2925", "searr": "\u2198", "seArr": "\u21D8", "searrow": "\u2198", "sect": "\xA7", "semi": ";", "seswar": "\u2929", "setminus": "\u2216", "setmn": "\u2216", "sext": "\u2736", "sfr": "\u{1D530}", "Sfr": "\u{1D516}", "sfrown": "\u2322", "sharp": "\u266F", "shchcy": "\u0449", "SHCHcy": "\u0429", "shcy": "\u0448", "SHcy": "\u0428", "ShortDownArrow": "\u2193", "ShortLeftArrow": "\u2190", "shortmid": "\u2223", "shortparallel": "\u2225", "ShortRightArrow": "\u2192", "ShortUpArrow": "\u2191", "shy": "\xAD", "sigma": "\u03C3", "Sigma": "\u03A3", "sigmaf": "\u03C2", "sigmav": "\u03C2", "sim": "\u223C", "simdot": "\u2A6A", "sime": "\u2243", "simeq": "\u2243", "simg": "\u2A9E", "simgE": "\u2AA0", "siml": "\u2A9D", "simlE": "\u2A9F", "simne": "\u2246", "simplus": "\u2A24", "simrarr": "\u2972", "slarr": "\u2190", "SmallCircle": "\u2218", "smallsetminus": "\u2216", "smashp": "\u2A33", "smeparsl": "\u29E4", "smid": "\u2223", "smile": "\u2323", "smt": "\u2AAA", "smte": "\u2AAC", "smtes": "\u2AAC\uFE00", "softcy": "\u044C", "SOFTcy": "\u042C", "sol": "/", "solb": "\u29C4", "solbar": "\u233F", "sopf": "\u{1D564}", "Sopf": "\u{1D54A}", "spades": "\u2660", "spadesuit": "\u2660", "spar": "\u2225", "sqcap": "\u2293", "sqcaps": "\u2293\uFE00", "sqcup": "\u2294", "sqcups": "\u2294\uFE00", "Sqrt": "\u221A", "sqsub": "\u228F", "sqsube": "\u2291", "sqsubset": "\u228F", "sqsubseteq": "\u2291", "sqsup": "\u2290", "sqsupe": "\u2292", "sqsupset": "\u2290", "sqsupseteq": "\u2292", "squ": "\u25A1", "square": "\u25A1", "Square": "\u25A1", "SquareIntersection": "\u2293", "SquareSubset": "\u228F", "SquareSubsetEqual": "\u2291", "SquareSuperset": "\u2290", "SquareSupersetEqual": "\u2292", "SquareUnion": "\u2294", "squarf": "\u25AA", "squf": "\u25AA", "srarr": "\u2192", "sscr": "\u{1D4C8}", "Sscr": "\u{1D4AE}", "ssetmn": "\u2216", "ssmile": "\u2323", "sstarf": "\u22C6", "star": "\u2606", "Star": "\u22C6", "starf": "\u2605", "straightepsilon": "\u03F5", "straightphi": "\u03D5", "strns": "\xAF", "sub": "\u2282", "Sub": "\u22D0", "subdot": "\u2ABD", "sube": "\u2286", "subE": "\u2AC5", "subedot": "\u2AC3", "submult": "\u2AC1", "subne": "\u228A", "subnE": "\u2ACB", "subplus": "\u2ABF", "subrarr": "\u2979", "subset": "\u2282", "Subset": "\u22D0", "subseteq": "\u2286", "subseteqq": "\u2AC5", "SubsetEqual": "\u2286", "subsetneq": "\u228A", "subsetneqq": "\u2ACB", "subsim": "\u2AC7", "subsub": "\u2AD5", "subsup": "\u2AD3", "succ": "\u227B", "succapprox": "\u2AB8", "succcurlyeq": "\u227D", "Succeeds": "\u227B", "SucceedsEqual": "\u2AB0", "SucceedsSlantEqual": "\u227D", "SucceedsTilde": "\u227F", "succeq": "\u2AB0", "succnapprox": "\u2ABA", "succneqq": "\u2AB6", "succnsim": "\u22E9", "succsim": "\u227F", "SuchThat": "\u220B", "sum": "\u2211", "Sum": "\u2211", "sung": "\u266A", "sup": "\u2283", "Sup": "\u22D1", "sup1": "\xB9", "sup2": "\xB2", "sup3": "\xB3", "supdot": "\u2ABE", "supdsub": "\u2AD8", "supe": "\u2287", "supE": "\u2AC6", "supedot": "\u2AC4", "Superset": "\u2283", "SupersetEqual": "\u2287", "suphsol": "\u27C9", "suphsub": "\u2AD7", "suplarr": "\u297B", "supmult": "\u2AC2", "supne": "\u228B", "supnE": "\u2ACC", "supplus": "\u2AC0", "supset": "\u2283", "Supset": "\u22D1", "supseteq": "\u2287", "supseteqq": "\u2AC6", "supsetneq": "\u228B", "supsetneqq": "\u2ACC", "supsim": "\u2AC8", "supsub": "\u2AD4", "supsup": "\u2AD6", "swarhk": "\u2926", "swarr": "\u2199", "swArr": "\u21D9", "swarrow": "\u2199", "swnwar": "\u292A", "szlig": "\xDF", "Tab": "	", "target": "\u2316", "tau": "\u03C4", "Tau": "\u03A4", "tbrk": "\u23B4", "tcaron": "\u0165", "Tcaron": "\u0164", "tcedil": "\u0163", "Tcedil": "\u0162", "tcy": "\u0442", "Tcy": "\u0422", "tdot": "\u20DB", "telrec": "\u2315", "tfr": "\u{1D531}", "Tfr": "\u{1D517}", "there4": "\u2234", "therefore": "\u2234", "Therefore": "\u2234", "theta": "\u03B8", "Theta": "\u0398", "thetasym": "\u03D1", "thetav": "\u03D1", "thickapprox": "\u2248", "thicksim": "\u223C", "ThickSpace": "\u205F\u200A", "thinsp": "\u2009", "ThinSpace": "\u2009", "thkap": "\u2248", "thksim": "\u223C", "thorn": "\xFE", "THORN": "\xDE", "tilde": "\u02DC", "Tilde": "\u223C", "TildeEqual": "\u2243", "TildeFullEqual": "\u2245", "TildeTilde": "\u2248", "times": "\xD7", "timesb": "\u22A0", "timesbar": "\u2A31", "timesd": "\u2A30", "tint": "\u222D", "toea": "\u2928", "top": "\u22A4", "topbot": "\u2336", "topcir": "\u2AF1", "topf": "\u{1D565}", "Topf": "\u{1D54B}", "topfork": "\u2ADA", "tosa": "\u2929", "tprime": "\u2034", "trade": "\u2122", "TRADE": "\u2122", "triangle": "\u25B5", "triangledown": "\u25BF", "triangleleft": "\u25C3", "trianglelefteq": "\u22B4", "triangleq": "\u225C", "triangleright": "\u25B9", "trianglerighteq": "\u22B5", "tridot": "\u25EC", "trie": "\u225C", "triminus": "\u2A3A", "TripleDot": "\u20DB", "triplus": "\u2A39", "trisb": "\u29CD", "tritime": "\u2A3B", "trpezium": "\u23E2", "tscr": "\u{1D4C9}", "Tscr": "\u{1D4AF}", "tscy": "\u0446", "TScy": "\u0426", "tshcy": "\u045B", "TSHcy": "\u040B", "tstrok": "\u0167", "Tstrok": "\u0166", "twixt": "\u226C", "twoheadleftarrow": "\u219E", "twoheadrightarrow": "\u21A0", "uacute": "\xFA", "Uacute": "\xDA", "uarr": "\u2191", "uArr": "\u21D1", "Uarr": "\u219F", "Uarrocir": "\u2949", "ubrcy": "\u045E", "Ubrcy": "\u040E", "ubreve": "\u016D", "Ubreve": "\u016C", "ucirc": "\xFB", "Ucirc": "\xDB", "ucy": "\u0443", "Ucy": "\u0423", "udarr": "\u21C5", "udblac": "\u0171", "Udblac": "\u0170", "udhar": "\u296E", "ufisht": "\u297E", "ufr": "\u{1D532}", "Ufr": "\u{1D518}", "ugrave": "\xF9", "Ugrave": "\xD9", "uHar": "\u2963", "uharl": "\u21BF", "uharr": "\u21BE", "uhblk": "\u2580", "ulcorn": "\u231C", "ulcorner": "\u231C", "ulcrop": "\u230F", "ultri": "\u25F8", "umacr": "\u016B", "Umacr": "\u016A", "uml": "\xA8", "UnderBar": "_", "UnderBrace": "\u23DF", "UnderBracket": "\u23B5", "UnderParenthesis": "\u23DD", "Union": "\u22C3", "UnionPlus": "\u228E", "uogon": "\u0173", "Uogon": "\u0172", "uopf": "\u{1D566}", "Uopf": "\u{1D54C}", "uparrow": "\u2191", "Uparrow": "\u21D1", "UpArrow": "\u2191", "UpArrowBar": "\u2912", "UpArrowDownArrow": "\u21C5", "updownarrow": "\u2195", "Updownarrow": "\u21D5", "UpDownArrow": "\u2195", "UpEquilibrium": "\u296E", "upharpoonleft": "\u21BF", "upharpoonright": "\u21BE", "uplus": "\u228E", "UpperLeftArrow": "\u2196", "UpperRightArrow": "\u2197", "upsi": "\u03C5", "Upsi": "\u03D2", "upsih": "\u03D2", "upsilon": "\u03C5", "Upsilon": "\u03A5", "UpTee": "\u22A5", "UpTeeArrow": "\u21A5", "upuparrows": "\u21C8", "urcorn": "\u231D", "urcorner": "\u231D", "urcrop": "\u230E", "uring": "\u016F", "Uring": "\u016E", "urtri": "\u25F9", "uscr": "\u{1D4CA}", "Uscr": "\u{1D4B0}", "utdot": "\u22F0", "utilde": "\u0169", "Utilde": "\u0168", "utri": "\u25B5", "utrif": "\u25B4", "uuarr": "\u21C8", "uuml": "\xFC", "Uuml": "\xDC", "uwangle": "\u29A7", "vangrt": "\u299C", "varepsilon": "\u03F5", "varkappa": "\u03F0", "varnothing": "\u2205", "varphi": "\u03D5", "varpi": "\u03D6", "varpropto": "\u221D", "varr": "\u2195", "vArr": "\u21D5", "varrho": "\u03F1", "varsigma": "\u03C2", "varsubsetneq": "\u228A\uFE00", "varsubsetneqq": "\u2ACB\uFE00", "varsupsetneq": "\u228B\uFE00", "varsupsetneqq": "\u2ACC\uFE00", "vartheta": "\u03D1", "vartriangleleft": "\u22B2", "vartriangleright": "\u22B3", "vBar": "\u2AE8", "Vbar": "\u2AEB", "vBarv": "\u2AE9", "vcy": "\u0432", "Vcy": "\u0412", "vdash": "\u22A2", "vDash": "\u22A8", "Vdash": "\u22A9", "VDash": "\u22AB", "Vdashl": "\u2AE6", "vee": "\u2228", "Vee": "\u22C1", "veebar": "\u22BB", "veeeq": "\u225A", "vellip": "\u22EE", "verbar": "|", "Verbar": "\u2016", "vert": "|", "Vert": "\u2016", "VerticalBar": "\u2223", "VerticalLine": "|", "VerticalSeparator": "\u2758", "VerticalTilde": "\u2240", "VeryThinSpace": "\u200A", "vfr": "\u{1D533}", "Vfr": "\u{1D519}", "vltri": "\u22B2", "vnsub": "\u2282\u20D2", "vnsup": "\u2283\u20D2", "vopf": "\u{1D567}", "Vopf": "\u{1D54D}", "vprop": "\u221D", "vrtri": "\u22B3", "vscr": "\u{1D4CB}", "Vscr": "\u{1D4B1}", "vsubne": "\u228A\uFE00", "vsubnE": "\u2ACB\uFE00", "vsupne": "\u228B\uFE00", "vsupnE": "\u2ACC\uFE00", "Vvdash": "\u22AA", "vzigzag": "\u299A", "wcirc": "\u0175", "Wcirc": "\u0174", "wedbar": "\u2A5F", "wedge": "\u2227", "Wedge": "\u22C0", "wedgeq": "\u2259", "weierp": "\u2118", "wfr": "\u{1D534}", "Wfr": "\u{1D51A}", "wopf": "\u{1D568}", "Wopf": "\u{1D54E}", "wp": "\u2118", "wr": "\u2240", "wreath": "\u2240", "wscr": "\u{1D4CC}", "Wscr": "\u{1D4B2}", "xcap": "\u22C2", "xcirc": "\u25EF", "xcup": "\u22C3", "xdtri": "\u25BD", "xfr": "\u{1D535}", "Xfr": "\u{1D51B}", "xharr": "\u27F7", "xhArr": "\u27FA", "xi": "\u03BE", "Xi": "\u039E", "xlarr": "\u27F5", "xlArr": "\u27F8", "xmap": "\u27FC", "xnis": "\u22FB", "xodot": "\u2A00", "xopf": "\u{1D569}", "Xopf": "\u{1D54F}", "xoplus": "\u2A01", "xotime": "\u2A02", "xrarr": "\u27F6", "xrArr": "\u27F9", "xscr": "\u{1D4CD}", "Xscr": "\u{1D4B3}", "xsqcup": "\u2A06", "xuplus": "\u2A04", "xutri": "\u25B3", "xvee": "\u22C1", "xwedge": "\u22C0", "yacute": "\xFD", "Yacute": "\xDD", "yacy": "\u044F", "YAcy": "\u042F", "ycirc": "\u0177", "Ycirc": "\u0176", "ycy": "\u044B", "Ycy": "\u042B", "yen": "\xA5", "yfr": "\u{1D536}", "Yfr": "\u{1D51C}", "yicy": "\u0457", "YIcy": "\u0407", "yopf": "\u{1D56A}", "Yopf": "\u{1D550}", "yscr": "\u{1D4CE}", "Yscr": "\u{1D4B4}", "yucy": "\u044E", "YUcy": "\u042E", "yuml": "\xFF", "Yuml": "\u0178", "zacute": "\u017A", "Zacute": "\u0179", "zcaron": "\u017E", "Zcaron": "\u017D", "zcy": "\u0437", "Zcy": "\u0417", "zdot": "\u017C", "Zdot": "\u017B", "zeetrf": "\u2128", "ZeroWidthSpace": "\u200B", "zeta": "\u03B6", "Zeta": "\u0396", "zfr": "\u{1D537}", "Zfr": "\u2128", "zhcy": "\u0436", "ZHcy": "\u0416", "zigrarr": "\u21DD", "zopf": "\u{1D56B}", "Zopf": "\u2124", "zscr": "\u{1D4CF}", "Zscr": "\u{1D4B5}", "zwj": "\u200D", "zwnj": "\u200C" };
      var decodeMapLegacy = { "aacute": "\xE1", "Aacute": "\xC1", "acirc": "\xE2", "Acirc": "\xC2", "acute": "\xB4", "aelig": "\xE6", "AElig": "\xC6", "agrave": "\xE0", "Agrave": "\xC0", "amp": "&", "AMP": "&", "aring": "\xE5", "Aring": "\xC5", "atilde": "\xE3", "Atilde": "\xC3", "auml": "\xE4", "Auml": "\xC4", "brvbar": "\xA6", "ccedil": "\xE7", "Ccedil": "\xC7", "cedil": "\xB8", "cent": "\xA2", "copy": "\xA9", "COPY": "\xA9", "curren": "\xA4", "deg": "\xB0", "divide": "\xF7", "eacute": "\xE9", "Eacute": "\xC9", "ecirc": "\xEA", "Ecirc": "\xCA", "egrave": "\xE8", "Egrave": "\xC8", "eth": "\xF0", "ETH": "\xD0", "euml": "\xEB", "Euml": "\xCB", "frac12": "\xBD", "frac14": "\xBC", "frac34": "\xBE", "gt": ">", "GT": ">", "iacute": "\xED", "Iacute": "\xCD", "icirc": "\xEE", "Icirc": "\xCE", "iexcl": "\xA1", "igrave": "\xEC", "Igrave": "\xCC", "iquest": "\xBF", "iuml": "\xEF", "Iuml": "\xCF", "laquo": "\xAB", "lt": "<", "LT": "<", "macr": "\xAF", "micro": "\xB5", "middot": "\xB7", "nbsp": "\xA0", "not": "\xAC", "ntilde": "\xF1", "Ntilde": "\xD1", "oacute": "\xF3", "Oacute": "\xD3", "ocirc": "\xF4", "Ocirc": "\xD4", "ograve": "\xF2", "Ograve": "\xD2", "ordf": "\xAA", "ordm": "\xBA", "oslash": "\xF8", "Oslash": "\xD8", "otilde": "\xF5", "Otilde": "\xD5", "ouml": "\xF6", "Ouml": "\xD6", "para": "\xB6", "plusmn": "\xB1", "pound": "\xA3", "quot": '"', "QUOT": '"', "raquo": "\xBB", "reg": "\xAE", "REG": "\xAE", "sect": "\xA7", "shy": "\xAD", "sup1": "\xB9", "sup2": "\xB2", "sup3": "\xB3", "szlig": "\xDF", "thorn": "\xFE", "THORN": "\xDE", "times": "\xD7", "uacute": "\xFA", "Uacute": "\xDA", "ucirc": "\xFB", "Ucirc": "\xDB", "ugrave": "\xF9", "Ugrave": "\xD9", "uml": "\xA8", "uuml": "\xFC", "Uuml": "\xDC", "yacute": "\xFD", "Yacute": "\xDD", "yen": "\xA5", "yuml": "\xFF" };
      var decodeMapNumeric = { "0": "\uFFFD", "128": "\u20AC", "130": "\u201A", "131": "\u0192", "132": "\u201E", "133": "\u2026", "134": "\u2020", "135": "\u2021", "136": "\u02C6", "137": "\u2030", "138": "\u0160", "139": "\u2039", "140": "\u0152", "142": "\u017D", "145": "\u2018", "146": "\u2019", "147": "\u201C", "148": "\u201D", "149": "\u2022", "150": "\u2013", "151": "\u2014", "152": "\u02DC", "153": "\u2122", "154": "\u0161", "155": "\u203A", "156": "\u0153", "158": "\u017E", "159": "\u0178" };
      var invalidReferenceCodePoints = [1, 2, 3, 4, 5, 6, 7, 8, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 64976, 64977, 64978, 64979, 64980, 64981, 64982, 64983, 64984, 64985, 64986, 64987, 64988, 64989, 64990, 64991, 64992, 64993, 64994, 64995, 64996, 64997, 64998, 64999, 65e3, 65001, 65002, 65003, 65004, 65005, 65006, 65007, 65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111];
      var stringFromCharCode = String.fromCharCode;
      var object = {};
      var hasOwnProperty = object.hasOwnProperty;
      var has2 = function(object2, propertyName) {
        return hasOwnProperty.call(object2, propertyName);
      };
      var contains = function(array, value) {
        var index = -1;
        var length = array.length;
        while (++index < length) {
          if (array[index] == value) {
            return true;
          }
        }
        return false;
      };
      var merge = function(options, defaults) {
        if (!options) {
          return defaults;
        }
        var result = {};
        var key2;
        for (key2 in defaults) {
          result[key2] = has2(options, key2) ? options[key2] : defaults[key2];
        }
        return result;
      };
      var codePointToSymbol = function(codePoint, strict) {
        var output = "";
        if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
          if (strict) {
            parseError("character reference outside the permissible Unicode range");
          }
          return "\uFFFD";
        }
        if (has2(decodeMapNumeric, codePoint)) {
          if (strict) {
            parseError("disallowed character reference");
          }
          return decodeMapNumeric[codePoint];
        }
        if (strict && contains(invalidReferenceCodePoints, codePoint)) {
          parseError("disallowed character reference");
        }
        if (codePoint > 65535) {
          codePoint -= 65536;
          output += stringFromCharCode(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        output += stringFromCharCode(codePoint);
        return output;
      };
      var hexEscape = function(codePoint) {
        return "&#x" + codePoint.toString(16).toUpperCase() + ";";
      };
      var decEscape = function(codePoint) {
        return "&#" + codePoint + ";";
      };
      var parseError = function(message) {
        throw Error("Parse error: " + message);
      };
      var encode = function(string, options) {
        options = merge(options, encode.options);
        var strict = options.strict;
        if (strict && regexInvalidRawCodePoint.test(string)) {
          parseError("forbidden code point");
        }
        var encodeEverything = options.encodeEverything;
        var useNamedReferences = options.useNamedReferences;
        var allowUnsafeSymbols = options.allowUnsafeSymbols;
        var escapeCodePoint = options.decimal ? decEscape : hexEscape;
        var escapeBmpSymbol = function(symbol) {
          return escapeCodePoint(symbol.charCodeAt(0));
        };
        if (encodeEverything) {
          string = string.replace(regexAsciiWhitelist, function(symbol) {
            if (useNamedReferences && has2(encodeMap, symbol)) {
              return "&" + encodeMap[symbol] + ";";
            }
            return escapeBmpSymbol(symbol);
          });
          if (useNamedReferences) {
            string = string.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;").replace(/&#x66;&#x6A;/g, "&fjlig;");
          }
          if (useNamedReferences) {
            string = string.replace(regexEncodeNonAscii, function(string2) {
              return "&" + encodeMap[string2] + ";";
            });
          }
        } else if (useNamedReferences) {
          if (!allowUnsafeSymbols) {
            string = string.replace(regexEscape, function(string2) {
              return "&" + encodeMap[string2] + ";";
            });
          }
          string = string.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;");
          string = string.replace(regexEncodeNonAscii, function(string2) {
            return "&" + encodeMap[string2] + ";";
          });
        } else if (!allowUnsafeSymbols) {
          string = string.replace(regexEscape, escapeBmpSymbol);
        }
        return string.replace(regexAstralSymbols, function($0) {
          var high = $0.charCodeAt(0);
          var low = $0.charCodeAt(1);
          var codePoint = (high - 55296) * 1024 + low - 56320 + 65536;
          return escapeCodePoint(codePoint);
        }).replace(regexBmpWhitelist, escapeBmpSymbol);
      };
      encode.options = {
        "allowUnsafeSymbols": false,
        "encodeEverything": false,
        "strict": false,
        "useNamedReferences": false,
        "decimal": false
      };
      var decode = function(html, options) {
        options = merge(options, decode.options);
        var strict = options.strict;
        if (strict && regexInvalidEntity.test(html)) {
          parseError("malformed character reference");
        }
        return html.replace(regexDecode, function($0, $1, $2, $3, $4, $5, $6, $7, $8) {
          var codePoint;
          var semicolon;
          var decDigits;
          var hexDigits;
          var reference;
          var next;
          if ($1) {
            reference = $1;
            return decodeMap[reference];
          }
          if ($2) {
            reference = $2;
            next = $3;
            if (next && options.isAttributeValue) {
              if (strict && next == "=") {
                parseError("`&` did not start a character reference");
              }
              return $0;
            } else {
              if (strict) {
                parseError(
                  "named character reference was not terminated by a semicolon"
                );
              }
              return decodeMapLegacy[reference] + (next || "");
            }
          }
          if ($4) {
            decDigits = $4;
            semicolon = $5;
            if (strict && !semicolon) {
              parseError("character reference was not terminated by a semicolon");
            }
            codePoint = parseInt(decDigits, 10);
            return codePointToSymbol(codePoint, strict);
          }
          if ($6) {
            hexDigits = $6;
            semicolon = $7;
            if (strict && !semicolon) {
              parseError("character reference was not terminated by a semicolon");
            }
            codePoint = parseInt(hexDigits, 16);
            return codePointToSymbol(codePoint, strict);
          }
          if (strict) {
            parseError(
              "named character reference was not terminated by a semicolon"
            );
          }
          return $0;
        });
      };
      decode.options = {
        "isAttributeValue": false,
        "strict": false
      };
      var escape = function(string) {
        return string.replace(regexEscape, function($0) {
          return escapeMap[$0];
        });
      };
      var he = {
        "version": "1.2.0",
        "encode": encode,
        "decode": decode,
        "escape": escape,
        "unescape": decode
      };
      if (typeof define == "function" && typeof define.amd == "object" && define.amd) {
        define(function() {
          return he;
        });
      } else if (freeExports && !freeExports.nodeType) {
        if (freeModule) {
          freeModule.exports = he;
        } else {
          for (var key in he) {
            has2(he, key) && (freeExports[key] = he[key]);
          }
        }
      } else {
        root.he = he;
      }
    })(exports);
  }
});

// node_modules/node-html-parser/dist/nodes/node.js
var require_node = __commonJS({
  "node_modules/node-html-parser/dist/nodes/node.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var he_1 = require_he();
    var Node = (
      /** @class */
      (function() {
        function Node2(parentNode, range) {
          if (parentNode === void 0) {
            parentNode = null;
          }
          this.parentNode = parentNode;
          this.childNodes = [];
          Object.defineProperty(this, "range", {
            enumerable: false,
            writable: true,
            configurable: true,
            value: range !== null && range !== void 0 ? range : [-1, -1]
          });
        }
        Node2.prototype.remove = function() {
          var _this = this;
          if (this.parentNode) {
            var children = this.parentNode.childNodes;
            this.parentNode.childNodes = children.filter(function(child) {
              return _this !== child;
            });
            this.parentNode = null;
          }
          return this;
        };
        Object.defineProperty(Node2.prototype, "innerText", {
          get: function() {
            return this.rawText;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(Node2.prototype, "textContent", {
          get: function() {
            return (0, he_1.decode)(this.rawText);
          },
          set: function(val) {
            this.rawText = (0, he_1.encode)(val);
          },
          enumerable: false,
          configurable: true
        });
        return Node2;
      })()
    );
    exports.default = Node;
  }
});

// node_modules/node-html-parser/dist/nodes/type.js
var require_type = __commonJS({
  "node_modules/node-html-parser/dist/nodes/type.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var NodeType;
    (function(NodeType2) {
      NodeType2[NodeType2["ELEMENT_NODE"] = 1] = "ELEMENT_NODE";
      NodeType2[NodeType2["TEXT_NODE"] = 3] = "TEXT_NODE";
      NodeType2[NodeType2["COMMENT_NODE"] = 8] = "COMMENT_NODE";
    })(NodeType || (NodeType = {}));
    exports.default = NodeType;
  }
});

// node_modules/node-html-parser/dist/nodes/comment.js
var require_comment = __commonJS({
  "node_modules/node-html-parser/dist/nodes/comment.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var node_1 = __importDefault(require_node());
    var type_1 = __importDefault(require_type());
    var CommentNode = (
      /** @class */
      (function(_super) {
        __extends(CommentNode2, _super);
        function CommentNode2(rawText, parentNode, range, rawTagName) {
          if (parentNode === void 0) {
            parentNode = null;
          }
          if (rawTagName === void 0) {
            rawTagName = "!--";
          }
          var _this = _super.call(this, parentNode, range) || this;
          _this.rawText = rawText;
          _this.rawTagName = rawTagName;
          _this.nodeType = type_1.default.COMMENT_NODE;
          return _this;
        }
        CommentNode2.prototype.clone = function() {
          return new CommentNode2(this.rawText, null, void 0, this.rawTagName);
        };
        Object.defineProperty(CommentNode2.prototype, "text", {
          /**
           * Get unescaped text value of current node and its children.
           * @return {string} text content
           */
          get: function() {
            return this.rawText;
          },
          enumerable: false,
          configurable: true
        });
        CommentNode2.prototype.toString = function() {
          return "<!--".concat(this.rawText, "-->");
        };
        return CommentNode2;
      })(node_1.default)
    );
    exports.default = CommentNode;
  }
});

// node_modules/domelementtype/lib/index.js
var require_lib = __commonJS({
  "node_modules/domelementtype/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Doctype = exports.CDATA = exports.Tag = exports.Style = exports.Script = exports.Comment = exports.Directive = exports.Text = exports.Root = exports.isTag = exports.ElementType = void 0;
    var ElementType;
    (function(ElementType2) {
      ElementType2["Root"] = "root";
      ElementType2["Text"] = "text";
      ElementType2["Directive"] = "directive";
      ElementType2["Comment"] = "comment";
      ElementType2["Script"] = "script";
      ElementType2["Style"] = "style";
      ElementType2["Tag"] = "tag";
      ElementType2["CDATA"] = "cdata";
      ElementType2["Doctype"] = "doctype";
    })(ElementType = exports.ElementType || (exports.ElementType = {}));
    function isTag(elem) {
      return elem.type === ElementType.Tag || elem.type === ElementType.Script || elem.type === ElementType.Style;
    }
    exports.isTag = isTag;
    exports.Root = ElementType.Root;
    exports.Text = ElementType.Text;
    exports.Directive = ElementType.Directive;
    exports.Comment = ElementType.Comment;
    exports.Script = ElementType.Script;
    exports.Style = ElementType.Style;
    exports.Tag = ElementType.Tag;
    exports.CDATA = ElementType.CDATA;
    exports.Doctype = ElementType.Doctype;
  }
});

// node_modules/domhandler/lib/node.js
var require_node2 = __commonJS({
  "node_modules/domhandler/lib/node.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.cloneNode = exports.hasChildren = exports.isDocument = exports.isDirective = exports.isComment = exports.isText = exports.isCDATA = exports.isTag = exports.Element = exports.Document = exports.CDATA = exports.NodeWithChildren = exports.ProcessingInstruction = exports.Comment = exports.Text = exports.DataNode = exports.Node = void 0;
    var domelementtype_1 = require_lib();
    var Node = (
      /** @class */
      (function() {
        function Node2() {
          this.parent = null;
          this.prev = null;
          this.next = null;
          this.startIndex = null;
          this.endIndex = null;
        }
        Object.defineProperty(Node2.prototype, "parentNode", {
          // Read-write aliases for properties
          /**
           * Same as {@link parent}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.parent;
          },
          set: function(parent) {
            this.parent = parent;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(Node2.prototype, "previousSibling", {
          /**
           * Same as {@link prev}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.prev;
          },
          set: function(prev) {
            this.prev = prev;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(Node2.prototype, "nextSibling", {
          /**
           * Same as {@link next}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.next;
          },
          set: function(next) {
            this.next = next;
          },
          enumerable: false,
          configurable: true
        });
        Node2.prototype.cloneNode = function(recursive) {
          if (recursive === void 0) {
            recursive = false;
          }
          return cloneNode(this, recursive);
        };
        return Node2;
      })()
    );
    exports.Node = Node;
    var DataNode = (
      /** @class */
      (function(_super) {
        __extends(DataNode2, _super);
        function DataNode2(data) {
          var _this = _super.call(this) || this;
          _this.data = data;
          return _this;
        }
        Object.defineProperty(DataNode2.prototype, "nodeValue", {
          /**
           * Same as {@link data}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.data;
          },
          set: function(data) {
            this.data = data;
          },
          enumerable: false,
          configurable: true
        });
        return DataNode2;
      })(Node)
    );
    exports.DataNode = DataNode;
    var Text = (
      /** @class */
      (function(_super) {
        __extends(Text2, _super);
        function Text2() {
          var _this = _super !== null && _super.apply(this, arguments) || this;
          _this.type = domelementtype_1.ElementType.Text;
          return _this;
        }
        Object.defineProperty(Text2.prototype, "nodeType", {
          get: function() {
            return 3;
          },
          enumerable: false,
          configurable: true
        });
        return Text2;
      })(DataNode)
    );
    exports.Text = Text;
    var Comment = (
      /** @class */
      (function(_super) {
        __extends(Comment2, _super);
        function Comment2() {
          var _this = _super !== null && _super.apply(this, arguments) || this;
          _this.type = domelementtype_1.ElementType.Comment;
          return _this;
        }
        Object.defineProperty(Comment2.prototype, "nodeType", {
          get: function() {
            return 8;
          },
          enumerable: false,
          configurable: true
        });
        return Comment2;
      })(DataNode)
    );
    exports.Comment = Comment;
    var ProcessingInstruction = (
      /** @class */
      (function(_super) {
        __extends(ProcessingInstruction2, _super);
        function ProcessingInstruction2(name, data) {
          var _this = _super.call(this, data) || this;
          _this.name = name;
          _this.type = domelementtype_1.ElementType.Directive;
          return _this;
        }
        Object.defineProperty(ProcessingInstruction2.prototype, "nodeType", {
          get: function() {
            return 1;
          },
          enumerable: false,
          configurable: true
        });
        return ProcessingInstruction2;
      })(DataNode)
    );
    exports.ProcessingInstruction = ProcessingInstruction;
    var NodeWithChildren = (
      /** @class */
      (function(_super) {
        __extends(NodeWithChildren2, _super);
        function NodeWithChildren2(children) {
          var _this = _super.call(this) || this;
          _this.children = children;
          return _this;
        }
        Object.defineProperty(NodeWithChildren2.prototype, "firstChild", {
          // Aliases
          /** First child of the node. */
          get: function() {
            var _a;
            return (_a = this.children[0]) !== null && _a !== void 0 ? _a : null;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(NodeWithChildren2.prototype, "lastChild", {
          /** Last child of the node. */
          get: function() {
            return this.children.length > 0 ? this.children[this.children.length - 1] : null;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(NodeWithChildren2.prototype, "childNodes", {
          /**
           * Same as {@link children}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.children;
          },
          set: function(children) {
            this.children = children;
          },
          enumerable: false,
          configurable: true
        });
        return NodeWithChildren2;
      })(Node)
    );
    exports.NodeWithChildren = NodeWithChildren;
    var CDATA = (
      /** @class */
      (function(_super) {
        __extends(CDATA2, _super);
        function CDATA2() {
          var _this = _super !== null && _super.apply(this, arguments) || this;
          _this.type = domelementtype_1.ElementType.CDATA;
          return _this;
        }
        Object.defineProperty(CDATA2.prototype, "nodeType", {
          get: function() {
            return 4;
          },
          enumerable: false,
          configurable: true
        });
        return CDATA2;
      })(NodeWithChildren)
    );
    exports.CDATA = CDATA;
    var Document = (
      /** @class */
      (function(_super) {
        __extends(Document2, _super);
        function Document2() {
          var _this = _super !== null && _super.apply(this, arguments) || this;
          _this.type = domelementtype_1.ElementType.Root;
          return _this;
        }
        Object.defineProperty(Document2.prototype, "nodeType", {
          get: function() {
            return 9;
          },
          enumerable: false,
          configurable: true
        });
        return Document2;
      })(NodeWithChildren)
    );
    exports.Document = Document;
    var Element = (
      /** @class */
      (function(_super) {
        __extends(Element2, _super);
        function Element2(name, attribs, children, type) {
          if (children === void 0) {
            children = [];
          }
          if (type === void 0) {
            type = name === "script" ? domelementtype_1.ElementType.Script : name === "style" ? domelementtype_1.ElementType.Style : domelementtype_1.ElementType.Tag;
          }
          var _this = _super.call(this, children) || this;
          _this.name = name;
          _this.attribs = attribs;
          _this.type = type;
          return _this;
        }
        Object.defineProperty(Element2.prototype, "nodeType", {
          get: function() {
            return 1;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(Element2.prototype, "tagName", {
          // DOM Level 1 aliases
          /**
           * Same as {@link name}.
           * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
           */
          get: function() {
            return this.name;
          },
          set: function(name) {
            this.name = name;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(Element2.prototype, "attributes", {
          get: function() {
            var _this = this;
            return Object.keys(this.attribs).map(function(name) {
              var _a, _b;
              return {
                name,
                value: _this.attribs[name],
                namespace: (_a = _this["x-attribsNamespace"]) === null || _a === void 0 ? void 0 : _a[name],
                prefix: (_b = _this["x-attribsPrefix"]) === null || _b === void 0 ? void 0 : _b[name]
              };
            });
          },
          enumerable: false,
          configurable: true
        });
        return Element2;
      })(NodeWithChildren)
    );
    exports.Element = Element;
    function isTag(node) {
      return (0, domelementtype_1.isTag)(node);
    }
    exports.isTag = isTag;
    function isCDATA(node) {
      return node.type === domelementtype_1.ElementType.CDATA;
    }
    exports.isCDATA = isCDATA;
    function isText(node) {
      return node.type === domelementtype_1.ElementType.Text;
    }
    exports.isText = isText;
    function isComment(node) {
      return node.type === domelementtype_1.ElementType.Comment;
    }
    exports.isComment = isComment;
    function isDirective(node) {
      return node.type === domelementtype_1.ElementType.Directive;
    }
    exports.isDirective = isDirective;
    function isDocument(node) {
      return node.type === domelementtype_1.ElementType.Root;
    }
    exports.isDocument = isDocument;
    function hasChildren(node) {
      return Object.prototype.hasOwnProperty.call(node, "children");
    }
    exports.hasChildren = hasChildren;
    function cloneNode(node, recursive) {
      if (recursive === void 0) {
        recursive = false;
      }
      var result;
      if (isText(node)) {
        result = new Text(node.data);
      } else if (isComment(node)) {
        result = new Comment(node.data);
      } else if (isTag(node)) {
        var children = recursive ? cloneChildren(node.children) : [];
        var clone_1 = new Element(node.name, __assign({}, node.attribs), children);
        children.forEach(function(child) {
          return child.parent = clone_1;
        });
        if (node.namespace != null) {
          clone_1.namespace = node.namespace;
        }
        if (node["x-attribsNamespace"]) {
          clone_1["x-attribsNamespace"] = __assign({}, node["x-attribsNamespace"]);
        }
        if (node["x-attribsPrefix"]) {
          clone_1["x-attribsPrefix"] = __assign({}, node["x-attribsPrefix"]);
        }
        result = clone_1;
      } else if (isCDATA(node)) {
        var children = recursive ? cloneChildren(node.children) : [];
        var clone_2 = new CDATA(children);
        children.forEach(function(child) {
          return child.parent = clone_2;
        });
        result = clone_2;
      } else if (isDocument(node)) {
        var children = recursive ? cloneChildren(node.children) : [];
        var clone_3 = new Document(children);
        children.forEach(function(child) {
          return child.parent = clone_3;
        });
        if (node["x-mode"]) {
          clone_3["x-mode"] = node["x-mode"];
        }
        result = clone_3;
      } else if (isDirective(node)) {
        var instruction = new ProcessingInstruction(node.name, node.data);
        if (node["x-name"] != null) {
          instruction["x-name"] = node["x-name"];
          instruction["x-publicId"] = node["x-publicId"];
          instruction["x-systemId"] = node["x-systemId"];
        }
        result = instruction;
      } else {
        throw new Error("Not implemented yet: ".concat(node.type));
      }
      result.startIndex = node.startIndex;
      result.endIndex = node.endIndex;
      if (node.sourceCodeLocation != null) {
        result.sourceCodeLocation = node.sourceCodeLocation;
      }
      return result;
    }
    exports.cloneNode = cloneNode;
    function cloneChildren(childs) {
      var children = childs.map(function(child) {
        return cloneNode(child, true);
      });
      for (var i = 1; i < children.length; i++) {
        children[i].prev = children[i - 1];
        children[i - 1].next = children[i];
      }
      return children;
    }
  }
});

// node_modules/domhandler/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/domhandler/lib/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m2, exports2) {
      for (var p in m2) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m2, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DomHandler = void 0;
    var domelementtype_1 = require_lib();
    var node_js_1 = require_node2();
    __exportStar(require_node2(), exports);
    var defaultOpts = {
      withStartIndices: false,
      withEndIndices: false,
      xmlMode: false
    };
    var DomHandler = (
      /** @class */
      (function() {
        function DomHandler2(callback, options, elementCB) {
          this.dom = [];
          this.root = new node_js_1.Document(this.dom);
          this.done = false;
          this.tagStack = [this.root];
          this.lastNode = null;
          this.parser = null;
          if (typeof options === "function") {
            elementCB = options;
            options = defaultOpts;
          }
          if (typeof callback === "object") {
            options = callback;
            callback = void 0;
          }
          this.callback = callback !== null && callback !== void 0 ? callback : null;
          this.options = options !== null && options !== void 0 ? options : defaultOpts;
          this.elementCB = elementCB !== null && elementCB !== void 0 ? elementCB : null;
        }
        DomHandler2.prototype.onparserinit = function(parser) {
          this.parser = parser;
        };
        DomHandler2.prototype.onreset = function() {
          this.dom = [];
          this.root = new node_js_1.Document(this.dom);
          this.done = false;
          this.tagStack = [this.root];
          this.lastNode = null;
          this.parser = null;
        };
        DomHandler2.prototype.onend = function() {
          if (this.done)
            return;
          this.done = true;
          this.parser = null;
          this.handleCallback(null);
        };
        DomHandler2.prototype.onerror = function(error) {
          this.handleCallback(error);
        };
        DomHandler2.prototype.onclosetag = function() {
          this.lastNode = null;
          var elem = this.tagStack.pop();
          if (this.options.withEndIndices) {
            elem.endIndex = this.parser.endIndex;
          }
          if (this.elementCB)
            this.elementCB(elem);
        };
        DomHandler2.prototype.onopentag = function(name, attribs) {
          var type = this.options.xmlMode ? domelementtype_1.ElementType.Tag : void 0;
          var element = new node_js_1.Element(name, attribs, void 0, type);
          this.addNode(element);
          this.tagStack.push(element);
        };
        DomHandler2.prototype.ontext = function(data) {
          var lastNode = this.lastNode;
          if (lastNode && lastNode.type === domelementtype_1.ElementType.Text) {
            lastNode.data += data;
            if (this.options.withEndIndices) {
              lastNode.endIndex = this.parser.endIndex;
            }
          } else {
            var node = new node_js_1.Text(data);
            this.addNode(node);
            this.lastNode = node;
          }
        };
        DomHandler2.prototype.oncomment = function(data) {
          if (this.lastNode && this.lastNode.type === domelementtype_1.ElementType.Comment) {
            this.lastNode.data += data;
            return;
          }
          var node = new node_js_1.Comment(data);
          this.addNode(node);
          this.lastNode = node;
        };
        DomHandler2.prototype.oncommentend = function() {
          this.lastNode = null;
        };
        DomHandler2.prototype.oncdatastart = function() {
          var text = new node_js_1.Text("");
          var node = new node_js_1.CDATA([text]);
          this.addNode(node);
          text.parent = node;
          this.lastNode = text;
        };
        DomHandler2.prototype.oncdataend = function() {
          this.lastNode = null;
        };
        DomHandler2.prototype.onprocessinginstruction = function(name, data) {
          var node = new node_js_1.ProcessingInstruction(name, data);
          this.addNode(node);
        };
        DomHandler2.prototype.handleCallback = function(error) {
          if (typeof this.callback === "function") {
            this.callback(error, this.dom);
          } else if (error) {
            throw error;
          }
        };
        DomHandler2.prototype.addNode = function(node) {
          var parent = this.tagStack[this.tagStack.length - 1];
          var previousSibling = parent.children[parent.children.length - 1];
          if (this.options.withStartIndices) {
            node.startIndex = this.parser.startIndex;
          }
          if (this.options.withEndIndices) {
            node.endIndex = this.parser.endIndex;
          }
          parent.children.push(node);
          if (previousSibling) {
            node.prev = previousSibling;
            previousSibling.next = node;
          }
          node.parent = parent;
          this.lastNode = null;
        };
        return DomHandler2;
      })()
    );
    exports.DomHandler = DomHandler;
    exports.default = DomHandler;
  }
});

// node_modules/entities/lib/generated/decode-data-html.js
var require_decode_data_html = __commonJS({
  "node_modules/entities/lib/generated/decode-data-html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = new Uint16Array(
      // prettier-ignore
      '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map(function(c) {
        return c.charCodeAt(0);
      })
    );
  }
});

// node_modules/entities/lib/generated/decode-data-xml.js
var require_decode_data_xml = __commonJS({
  "node_modules/entities/lib/generated/decode-data-xml.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = new Uint16Array(
      // prettier-ignore
      "\u0200aglq	\x1B\u026D\0\0p;\u4026os;\u4027t;\u403Et;\u403Cuot;\u4022".split("").map(function(c) {
        return c.charCodeAt(0);
      })
    );
  }
});

// node_modules/entities/lib/decode_codepoint.js
var require_decode_codepoint = __commonJS({
  "node_modules/entities/lib/decode_codepoint.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.replaceCodePoint = exports.fromCodePoint = void 0;
    var decodeMap = /* @__PURE__ */ new Map([
      [0, 65533],
      // C1 Unicode control character reference replacements
      [128, 8364],
      [130, 8218],
      [131, 402],
      [132, 8222],
      [133, 8230],
      [134, 8224],
      [135, 8225],
      [136, 710],
      [137, 8240],
      [138, 352],
      [139, 8249],
      [140, 338],
      [142, 381],
      [145, 8216],
      [146, 8217],
      [147, 8220],
      [148, 8221],
      [149, 8226],
      [150, 8211],
      [151, 8212],
      [152, 732],
      [153, 8482],
      [154, 353],
      [155, 8250],
      [156, 339],
      [158, 382],
      [159, 376]
    ]);
    exports.fromCodePoint = // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, node/no-unsupported-features/es-builtins
    (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
      var output = "";
      if (codePoint > 65535) {
        codePoint -= 65536;
        output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
        codePoint = 56320 | codePoint & 1023;
      }
      output += String.fromCharCode(codePoint);
      return output;
    };
    function replaceCodePoint(codePoint) {
      var _a2;
      if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
        return 65533;
      }
      return (_a2 = decodeMap.get(codePoint)) !== null && _a2 !== void 0 ? _a2 : codePoint;
    }
    exports.replaceCodePoint = replaceCodePoint;
    function decodeCodePoint(codePoint) {
      return (0, exports.fromCodePoint)(replaceCodePoint(codePoint));
    }
    exports.default = decodeCodePoint;
  }
});

// node_modules/entities/lib/decode.js
var require_decode = __commonJS({
  "node_modules/entities/lib/decode.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.decodeXML = exports.decodeHTMLStrict = exports.decodeHTMLAttribute = exports.decodeHTML = exports.determineBranch = exports.EntityDecoder = exports.DecodingMode = exports.BinTrieFlags = exports.fromCodePoint = exports.replaceCodePoint = exports.decodeCodePoint = exports.xmlDecodeTree = exports.htmlDecodeTree = void 0;
    var decode_data_html_js_1 = __importDefault(require_decode_data_html());
    exports.htmlDecodeTree = decode_data_html_js_1.default;
    var decode_data_xml_js_1 = __importDefault(require_decode_data_xml());
    exports.xmlDecodeTree = decode_data_xml_js_1.default;
    var decode_codepoint_js_1 = __importStar(require_decode_codepoint());
    exports.decodeCodePoint = decode_codepoint_js_1.default;
    var decode_codepoint_js_2 = require_decode_codepoint();
    Object.defineProperty(exports, "replaceCodePoint", { enumerable: true, get: function() {
      return decode_codepoint_js_2.replaceCodePoint;
    } });
    Object.defineProperty(exports, "fromCodePoint", { enumerable: true, get: function() {
      return decode_codepoint_js_2.fromCodePoint;
    } });
    var CharCodes;
    (function(CharCodes2) {
      CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
      CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
      CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
      CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
      CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
      CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
      CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
      CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
      CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
      CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
      CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
      CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
    })(CharCodes || (CharCodes = {}));
    var TO_LOWER_BIT = 32;
    var BinTrieFlags;
    (function(BinTrieFlags2) {
      BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
      BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
      BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
    })(BinTrieFlags = exports.BinTrieFlags || (exports.BinTrieFlags = {}));
    function isNumber(code) {
      return code >= CharCodes.ZERO && code <= CharCodes.NINE;
    }
    function isHexadecimalCharacter(code) {
      return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_F || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_F;
    }
    function isAsciiAlphaNumeric(code) {
      return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_Z || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_Z || isNumber(code);
    }
    function isEntityInAttributeInvalidEnd(code) {
      return code === CharCodes.EQUALS || isAsciiAlphaNumeric(code);
    }
    var EntityDecoderState;
    (function(EntityDecoderState2) {
      EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
      EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
      EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
      EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
      EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
    })(EntityDecoderState || (EntityDecoderState = {}));
    var DecodingMode;
    (function(DecodingMode2) {
      DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
      DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
      DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
    })(DecodingMode = exports.DecodingMode || (exports.DecodingMode = {}));
    var EntityDecoder = (
      /** @class */
      (function() {
        function EntityDecoder2(decodeTree, emitCodePoint, errors) {
          this.decodeTree = decodeTree;
          this.emitCodePoint = emitCodePoint;
          this.errors = errors;
          this.state = EntityDecoderState.EntityStart;
          this.consumed = 1;
          this.result = 0;
          this.treeIndex = 0;
          this.excess = 1;
          this.decodeMode = DecodingMode.Strict;
        }
        EntityDecoder2.prototype.startEntity = function(decodeMode) {
          this.decodeMode = decodeMode;
          this.state = EntityDecoderState.EntityStart;
          this.result = 0;
          this.treeIndex = 0;
          this.excess = 1;
          this.consumed = 1;
        };
        EntityDecoder2.prototype.write = function(str, offset) {
          switch (this.state) {
            case EntityDecoderState.EntityStart: {
              if (str.charCodeAt(offset) === CharCodes.NUM) {
                this.state = EntityDecoderState.NumericStart;
                this.consumed += 1;
                return this.stateNumericStart(str, offset + 1);
              }
              this.state = EntityDecoderState.NamedEntity;
              return this.stateNamedEntity(str, offset);
            }
            case EntityDecoderState.NumericStart: {
              return this.stateNumericStart(str, offset);
            }
            case EntityDecoderState.NumericDecimal: {
              return this.stateNumericDecimal(str, offset);
            }
            case EntityDecoderState.NumericHex: {
              return this.stateNumericHex(str, offset);
            }
            case EntityDecoderState.NamedEntity: {
              return this.stateNamedEntity(str, offset);
            }
          }
        };
        EntityDecoder2.prototype.stateNumericStart = function(str, offset) {
          if (offset >= str.length) {
            return -1;
          }
          if ((str.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
            this.state = EntityDecoderState.NumericHex;
            this.consumed += 1;
            return this.stateNumericHex(str, offset + 1);
          }
          this.state = EntityDecoderState.NumericDecimal;
          return this.stateNumericDecimal(str, offset);
        };
        EntityDecoder2.prototype.addToNumericResult = function(str, start, end, base) {
          if (start !== end) {
            var digitCount = end - start;
            this.result = this.result * Math.pow(base, digitCount) + parseInt(str.substr(start, digitCount), base);
            this.consumed += digitCount;
          }
        };
        EntityDecoder2.prototype.stateNumericHex = function(str, offset) {
          var startIdx = offset;
          while (offset < str.length) {
            var char = str.charCodeAt(offset);
            if (isNumber(char) || isHexadecimalCharacter(char)) {
              offset += 1;
            } else {
              this.addToNumericResult(str, startIdx, offset, 16);
              return this.emitNumericEntity(char, 3);
            }
          }
          this.addToNumericResult(str, startIdx, offset, 16);
          return -1;
        };
        EntityDecoder2.prototype.stateNumericDecimal = function(str, offset) {
          var startIdx = offset;
          while (offset < str.length) {
            var char = str.charCodeAt(offset);
            if (isNumber(char)) {
              offset += 1;
            } else {
              this.addToNumericResult(str, startIdx, offset, 10);
              return this.emitNumericEntity(char, 2);
            }
          }
          this.addToNumericResult(str, startIdx, offset, 10);
          return -1;
        };
        EntityDecoder2.prototype.emitNumericEntity = function(lastCp, expectedLength) {
          var _a;
          if (this.consumed <= expectedLength) {
            (_a = this.errors) === null || _a === void 0 ? void 0 : _a.absenceOfDigitsInNumericCharacterReference(this.consumed);
            return 0;
          }
          if (lastCp === CharCodes.SEMI) {
            this.consumed += 1;
          } else if (this.decodeMode === DecodingMode.Strict) {
            return 0;
          }
          this.emitCodePoint((0, decode_codepoint_js_1.replaceCodePoint)(this.result), this.consumed);
          if (this.errors) {
            if (lastCp !== CharCodes.SEMI) {
              this.errors.missingSemicolonAfterCharacterReference();
            }
            this.errors.validateNumericCharacterReference(this.result);
          }
          return this.consumed;
        };
        EntityDecoder2.prototype.stateNamedEntity = function(str, offset) {
          var decodeTree = this.decodeTree;
          var current = decodeTree[this.treeIndex];
          var valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
          for (; offset < str.length; offset++, this.excess++) {
            var char = str.charCodeAt(offset);
            this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
            if (this.treeIndex < 0) {
              return this.result === 0 || // If we are parsing an attribute
              this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
              (valueLength === 0 || // And there should be no invalid characters.
              isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
            }
            current = decodeTree[this.treeIndex];
            valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
            if (valueLength !== 0) {
              if (char === CharCodes.SEMI) {
                return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
              }
              if (this.decodeMode !== DecodingMode.Strict) {
                this.result = this.treeIndex;
                this.consumed += this.excess;
                this.excess = 0;
              }
            }
          }
          return -1;
        };
        EntityDecoder2.prototype.emitNotTerminatedNamedEntity = function() {
          var _a;
          var _b = this, result = _b.result, decodeTree = _b.decodeTree;
          var valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
          this.emitNamedEntityData(result, valueLength, this.consumed);
          (_a = this.errors) === null || _a === void 0 ? void 0 : _a.missingSemicolonAfterCharacterReference();
          return this.consumed;
        };
        EntityDecoder2.prototype.emitNamedEntityData = function(result, valueLength, consumed) {
          var decodeTree = this.decodeTree;
          this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
          if (valueLength === 3) {
            this.emitCodePoint(decodeTree[result + 2], consumed);
          }
          return consumed;
        };
        EntityDecoder2.prototype.end = function() {
          var _a;
          switch (this.state) {
            case EntityDecoderState.NamedEntity: {
              return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            }
            // Otherwise, emit a numeric entity if we have one.
            case EntityDecoderState.NumericDecimal: {
              return this.emitNumericEntity(0, 2);
            }
            case EntityDecoderState.NumericHex: {
              return this.emitNumericEntity(0, 3);
            }
            case EntityDecoderState.NumericStart: {
              (_a = this.errors) === null || _a === void 0 ? void 0 : _a.absenceOfDigitsInNumericCharacterReference(this.consumed);
              return 0;
            }
            case EntityDecoderState.EntityStart: {
              return 0;
            }
          }
        };
        return EntityDecoder2;
      })()
    );
    exports.EntityDecoder = EntityDecoder;
    function getDecoder(decodeTree) {
      var ret = "";
      var decoder = new EntityDecoder(decodeTree, function(str) {
        return ret += (0, decode_codepoint_js_1.fromCodePoint)(str);
      });
      return function decodeWithTrie(str, decodeMode) {
        var lastIndex = 0;
        var offset = 0;
        while ((offset = str.indexOf("&", offset)) >= 0) {
          ret += str.slice(lastIndex, offset);
          decoder.startEntity(decodeMode);
          var len = decoder.write(
            str,
            // Skip the "&"
            offset + 1
          );
          if (len < 0) {
            lastIndex = offset + decoder.end();
            break;
          }
          lastIndex = offset + len;
          offset = len === 0 ? lastIndex + 1 : lastIndex;
        }
        var result = ret + str.slice(lastIndex);
        ret = "";
        return result;
      };
    }
    function determineBranch(decodeTree, current, nodeIdx, char) {
      var branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
      var jumpOffset = current & BinTrieFlags.JUMP_TABLE;
      if (branchCount === 0) {
        return jumpOffset !== 0 && char === jumpOffset ? nodeIdx : -1;
      }
      if (jumpOffset) {
        var value = char - jumpOffset;
        return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIdx + value] - 1;
      }
      var lo = nodeIdx;
      var hi = lo + branchCount - 1;
      while (lo <= hi) {
        var mid = lo + hi >>> 1;
        var midVal = decodeTree[mid];
        if (midVal < char) {
          lo = mid + 1;
        } else if (midVal > char) {
          hi = mid - 1;
        } else {
          return decodeTree[mid + branchCount];
        }
      }
      return -1;
    }
    exports.determineBranch = determineBranch;
    var htmlDecoder = getDecoder(decode_data_html_js_1.default);
    var xmlDecoder = getDecoder(decode_data_xml_js_1.default);
    function decodeHTML(str, mode) {
      if (mode === void 0) {
        mode = DecodingMode.Legacy;
      }
      return htmlDecoder(str, mode);
    }
    exports.decodeHTML = decodeHTML;
    function decodeHTMLAttribute(str) {
      return htmlDecoder(str, DecodingMode.Attribute);
    }
    exports.decodeHTMLAttribute = decodeHTMLAttribute;
    function decodeHTMLStrict(str) {
      return htmlDecoder(str, DecodingMode.Strict);
    }
    exports.decodeHTMLStrict = decodeHTMLStrict;
    function decodeXML(str) {
      return xmlDecoder(str, DecodingMode.Strict);
    }
    exports.decodeXML = decodeXML;
  }
});

// node_modules/entities/lib/generated/encode-html.js
var require_encode_html = __commonJS({
  "node_modules/entities/lib/generated/encode-html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function restoreDiff(arr) {
      for (var i = 1; i < arr.length; i++) {
        arr[i][0] += arr[i - 1][0] + 1;
      }
      return arr;
    }
    exports.default = new Map(/* @__PURE__ */ restoreDiff([[9, "&Tab;"], [0, "&NewLine;"], [22, "&excl;"], [0, "&quot;"], [0, "&num;"], [0, "&dollar;"], [0, "&percnt;"], [0, "&amp;"], [0, "&apos;"], [0, "&lpar;"], [0, "&rpar;"], [0, "&ast;"], [0, "&plus;"], [0, "&comma;"], [1, "&period;"], [0, "&sol;"], [10, "&colon;"], [0, "&semi;"], [0, { v: "&lt;", n: 8402, o: "&nvlt;" }], [0, { v: "&equals;", n: 8421, o: "&bne;" }], [0, { v: "&gt;", n: 8402, o: "&nvgt;" }], [0, "&quest;"], [0, "&commat;"], [26, "&lbrack;"], [0, "&bsol;"], [0, "&rbrack;"], [0, "&Hat;"], [0, "&lowbar;"], [0, "&DiacriticalGrave;"], [5, { n: 106, o: "&fjlig;" }], [20, "&lbrace;"], [0, "&verbar;"], [0, "&rbrace;"], [34, "&nbsp;"], [0, "&iexcl;"], [0, "&cent;"], [0, "&pound;"], [0, "&curren;"], [0, "&yen;"], [0, "&brvbar;"], [0, "&sect;"], [0, "&die;"], [0, "&copy;"], [0, "&ordf;"], [0, "&laquo;"], [0, "&not;"], [0, "&shy;"], [0, "&circledR;"], [0, "&macr;"], [0, "&deg;"], [0, "&PlusMinus;"], [0, "&sup2;"], [0, "&sup3;"], [0, "&acute;"], [0, "&micro;"], [0, "&para;"], [0, "&centerdot;"], [0, "&cedil;"], [0, "&sup1;"], [0, "&ordm;"], [0, "&raquo;"], [0, "&frac14;"], [0, "&frac12;"], [0, "&frac34;"], [0, "&iquest;"], [0, "&Agrave;"], [0, "&Aacute;"], [0, "&Acirc;"], [0, "&Atilde;"], [0, "&Auml;"], [0, "&angst;"], [0, "&AElig;"], [0, "&Ccedil;"], [0, "&Egrave;"], [0, "&Eacute;"], [0, "&Ecirc;"], [0, "&Euml;"], [0, "&Igrave;"], [0, "&Iacute;"], [0, "&Icirc;"], [0, "&Iuml;"], [0, "&ETH;"], [0, "&Ntilde;"], [0, "&Ograve;"], [0, "&Oacute;"], [0, "&Ocirc;"], [0, "&Otilde;"], [0, "&Ouml;"], [0, "&times;"], [0, "&Oslash;"], [0, "&Ugrave;"], [0, "&Uacute;"], [0, "&Ucirc;"], [0, "&Uuml;"], [0, "&Yacute;"], [0, "&THORN;"], [0, "&szlig;"], [0, "&agrave;"], [0, "&aacute;"], [0, "&acirc;"], [0, "&atilde;"], [0, "&auml;"], [0, "&aring;"], [0, "&aelig;"], [0, "&ccedil;"], [0, "&egrave;"], [0, "&eacute;"], [0, "&ecirc;"], [0, "&euml;"], [0, "&igrave;"], [0, "&iacute;"], [0, "&icirc;"], [0, "&iuml;"], [0, "&eth;"], [0, "&ntilde;"], [0, "&ograve;"], [0, "&oacute;"], [0, "&ocirc;"], [0, "&otilde;"], [0, "&ouml;"], [0, "&div;"], [0, "&oslash;"], [0, "&ugrave;"], [0, "&uacute;"], [0, "&ucirc;"], [0, "&uuml;"], [0, "&yacute;"], [0, "&thorn;"], [0, "&yuml;"], [0, "&Amacr;"], [0, "&amacr;"], [0, "&Abreve;"], [0, "&abreve;"], [0, "&Aogon;"], [0, "&aogon;"], [0, "&Cacute;"], [0, "&cacute;"], [0, "&Ccirc;"], [0, "&ccirc;"], [0, "&Cdot;"], [0, "&cdot;"], [0, "&Ccaron;"], [0, "&ccaron;"], [0, "&Dcaron;"], [0, "&dcaron;"], [0, "&Dstrok;"], [0, "&dstrok;"], [0, "&Emacr;"], [0, "&emacr;"], [2, "&Edot;"], [0, "&edot;"], [0, "&Eogon;"], [0, "&eogon;"], [0, "&Ecaron;"], [0, "&ecaron;"], [0, "&Gcirc;"], [0, "&gcirc;"], [0, "&Gbreve;"], [0, "&gbreve;"], [0, "&Gdot;"], [0, "&gdot;"], [0, "&Gcedil;"], [1, "&Hcirc;"], [0, "&hcirc;"], [0, "&Hstrok;"], [0, "&hstrok;"], [0, "&Itilde;"], [0, "&itilde;"], [0, "&Imacr;"], [0, "&imacr;"], [2, "&Iogon;"], [0, "&iogon;"], [0, "&Idot;"], [0, "&imath;"], [0, "&IJlig;"], [0, "&ijlig;"], [0, "&Jcirc;"], [0, "&jcirc;"], [0, "&Kcedil;"], [0, "&kcedil;"], [0, "&kgreen;"], [0, "&Lacute;"], [0, "&lacute;"], [0, "&Lcedil;"], [0, "&lcedil;"], [0, "&Lcaron;"], [0, "&lcaron;"], [0, "&Lmidot;"], [0, "&lmidot;"], [0, "&Lstrok;"], [0, "&lstrok;"], [0, "&Nacute;"], [0, "&nacute;"], [0, "&Ncedil;"], [0, "&ncedil;"], [0, "&Ncaron;"], [0, "&ncaron;"], [0, "&napos;"], [0, "&ENG;"], [0, "&eng;"], [0, "&Omacr;"], [0, "&omacr;"], [2, "&Odblac;"], [0, "&odblac;"], [0, "&OElig;"], [0, "&oelig;"], [0, "&Racute;"], [0, "&racute;"], [0, "&Rcedil;"], [0, "&rcedil;"], [0, "&Rcaron;"], [0, "&rcaron;"], [0, "&Sacute;"], [0, "&sacute;"], [0, "&Scirc;"], [0, "&scirc;"], [0, "&Scedil;"], [0, "&scedil;"], [0, "&Scaron;"], [0, "&scaron;"], [0, "&Tcedil;"], [0, "&tcedil;"], [0, "&Tcaron;"], [0, "&tcaron;"], [0, "&Tstrok;"], [0, "&tstrok;"], [0, "&Utilde;"], [0, "&utilde;"], [0, "&Umacr;"], [0, "&umacr;"], [0, "&Ubreve;"], [0, "&ubreve;"], [0, "&Uring;"], [0, "&uring;"], [0, "&Udblac;"], [0, "&udblac;"], [0, "&Uogon;"], [0, "&uogon;"], [0, "&Wcirc;"], [0, "&wcirc;"], [0, "&Ycirc;"], [0, "&ycirc;"], [0, "&Yuml;"], [0, "&Zacute;"], [0, "&zacute;"], [0, "&Zdot;"], [0, "&zdot;"], [0, "&Zcaron;"], [0, "&zcaron;"], [19, "&fnof;"], [34, "&imped;"], [63, "&gacute;"], [65, "&jmath;"], [142, "&circ;"], [0, "&caron;"], [16, "&breve;"], [0, "&DiacriticalDot;"], [0, "&ring;"], [0, "&ogon;"], [0, "&DiacriticalTilde;"], [0, "&dblac;"], [51, "&DownBreve;"], [127, "&Alpha;"], [0, "&Beta;"], [0, "&Gamma;"], [0, "&Delta;"], [0, "&Epsilon;"], [0, "&Zeta;"], [0, "&Eta;"], [0, "&Theta;"], [0, "&Iota;"], [0, "&Kappa;"], [0, "&Lambda;"], [0, "&Mu;"], [0, "&Nu;"], [0, "&Xi;"], [0, "&Omicron;"], [0, "&Pi;"], [0, "&Rho;"], [1, "&Sigma;"], [0, "&Tau;"], [0, "&Upsilon;"], [0, "&Phi;"], [0, "&Chi;"], [0, "&Psi;"], [0, "&ohm;"], [7, "&alpha;"], [0, "&beta;"], [0, "&gamma;"], [0, "&delta;"], [0, "&epsi;"], [0, "&zeta;"], [0, "&eta;"], [0, "&theta;"], [0, "&iota;"], [0, "&kappa;"], [0, "&lambda;"], [0, "&mu;"], [0, "&nu;"], [0, "&xi;"], [0, "&omicron;"], [0, "&pi;"], [0, "&rho;"], [0, "&sigmaf;"], [0, "&sigma;"], [0, "&tau;"], [0, "&upsi;"], [0, "&phi;"], [0, "&chi;"], [0, "&psi;"], [0, "&omega;"], [7, "&thetasym;"], [0, "&Upsi;"], [2, "&phiv;"], [0, "&piv;"], [5, "&Gammad;"], [0, "&digamma;"], [18, "&kappav;"], [0, "&rhov;"], [3, "&epsiv;"], [0, "&backepsilon;"], [10, "&IOcy;"], [0, "&DJcy;"], [0, "&GJcy;"], [0, "&Jukcy;"], [0, "&DScy;"], [0, "&Iukcy;"], [0, "&YIcy;"], [0, "&Jsercy;"], [0, "&LJcy;"], [0, "&NJcy;"], [0, "&TSHcy;"], [0, "&KJcy;"], [1, "&Ubrcy;"], [0, "&DZcy;"], [0, "&Acy;"], [0, "&Bcy;"], [0, "&Vcy;"], [0, "&Gcy;"], [0, "&Dcy;"], [0, "&IEcy;"], [0, "&ZHcy;"], [0, "&Zcy;"], [0, "&Icy;"], [0, "&Jcy;"], [0, "&Kcy;"], [0, "&Lcy;"], [0, "&Mcy;"], [0, "&Ncy;"], [0, "&Ocy;"], [0, "&Pcy;"], [0, "&Rcy;"], [0, "&Scy;"], [0, "&Tcy;"], [0, "&Ucy;"], [0, "&Fcy;"], [0, "&KHcy;"], [0, "&TScy;"], [0, "&CHcy;"], [0, "&SHcy;"], [0, "&SHCHcy;"], [0, "&HARDcy;"], [0, "&Ycy;"], [0, "&SOFTcy;"], [0, "&Ecy;"], [0, "&YUcy;"], [0, "&YAcy;"], [0, "&acy;"], [0, "&bcy;"], [0, "&vcy;"], [0, "&gcy;"], [0, "&dcy;"], [0, "&iecy;"], [0, "&zhcy;"], [0, "&zcy;"], [0, "&icy;"], [0, "&jcy;"], [0, "&kcy;"], [0, "&lcy;"], [0, "&mcy;"], [0, "&ncy;"], [0, "&ocy;"], [0, "&pcy;"], [0, "&rcy;"], [0, "&scy;"], [0, "&tcy;"], [0, "&ucy;"], [0, "&fcy;"], [0, "&khcy;"], [0, "&tscy;"], [0, "&chcy;"], [0, "&shcy;"], [0, "&shchcy;"], [0, "&hardcy;"], [0, "&ycy;"], [0, "&softcy;"], [0, "&ecy;"], [0, "&yucy;"], [0, "&yacy;"], [1, "&iocy;"], [0, "&djcy;"], [0, "&gjcy;"], [0, "&jukcy;"], [0, "&dscy;"], [0, "&iukcy;"], [0, "&yicy;"], [0, "&jsercy;"], [0, "&ljcy;"], [0, "&njcy;"], [0, "&tshcy;"], [0, "&kjcy;"], [1, "&ubrcy;"], [0, "&dzcy;"], [7074, "&ensp;"], [0, "&emsp;"], [0, "&emsp13;"], [0, "&emsp14;"], [1, "&numsp;"], [0, "&puncsp;"], [0, "&ThinSpace;"], [0, "&hairsp;"], [0, "&NegativeMediumSpace;"], [0, "&zwnj;"], [0, "&zwj;"], [0, "&lrm;"], [0, "&rlm;"], [0, "&dash;"], [2, "&ndash;"], [0, "&mdash;"], [0, "&horbar;"], [0, "&Verbar;"], [1, "&lsquo;"], [0, "&CloseCurlyQuote;"], [0, "&lsquor;"], [1, "&ldquo;"], [0, "&CloseCurlyDoubleQuote;"], [0, "&bdquo;"], [1, "&dagger;"], [0, "&Dagger;"], [0, "&bull;"], [2, "&nldr;"], [0, "&hellip;"], [9, "&permil;"], [0, "&pertenk;"], [0, "&prime;"], [0, "&Prime;"], [0, "&tprime;"], [0, "&backprime;"], [3, "&lsaquo;"], [0, "&rsaquo;"], [3, "&oline;"], [2, "&caret;"], [1, "&hybull;"], [0, "&frasl;"], [10, "&bsemi;"], [7, "&qprime;"], [7, { v: "&MediumSpace;", n: 8202, o: "&ThickSpace;" }], [0, "&NoBreak;"], [0, "&af;"], [0, "&InvisibleTimes;"], [0, "&ic;"], [72, "&euro;"], [46, "&tdot;"], [0, "&DotDot;"], [37, "&complexes;"], [2, "&incare;"], [4, "&gscr;"], [0, "&hamilt;"], [0, "&Hfr;"], [0, "&Hopf;"], [0, "&planckh;"], [0, "&hbar;"], [0, "&imagline;"], [0, "&Ifr;"], [0, "&lagran;"], [0, "&ell;"], [1, "&naturals;"], [0, "&numero;"], [0, "&copysr;"], [0, "&weierp;"], [0, "&Popf;"], [0, "&Qopf;"], [0, "&realine;"], [0, "&real;"], [0, "&reals;"], [0, "&rx;"], [3, "&trade;"], [1, "&integers;"], [2, "&mho;"], [0, "&zeetrf;"], [0, "&iiota;"], [2, "&bernou;"], [0, "&Cayleys;"], [1, "&escr;"], [0, "&Escr;"], [0, "&Fouriertrf;"], [1, "&Mellintrf;"], [0, "&order;"], [0, "&alefsym;"], [0, "&beth;"], [0, "&gimel;"], [0, "&daleth;"], [12, "&CapitalDifferentialD;"], [0, "&dd;"], [0, "&ee;"], [0, "&ii;"], [10, "&frac13;"], [0, "&frac23;"], [0, "&frac15;"], [0, "&frac25;"], [0, "&frac35;"], [0, "&frac45;"], [0, "&frac16;"], [0, "&frac56;"], [0, "&frac18;"], [0, "&frac38;"], [0, "&frac58;"], [0, "&frac78;"], [49, "&larr;"], [0, "&ShortUpArrow;"], [0, "&rarr;"], [0, "&darr;"], [0, "&harr;"], [0, "&updownarrow;"], [0, "&nwarr;"], [0, "&nearr;"], [0, "&LowerRightArrow;"], [0, "&LowerLeftArrow;"], [0, "&nlarr;"], [0, "&nrarr;"], [1, { v: "&rarrw;", n: 824, o: "&nrarrw;" }], [0, "&Larr;"], [0, "&Uarr;"], [0, "&Rarr;"], [0, "&Darr;"], [0, "&larrtl;"], [0, "&rarrtl;"], [0, "&LeftTeeArrow;"], [0, "&mapstoup;"], [0, "&map;"], [0, "&DownTeeArrow;"], [1, "&hookleftarrow;"], [0, "&hookrightarrow;"], [0, "&larrlp;"], [0, "&looparrowright;"], [0, "&harrw;"], [0, "&nharr;"], [1, "&lsh;"], [0, "&rsh;"], [0, "&ldsh;"], [0, "&rdsh;"], [1, "&crarr;"], [0, "&cularr;"], [0, "&curarr;"], [2, "&circlearrowleft;"], [0, "&circlearrowright;"], [0, "&leftharpoonup;"], [0, "&DownLeftVector;"], [0, "&RightUpVector;"], [0, "&LeftUpVector;"], [0, "&rharu;"], [0, "&DownRightVector;"], [0, "&dharr;"], [0, "&dharl;"], [0, "&RightArrowLeftArrow;"], [0, "&udarr;"], [0, "&LeftArrowRightArrow;"], [0, "&leftleftarrows;"], [0, "&upuparrows;"], [0, "&rightrightarrows;"], [0, "&ddarr;"], [0, "&leftrightharpoons;"], [0, "&Equilibrium;"], [0, "&nlArr;"], [0, "&nhArr;"], [0, "&nrArr;"], [0, "&DoubleLeftArrow;"], [0, "&DoubleUpArrow;"], [0, "&DoubleRightArrow;"], [0, "&dArr;"], [0, "&DoubleLeftRightArrow;"], [0, "&DoubleUpDownArrow;"], [0, "&nwArr;"], [0, "&neArr;"], [0, "&seArr;"], [0, "&swArr;"], [0, "&lAarr;"], [0, "&rAarr;"], [1, "&zigrarr;"], [6, "&larrb;"], [0, "&rarrb;"], [15, "&DownArrowUpArrow;"], [7, "&loarr;"], [0, "&roarr;"], [0, "&hoarr;"], [0, "&forall;"], [0, "&comp;"], [0, { v: "&part;", n: 824, o: "&npart;" }], [0, "&exist;"], [0, "&nexist;"], [0, "&empty;"], [1, "&Del;"], [0, "&Element;"], [0, "&NotElement;"], [1, "&ni;"], [0, "&notni;"], [2, "&prod;"], [0, "&coprod;"], [0, "&sum;"], [0, "&minus;"], [0, "&MinusPlus;"], [0, "&dotplus;"], [1, "&Backslash;"], [0, "&lowast;"], [0, "&compfn;"], [1, "&radic;"], [2, "&prop;"], [0, "&infin;"], [0, "&angrt;"], [0, { v: "&ang;", n: 8402, o: "&nang;" }], [0, "&angmsd;"], [0, "&angsph;"], [0, "&mid;"], [0, "&nmid;"], [0, "&DoubleVerticalBar;"], [0, "&NotDoubleVerticalBar;"], [0, "&and;"], [0, "&or;"], [0, { v: "&cap;", n: 65024, o: "&caps;" }], [0, { v: "&cup;", n: 65024, o: "&cups;" }], [0, "&int;"], [0, "&Int;"], [0, "&iiint;"], [0, "&conint;"], [0, "&Conint;"], [0, "&Cconint;"], [0, "&cwint;"], [0, "&ClockwiseContourIntegral;"], [0, "&awconint;"], [0, "&there4;"], [0, "&becaus;"], [0, "&ratio;"], [0, "&Colon;"], [0, "&dotminus;"], [1, "&mDDot;"], [0, "&homtht;"], [0, { v: "&sim;", n: 8402, o: "&nvsim;" }], [0, { v: "&backsim;", n: 817, o: "&race;" }], [0, { v: "&ac;", n: 819, o: "&acE;" }], [0, "&acd;"], [0, "&VerticalTilde;"], [0, "&NotTilde;"], [0, { v: "&eqsim;", n: 824, o: "&nesim;" }], [0, "&sime;"], [0, "&NotTildeEqual;"], [0, "&cong;"], [0, "&simne;"], [0, "&ncong;"], [0, "&ap;"], [0, "&nap;"], [0, "&ape;"], [0, { v: "&apid;", n: 824, o: "&napid;" }], [0, "&backcong;"], [0, { v: "&asympeq;", n: 8402, o: "&nvap;" }], [0, { v: "&bump;", n: 824, o: "&nbump;" }], [0, { v: "&bumpe;", n: 824, o: "&nbumpe;" }], [0, { v: "&doteq;", n: 824, o: "&nedot;" }], [0, "&doteqdot;"], [0, "&efDot;"], [0, "&erDot;"], [0, "&Assign;"], [0, "&ecolon;"], [0, "&ecir;"], [0, "&circeq;"], [1, "&wedgeq;"], [0, "&veeeq;"], [1, "&triangleq;"], [2, "&equest;"], [0, "&ne;"], [0, { v: "&Congruent;", n: 8421, o: "&bnequiv;" }], [0, "&nequiv;"], [1, { v: "&le;", n: 8402, o: "&nvle;" }], [0, { v: "&ge;", n: 8402, o: "&nvge;" }], [0, { v: "&lE;", n: 824, o: "&nlE;" }], [0, { v: "&gE;", n: 824, o: "&ngE;" }], [0, { v: "&lnE;", n: 65024, o: "&lvertneqq;" }], [0, { v: "&gnE;", n: 65024, o: "&gvertneqq;" }], [0, { v: "&ll;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nLtv;"], [7577, "&nLt;"]])) }], [0, { v: "&gg;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nGtv;"], [7577, "&nGt;"]])) }], [0, "&between;"], [0, "&NotCupCap;"], [0, "&nless;"], [0, "&ngt;"], [0, "&nle;"], [0, "&nge;"], [0, "&lesssim;"], [0, "&GreaterTilde;"], [0, "&nlsim;"], [0, "&ngsim;"], [0, "&LessGreater;"], [0, "&gl;"], [0, "&NotLessGreater;"], [0, "&NotGreaterLess;"], [0, "&pr;"], [0, "&sc;"], [0, "&prcue;"], [0, "&sccue;"], [0, "&PrecedesTilde;"], [0, { v: "&scsim;", n: 824, o: "&NotSucceedsTilde;" }], [0, "&NotPrecedes;"], [0, "&NotSucceeds;"], [0, { v: "&sub;", n: 8402, o: "&NotSubset;" }], [0, { v: "&sup;", n: 8402, o: "&NotSuperset;" }], [0, "&nsub;"], [0, "&nsup;"], [0, "&sube;"], [0, "&supe;"], [0, "&NotSubsetEqual;"], [0, "&NotSupersetEqual;"], [0, { v: "&subne;", n: 65024, o: "&varsubsetneq;" }], [0, { v: "&supne;", n: 65024, o: "&varsupsetneq;" }], [1, "&cupdot;"], [0, "&UnionPlus;"], [0, { v: "&sqsub;", n: 824, o: "&NotSquareSubset;" }], [0, { v: "&sqsup;", n: 824, o: "&NotSquareSuperset;" }], [0, "&sqsube;"], [0, "&sqsupe;"], [0, { v: "&sqcap;", n: 65024, o: "&sqcaps;" }], [0, { v: "&sqcup;", n: 65024, o: "&sqcups;" }], [0, "&CirclePlus;"], [0, "&CircleMinus;"], [0, "&CircleTimes;"], [0, "&osol;"], [0, "&CircleDot;"], [0, "&circledcirc;"], [0, "&circledast;"], [1, "&circleddash;"], [0, "&boxplus;"], [0, "&boxminus;"], [0, "&boxtimes;"], [0, "&dotsquare;"], [0, "&RightTee;"], [0, "&dashv;"], [0, "&DownTee;"], [0, "&bot;"], [1, "&models;"], [0, "&DoubleRightTee;"], [0, "&Vdash;"], [0, "&Vvdash;"], [0, "&VDash;"], [0, "&nvdash;"], [0, "&nvDash;"], [0, "&nVdash;"], [0, "&nVDash;"], [0, "&prurel;"], [1, "&LeftTriangle;"], [0, "&RightTriangle;"], [0, { v: "&LeftTriangleEqual;", n: 8402, o: "&nvltrie;" }], [0, { v: "&RightTriangleEqual;", n: 8402, o: "&nvrtrie;" }], [0, "&origof;"], [0, "&imof;"], [0, "&multimap;"], [0, "&hercon;"], [0, "&intcal;"], [0, "&veebar;"], [1, "&barvee;"], [0, "&angrtvb;"], [0, "&lrtri;"], [0, "&bigwedge;"], [0, "&bigvee;"], [0, "&bigcap;"], [0, "&bigcup;"], [0, "&diam;"], [0, "&sdot;"], [0, "&sstarf;"], [0, "&divideontimes;"], [0, "&bowtie;"], [0, "&ltimes;"], [0, "&rtimes;"], [0, "&leftthreetimes;"], [0, "&rightthreetimes;"], [0, "&backsimeq;"], [0, "&curlyvee;"], [0, "&curlywedge;"], [0, "&Sub;"], [0, "&Sup;"], [0, "&Cap;"], [0, "&Cup;"], [0, "&fork;"], [0, "&epar;"], [0, "&lessdot;"], [0, "&gtdot;"], [0, { v: "&Ll;", n: 824, o: "&nLl;" }], [0, { v: "&Gg;", n: 824, o: "&nGg;" }], [0, { v: "&leg;", n: 65024, o: "&lesg;" }], [0, { v: "&gel;", n: 65024, o: "&gesl;" }], [2, "&cuepr;"], [0, "&cuesc;"], [0, "&NotPrecedesSlantEqual;"], [0, "&NotSucceedsSlantEqual;"], [0, "&NotSquareSubsetEqual;"], [0, "&NotSquareSupersetEqual;"], [2, "&lnsim;"], [0, "&gnsim;"], [0, "&precnsim;"], [0, "&scnsim;"], [0, "&nltri;"], [0, "&NotRightTriangle;"], [0, "&nltrie;"], [0, "&NotRightTriangleEqual;"], [0, "&vellip;"], [0, "&ctdot;"], [0, "&utdot;"], [0, "&dtdot;"], [0, "&disin;"], [0, "&isinsv;"], [0, "&isins;"], [0, { v: "&isindot;", n: 824, o: "&notindot;" }], [0, "&notinvc;"], [0, "&notinvb;"], [1, { v: "&isinE;", n: 824, o: "&notinE;" }], [0, "&nisd;"], [0, "&xnis;"], [0, "&nis;"], [0, "&notnivc;"], [0, "&notnivb;"], [6, "&barwed;"], [0, "&Barwed;"], [1, "&lceil;"], [0, "&rceil;"], [0, "&LeftFloor;"], [0, "&rfloor;"], [0, "&drcrop;"], [0, "&dlcrop;"], [0, "&urcrop;"], [0, "&ulcrop;"], [0, "&bnot;"], [1, "&profline;"], [0, "&profsurf;"], [1, "&telrec;"], [0, "&target;"], [5, "&ulcorn;"], [0, "&urcorn;"], [0, "&dlcorn;"], [0, "&drcorn;"], [2, "&frown;"], [0, "&smile;"], [9, "&cylcty;"], [0, "&profalar;"], [7, "&topbot;"], [6, "&ovbar;"], [1, "&solbar;"], [60, "&angzarr;"], [51, "&lmoustache;"], [0, "&rmoustache;"], [2, "&OverBracket;"], [0, "&bbrk;"], [0, "&bbrktbrk;"], [37, "&OverParenthesis;"], [0, "&UnderParenthesis;"], [0, "&OverBrace;"], [0, "&UnderBrace;"], [2, "&trpezium;"], [4, "&elinters;"], [59, "&blank;"], [164, "&circledS;"], [55, "&boxh;"], [1, "&boxv;"], [9, "&boxdr;"], [3, "&boxdl;"], [3, "&boxur;"], [3, "&boxul;"], [3, "&boxvr;"], [7, "&boxvl;"], [7, "&boxhd;"], [7, "&boxhu;"], [7, "&boxvh;"], [19, "&boxH;"], [0, "&boxV;"], [0, "&boxdR;"], [0, "&boxDr;"], [0, "&boxDR;"], [0, "&boxdL;"], [0, "&boxDl;"], [0, "&boxDL;"], [0, "&boxuR;"], [0, "&boxUr;"], [0, "&boxUR;"], [0, "&boxuL;"], [0, "&boxUl;"], [0, "&boxUL;"], [0, "&boxvR;"], [0, "&boxVr;"], [0, "&boxVR;"], [0, "&boxvL;"], [0, "&boxVl;"], [0, "&boxVL;"], [0, "&boxHd;"], [0, "&boxhD;"], [0, "&boxHD;"], [0, "&boxHu;"], [0, "&boxhU;"], [0, "&boxHU;"], [0, "&boxvH;"], [0, "&boxVh;"], [0, "&boxVH;"], [19, "&uhblk;"], [3, "&lhblk;"], [3, "&block;"], [8, "&blk14;"], [0, "&blk12;"], [0, "&blk34;"], [13, "&square;"], [8, "&blacksquare;"], [0, "&EmptyVerySmallSquare;"], [1, "&rect;"], [0, "&marker;"], [2, "&fltns;"], [1, "&bigtriangleup;"], [0, "&blacktriangle;"], [0, "&triangle;"], [2, "&blacktriangleright;"], [0, "&rtri;"], [3, "&bigtriangledown;"], [0, "&blacktriangledown;"], [0, "&dtri;"], [2, "&blacktriangleleft;"], [0, "&ltri;"], [6, "&loz;"], [0, "&cir;"], [32, "&tridot;"], [2, "&bigcirc;"], [8, "&ultri;"], [0, "&urtri;"], [0, "&lltri;"], [0, "&EmptySmallSquare;"], [0, "&FilledSmallSquare;"], [8, "&bigstar;"], [0, "&star;"], [7, "&phone;"], [49, "&female;"], [1, "&male;"], [29, "&spades;"], [2, "&clubs;"], [1, "&hearts;"], [0, "&diamondsuit;"], [3, "&sung;"], [2, "&flat;"], [0, "&natural;"], [0, "&sharp;"], [163, "&check;"], [3, "&cross;"], [8, "&malt;"], [21, "&sext;"], [33, "&VerticalSeparator;"], [25, "&lbbrk;"], [0, "&rbbrk;"], [84, "&bsolhsub;"], [0, "&suphsol;"], [28, "&LeftDoubleBracket;"], [0, "&RightDoubleBracket;"], [0, "&lang;"], [0, "&rang;"], [0, "&Lang;"], [0, "&Rang;"], [0, "&loang;"], [0, "&roang;"], [7, "&longleftarrow;"], [0, "&longrightarrow;"], [0, "&longleftrightarrow;"], [0, "&DoubleLongLeftArrow;"], [0, "&DoubleLongRightArrow;"], [0, "&DoubleLongLeftRightArrow;"], [1, "&longmapsto;"], [2, "&dzigrarr;"], [258, "&nvlArr;"], [0, "&nvrArr;"], [0, "&nvHarr;"], [0, "&Map;"], [6, "&lbarr;"], [0, "&bkarow;"], [0, "&lBarr;"], [0, "&dbkarow;"], [0, "&drbkarow;"], [0, "&DDotrahd;"], [0, "&UpArrowBar;"], [0, "&DownArrowBar;"], [2, "&Rarrtl;"], [2, "&latail;"], [0, "&ratail;"], [0, "&lAtail;"], [0, "&rAtail;"], [0, "&larrfs;"], [0, "&rarrfs;"], [0, "&larrbfs;"], [0, "&rarrbfs;"], [2, "&nwarhk;"], [0, "&nearhk;"], [0, "&hksearow;"], [0, "&hkswarow;"], [0, "&nwnear;"], [0, "&nesear;"], [0, "&seswar;"], [0, "&swnwar;"], [8, { v: "&rarrc;", n: 824, o: "&nrarrc;" }], [1, "&cudarrr;"], [0, "&ldca;"], [0, "&rdca;"], [0, "&cudarrl;"], [0, "&larrpl;"], [2, "&curarrm;"], [0, "&cularrp;"], [7, "&rarrpl;"], [2, "&harrcir;"], [0, "&Uarrocir;"], [0, "&lurdshar;"], [0, "&ldrushar;"], [2, "&LeftRightVector;"], [0, "&RightUpDownVector;"], [0, "&DownLeftRightVector;"], [0, "&LeftUpDownVector;"], [0, "&LeftVectorBar;"], [0, "&RightVectorBar;"], [0, "&RightUpVectorBar;"], [0, "&RightDownVectorBar;"], [0, "&DownLeftVectorBar;"], [0, "&DownRightVectorBar;"], [0, "&LeftUpVectorBar;"], [0, "&LeftDownVectorBar;"], [0, "&LeftTeeVector;"], [0, "&RightTeeVector;"], [0, "&RightUpTeeVector;"], [0, "&RightDownTeeVector;"], [0, "&DownLeftTeeVector;"], [0, "&DownRightTeeVector;"], [0, "&LeftUpTeeVector;"], [0, "&LeftDownTeeVector;"], [0, "&lHar;"], [0, "&uHar;"], [0, "&rHar;"], [0, "&dHar;"], [0, "&luruhar;"], [0, "&ldrdhar;"], [0, "&ruluhar;"], [0, "&rdldhar;"], [0, "&lharul;"], [0, "&llhard;"], [0, "&rharul;"], [0, "&lrhard;"], [0, "&udhar;"], [0, "&duhar;"], [0, "&RoundImplies;"], [0, "&erarr;"], [0, "&simrarr;"], [0, "&larrsim;"], [0, "&rarrsim;"], [0, "&rarrap;"], [0, "&ltlarr;"], [1, "&gtrarr;"], [0, "&subrarr;"], [1, "&suplarr;"], [0, "&lfisht;"], [0, "&rfisht;"], [0, "&ufisht;"], [0, "&dfisht;"], [5, "&lopar;"], [0, "&ropar;"], [4, "&lbrke;"], [0, "&rbrke;"], [0, "&lbrkslu;"], [0, "&rbrksld;"], [0, "&lbrksld;"], [0, "&rbrkslu;"], [0, "&langd;"], [0, "&rangd;"], [0, "&lparlt;"], [0, "&rpargt;"], [0, "&gtlPar;"], [0, "&ltrPar;"], [3, "&vzigzag;"], [1, "&vangrt;"], [0, "&angrtvbd;"], [6, "&ange;"], [0, "&range;"], [0, "&dwangle;"], [0, "&uwangle;"], [0, "&angmsdaa;"], [0, "&angmsdab;"], [0, "&angmsdac;"], [0, "&angmsdad;"], [0, "&angmsdae;"], [0, "&angmsdaf;"], [0, "&angmsdag;"], [0, "&angmsdah;"], [0, "&bemptyv;"], [0, "&demptyv;"], [0, "&cemptyv;"], [0, "&raemptyv;"], [0, "&laemptyv;"], [0, "&ohbar;"], [0, "&omid;"], [0, "&opar;"], [1, "&operp;"], [1, "&olcross;"], [0, "&odsold;"], [1, "&olcir;"], [0, "&ofcir;"], [0, "&olt;"], [0, "&ogt;"], [0, "&cirscir;"], [0, "&cirE;"], [0, "&solb;"], [0, "&bsolb;"], [3, "&boxbox;"], [3, "&trisb;"], [0, "&rtriltri;"], [0, { v: "&LeftTriangleBar;", n: 824, o: "&NotLeftTriangleBar;" }], [0, { v: "&RightTriangleBar;", n: 824, o: "&NotRightTriangleBar;" }], [11, "&iinfin;"], [0, "&infintie;"], [0, "&nvinfin;"], [4, "&eparsl;"], [0, "&smeparsl;"], [0, "&eqvparsl;"], [5, "&blacklozenge;"], [8, "&RuleDelayed;"], [1, "&dsol;"], [9, "&bigodot;"], [0, "&bigoplus;"], [0, "&bigotimes;"], [1, "&biguplus;"], [1, "&bigsqcup;"], [5, "&iiiint;"], [0, "&fpartint;"], [2, "&cirfnint;"], [0, "&awint;"], [0, "&rppolint;"], [0, "&scpolint;"], [0, "&npolint;"], [0, "&pointint;"], [0, "&quatint;"], [0, "&intlarhk;"], [10, "&pluscir;"], [0, "&plusacir;"], [0, "&simplus;"], [0, "&plusdu;"], [0, "&plussim;"], [0, "&plustwo;"], [1, "&mcomma;"], [0, "&minusdu;"], [2, "&loplus;"], [0, "&roplus;"], [0, "&Cross;"], [0, "&timesd;"], [0, "&timesbar;"], [1, "&smashp;"], [0, "&lotimes;"], [0, "&rotimes;"], [0, "&otimesas;"], [0, "&Otimes;"], [0, "&odiv;"], [0, "&triplus;"], [0, "&triminus;"], [0, "&tritime;"], [0, "&intprod;"], [2, "&amalg;"], [0, "&capdot;"], [1, "&ncup;"], [0, "&ncap;"], [0, "&capand;"], [0, "&cupor;"], [0, "&cupcap;"], [0, "&capcup;"], [0, "&cupbrcap;"], [0, "&capbrcup;"], [0, "&cupcup;"], [0, "&capcap;"], [0, "&ccups;"], [0, "&ccaps;"], [2, "&ccupssm;"], [2, "&And;"], [0, "&Or;"], [0, "&andand;"], [0, "&oror;"], [0, "&orslope;"], [0, "&andslope;"], [1, "&andv;"], [0, "&orv;"], [0, "&andd;"], [0, "&ord;"], [1, "&wedbar;"], [6, "&sdote;"], [3, "&simdot;"], [2, { v: "&congdot;", n: 824, o: "&ncongdot;" }], [0, "&easter;"], [0, "&apacir;"], [0, { v: "&apE;", n: 824, o: "&napE;" }], [0, "&eplus;"], [0, "&pluse;"], [0, "&Esim;"], [0, "&Colone;"], [0, "&Equal;"], [1, "&ddotseq;"], [0, "&equivDD;"], [0, "&ltcir;"], [0, "&gtcir;"], [0, "&ltquest;"], [0, "&gtquest;"], [0, { v: "&leqslant;", n: 824, o: "&nleqslant;" }], [0, { v: "&geqslant;", n: 824, o: "&ngeqslant;" }], [0, "&lesdot;"], [0, "&gesdot;"], [0, "&lesdoto;"], [0, "&gesdoto;"], [0, "&lesdotor;"], [0, "&gesdotol;"], [0, "&lap;"], [0, "&gap;"], [0, "&lne;"], [0, "&gne;"], [0, "&lnap;"], [0, "&gnap;"], [0, "&lEg;"], [0, "&gEl;"], [0, "&lsime;"], [0, "&gsime;"], [0, "&lsimg;"], [0, "&gsiml;"], [0, "&lgE;"], [0, "&glE;"], [0, "&lesges;"], [0, "&gesles;"], [0, "&els;"], [0, "&egs;"], [0, "&elsdot;"], [0, "&egsdot;"], [0, "&el;"], [0, "&eg;"], [2, "&siml;"], [0, "&simg;"], [0, "&simlE;"], [0, "&simgE;"], [0, { v: "&LessLess;", n: 824, o: "&NotNestedLessLess;" }], [0, { v: "&GreaterGreater;", n: 824, o: "&NotNestedGreaterGreater;" }], [1, "&glj;"], [0, "&gla;"], [0, "&ltcc;"], [0, "&gtcc;"], [0, "&lescc;"], [0, "&gescc;"], [0, "&smt;"], [0, "&lat;"], [0, { v: "&smte;", n: 65024, o: "&smtes;" }], [0, { v: "&late;", n: 65024, o: "&lates;" }], [0, "&bumpE;"], [0, { v: "&PrecedesEqual;", n: 824, o: "&NotPrecedesEqual;" }], [0, { v: "&sce;", n: 824, o: "&NotSucceedsEqual;" }], [2, "&prE;"], [0, "&scE;"], [0, "&precneqq;"], [0, "&scnE;"], [0, "&prap;"], [0, "&scap;"], [0, "&precnapprox;"], [0, "&scnap;"], [0, "&Pr;"], [0, "&Sc;"], [0, "&subdot;"], [0, "&supdot;"], [0, "&subplus;"], [0, "&supplus;"], [0, "&submult;"], [0, "&supmult;"], [0, "&subedot;"], [0, "&supedot;"], [0, { v: "&subE;", n: 824, o: "&nsubE;" }], [0, { v: "&supE;", n: 824, o: "&nsupE;" }], [0, "&subsim;"], [0, "&supsim;"], [2, { v: "&subnE;", n: 65024, o: "&varsubsetneqq;" }], [0, { v: "&supnE;", n: 65024, o: "&varsupsetneqq;" }], [2, "&csub;"], [0, "&csup;"], [0, "&csube;"], [0, "&csupe;"], [0, "&subsup;"], [0, "&supsub;"], [0, "&subsub;"], [0, "&supsup;"], [0, "&suphsub;"], [0, "&supdsub;"], [0, "&forkv;"], [0, "&topfork;"], [0, "&mlcp;"], [8, "&Dashv;"], [1, "&Vdashl;"], [0, "&Barv;"], [0, "&vBar;"], [0, "&vBarv;"], [1, "&Vbar;"], [0, "&Not;"], [0, "&bNot;"], [0, "&rnmid;"], [0, "&cirmid;"], [0, "&midcir;"], [0, "&topcir;"], [0, "&nhpar;"], [0, "&parsim;"], [9, { v: "&parsl;", n: 8421, o: "&nparsl;" }], [44343, { n: new Map(/* @__PURE__ */ restoreDiff([[56476, "&Ascr;"], [1, "&Cscr;"], [0, "&Dscr;"], [2, "&Gscr;"], [2, "&Jscr;"], [0, "&Kscr;"], [2, "&Nscr;"], [0, "&Oscr;"], [0, "&Pscr;"], [0, "&Qscr;"], [1, "&Sscr;"], [0, "&Tscr;"], [0, "&Uscr;"], [0, "&Vscr;"], [0, "&Wscr;"], [0, "&Xscr;"], [0, "&Yscr;"], [0, "&Zscr;"], [0, "&ascr;"], [0, "&bscr;"], [0, "&cscr;"], [0, "&dscr;"], [1, "&fscr;"], [1, "&hscr;"], [0, "&iscr;"], [0, "&jscr;"], [0, "&kscr;"], [0, "&lscr;"], [0, "&mscr;"], [0, "&nscr;"], [1, "&pscr;"], [0, "&qscr;"], [0, "&rscr;"], [0, "&sscr;"], [0, "&tscr;"], [0, "&uscr;"], [0, "&vscr;"], [0, "&wscr;"], [0, "&xscr;"], [0, "&yscr;"], [0, "&zscr;"], [52, "&Afr;"], [0, "&Bfr;"], [1, "&Dfr;"], [0, "&Efr;"], [0, "&Ffr;"], [0, "&Gfr;"], [2, "&Jfr;"], [0, "&Kfr;"], [0, "&Lfr;"], [0, "&Mfr;"], [0, "&Nfr;"], [0, "&Ofr;"], [0, "&Pfr;"], [0, "&Qfr;"], [1, "&Sfr;"], [0, "&Tfr;"], [0, "&Ufr;"], [0, "&Vfr;"], [0, "&Wfr;"], [0, "&Xfr;"], [0, "&Yfr;"], [1, "&afr;"], [0, "&bfr;"], [0, "&cfr;"], [0, "&dfr;"], [0, "&efr;"], [0, "&ffr;"], [0, "&gfr;"], [0, "&hfr;"], [0, "&ifr;"], [0, "&jfr;"], [0, "&kfr;"], [0, "&lfr;"], [0, "&mfr;"], [0, "&nfr;"], [0, "&ofr;"], [0, "&pfr;"], [0, "&qfr;"], [0, "&rfr;"], [0, "&sfr;"], [0, "&tfr;"], [0, "&ufr;"], [0, "&vfr;"], [0, "&wfr;"], [0, "&xfr;"], [0, "&yfr;"], [0, "&zfr;"], [0, "&Aopf;"], [0, "&Bopf;"], [1, "&Dopf;"], [0, "&Eopf;"], [0, "&Fopf;"], [0, "&Gopf;"], [1, "&Iopf;"], [0, "&Jopf;"], [0, "&Kopf;"], [0, "&Lopf;"], [0, "&Mopf;"], [1, "&Oopf;"], [3, "&Sopf;"], [0, "&Topf;"], [0, "&Uopf;"], [0, "&Vopf;"], [0, "&Wopf;"], [0, "&Xopf;"], [0, "&Yopf;"], [1, "&aopf;"], [0, "&bopf;"], [0, "&copf;"], [0, "&dopf;"], [0, "&eopf;"], [0, "&fopf;"], [0, "&gopf;"], [0, "&hopf;"], [0, "&iopf;"], [0, "&jopf;"], [0, "&kopf;"], [0, "&lopf;"], [0, "&mopf;"], [0, "&nopf;"], [0, "&oopf;"], [0, "&popf;"], [0, "&qopf;"], [0, "&ropf;"], [0, "&sopf;"], [0, "&topf;"], [0, "&uopf;"], [0, "&vopf;"], [0, "&wopf;"], [0, "&xopf;"], [0, "&yopf;"], [0, "&zopf;"]])) }], [8906, "&fflig;"], [0, "&filig;"], [0, "&fllig;"], [0, "&ffilig;"], [0, "&ffllig;"]]));
  }
});

// node_modules/entities/lib/escape.js
var require_escape = __commonJS({
  "node_modules/entities/lib/escape.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.escapeText = exports.escapeAttribute = exports.escapeUTF8 = exports.escape = exports.encodeXML = exports.getCodePoint = exports.xmlReplacer = void 0;
    exports.xmlReplacer = /["&'<>$\x80-\uFFFF]/g;
    var xmlCodeMap = /* @__PURE__ */ new Map([
      [34, "&quot;"],
      [38, "&amp;"],
      [39, "&apos;"],
      [60, "&lt;"],
      [62, "&gt;"]
    ]);
    exports.getCodePoint = // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    String.prototype.codePointAt != null ? function(str, index) {
      return str.codePointAt(index);
    } : (
      // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
      function(c, index) {
        return (c.charCodeAt(index) & 64512) === 55296 ? (c.charCodeAt(index) - 55296) * 1024 + c.charCodeAt(index + 1) - 56320 + 65536 : c.charCodeAt(index);
      }
    );
    function encodeXML(str) {
      var ret = "";
      var lastIdx = 0;
      var match;
      while ((match = exports.xmlReplacer.exec(str)) !== null) {
        var i = match.index;
        var char = str.charCodeAt(i);
        var next = xmlCodeMap.get(char);
        if (next !== void 0) {
          ret += str.substring(lastIdx, i) + next;
          lastIdx = i + 1;
        } else {
          ret += "".concat(str.substring(lastIdx, i), "&#x").concat((0, exports.getCodePoint)(str, i).toString(16), ";");
          lastIdx = exports.xmlReplacer.lastIndex += Number((char & 64512) === 55296);
        }
      }
      return ret + str.substr(lastIdx);
    }
    exports.encodeXML = encodeXML;
    exports.escape = encodeXML;
    function getEscaper(regex, map) {
      return function escape(data) {
        var match;
        var lastIdx = 0;
        var result = "";
        while (match = regex.exec(data)) {
          if (lastIdx !== match.index) {
            result += data.substring(lastIdx, match.index);
          }
          result += map.get(match[0].charCodeAt(0));
          lastIdx = match.index + 1;
        }
        return result + data.substring(lastIdx);
      };
    }
    exports.escapeUTF8 = getEscaper(/[&<>'"]/g, xmlCodeMap);
    exports.escapeAttribute = getEscaper(/["&\u00A0]/g, /* @__PURE__ */ new Map([
      [34, "&quot;"],
      [38, "&amp;"],
      [160, "&nbsp;"]
    ]));
    exports.escapeText = getEscaper(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([
      [38, "&amp;"],
      [60, "&lt;"],
      [62, "&gt;"],
      [160, "&nbsp;"]
    ]));
  }
});

// node_modules/entities/lib/encode.js
var require_encode = __commonJS({
  "node_modules/entities/lib/encode.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.encodeNonAsciiHTML = exports.encodeHTML = void 0;
    var encode_html_js_1 = __importDefault(require_encode_html());
    var escape_js_1 = require_escape();
    var htmlReplacer = /[\t\n!-,./:-@[-`\f{-}$\x80-\uFFFF]/g;
    function encodeHTML(data) {
      return encodeHTMLTrieRe(htmlReplacer, data);
    }
    exports.encodeHTML = encodeHTML;
    function encodeNonAsciiHTML(data) {
      return encodeHTMLTrieRe(escape_js_1.xmlReplacer, data);
    }
    exports.encodeNonAsciiHTML = encodeNonAsciiHTML;
    function encodeHTMLTrieRe(regExp, str) {
      var ret = "";
      var lastIdx = 0;
      var match;
      while ((match = regExp.exec(str)) !== null) {
        var i = match.index;
        ret += str.substring(lastIdx, i);
        var char = str.charCodeAt(i);
        var next = encode_html_js_1.default.get(char);
        if (typeof next === "object") {
          if (i + 1 < str.length) {
            var nextChar = str.charCodeAt(i + 1);
            var value = typeof next.n === "number" ? next.n === nextChar ? next.o : void 0 : next.n.get(nextChar);
            if (value !== void 0) {
              ret += value;
              lastIdx = regExp.lastIndex += 1;
              continue;
            }
          }
          next = next.v;
        }
        if (next !== void 0) {
          ret += next;
          lastIdx = i + 1;
        } else {
          var cp = (0, escape_js_1.getCodePoint)(str, i);
          ret += "&#x".concat(cp.toString(16), ";");
          lastIdx = regExp.lastIndex += Number(cp !== char);
        }
      }
      return ret + str.substr(lastIdx);
    }
  }
});

// node_modules/entities/lib/index.js
var require_lib3 = __commonJS({
  "node_modules/entities/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.decodeXMLStrict = exports.decodeHTML5Strict = exports.decodeHTML4Strict = exports.decodeHTML5 = exports.decodeHTML4 = exports.decodeHTMLAttribute = exports.decodeHTMLStrict = exports.decodeHTML = exports.decodeXML = exports.DecodingMode = exports.EntityDecoder = exports.encodeHTML5 = exports.encodeHTML4 = exports.encodeNonAsciiHTML = exports.encodeHTML = exports.escapeText = exports.escapeAttribute = exports.escapeUTF8 = exports.escape = exports.encodeXML = exports.encode = exports.decodeStrict = exports.decode = exports.EncodingMode = exports.EntityLevel = void 0;
    var decode_js_1 = require_decode();
    var encode_js_1 = require_encode();
    var escape_js_1 = require_escape();
    var EntityLevel;
    (function(EntityLevel2) {
      EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
      EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
    })(EntityLevel = exports.EntityLevel || (exports.EntityLevel = {}));
    var EncodingMode;
    (function(EncodingMode2) {
      EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
      EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
      EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
      EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
      EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
    })(EncodingMode = exports.EncodingMode || (exports.EncodingMode = {}));
    function decode(data, options) {
      if (options === void 0) {
        options = EntityLevel.XML;
      }
      var level = typeof options === "number" ? options : options.level;
      if (level === EntityLevel.HTML) {
        var mode = typeof options === "object" ? options.mode : void 0;
        return (0, decode_js_1.decodeHTML)(data, mode);
      }
      return (0, decode_js_1.decodeXML)(data);
    }
    exports.decode = decode;
    function decodeStrict(data, options) {
      var _a;
      if (options === void 0) {
        options = EntityLevel.XML;
      }
      var opts = typeof options === "number" ? { level: options } : options;
      (_a = opts.mode) !== null && _a !== void 0 ? _a : opts.mode = decode_js_1.DecodingMode.Strict;
      return decode(data, opts);
    }
    exports.decodeStrict = decodeStrict;
    function encode(data, options) {
      if (options === void 0) {
        options = EntityLevel.XML;
      }
      var opts = typeof options === "number" ? { level: options } : options;
      if (opts.mode === EncodingMode.UTF8)
        return (0, escape_js_1.escapeUTF8)(data);
      if (opts.mode === EncodingMode.Attribute)
        return (0, escape_js_1.escapeAttribute)(data);
      if (opts.mode === EncodingMode.Text)
        return (0, escape_js_1.escapeText)(data);
      if (opts.level === EntityLevel.HTML) {
        if (opts.mode === EncodingMode.ASCII) {
          return (0, encode_js_1.encodeNonAsciiHTML)(data);
        }
        return (0, encode_js_1.encodeHTML)(data);
      }
      return (0, escape_js_1.encodeXML)(data);
    }
    exports.encode = encode;
    var escape_js_2 = require_escape();
    Object.defineProperty(exports, "encodeXML", { enumerable: true, get: function() {
      return escape_js_2.encodeXML;
    } });
    Object.defineProperty(exports, "escape", { enumerable: true, get: function() {
      return escape_js_2.escape;
    } });
    Object.defineProperty(exports, "escapeUTF8", { enumerable: true, get: function() {
      return escape_js_2.escapeUTF8;
    } });
    Object.defineProperty(exports, "escapeAttribute", { enumerable: true, get: function() {
      return escape_js_2.escapeAttribute;
    } });
    Object.defineProperty(exports, "escapeText", { enumerable: true, get: function() {
      return escape_js_2.escapeText;
    } });
    var encode_js_2 = require_encode();
    Object.defineProperty(exports, "encodeHTML", { enumerable: true, get: function() {
      return encode_js_2.encodeHTML;
    } });
    Object.defineProperty(exports, "encodeNonAsciiHTML", { enumerable: true, get: function() {
      return encode_js_2.encodeNonAsciiHTML;
    } });
    Object.defineProperty(exports, "encodeHTML4", { enumerable: true, get: function() {
      return encode_js_2.encodeHTML;
    } });
    Object.defineProperty(exports, "encodeHTML5", { enumerable: true, get: function() {
      return encode_js_2.encodeHTML;
    } });
    var decode_js_2 = require_decode();
    Object.defineProperty(exports, "EntityDecoder", { enumerable: true, get: function() {
      return decode_js_2.EntityDecoder;
    } });
    Object.defineProperty(exports, "DecodingMode", { enumerable: true, get: function() {
      return decode_js_2.DecodingMode;
    } });
    Object.defineProperty(exports, "decodeXML", { enumerable: true, get: function() {
      return decode_js_2.decodeXML;
    } });
    Object.defineProperty(exports, "decodeHTML", { enumerable: true, get: function() {
      return decode_js_2.decodeHTML;
    } });
    Object.defineProperty(exports, "decodeHTMLStrict", { enumerable: true, get: function() {
      return decode_js_2.decodeHTMLStrict;
    } });
    Object.defineProperty(exports, "decodeHTMLAttribute", { enumerable: true, get: function() {
      return decode_js_2.decodeHTMLAttribute;
    } });
    Object.defineProperty(exports, "decodeHTML4", { enumerable: true, get: function() {
      return decode_js_2.decodeHTML;
    } });
    Object.defineProperty(exports, "decodeHTML5", { enumerable: true, get: function() {
      return decode_js_2.decodeHTML;
    } });
    Object.defineProperty(exports, "decodeHTML4Strict", { enumerable: true, get: function() {
      return decode_js_2.decodeHTMLStrict;
    } });
    Object.defineProperty(exports, "decodeHTML5Strict", { enumerable: true, get: function() {
      return decode_js_2.decodeHTMLStrict;
    } });
    Object.defineProperty(exports, "decodeXMLStrict", { enumerable: true, get: function() {
      return decode_js_2.decodeXML;
    } });
  }
});

// node_modules/dom-serializer/lib/foreignNames.js
var require_foreignNames = __commonJS({
  "node_modules/dom-serializer/lib/foreignNames.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.attributeNames = exports.elementNames = void 0;
    exports.elementNames = new Map([
      "altGlyph",
      "altGlyphDef",
      "altGlyphItem",
      "animateColor",
      "animateMotion",
      "animateTransform",
      "clipPath",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feDistantLight",
      "feDropShadow",
      "feFlood",
      "feFuncA",
      "feFuncB",
      "feFuncG",
      "feFuncR",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMergeNode",
      "feMorphology",
      "feOffset",
      "fePointLight",
      "feSpecularLighting",
      "feSpotLight",
      "feTile",
      "feTurbulence",
      "foreignObject",
      "glyphRef",
      "linearGradient",
      "radialGradient",
      "textPath"
    ].map(function(val) {
      return [val.toLowerCase(), val];
    }));
    exports.attributeNames = new Map([
      "definitionURL",
      "attributeName",
      "attributeType",
      "baseFrequency",
      "baseProfile",
      "calcMode",
      "clipPathUnits",
      "diffuseConstant",
      "edgeMode",
      "filterUnits",
      "glyphRef",
      "gradientTransform",
      "gradientUnits",
      "kernelMatrix",
      "kernelUnitLength",
      "keyPoints",
      "keySplines",
      "keyTimes",
      "lengthAdjust",
      "limitingConeAngle",
      "markerHeight",
      "markerUnits",
      "markerWidth",
      "maskContentUnits",
      "maskUnits",
      "numOctaves",
      "pathLength",
      "patternContentUnits",
      "patternTransform",
      "patternUnits",
      "pointsAtX",
      "pointsAtY",
      "pointsAtZ",
      "preserveAlpha",
      "preserveAspectRatio",
      "primitiveUnits",
      "refX",
      "refY",
      "repeatCount",
      "repeatDur",
      "requiredExtensions",
      "requiredFeatures",
      "specularConstant",
      "specularExponent",
      "spreadMethod",
      "startOffset",
      "stdDeviation",
      "stitchTiles",
      "surfaceScale",
      "systemLanguage",
      "tableValues",
      "targetX",
      "targetY",
      "textLength",
      "viewBox",
      "viewTarget",
      "xChannelSelector",
      "yChannelSelector",
      "zoomAndPan"
    ].map(function(val) {
      return [val.toLowerCase(), val];
    }));
  }
});

// node_modules/dom-serializer/lib/index.js
var require_lib4 = __commonJS({
  "node_modules/dom-serializer/lib/index.js"(exports) {
    "use strict";
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.render = void 0;
    var ElementType = __importStar(require_lib());
    var entities_1 = require_lib3();
    var foreignNames_js_1 = require_foreignNames();
    var unencodedElements = /* @__PURE__ */ new Set([
      "style",
      "script",
      "xmp",
      "iframe",
      "noembed",
      "noframes",
      "plaintext",
      "noscript"
    ]);
    function replaceQuotes(value) {
      return value.replace(/"/g, "&quot;");
    }
    function formatAttributes(attributes, opts) {
      var _a;
      if (!attributes)
        return;
      var encode = ((_a = opts.encodeEntities) !== null && _a !== void 0 ? _a : opts.decodeEntities) === false ? replaceQuotes : opts.xmlMode || opts.encodeEntities !== "utf8" ? entities_1.encodeXML : entities_1.escapeAttribute;
      return Object.keys(attributes).map(function(key) {
        var _a2, _b;
        var value = (_a2 = attributes[key]) !== null && _a2 !== void 0 ? _a2 : "";
        if (opts.xmlMode === "foreign") {
          key = (_b = foreignNames_js_1.attributeNames.get(key)) !== null && _b !== void 0 ? _b : key;
        }
        if (!opts.emptyAttrs && !opts.xmlMode && value === "") {
          return key;
        }
        return "".concat(key, '="').concat(encode(value), '"');
      }).join(" ");
    }
    var singleTag = /* @__PURE__ */ new Set([
      "area",
      "base",
      "basefont",
      "br",
      "col",
      "command",
      "embed",
      "frame",
      "hr",
      "img",
      "input",
      "isindex",
      "keygen",
      "link",
      "meta",
      "param",
      "source",
      "track",
      "wbr"
    ]);
    function render(node, options) {
      if (options === void 0) {
        options = {};
      }
      var nodes = "length" in node ? node : [node];
      var output = "";
      for (var i = 0; i < nodes.length; i++) {
        output += renderNode(nodes[i], options);
      }
      return output;
    }
    exports.render = render;
    exports.default = render;
    function renderNode(node, options) {
      switch (node.type) {
        case ElementType.Root:
          return render(node.children, options);
        // @ts-expect-error We don't use `Doctype` yet
        case ElementType.Doctype:
        case ElementType.Directive:
          return renderDirective(node);
        case ElementType.Comment:
          return renderComment(node);
        case ElementType.CDATA:
          return renderCdata(node);
        case ElementType.Script:
        case ElementType.Style:
        case ElementType.Tag:
          return renderTag(node, options);
        case ElementType.Text:
          return renderText(node, options);
      }
    }
    var foreignModeIntegrationPoints = /* @__PURE__ */ new Set([
      "mi",
      "mo",
      "mn",
      "ms",
      "mtext",
      "annotation-xml",
      "foreignObject",
      "desc",
      "title"
    ]);
    var foreignElements = /* @__PURE__ */ new Set(["svg", "math"]);
    function renderTag(elem, opts) {
      var _a;
      if (opts.xmlMode === "foreign") {
        elem.name = (_a = foreignNames_js_1.elementNames.get(elem.name)) !== null && _a !== void 0 ? _a : elem.name;
        if (elem.parent && foreignModeIntegrationPoints.has(elem.parent.name)) {
          opts = __assign(__assign({}, opts), { xmlMode: false });
        }
      }
      if (!opts.xmlMode && foreignElements.has(elem.name)) {
        opts = __assign(__assign({}, opts), { xmlMode: "foreign" });
      }
      var tag = "<".concat(elem.name);
      var attribs = formatAttributes(elem.attribs, opts);
      if (attribs) {
        tag += " ".concat(attribs);
      }
      if (elem.children.length === 0 && (opts.xmlMode ? (
        // In XML mode or foreign mode, and user hasn't explicitly turned off self-closing tags
        opts.selfClosingTags !== false
      ) : (
        // User explicitly asked for self-closing tags, even in HTML mode
        opts.selfClosingTags && singleTag.has(elem.name)
      ))) {
        if (!opts.xmlMode)
          tag += " ";
        tag += "/>";
      } else {
        tag += ">";
        if (elem.children.length > 0) {
          tag += render(elem.children, opts);
        }
        if (opts.xmlMode || !singleTag.has(elem.name)) {
          tag += "</".concat(elem.name, ">");
        }
      }
      return tag;
    }
    function renderDirective(elem) {
      return "<".concat(elem.data, ">");
    }
    function renderText(elem, opts) {
      var _a;
      var data = elem.data || "";
      if (((_a = opts.encodeEntities) !== null && _a !== void 0 ? _a : opts.decodeEntities) !== false && !(!opts.xmlMode && elem.parent && unencodedElements.has(elem.parent.name))) {
        data = opts.xmlMode || opts.encodeEntities !== "utf8" ? (0, entities_1.encodeXML)(data) : (0, entities_1.escapeText)(data);
      }
      return data;
    }
    function renderCdata(elem) {
      return "<![CDATA[".concat(elem.children[0].data, "]]>");
    }
    function renderComment(elem) {
      return "<!--".concat(elem.data, "-->");
    }
  }
});

// node_modules/domutils/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/domutils/lib/stringify.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOuterHTML = getOuterHTML;
    exports.getInnerHTML = getInnerHTML;
    exports.getText = getText;
    exports.textContent = textContent;
    exports.innerText = innerText;
    var domhandler_1 = require_lib2();
    var dom_serializer_1 = __importDefault(require_lib4());
    var domelementtype_1 = require_lib();
    function getOuterHTML(node, options) {
      return (0, dom_serializer_1.default)(node, options);
    }
    function getInnerHTML(node, options) {
      return (0, domhandler_1.hasChildren)(node) ? node.children.map(function(node2) {
        return getOuterHTML(node2, options);
      }).join("") : "";
    }
    function getText(node) {
      if (Array.isArray(node))
        return node.map(getText).join("");
      if ((0, domhandler_1.isTag)(node))
        return node.name === "br" ? "\n" : getText(node.children);
      if ((0, domhandler_1.isCDATA)(node))
        return getText(node.children);
      if ((0, domhandler_1.isText)(node))
        return node.data;
      return "";
    }
    function textContent(node) {
      if (Array.isArray(node))
        return node.map(textContent).join("");
      if ((0, domhandler_1.hasChildren)(node) && !(0, domhandler_1.isComment)(node)) {
        return textContent(node.children);
      }
      if ((0, domhandler_1.isText)(node))
        return node.data;
      return "";
    }
    function innerText(node) {
      if (Array.isArray(node))
        return node.map(innerText).join("");
      if ((0, domhandler_1.hasChildren)(node) && (node.type === domelementtype_1.ElementType.Tag || (0, domhandler_1.isCDATA)(node))) {
        return innerText(node.children);
      }
      if ((0, domhandler_1.isText)(node))
        return node.data;
      return "";
    }
  }
});

// node_modules/domutils/lib/traversal.js
var require_traversal = __commonJS({
  "node_modules/domutils/lib/traversal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getChildren = getChildren;
    exports.getParent = getParent;
    exports.getSiblings = getSiblings;
    exports.getAttributeValue = getAttributeValue;
    exports.hasAttrib = hasAttrib;
    exports.getName = getName;
    exports.nextElementSibling = nextElementSibling;
    exports.prevElementSibling = prevElementSibling;
    var domhandler_1 = require_lib2();
    function getChildren(elem) {
      return (0, domhandler_1.hasChildren)(elem) ? elem.children : [];
    }
    function getParent(elem) {
      return elem.parent || null;
    }
    function getSiblings(elem) {
      var _a, _b;
      var parent = getParent(elem);
      if (parent != null)
        return getChildren(parent);
      var siblings = [elem];
      var prev = elem.prev, next = elem.next;
      while (prev != null) {
        siblings.unshift(prev);
        _a = prev, prev = _a.prev;
      }
      while (next != null) {
        siblings.push(next);
        _b = next, next = _b.next;
      }
      return siblings;
    }
    function getAttributeValue(elem, name) {
      var _a;
      return (_a = elem.attribs) === null || _a === void 0 ? void 0 : _a[name];
    }
    function hasAttrib(elem, name) {
      return elem.attribs != null && Object.prototype.hasOwnProperty.call(elem.attribs, name) && elem.attribs[name] != null;
    }
    function getName(elem) {
      return elem.name;
    }
    function nextElementSibling(elem) {
      var _a;
      var next = elem.next;
      while (next !== null && !(0, domhandler_1.isTag)(next))
        _a = next, next = _a.next;
      return next;
    }
    function prevElementSibling(elem) {
      var _a;
      var prev = elem.prev;
      while (prev !== null && !(0, domhandler_1.isTag)(prev))
        _a = prev, prev = _a.prev;
      return prev;
    }
  }
});

// node_modules/domutils/lib/manipulation.js
var require_manipulation = __commonJS({
  "node_modules/domutils/lib/manipulation.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeElement = removeElement;
    exports.replaceElement = replaceElement;
    exports.appendChild = appendChild;
    exports.append = append;
    exports.prependChild = prependChild;
    exports.prepend = prepend;
    function removeElement(elem) {
      if (elem.prev)
        elem.prev.next = elem.next;
      if (elem.next)
        elem.next.prev = elem.prev;
      if (elem.parent) {
        var childs = elem.parent.children;
        var childsIndex = childs.lastIndexOf(elem);
        if (childsIndex >= 0) {
          childs.splice(childsIndex, 1);
        }
      }
      elem.next = null;
      elem.prev = null;
      elem.parent = null;
    }
    function replaceElement(elem, replacement) {
      var prev = replacement.prev = elem.prev;
      if (prev) {
        prev.next = replacement;
      }
      var next = replacement.next = elem.next;
      if (next) {
        next.prev = replacement;
      }
      var parent = replacement.parent = elem.parent;
      if (parent) {
        var childs = parent.children;
        childs[childs.lastIndexOf(elem)] = replacement;
        elem.parent = null;
      }
    }
    function appendChild(parent, child) {
      removeElement(child);
      child.next = null;
      child.parent = parent;
      if (parent.children.push(child) > 1) {
        var sibling = parent.children[parent.children.length - 2];
        sibling.next = child;
        child.prev = sibling;
      } else {
        child.prev = null;
      }
    }
    function append(elem, next) {
      removeElement(next);
      var parent = elem.parent;
      var currNext = elem.next;
      next.next = currNext;
      next.prev = elem;
      elem.next = next;
      next.parent = parent;
      if (currNext) {
        currNext.prev = next;
        if (parent) {
          var childs = parent.children;
          childs.splice(childs.lastIndexOf(currNext), 0, next);
        }
      } else if (parent) {
        parent.children.push(next);
      }
    }
    function prependChild(parent, child) {
      removeElement(child);
      child.parent = parent;
      child.prev = null;
      if (parent.children.unshift(child) !== 1) {
        var sibling = parent.children[1];
        sibling.prev = child;
        child.next = sibling;
      } else {
        child.next = null;
      }
    }
    function prepend(elem, prev) {
      removeElement(prev);
      var parent = elem.parent;
      if (parent) {
        var childs = parent.children;
        childs.splice(childs.indexOf(elem), 0, prev);
      }
      if (elem.prev) {
        elem.prev.next = prev;
      }
      prev.parent = parent;
      prev.prev = elem.prev;
      prev.next = elem;
      elem.prev = prev;
    }
  }
});

// node_modules/domutils/lib/querying.js
var require_querying = __commonJS({
  "node_modules/domutils/lib/querying.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.filter = filter;
    exports.find = find;
    exports.findOneChild = findOneChild;
    exports.findOne = findOne;
    exports.existsOne = existsOne;
    exports.findAll = findAll;
    var domhandler_1 = require_lib2();
    function filter(test, node, recurse, limit) {
      if (recurse === void 0) {
        recurse = true;
      }
      if (limit === void 0) {
        limit = Infinity;
      }
      return find(test, Array.isArray(node) ? node : [node], recurse, limit);
    }
    function find(test, nodes, recurse, limit) {
      var result = [];
      var nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
      var indexStack = [0];
      for (; ; ) {
        if (indexStack[0] >= nodeStack[0].length) {
          if (indexStack.length === 1) {
            return result;
          }
          nodeStack.shift();
          indexStack.shift();
          continue;
        }
        var elem = nodeStack[0][indexStack[0]++];
        if (test(elem)) {
          result.push(elem);
          if (--limit <= 0)
            return result;
        }
        if (recurse && (0, domhandler_1.hasChildren)(elem) && elem.children.length > 0) {
          indexStack.unshift(0);
          nodeStack.unshift(elem.children);
        }
      }
    }
    function findOneChild(test, nodes) {
      return nodes.find(test);
    }
    function findOne(test, nodes, recurse) {
      if (recurse === void 0) {
        recurse = true;
      }
      var searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
      for (var i = 0; i < searchedNodes.length; i++) {
        var node = searchedNodes[i];
        if ((0, domhandler_1.isTag)(node) && test(node)) {
          return node;
        }
        if (recurse && (0, domhandler_1.hasChildren)(node) && node.children.length > 0) {
          var found = findOne(test, node.children, true);
          if (found)
            return found;
        }
      }
      return null;
    }
    function existsOne(test, nodes) {
      return (Array.isArray(nodes) ? nodes : [nodes]).some(function(node) {
        return (0, domhandler_1.isTag)(node) && test(node) || (0, domhandler_1.hasChildren)(node) && existsOne(test, node.children);
      });
    }
    function findAll(test, nodes) {
      var result = [];
      var nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
      var indexStack = [0];
      for (; ; ) {
        if (indexStack[0] >= nodeStack[0].length) {
          if (nodeStack.length === 1) {
            return result;
          }
          nodeStack.shift();
          indexStack.shift();
          continue;
        }
        var elem = nodeStack[0][indexStack[0]++];
        if ((0, domhandler_1.isTag)(elem) && test(elem))
          result.push(elem);
        if ((0, domhandler_1.hasChildren)(elem) && elem.children.length > 0) {
          indexStack.unshift(0);
          nodeStack.unshift(elem.children);
        }
      }
    }
  }
});

// node_modules/domutils/lib/legacy.js
var require_legacy = __commonJS({
  "node_modules/domutils/lib/legacy.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.testElement = testElement;
    exports.getElements = getElements;
    exports.getElementById = getElementById;
    exports.getElementsByTagName = getElementsByTagName;
    exports.getElementsByClassName = getElementsByClassName;
    exports.getElementsByTagType = getElementsByTagType;
    var domhandler_1 = require_lib2();
    var querying_js_1 = require_querying();
    var Checks = {
      tag_name: function(name) {
        if (typeof name === "function") {
          return function(elem) {
            return (0, domhandler_1.isTag)(elem) && name(elem.name);
          };
        } else if (name === "*") {
          return domhandler_1.isTag;
        }
        return function(elem) {
          return (0, domhandler_1.isTag)(elem) && elem.name === name;
        };
      },
      tag_type: function(type) {
        if (typeof type === "function") {
          return function(elem) {
            return type(elem.type);
          };
        }
        return function(elem) {
          return elem.type === type;
        };
      },
      tag_contains: function(data) {
        if (typeof data === "function") {
          return function(elem) {
            return (0, domhandler_1.isText)(elem) && data(elem.data);
          };
        }
        return function(elem) {
          return (0, domhandler_1.isText)(elem) && elem.data === data;
        };
      }
    };
    function getAttribCheck(attrib, value) {
      if (typeof value === "function") {
        return function(elem) {
          return (0, domhandler_1.isTag)(elem) && value(elem.attribs[attrib]);
        };
      }
      return function(elem) {
        return (0, domhandler_1.isTag)(elem) && elem.attribs[attrib] === value;
      };
    }
    function combineFuncs(a, b) {
      return function(elem) {
        return a(elem) || b(elem);
      };
    }
    function compileTest(options) {
      var funcs = Object.keys(options).map(function(key) {
        var value = options[key];
        return Object.prototype.hasOwnProperty.call(Checks, key) ? Checks[key](value) : getAttribCheck(key, value);
      });
      return funcs.length === 0 ? null : funcs.reduce(combineFuncs);
    }
    function testElement(options, node) {
      var test = compileTest(options);
      return test ? test(node) : true;
    }
    function getElements(options, nodes, recurse, limit) {
      if (limit === void 0) {
        limit = Infinity;
      }
      var test = compileTest(options);
      return test ? (0, querying_js_1.filter)(test, nodes, recurse, limit) : [];
    }
    function getElementById(id, nodes, recurse) {
      if (recurse === void 0) {
        recurse = true;
      }
      if (!Array.isArray(nodes))
        nodes = [nodes];
      return (0, querying_js_1.findOne)(getAttribCheck("id", id), nodes, recurse);
    }
    function getElementsByTagName(tagName, nodes, recurse, limit) {
      if (recurse === void 0) {
        recurse = true;
      }
      if (limit === void 0) {
        limit = Infinity;
      }
      return (0, querying_js_1.filter)(Checks["tag_name"](tagName), nodes, recurse, limit);
    }
    function getElementsByClassName(className, nodes, recurse, limit) {
      if (recurse === void 0) {
        recurse = true;
      }
      if (limit === void 0) {
        limit = Infinity;
      }
      return (0, querying_js_1.filter)(getAttribCheck("class", className), nodes, recurse, limit);
    }
    function getElementsByTagType(type, nodes, recurse, limit) {
      if (recurse === void 0) {
        recurse = true;
      }
      if (limit === void 0) {
        limit = Infinity;
      }
      return (0, querying_js_1.filter)(Checks["tag_type"](type), nodes, recurse, limit);
    }
  }
});

// node_modules/domutils/lib/helpers.js
var require_helpers = __commonJS({
  "node_modules/domutils/lib/helpers.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DocumentPosition = void 0;
    exports.removeSubsets = removeSubsets;
    exports.compareDocumentPosition = compareDocumentPosition;
    exports.uniqueSort = uniqueSort;
    var domhandler_1 = require_lib2();
    function removeSubsets(nodes) {
      var idx = nodes.length;
      while (--idx >= 0) {
        var node = nodes[idx];
        if (idx > 0 && nodes.lastIndexOf(node, idx - 1) >= 0) {
          nodes.splice(idx, 1);
          continue;
        }
        for (var ancestor = node.parent; ancestor; ancestor = ancestor.parent) {
          if (nodes.includes(ancestor)) {
            nodes.splice(idx, 1);
            break;
          }
        }
      }
      return nodes;
    }
    var DocumentPosition;
    (function(DocumentPosition2) {
      DocumentPosition2[DocumentPosition2["DISCONNECTED"] = 1] = "DISCONNECTED";
      DocumentPosition2[DocumentPosition2["PRECEDING"] = 2] = "PRECEDING";
      DocumentPosition2[DocumentPosition2["FOLLOWING"] = 4] = "FOLLOWING";
      DocumentPosition2[DocumentPosition2["CONTAINS"] = 8] = "CONTAINS";
      DocumentPosition2[DocumentPosition2["CONTAINED_BY"] = 16] = "CONTAINED_BY";
    })(DocumentPosition || (exports.DocumentPosition = DocumentPosition = {}));
    function compareDocumentPosition(nodeA, nodeB) {
      var aParents = [];
      var bParents = [];
      if (nodeA === nodeB) {
        return 0;
      }
      var current = (0, domhandler_1.hasChildren)(nodeA) ? nodeA : nodeA.parent;
      while (current) {
        aParents.unshift(current);
        current = current.parent;
      }
      current = (0, domhandler_1.hasChildren)(nodeB) ? nodeB : nodeB.parent;
      while (current) {
        bParents.unshift(current);
        current = current.parent;
      }
      var maxIdx = Math.min(aParents.length, bParents.length);
      var idx = 0;
      while (idx < maxIdx && aParents[idx] === bParents[idx]) {
        idx++;
      }
      if (idx === 0) {
        return DocumentPosition.DISCONNECTED;
      }
      var sharedParent = aParents[idx - 1];
      var siblings = sharedParent.children;
      var aSibling = aParents[idx];
      var bSibling = bParents[idx];
      if (siblings.indexOf(aSibling) > siblings.indexOf(bSibling)) {
        if (sharedParent === nodeB) {
          return DocumentPosition.FOLLOWING | DocumentPosition.CONTAINED_BY;
        }
        return DocumentPosition.FOLLOWING;
      }
      if (sharedParent === nodeA) {
        return DocumentPosition.PRECEDING | DocumentPosition.CONTAINS;
      }
      return DocumentPosition.PRECEDING;
    }
    function uniqueSort(nodes) {
      nodes = nodes.filter(function(node, i, arr) {
        return !arr.includes(node, i + 1);
      });
      nodes.sort(function(a, b) {
        var relative = compareDocumentPosition(a, b);
        if (relative & DocumentPosition.PRECEDING) {
          return -1;
        } else if (relative & DocumentPosition.FOLLOWING) {
          return 1;
        }
        return 0;
      });
      return nodes;
    }
  }
});

// node_modules/domutils/lib/feeds.js
var require_feeds = __commonJS({
  "node_modules/domutils/lib/feeds.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFeed = getFeed;
    var stringify_js_1 = require_stringify();
    var legacy_js_1 = require_legacy();
    function getFeed(doc) {
      var feedRoot = getOneElement(isValidFeed, doc);
      return !feedRoot ? null : feedRoot.name === "feed" ? getAtomFeed(feedRoot) : getRssFeed(feedRoot);
    }
    function getAtomFeed(feedRoot) {
      var _a;
      var childs = feedRoot.children;
      var feed = {
        type: "atom",
        items: (0, legacy_js_1.getElementsByTagName)("entry", childs).map(function(item) {
          var _a2;
          var children = item.children;
          var entry = { media: getMediaElements(children) };
          addConditionally(entry, "id", "id", children);
          addConditionally(entry, "title", "title", children);
          var href2 = (_a2 = getOneElement("link", children)) === null || _a2 === void 0 ? void 0 : _a2.attribs["href"];
          if (href2) {
            entry.link = href2;
          }
          var description = fetch2("summary", children) || fetch2("content", children);
          if (description) {
            entry.description = description;
          }
          var pubDate = fetch2("updated", children);
          if (pubDate) {
            entry.pubDate = new Date(pubDate);
          }
          return entry;
        })
      };
      addConditionally(feed, "id", "id", childs);
      addConditionally(feed, "title", "title", childs);
      var href = (_a = getOneElement("link", childs)) === null || _a === void 0 ? void 0 : _a.attribs["href"];
      if (href) {
        feed.link = href;
      }
      addConditionally(feed, "description", "subtitle", childs);
      var updated = fetch2("updated", childs);
      if (updated) {
        feed.updated = new Date(updated);
      }
      addConditionally(feed, "author", "email", childs, true);
      return feed;
    }
    function getRssFeed(feedRoot) {
      var _a, _b;
      var childs = (_b = (_a = getOneElement("channel", feedRoot.children)) === null || _a === void 0 ? void 0 : _a.children) !== null && _b !== void 0 ? _b : [];
      var feed = {
        type: feedRoot.name.substr(0, 3),
        id: "",
        items: (0, legacy_js_1.getElementsByTagName)("item", feedRoot.children).map(function(item) {
          var children = item.children;
          var entry = { media: getMediaElements(children) };
          addConditionally(entry, "id", "guid", children);
          addConditionally(entry, "title", "title", children);
          addConditionally(entry, "link", "link", children);
          addConditionally(entry, "description", "description", children);
          var pubDate = fetch2("pubDate", children) || fetch2("dc:date", children);
          if (pubDate)
            entry.pubDate = new Date(pubDate);
          return entry;
        })
      };
      addConditionally(feed, "title", "title", childs);
      addConditionally(feed, "link", "link", childs);
      addConditionally(feed, "description", "description", childs);
      var updated = fetch2("lastBuildDate", childs);
      if (updated) {
        feed.updated = new Date(updated);
      }
      addConditionally(feed, "author", "managingEditor", childs, true);
      return feed;
    }
    var MEDIA_KEYS_STRING = ["url", "type", "lang"];
    var MEDIA_KEYS_INT = [
      "fileSize",
      "bitrate",
      "framerate",
      "samplingrate",
      "channels",
      "duration",
      "height",
      "width"
    ];
    function getMediaElements(where) {
      return (0, legacy_js_1.getElementsByTagName)("media:content", where).map(function(elem) {
        var attribs = elem.attribs;
        var media = {
          medium: attribs["medium"],
          isDefault: !!attribs["isDefault"]
        };
        for (var _i = 0, MEDIA_KEYS_STRING_1 = MEDIA_KEYS_STRING; _i < MEDIA_KEYS_STRING_1.length; _i++) {
          var attrib = MEDIA_KEYS_STRING_1[_i];
          if (attribs[attrib]) {
            media[attrib] = attribs[attrib];
          }
        }
        for (var _a = 0, MEDIA_KEYS_INT_1 = MEDIA_KEYS_INT; _a < MEDIA_KEYS_INT_1.length; _a++) {
          var attrib = MEDIA_KEYS_INT_1[_a];
          if (attribs[attrib]) {
            media[attrib] = parseInt(attribs[attrib], 10);
          }
        }
        if (attribs["expression"]) {
          media.expression = attribs["expression"];
        }
        return media;
      });
    }
    function getOneElement(tagName, node) {
      return (0, legacy_js_1.getElementsByTagName)(tagName, node, true, 1)[0];
    }
    function fetch2(tagName, where, recurse) {
      if (recurse === void 0) {
        recurse = false;
      }
      return (0, stringify_js_1.textContent)((0, legacy_js_1.getElementsByTagName)(tagName, where, recurse, 1)).trim();
    }
    function addConditionally(obj, prop, tagName, where, recurse) {
      if (recurse === void 0) {
        recurse = false;
      }
      var val = fetch2(tagName, where, recurse);
      if (val)
        obj[prop] = val;
    }
    function isValidFeed(value) {
      return value === "rss" || value === "feed" || value === "rdf:RDF";
    }
  }
});

// node_modules/domutils/lib/index.js
var require_lib5 = __commonJS({
  "node_modules/domutils/lib/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m2, exports2) {
      for (var p in m2) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m2, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.hasChildren = exports.isDocument = exports.isComment = exports.isText = exports.isCDATA = exports.isTag = void 0;
    __exportStar(require_stringify(), exports);
    __exportStar(require_traversal(), exports);
    __exportStar(require_manipulation(), exports);
    __exportStar(require_querying(), exports);
    __exportStar(require_legacy(), exports);
    __exportStar(require_helpers(), exports);
    __exportStar(require_feeds(), exports);
    var domhandler_1 = require_lib2();
    Object.defineProperty(exports, "isTag", { enumerable: true, get: function() {
      return domhandler_1.isTag;
    } });
    Object.defineProperty(exports, "isCDATA", { enumerable: true, get: function() {
      return domhandler_1.isCDATA;
    } });
    Object.defineProperty(exports, "isText", { enumerable: true, get: function() {
      return domhandler_1.isText;
    } });
    Object.defineProperty(exports, "isComment", { enumerable: true, get: function() {
      return domhandler_1.isComment;
    } });
    Object.defineProperty(exports, "isDocument", { enumerable: true, get: function() {
      return domhandler_1.isDocument;
    } });
    Object.defineProperty(exports, "hasChildren", { enumerable: true, get: function() {
      return domhandler_1.hasChildren;
    } });
  }
});

// node_modules/boolbase/index.js
var require_boolbase = __commonJS({
  "node_modules/boolbase/index.js"(exports, module) {
    module.exports = {
      trueFunc: function trueFunc() {
        return true;
      },
      falseFunc: function falseFunc() {
        return false;
      }
    };
  }
});

// node_modules/css-what/lib/commonjs/types.js
var require_types = __commonJS({
  "node_modules/css-what/lib/commonjs/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AttributeAction = exports.IgnoreCaseMode = exports.SelectorType = void 0;
    var SelectorType;
    (function(SelectorType2) {
      SelectorType2["Attribute"] = "attribute";
      SelectorType2["Pseudo"] = "pseudo";
      SelectorType2["PseudoElement"] = "pseudo-element";
      SelectorType2["Tag"] = "tag";
      SelectorType2["Universal"] = "universal";
      SelectorType2["Adjacent"] = "adjacent";
      SelectorType2["Child"] = "child";
      SelectorType2["Descendant"] = "descendant";
      SelectorType2["Parent"] = "parent";
      SelectorType2["Sibling"] = "sibling";
      SelectorType2["ColumnCombinator"] = "column-combinator";
    })(SelectorType = exports.SelectorType || (exports.SelectorType = {}));
    exports.IgnoreCaseMode = {
      Unknown: null,
      QuirksMode: "quirks",
      IgnoreCase: true,
      CaseSensitive: false
    };
    var AttributeAction;
    (function(AttributeAction2) {
      AttributeAction2["Any"] = "any";
      AttributeAction2["Element"] = "element";
      AttributeAction2["End"] = "end";
      AttributeAction2["Equals"] = "equals";
      AttributeAction2["Exists"] = "exists";
      AttributeAction2["Hyphen"] = "hyphen";
      AttributeAction2["Not"] = "not";
      AttributeAction2["Start"] = "start";
    })(AttributeAction = exports.AttributeAction || (exports.AttributeAction = {}));
  }
});

// node_modules/css-what/lib/commonjs/parse.js
var require_parse = __commonJS({
  "node_modules/css-what/lib/commonjs/parse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parse = exports.isTraversal = void 0;
    var types_1 = require_types();
    var reName = /^[^\\#]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\-\u00b0-\uFFFF])+/;
    var reEscape = /\\([\da-f]{1,6}\s?|(\s)|.)/gi;
    var actionTypes = /* @__PURE__ */ new Map([
      [126, types_1.AttributeAction.Element],
      [94, types_1.AttributeAction.Start],
      [36, types_1.AttributeAction.End],
      [42, types_1.AttributeAction.Any],
      [33, types_1.AttributeAction.Not],
      [124, types_1.AttributeAction.Hyphen]
    ]);
    var unpackPseudos = /* @__PURE__ */ new Set([
      "has",
      "not",
      "matches",
      "is",
      "where",
      "host",
      "host-context"
    ]);
    function isTraversal(selector) {
      switch (selector.type) {
        case types_1.SelectorType.Adjacent:
        case types_1.SelectorType.Child:
        case types_1.SelectorType.Descendant:
        case types_1.SelectorType.Parent:
        case types_1.SelectorType.Sibling:
        case types_1.SelectorType.ColumnCombinator:
          return true;
        default:
          return false;
      }
    }
    exports.isTraversal = isTraversal;
    var stripQuotesFromPseudos = /* @__PURE__ */ new Set(["contains", "icontains"]);
    function funescape(_, escaped, escapedWhitespace) {
      var high = parseInt(escaped, 16) - 65536;
      return high !== high || escapedWhitespace ? escaped : high < 0 ? (
        // BMP codepoint
        String.fromCharCode(high + 65536)
      ) : (
        // Supplemental Plane codepoint (surrogate pair)
        String.fromCharCode(high >> 10 | 55296, high & 1023 | 56320)
      );
    }
    function unescapeCSS(str) {
      return str.replace(reEscape, funescape);
    }
    function isQuote(c) {
      return c === 39 || c === 34;
    }
    function isWhitespace(c) {
      return c === 32 || c === 9 || c === 10 || c === 12 || c === 13;
    }
    function parse2(selector) {
      var subselects = [];
      var endIndex = parseSelector(subselects, "".concat(selector), 0);
      if (endIndex < selector.length) {
        throw new Error("Unmatched selector: ".concat(selector.slice(endIndex)));
      }
      return subselects;
    }
    exports.parse = parse2;
    function parseSelector(subselects, selector, selectorIndex) {
      var tokens = [];
      function getName(offset) {
        var match = selector.slice(selectorIndex + offset).match(reName);
        if (!match) {
          throw new Error("Expected name, found ".concat(selector.slice(selectorIndex)));
        }
        var name = match[0];
        selectorIndex += offset + name.length;
        return unescapeCSS(name);
      }
      function stripWhitespace(offset) {
        selectorIndex += offset;
        while (selectorIndex < selector.length && isWhitespace(selector.charCodeAt(selectorIndex))) {
          selectorIndex++;
        }
      }
      function readValueWithParenthesis() {
        selectorIndex += 1;
        var start = selectorIndex;
        var counter = 1;
        for (; counter > 0 && selectorIndex < selector.length; selectorIndex++) {
          if (selector.charCodeAt(selectorIndex) === 40 && !isEscaped(selectorIndex)) {
            counter++;
          } else if (selector.charCodeAt(selectorIndex) === 41 && !isEscaped(selectorIndex)) {
            counter--;
          }
        }
        if (counter) {
          throw new Error("Parenthesis not matched");
        }
        return unescapeCSS(selector.slice(start, selectorIndex - 1));
      }
      function isEscaped(pos) {
        var slashCount = 0;
        while (selector.charCodeAt(--pos) === 92)
          slashCount++;
        return (slashCount & 1) === 1;
      }
      function ensureNotTraversal() {
        if (tokens.length > 0 && isTraversal(tokens[tokens.length - 1])) {
          throw new Error("Did not expect successive traversals.");
        }
      }
      function addTraversal(type) {
        if (tokens.length > 0 && tokens[tokens.length - 1].type === types_1.SelectorType.Descendant) {
          tokens[tokens.length - 1].type = type;
          return;
        }
        ensureNotTraversal();
        tokens.push({ type });
      }
      function addSpecialAttribute(name, action2) {
        tokens.push({
          type: types_1.SelectorType.Attribute,
          name,
          action: action2,
          value: getName(1),
          namespace: null,
          ignoreCase: "quirks"
        });
      }
      function finalizeSubselector() {
        if (tokens.length && tokens[tokens.length - 1].type === types_1.SelectorType.Descendant) {
          tokens.pop();
        }
        if (tokens.length === 0) {
          throw new Error("Empty sub-selector");
        }
        subselects.push(tokens);
      }
      stripWhitespace(0);
      if (selector.length === selectorIndex) {
        return selectorIndex;
      }
      loop: while (selectorIndex < selector.length) {
        var firstChar = selector.charCodeAt(selectorIndex);
        switch (firstChar) {
          // Whitespace
          case 32:
          case 9:
          case 10:
          case 12:
          case 13: {
            if (tokens.length === 0 || tokens[0].type !== types_1.SelectorType.Descendant) {
              ensureNotTraversal();
              tokens.push({ type: types_1.SelectorType.Descendant });
            }
            stripWhitespace(1);
            break;
          }
          // Traversals
          case 62: {
            addTraversal(types_1.SelectorType.Child);
            stripWhitespace(1);
            break;
          }
          case 60: {
            addTraversal(types_1.SelectorType.Parent);
            stripWhitespace(1);
            break;
          }
          case 126: {
            addTraversal(types_1.SelectorType.Sibling);
            stripWhitespace(1);
            break;
          }
          case 43: {
            addTraversal(types_1.SelectorType.Adjacent);
            stripWhitespace(1);
            break;
          }
          // Special attribute selectors: .class, #id
          case 46: {
            addSpecialAttribute("class", types_1.AttributeAction.Element);
            break;
          }
          case 35: {
            addSpecialAttribute("id", types_1.AttributeAction.Equals);
            break;
          }
          case 91: {
            stripWhitespace(1);
            var name_1 = void 0;
            var namespace = null;
            if (selector.charCodeAt(selectorIndex) === 124) {
              name_1 = getName(1);
            } else if (selector.startsWith("*|", selectorIndex)) {
              namespace = "*";
              name_1 = getName(2);
            } else {
              name_1 = getName(0);
              if (selector.charCodeAt(selectorIndex) === 124 && selector.charCodeAt(selectorIndex + 1) !== 61) {
                namespace = name_1;
                name_1 = getName(1);
              }
            }
            stripWhitespace(0);
            var action = types_1.AttributeAction.Exists;
            var possibleAction = actionTypes.get(selector.charCodeAt(selectorIndex));
            if (possibleAction) {
              action = possibleAction;
              if (selector.charCodeAt(selectorIndex + 1) !== 61) {
                throw new Error("Expected `=`");
              }
              stripWhitespace(2);
            } else if (selector.charCodeAt(selectorIndex) === 61) {
              action = types_1.AttributeAction.Equals;
              stripWhitespace(1);
            }
            var value = "";
            var ignoreCase = null;
            if (action !== "exists") {
              if (isQuote(selector.charCodeAt(selectorIndex))) {
                var quote = selector.charCodeAt(selectorIndex);
                var sectionEnd = selectorIndex + 1;
                while (sectionEnd < selector.length && (selector.charCodeAt(sectionEnd) !== quote || isEscaped(sectionEnd))) {
                  sectionEnd += 1;
                }
                if (selector.charCodeAt(sectionEnd) !== quote) {
                  throw new Error("Attribute value didn't end");
                }
                value = unescapeCSS(selector.slice(selectorIndex + 1, sectionEnd));
                selectorIndex = sectionEnd + 1;
              } else {
                var valueStart = selectorIndex;
                while (selectorIndex < selector.length && (!isWhitespace(selector.charCodeAt(selectorIndex)) && selector.charCodeAt(selectorIndex) !== 93 || isEscaped(selectorIndex))) {
                  selectorIndex += 1;
                }
                value = unescapeCSS(selector.slice(valueStart, selectorIndex));
              }
              stripWhitespace(0);
              var forceIgnore = selector.charCodeAt(selectorIndex) | 32;
              if (forceIgnore === 115) {
                ignoreCase = false;
                stripWhitespace(1);
              } else if (forceIgnore === 105) {
                ignoreCase = true;
                stripWhitespace(1);
              }
            }
            if (selector.charCodeAt(selectorIndex) !== 93) {
              throw new Error("Attribute selector didn't terminate");
            }
            selectorIndex += 1;
            var attributeSelector = {
              type: types_1.SelectorType.Attribute,
              name: name_1,
              action,
              value,
              namespace,
              ignoreCase
            };
            tokens.push(attributeSelector);
            break;
          }
          case 58: {
            if (selector.charCodeAt(selectorIndex + 1) === 58) {
              tokens.push({
                type: types_1.SelectorType.PseudoElement,
                name: getName(2).toLowerCase(),
                data: selector.charCodeAt(selectorIndex) === 40 ? readValueWithParenthesis() : null
              });
              continue;
            }
            var name_2 = getName(1).toLowerCase();
            var data = null;
            if (selector.charCodeAt(selectorIndex) === 40) {
              if (unpackPseudos.has(name_2)) {
                if (isQuote(selector.charCodeAt(selectorIndex + 1))) {
                  throw new Error("Pseudo-selector ".concat(name_2, " cannot be quoted"));
                }
                data = [];
                selectorIndex = parseSelector(data, selector, selectorIndex + 1);
                if (selector.charCodeAt(selectorIndex) !== 41) {
                  throw new Error("Missing closing parenthesis in :".concat(name_2, " (").concat(selector, ")"));
                }
                selectorIndex += 1;
              } else {
                data = readValueWithParenthesis();
                if (stripQuotesFromPseudos.has(name_2)) {
                  var quot = data.charCodeAt(0);
                  if (quot === data.charCodeAt(data.length - 1) && isQuote(quot)) {
                    data = data.slice(1, -1);
                  }
                }
                data = unescapeCSS(data);
              }
            }
            tokens.push({ type: types_1.SelectorType.Pseudo, name: name_2, data });
            break;
          }
          case 44: {
            finalizeSubselector();
            tokens = [];
            stripWhitespace(1);
            break;
          }
          default: {
            if (selector.startsWith("/*", selectorIndex)) {
              var endIndex = selector.indexOf("*/", selectorIndex + 2);
              if (endIndex < 0) {
                throw new Error("Comment was not terminated");
              }
              selectorIndex = endIndex + 2;
              if (tokens.length === 0) {
                stripWhitespace(0);
              }
              break;
            }
            var namespace = null;
            var name_3 = void 0;
            if (firstChar === 42) {
              selectorIndex += 1;
              name_3 = "*";
            } else if (firstChar === 124) {
              name_3 = "";
              if (selector.charCodeAt(selectorIndex + 1) === 124) {
                addTraversal(types_1.SelectorType.ColumnCombinator);
                stripWhitespace(2);
                break;
              }
            } else if (reName.test(selector.slice(selectorIndex))) {
              name_3 = getName(0);
            } else {
              break loop;
            }
            if (selector.charCodeAt(selectorIndex) === 124 && selector.charCodeAt(selectorIndex + 1) !== 124) {
              namespace = name_3;
              if (selector.charCodeAt(selectorIndex + 1) === 42) {
                name_3 = "*";
                selectorIndex += 2;
              } else {
                name_3 = getName(1);
              }
            }
            tokens.push(name_3 === "*" ? { type: types_1.SelectorType.Universal, namespace } : { type: types_1.SelectorType.Tag, name: name_3, namespace });
          }
        }
      }
      finalizeSubselector();
      return selectorIndex;
    }
  }
});

// node_modules/css-what/lib/commonjs/stringify.js
var require_stringify2 = __commonJS({
  "node_modules/css-what/lib/commonjs/stringify.js"(exports) {
    "use strict";
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.stringify = void 0;
    var types_1 = require_types();
    var attribValChars = ["\\", '"'];
    var pseudoValChars = __spreadArray(__spreadArray([], attribValChars, true), ["(", ")"], false);
    var charsToEscapeInAttributeValue = new Set(attribValChars.map(function(c) {
      return c.charCodeAt(0);
    }));
    var charsToEscapeInPseudoValue = new Set(pseudoValChars.map(function(c) {
      return c.charCodeAt(0);
    }));
    var charsToEscapeInName = new Set(__spreadArray(__spreadArray([], pseudoValChars, true), [
      "~",
      "^",
      "$",
      "*",
      "+",
      "!",
      "|",
      ":",
      "[",
      "]",
      " ",
      "."
    ], false).map(function(c) {
      return c.charCodeAt(0);
    }));
    function stringify(selector) {
      return selector.map(function(token) {
        return token.map(stringifyToken).join("");
      }).join(", ");
    }
    exports.stringify = stringify;
    function stringifyToken(token, index, arr) {
      switch (token.type) {
        // Simple types
        case types_1.SelectorType.Child:
          return index === 0 ? "> " : " > ";
        case types_1.SelectorType.Parent:
          return index === 0 ? "< " : " < ";
        case types_1.SelectorType.Sibling:
          return index === 0 ? "~ " : " ~ ";
        case types_1.SelectorType.Adjacent:
          return index === 0 ? "+ " : " + ";
        case types_1.SelectorType.Descendant:
          return " ";
        case types_1.SelectorType.ColumnCombinator:
          return index === 0 ? "|| " : " || ";
        case types_1.SelectorType.Universal:
          return token.namespace === "*" && index + 1 < arr.length && "name" in arr[index + 1] ? "" : "".concat(getNamespace(token.namespace), "*");
        case types_1.SelectorType.Tag:
          return getNamespacedName(token);
        case types_1.SelectorType.PseudoElement:
          return "::".concat(escapeName(token.name, charsToEscapeInName)).concat(token.data === null ? "" : "(".concat(escapeName(token.data, charsToEscapeInPseudoValue), ")"));
        case types_1.SelectorType.Pseudo:
          return ":".concat(escapeName(token.name, charsToEscapeInName)).concat(token.data === null ? "" : "(".concat(typeof token.data === "string" ? escapeName(token.data, charsToEscapeInPseudoValue) : stringify(token.data), ")"));
        case types_1.SelectorType.Attribute: {
          if (token.name === "id" && token.action === types_1.AttributeAction.Equals && token.ignoreCase === "quirks" && !token.namespace) {
            return "#".concat(escapeName(token.value, charsToEscapeInName));
          }
          if (token.name === "class" && token.action === types_1.AttributeAction.Element && token.ignoreCase === "quirks" && !token.namespace) {
            return ".".concat(escapeName(token.value, charsToEscapeInName));
          }
          var name_1 = getNamespacedName(token);
          if (token.action === types_1.AttributeAction.Exists) {
            return "[".concat(name_1, "]");
          }
          return "[".concat(name_1).concat(getActionValue(token.action), '="').concat(escapeName(token.value, charsToEscapeInAttributeValue), '"').concat(token.ignoreCase === null ? "" : token.ignoreCase ? " i" : " s", "]");
        }
      }
    }
    function getActionValue(action) {
      switch (action) {
        case types_1.AttributeAction.Equals:
          return "";
        case types_1.AttributeAction.Element:
          return "~";
        case types_1.AttributeAction.Start:
          return "^";
        case types_1.AttributeAction.End:
          return "$";
        case types_1.AttributeAction.Any:
          return "*";
        case types_1.AttributeAction.Not:
          return "!";
        case types_1.AttributeAction.Hyphen:
          return "|";
        case types_1.AttributeAction.Exists:
          throw new Error("Shouldn't be here");
      }
    }
    function getNamespacedName(token) {
      return "".concat(getNamespace(token.namespace)).concat(escapeName(token.name, charsToEscapeInName));
    }
    function getNamespace(namespace) {
      return namespace !== null ? "".concat(namespace === "*" ? "*" : escapeName(namespace, charsToEscapeInName), "|") : "";
    }
    function escapeName(str, charsToEscape) {
      var lastIdx = 0;
      var ret = "";
      for (var i = 0; i < str.length; i++) {
        if (charsToEscape.has(str.charCodeAt(i))) {
          ret += "".concat(str.slice(lastIdx, i), "\\").concat(str.charAt(i));
          lastIdx = i + 1;
        }
      }
      return ret.length > 0 ? ret + str.slice(lastIdx) : str;
    }
  }
});

// node_modules/css-what/lib/commonjs/index.js
var require_commonjs = __commonJS({
  "node_modules/css-what/lib/commonjs/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m2, exports2) {
      for (var p in m2) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m2, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.stringify = exports.parse = exports.isTraversal = void 0;
    __exportStar(require_types(), exports);
    var parse_1 = require_parse();
    Object.defineProperty(exports, "isTraversal", { enumerable: true, get: function() {
      return parse_1.isTraversal;
    } });
    Object.defineProperty(exports, "parse", { enumerable: true, get: function() {
      return parse_1.parse;
    } });
    var stringify_1 = require_stringify2();
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return stringify_1.stringify;
    } });
  }
});

// node_modules/css-select/lib/sort.js
var require_sort = __commonJS({
  "node_modules/css-select/lib/sort.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isTraversal = void 0;
    var css_what_1 = require_commonjs();
    var procedure = /* @__PURE__ */ new Map([
      [css_what_1.SelectorType.Universal, 50],
      [css_what_1.SelectorType.Tag, 30],
      [css_what_1.SelectorType.Attribute, 1],
      [css_what_1.SelectorType.Pseudo, 0]
    ]);
    function isTraversal(token) {
      return !procedure.has(token.type);
    }
    exports.isTraversal = isTraversal;
    var attributes = /* @__PURE__ */ new Map([
      [css_what_1.AttributeAction.Exists, 10],
      [css_what_1.AttributeAction.Equals, 8],
      [css_what_1.AttributeAction.Not, 7],
      [css_what_1.AttributeAction.Start, 6],
      [css_what_1.AttributeAction.End, 6],
      [css_what_1.AttributeAction.Any, 5]
    ]);
    function sortByProcedure(arr) {
      var procs = arr.map(getProcedure);
      for (var i = 1; i < arr.length; i++) {
        var procNew = procs[i];
        if (procNew < 0)
          continue;
        for (var j = i - 1; j >= 0 && procNew < procs[j]; j--) {
          var token = arr[j + 1];
          arr[j + 1] = arr[j];
          arr[j] = token;
          procs[j + 1] = procs[j];
          procs[j] = procNew;
        }
      }
    }
    exports.default = sortByProcedure;
    function getProcedure(token) {
      var _a, _b;
      var proc = (_a = procedure.get(token.type)) !== null && _a !== void 0 ? _a : -1;
      if (token.type === css_what_1.SelectorType.Attribute) {
        proc = (_b = attributes.get(token.action)) !== null && _b !== void 0 ? _b : 4;
        if (token.action === css_what_1.AttributeAction.Equals && token.name === "id") {
          proc = 9;
        }
        if (token.ignoreCase) {
          proc >>= 1;
        }
      } else if (token.type === css_what_1.SelectorType.Pseudo) {
        if (!token.data) {
          proc = 3;
        } else if (token.name === "has" || token.name === "contains") {
          proc = 0;
        } else if (Array.isArray(token.data)) {
          proc = Math.min.apply(Math, token.data.map(function(d) {
            return Math.min.apply(Math, d.map(getProcedure));
          }));
          if (proc < 0) {
            proc = 0;
          }
        } else {
          proc = 2;
        }
      }
      return proc;
    }
  }
});

// node_modules/css-select/lib/attributes.js
var require_attributes = __commonJS({
  "node_modules/css-select/lib/attributes.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.attributeRules = void 0;
    var boolbase_1 = __importDefault(require_boolbase());
    var reChars = /[-[\]{}()*+?.,\\^$|#\s]/g;
    function escapeRegex(value) {
      return value.replace(reChars, "\\$&");
    }
    var caseInsensitiveAttributes = /* @__PURE__ */ new Set([
      "accept",
      "accept-charset",
      "align",
      "alink",
      "axis",
      "bgcolor",
      "charset",
      "checked",
      "clear",
      "codetype",
      "color",
      "compact",
      "declare",
      "defer",
      "dir",
      "direction",
      "disabled",
      "enctype",
      "face",
      "frame",
      "hreflang",
      "http-equiv",
      "lang",
      "language",
      "link",
      "media",
      "method",
      "multiple",
      "nohref",
      "noresize",
      "noshade",
      "nowrap",
      "readonly",
      "rel",
      "rev",
      "rules",
      "scope",
      "scrolling",
      "selected",
      "shape",
      "target",
      "text",
      "type",
      "valign",
      "valuetype",
      "vlink"
    ]);
    function shouldIgnoreCase(selector, options) {
      return typeof selector.ignoreCase === "boolean" ? selector.ignoreCase : selector.ignoreCase === "quirks" ? !!options.quirksMode : !options.xmlMode && caseInsensitiveAttributes.has(selector.name);
    }
    exports.attributeRules = {
      equals: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name;
        var value = data.value;
        if (shouldIgnoreCase(data, options)) {
          value = value.toLowerCase();
          return function(elem) {
            var attr2 = adapter.getAttributeValue(elem, name);
            return attr2 != null && attr2.length === value.length && attr2.toLowerCase() === value && next(elem);
          };
        }
        return function(elem) {
          return adapter.getAttributeValue(elem, name) === value && next(elem);
        };
      },
      hyphen: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name;
        var value = data.value;
        var len = value.length;
        if (shouldIgnoreCase(data, options)) {
          value = value.toLowerCase();
          return function hyphenIC(elem) {
            var attr2 = adapter.getAttributeValue(elem, name);
            return attr2 != null && (attr2.length === len || attr2.charAt(len) === "-") && attr2.substr(0, len).toLowerCase() === value && next(elem);
          };
        }
        return function hyphen(elem) {
          var attr2 = adapter.getAttributeValue(elem, name);
          return attr2 != null && (attr2.length === len || attr2.charAt(len) === "-") && attr2.substr(0, len) === value && next(elem);
        };
      },
      element: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name, value = data.value;
        if (/\s/.test(value)) {
          return boolbase_1.default.falseFunc;
        }
        var regex = new RegExp("(?:^|\\s)".concat(escapeRegex(value), "(?:$|\\s)"), shouldIgnoreCase(data, options) ? "i" : "");
        return function element(elem) {
          var attr2 = adapter.getAttributeValue(elem, name);
          return attr2 != null && attr2.length >= value.length && regex.test(attr2) && next(elem);
        };
      },
      exists: function(next, _a, _b) {
        var name = _a.name;
        var adapter = _b.adapter;
        return function(elem) {
          return adapter.hasAttrib(elem, name) && next(elem);
        };
      },
      start: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name;
        var value = data.value;
        var len = value.length;
        if (len === 0) {
          return boolbase_1.default.falseFunc;
        }
        if (shouldIgnoreCase(data, options)) {
          value = value.toLowerCase();
          return function(elem) {
            var attr2 = adapter.getAttributeValue(elem, name);
            return attr2 != null && attr2.length >= len && attr2.substr(0, len).toLowerCase() === value && next(elem);
          };
        }
        return function(elem) {
          var _a;
          return !!((_a = adapter.getAttributeValue(elem, name)) === null || _a === void 0 ? void 0 : _a.startsWith(value)) && next(elem);
        };
      },
      end: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name;
        var value = data.value;
        var len = -value.length;
        if (len === 0) {
          return boolbase_1.default.falseFunc;
        }
        if (shouldIgnoreCase(data, options)) {
          value = value.toLowerCase();
          return function(elem) {
            var _a;
            return ((_a = adapter.getAttributeValue(elem, name)) === null || _a === void 0 ? void 0 : _a.substr(len).toLowerCase()) === value && next(elem);
          };
        }
        return function(elem) {
          var _a;
          return !!((_a = adapter.getAttributeValue(elem, name)) === null || _a === void 0 ? void 0 : _a.endsWith(value)) && next(elem);
        };
      },
      any: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name, value = data.value;
        if (value === "") {
          return boolbase_1.default.falseFunc;
        }
        if (shouldIgnoreCase(data, options)) {
          var regex_1 = new RegExp(escapeRegex(value), "i");
          return function anyIC(elem) {
            var attr2 = adapter.getAttributeValue(elem, name);
            return attr2 != null && attr2.length >= value.length && regex_1.test(attr2) && next(elem);
          };
        }
        return function(elem) {
          var _a;
          return !!((_a = adapter.getAttributeValue(elem, name)) === null || _a === void 0 ? void 0 : _a.includes(value)) && next(elem);
        };
      },
      not: function(next, data, options) {
        var adapter = options.adapter;
        var name = data.name;
        var value = data.value;
        if (value === "") {
          return function(elem) {
            return !!adapter.getAttributeValue(elem, name) && next(elem);
          };
        } else if (shouldIgnoreCase(data, options)) {
          value = value.toLowerCase();
          return function(elem) {
            var attr2 = adapter.getAttributeValue(elem, name);
            return (attr2 == null || attr2.length !== value.length || attr2.toLowerCase() !== value) && next(elem);
          };
        }
        return function(elem) {
          return adapter.getAttributeValue(elem, name) !== value && next(elem);
        };
      }
    };
  }
});

// node_modules/nth-check/lib/parse.js
var require_parse2 = __commonJS({
  "node_modules/nth-check/lib/parse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parse = void 0;
    var whitespace = /* @__PURE__ */ new Set([9, 10, 12, 13, 32]);
    var ZERO = "0".charCodeAt(0);
    var NINE = "9".charCodeAt(0);
    function parse2(formula) {
      formula = formula.trim().toLowerCase();
      if (formula === "even") {
        return [2, 0];
      } else if (formula === "odd") {
        return [2, 1];
      }
      var idx = 0;
      var a = 0;
      var sign = readSign();
      var number = readNumber();
      if (idx < formula.length && formula.charAt(idx) === "n") {
        idx++;
        a = sign * (number !== null && number !== void 0 ? number : 1);
        skipWhitespace();
        if (idx < formula.length) {
          sign = readSign();
          skipWhitespace();
          number = readNumber();
        } else {
          sign = number = 0;
        }
      }
      if (number === null || idx < formula.length) {
        throw new Error("n-th rule couldn't be parsed ('".concat(formula, "')"));
      }
      return [a, sign * number];
      function readSign() {
        if (formula.charAt(idx) === "-") {
          idx++;
          return -1;
        }
        if (formula.charAt(idx) === "+") {
          idx++;
        }
        return 1;
      }
      function readNumber() {
        var start = idx;
        var value = 0;
        while (idx < formula.length && formula.charCodeAt(idx) >= ZERO && formula.charCodeAt(idx) <= NINE) {
          value = value * 10 + (formula.charCodeAt(idx) - ZERO);
          idx++;
        }
        return idx === start ? null : value;
      }
      function skipWhitespace() {
        while (idx < formula.length && whitespace.has(formula.charCodeAt(idx))) {
          idx++;
        }
      }
    }
    exports.parse = parse2;
  }
});

// node_modules/nth-check/lib/compile.js
var require_compile = __commonJS({
  "node_modules/nth-check/lib/compile.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generate = exports.compile = void 0;
    var boolbase_1 = __importDefault(require_boolbase());
    function compile(parsed) {
      var a = parsed[0];
      var b = parsed[1] - 1;
      if (b < 0 && a <= 0)
        return boolbase_1.default.falseFunc;
      if (a === -1)
        return function(index) {
          return index <= b;
        };
      if (a === 0)
        return function(index) {
          return index === b;
        };
      if (a === 1)
        return b < 0 ? boolbase_1.default.trueFunc : function(index) {
          return index >= b;
        };
      var absA = Math.abs(a);
      var bMod = (b % absA + absA) % absA;
      return a > 1 ? function(index) {
        return index >= b && index % absA === bMod;
      } : function(index) {
        return index <= b && index % absA === bMod;
      };
    }
    exports.compile = compile;
    function generate(parsed) {
      var a = parsed[0];
      var b = parsed[1] - 1;
      var n = 0;
      if (a < 0) {
        var aPos_1 = -a;
        var minValue_1 = (b % aPos_1 + aPos_1) % aPos_1;
        return function() {
          var val = minValue_1 + aPos_1 * n++;
          return val > b ? null : val;
        };
      }
      if (a === 0)
        return b < 0 ? (
          // There are no result — always return `null`
          function() {
            return null;
          }
        ) : (
          // Return `b` exactly once
          function() {
            return n++ === 0 ? b : null;
          }
        );
      if (b < 0) {
        b += a * Math.ceil(-b / a);
      }
      return function() {
        return a * n++ + b;
      };
    }
    exports.generate = generate;
  }
});

// node_modules/nth-check/lib/index.js
var require_lib6 = __commonJS({
  "node_modules/nth-check/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sequence = exports.generate = exports.compile = exports.parse = void 0;
    var parse_js_1 = require_parse2();
    Object.defineProperty(exports, "parse", { enumerable: true, get: function() {
      return parse_js_1.parse;
    } });
    var compile_js_1 = require_compile();
    Object.defineProperty(exports, "compile", { enumerable: true, get: function() {
      return compile_js_1.compile;
    } });
    Object.defineProperty(exports, "generate", { enumerable: true, get: function() {
      return compile_js_1.generate;
    } });
    function nthCheck(formula) {
      return (0, compile_js_1.compile)((0, parse_js_1.parse)(formula));
    }
    exports.default = nthCheck;
    function sequence(formula) {
      return (0, compile_js_1.generate)((0, parse_js_1.parse)(formula));
    }
    exports.sequence = sequence;
  }
});

// node_modules/css-select/lib/pseudo-selectors/filters.js
var require_filters = __commonJS({
  "node_modules/css-select/lib/pseudo-selectors/filters.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.filters = void 0;
    var nth_check_1 = __importDefault(require_lib6());
    var boolbase_1 = __importDefault(require_boolbase());
    function getChildFunc(next, adapter) {
      return function(elem) {
        var parent = adapter.getParent(elem);
        return parent != null && adapter.isTag(parent) && next(elem);
      };
    }
    exports.filters = {
      contains: function(next, text, _a) {
        var adapter = _a.adapter;
        return function contains(elem) {
          return next(elem) && adapter.getText(elem).includes(text);
        };
      },
      icontains: function(next, text, _a) {
        var adapter = _a.adapter;
        var itext = text.toLowerCase();
        return function icontains(elem) {
          return next(elem) && adapter.getText(elem).toLowerCase().includes(itext);
        };
      },
      // Location specific methods
      "nth-child": function(next, rule, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var func = (0, nth_check_1.default)(rule);
        if (func === boolbase_1.default.falseFunc)
          return boolbase_1.default.falseFunc;
        if (func === boolbase_1.default.trueFunc)
          return getChildFunc(next, adapter);
        return function nthChild(elem) {
          var siblings = adapter.getSiblings(elem);
          var pos = 0;
          for (var i = 0; i < siblings.length; i++) {
            if (equals(elem, siblings[i]))
              break;
            if (adapter.isTag(siblings[i])) {
              pos++;
            }
          }
          return func(pos) && next(elem);
        };
      },
      "nth-last-child": function(next, rule, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var func = (0, nth_check_1.default)(rule);
        if (func === boolbase_1.default.falseFunc)
          return boolbase_1.default.falseFunc;
        if (func === boolbase_1.default.trueFunc)
          return getChildFunc(next, adapter);
        return function nthLastChild(elem) {
          var siblings = adapter.getSiblings(elem);
          var pos = 0;
          for (var i = siblings.length - 1; i >= 0; i--) {
            if (equals(elem, siblings[i]))
              break;
            if (adapter.isTag(siblings[i])) {
              pos++;
            }
          }
          return func(pos) && next(elem);
        };
      },
      "nth-of-type": function(next, rule, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var func = (0, nth_check_1.default)(rule);
        if (func === boolbase_1.default.falseFunc)
          return boolbase_1.default.falseFunc;
        if (func === boolbase_1.default.trueFunc)
          return getChildFunc(next, adapter);
        return function nthOfType(elem) {
          var siblings = adapter.getSiblings(elem);
          var pos = 0;
          for (var i = 0; i < siblings.length; i++) {
            var currentSibling = siblings[i];
            if (equals(elem, currentSibling))
              break;
            if (adapter.isTag(currentSibling) && adapter.getName(currentSibling) === adapter.getName(elem)) {
              pos++;
            }
          }
          return func(pos) && next(elem);
        };
      },
      "nth-last-of-type": function(next, rule, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var func = (0, nth_check_1.default)(rule);
        if (func === boolbase_1.default.falseFunc)
          return boolbase_1.default.falseFunc;
        if (func === boolbase_1.default.trueFunc)
          return getChildFunc(next, adapter);
        return function nthLastOfType(elem) {
          var siblings = adapter.getSiblings(elem);
          var pos = 0;
          for (var i = siblings.length - 1; i >= 0; i--) {
            var currentSibling = siblings[i];
            if (equals(elem, currentSibling))
              break;
            if (adapter.isTag(currentSibling) && adapter.getName(currentSibling) === adapter.getName(elem)) {
              pos++;
            }
          }
          return func(pos) && next(elem);
        };
      },
      // TODO determine the actual root element
      root: function(next, _rule, _a) {
        var adapter = _a.adapter;
        return function(elem) {
          var parent = adapter.getParent(elem);
          return (parent == null || !adapter.isTag(parent)) && next(elem);
        };
      },
      scope: function(next, rule, options, context) {
        var equals = options.equals;
        if (!context || context.length === 0) {
          return exports.filters["root"](next, rule, options);
        }
        if (context.length === 1) {
          return function(elem) {
            return equals(context[0], elem) && next(elem);
          };
        }
        return function(elem) {
          return context.includes(elem) && next(elem);
        };
      },
      hover: dynamicStatePseudo("isHovered"),
      visited: dynamicStatePseudo("isVisited"),
      active: dynamicStatePseudo("isActive")
    };
    function dynamicStatePseudo(name) {
      return function dynamicPseudo(next, _rule, _a) {
        var adapter = _a.adapter;
        var func = adapter[name];
        if (typeof func !== "function") {
          return boolbase_1.default.falseFunc;
        }
        return function active(elem) {
          return func(elem) && next(elem);
        };
      };
    }
  }
});

// node_modules/css-select/lib/pseudo-selectors/pseudos.js
var require_pseudos = __commonJS({
  "node_modules/css-select/lib/pseudo-selectors/pseudos.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.verifyPseudoArgs = exports.pseudos = void 0;
    exports.pseudos = {
      empty: function(elem, _a) {
        var adapter = _a.adapter;
        return !adapter.getChildren(elem).some(function(elem2) {
          return adapter.isTag(elem2) || adapter.getText(elem2) !== "";
        });
      },
      "first-child": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        if (adapter.prevElementSibling) {
          return adapter.prevElementSibling(elem) == null;
        }
        var firstChild = adapter.getSiblings(elem).find(function(elem2) {
          return adapter.isTag(elem2);
        });
        return firstChild != null && equals(elem, firstChild);
      },
      "last-child": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var siblings = adapter.getSiblings(elem);
        for (var i = siblings.length - 1; i >= 0; i--) {
          if (equals(elem, siblings[i]))
            return true;
          if (adapter.isTag(siblings[i]))
            break;
        }
        return false;
      },
      "first-of-type": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var siblings = adapter.getSiblings(elem);
        var elemName = adapter.getName(elem);
        for (var i = 0; i < siblings.length; i++) {
          var currentSibling = siblings[i];
          if (equals(elem, currentSibling))
            return true;
          if (adapter.isTag(currentSibling) && adapter.getName(currentSibling) === elemName) {
            break;
          }
        }
        return false;
      },
      "last-of-type": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var siblings = adapter.getSiblings(elem);
        var elemName = adapter.getName(elem);
        for (var i = siblings.length - 1; i >= 0; i--) {
          var currentSibling = siblings[i];
          if (equals(elem, currentSibling))
            return true;
          if (adapter.isTag(currentSibling) && adapter.getName(currentSibling) === elemName) {
            break;
          }
        }
        return false;
      },
      "only-of-type": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        var elemName = adapter.getName(elem);
        return adapter.getSiblings(elem).every(function(sibling) {
          return equals(elem, sibling) || !adapter.isTag(sibling) || adapter.getName(sibling) !== elemName;
        });
      },
      "only-child": function(elem, _a) {
        var adapter = _a.adapter, equals = _a.equals;
        return adapter.getSiblings(elem).every(function(sibling) {
          return equals(elem, sibling) || !adapter.isTag(sibling);
        });
      }
    };
    function verifyPseudoArgs(func, name, subselect, argIndex) {
      if (subselect === null) {
        if (func.length > argIndex) {
          throw new Error("Pseudo-class :".concat(name, " requires an argument"));
        }
      } else if (func.length === argIndex) {
        throw new Error("Pseudo-class :".concat(name, " doesn't have any arguments"));
      }
    }
    exports.verifyPseudoArgs = verifyPseudoArgs;
  }
});

// node_modules/css-select/lib/pseudo-selectors/aliases.js
var require_aliases = __commonJS({
  "node_modules/css-select/lib/pseudo-selectors/aliases.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.aliases = void 0;
    exports.aliases = {
      // Links
      "any-link": ":is(a, area, link)[href]",
      link: ":any-link:not(:visited)",
      // Forms
      // https://html.spec.whatwg.org/multipage/scripting.html#disabled-elements
      disabled: ":is(\n        :is(button, input, select, textarea, optgroup, option)[disabled],\n        optgroup[disabled] > option,\n        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)\n    )",
      enabled: ":not(:disabled)",
      checked: ":is(:is(input[type=radio], input[type=checkbox])[checked], option:selected)",
      required: ":is(input, select, textarea)[required]",
      optional: ":is(input, select, textarea):not([required])",
      // JQuery extensions
      // https://html.spec.whatwg.org/multipage/form-elements.html#concept-option-selectedness
      selected: "option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)",
      checkbox: "[type=checkbox]",
      file: "[type=file]",
      password: "[type=password]",
      radio: "[type=radio]",
      reset: "[type=reset]",
      image: "[type=image]",
      submit: "[type=submit]",
      parent: ":not(:empty)",
      header: ":is(h1, h2, h3, h4, h5, h6)",
      button: ":is(button, input[type=button])",
      input: ":is(input, textarea, select, button)",
      text: "input:is(:not([type!='']), [type=text])"
    };
  }
});

// node_modules/css-select/lib/pseudo-selectors/subselects.js
var require_subselects = __commonJS({
  "node_modules/css-select/lib/pseudo-selectors/subselects.js"(exports) {
    "use strict";
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.subselects = exports.getNextSiblings = exports.ensureIsTag = exports.PLACEHOLDER_ELEMENT = void 0;
    var boolbase_1 = __importDefault(require_boolbase());
    var sort_js_1 = require_sort();
    exports.PLACEHOLDER_ELEMENT = {};
    function ensureIsTag(next, adapter) {
      if (next === boolbase_1.default.falseFunc)
        return boolbase_1.default.falseFunc;
      return function(elem) {
        return adapter.isTag(elem) && next(elem);
      };
    }
    exports.ensureIsTag = ensureIsTag;
    function getNextSiblings(elem, adapter) {
      var siblings = adapter.getSiblings(elem);
      if (siblings.length <= 1)
        return [];
      var elemIndex = siblings.indexOf(elem);
      if (elemIndex < 0 || elemIndex === siblings.length - 1)
        return [];
      return siblings.slice(elemIndex + 1).filter(adapter.isTag);
    }
    exports.getNextSiblings = getNextSiblings;
    function copyOptions(options) {
      return {
        xmlMode: !!options.xmlMode,
        lowerCaseAttributeNames: !!options.lowerCaseAttributeNames,
        lowerCaseTags: !!options.lowerCaseTags,
        quirksMode: !!options.quirksMode,
        cacheResults: !!options.cacheResults,
        pseudos: options.pseudos,
        adapter: options.adapter,
        equals: options.equals
      };
    }
    var is = function(next, token, options, context, compileToken) {
      var func = compileToken(token, copyOptions(options), context);
      return func === boolbase_1.default.trueFunc ? next : func === boolbase_1.default.falseFunc ? boolbase_1.default.falseFunc : function(elem) {
        return func(elem) && next(elem);
      };
    };
    exports.subselects = {
      is,
      /**
       * `:matches` and `:where` are aliases for `:is`.
       */
      matches: is,
      where: is,
      not: function(next, token, options, context, compileToken) {
        var func = compileToken(token, copyOptions(options), context);
        return func === boolbase_1.default.falseFunc ? next : func === boolbase_1.default.trueFunc ? boolbase_1.default.falseFunc : function(elem) {
          return !func(elem) && next(elem);
        };
      },
      has: function(next, subselect, options, _context, compileToken) {
        var adapter = options.adapter;
        var opts = copyOptions(options);
        opts.relativeSelector = true;
        var context = subselect.some(function(s) {
          return s.some(sort_js_1.isTraversal);
        }) ? (
          // Used as a placeholder. Will be replaced with the actual element.
          [exports.PLACEHOLDER_ELEMENT]
        ) : void 0;
        var compiled = compileToken(subselect, opts, context);
        if (compiled === boolbase_1.default.falseFunc)
          return boolbase_1.default.falseFunc;
        var hasElement = ensureIsTag(compiled, adapter);
        if (context && compiled !== boolbase_1.default.trueFunc) {
          var _a = compiled.shouldTestNextSiblings, shouldTestNextSiblings_1 = _a === void 0 ? false : _a;
          return function(elem) {
            if (!next(elem))
              return false;
            context[0] = elem;
            var childs = adapter.getChildren(elem);
            var nextElements = shouldTestNextSiblings_1 ? __spreadArray(__spreadArray([], childs, true), getNextSiblings(elem, adapter), true) : childs;
            return adapter.existsOne(hasElement, nextElements);
          };
        }
        return function(elem) {
          return next(elem) && adapter.existsOne(hasElement, adapter.getChildren(elem));
        };
      }
    };
  }
});

// node_modules/css-select/lib/pseudo-selectors/index.js
var require_pseudo_selectors = __commonJS({
  "node_modules/css-select/lib/pseudo-selectors/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.compilePseudoSelector = exports.aliases = exports.pseudos = exports.filters = void 0;
    var css_what_1 = require_commonjs();
    var filters_js_1 = require_filters();
    Object.defineProperty(exports, "filters", { enumerable: true, get: function() {
      return filters_js_1.filters;
    } });
    var pseudos_js_1 = require_pseudos();
    Object.defineProperty(exports, "pseudos", { enumerable: true, get: function() {
      return pseudos_js_1.pseudos;
    } });
    var aliases_js_1 = require_aliases();
    Object.defineProperty(exports, "aliases", { enumerable: true, get: function() {
      return aliases_js_1.aliases;
    } });
    var subselects_js_1 = require_subselects();
    function compilePseudoSelector(next, selector, options, context, compileToken) {
      var _a;
      var name = selector.name, data = selector.data;
      if (Array.isArray(data)) {
        if (!(name in subselects_js_1.subselects)) {
          throw new Error("Unknown pseudo-class :".concat(name, "(").concat(data, ")"));
        }
        return subselects_js_1.subselects[name](next, data, options, context, compileToken);
      }
      var userPseudo = (_a = options.pseudos) === null || _a === void 0 ? void 0 : _a[name];
      var stringPseudo = typeof userPseudo === "string" ? userPseudo : aliases_js_1.aliases[name];
      if (typeof stringPseudo === "string") {
        if (data != null) {
          throw new Error("Pseudo ".concat(name, " doesn't have any arguments"));
        }
        var alias = (0, css_what_1.parse)(stringPseudo);
        return subselects_js_1.subselects["is"](next, alias, options, context, compileToken);
      }
      if (typeof userPseudo === "function") {
        (0, pseudos_js_1.verifyPseudoArgs)(userPseudo, name, data, 1);
        return function(elem) {
          return userPseudo(elem, data) && next(elem);
        };
      }
      if (name in filters_js_1.filters) {
        return filters_js_1.filters[name](next, data, options, context);
      }
      if (name in pseudos_js_1.pseudos) {
        var pseudo_1 = pseudos_js_1.pseudos[name];
        (0, pseudos_js_1.verifyPseudoArgs)(pseudo_1, name, data, 2);
        return function(elem) {
          return pseudo_1(elem, options, data) && next(elem);
        };
      }
      throw new Error("Unknown pseudo-class :".concat(name));
    }
    exports.compilePseudoSelector = compilePseudoSelector;
  }
});

// node_modules/css-select/lib/general.js
var require_general = __commonJS({
  "node_modules/css-select/lib/general.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.compileGeneralSelector = void 0;
    var attributes_js_1 = require_attributes();
    var index_js_1 = require_pseudo_selectors();
    var css_what_1 = require_commonjs();
    function getElementParent(node, adapter) {
      var parent = adapter.getParent(node);
      if (parent && adapter.isTag(parent)) {
        return parent;
      }
      return null;
    }
    function compileGeneralSelector(next, selector, options, context, compileToken) {
      var adapter = options.adapter, equals = options.equals;
      switch (selector.type) {
        case css_what_1.SelectorType.PseudoElement: {
          throw new Error("Pseudo-elements are not supported by css-select");
        }
        case css_what_1.SelectorType.ColumnCombinator: {
          throw new Error("Column combinators are not yet supported by css-select");
        }
        case css_what_1.SelectorType.Attribute: {
          if (selector.namespace != null) {
            throw new Error("Namespaced attributes are not yet supported by css-select");
          }
          if (!options.xmlMode || options.lowerCaseAttributeNames) {
            selector.name = selector.name.toLowerCase();
          }
          return attributes_js_1.attributeRules[selector.action](next, selector, options);
        }
        case css_what_1.SelectorType.Pseudo: {
          return (0, index_js_1.compilePseudoSelector)(next, selector, options, context, compileToken);
        }
        // Tags
        case css_what_1.SelectorType.Tag: {
          if (selector.namespace != null) {
            throw new Error("Namespaced tag names are not yet supported by css-select");
          }
          var name_1 = selector.name;
          if (!options.xmlMode || options.lowerCaseTags) {
            name_1 = name_1.toLowerCase();
          }
          return function tag(elem) {
            return adapter.getName(elem) === name_1 && next(elem);
          };
        }
        // Traversal
        case css_what_1.SelectorType.Descendant: {
          if (options.cacheResults === false || typeof WeakSet === "undefined") {
            return function descendant(elem) {
              var current = elem;
              while (current = getElementParent(current, adapter)) {
                if (next(current)) {
                  return true;
                }
              }
              return false;
            };
          }
          var isFalseCache_1 = /* @__PURE__ */ new WeakSet();
          return function cachedDescendant(elem) {
            var current = elem;
            while (current = getElementParent(current, adapter)) {
              if (!isFalseCache_1.has(current)) {
                if (adapter.isTag(current) && next(current)) {
                  return true;
                }
                isFalseCache_1.add(current);
              }
            }
            return false;
          };
        }
        case "_flexibleDescendant": {
          return function flexibleDescendant(elem) {
            var current = elem;
            do {
              if (next(current))
                return true;
            } while (current = getElementParent(current, adapter));
            return false;
          };
        }
        case css_what_1.SelectorType.Parent: {
          return function parent(elem) {
            return adapter.getChildren(elem).some(function(elem2) {
              return adapter.isTag(elem2) && next(elem2);
            });
          };
        }
        case css_what_1.SelectorType.Child: {
          return function child(elem) {
            var parent = adapter.getParent(elem);
            return parent != null && adapter.isTag(parent) && next(parent);
          };
        }
        case css_what_1.SelectorType.Sibling: {
          return function sibling(elem) {
            var siblings = adapter.getSiblings(elem);
            for (var i = 0; i < siblings.length; i++) {
              var currentSibling = siblings[i];
              if (equals(elem, currentSibling))
                break;
              if (adapter.isTag(currentSibling) && next(currentSibling)) {
                return true;
              }
            }
            return false;
          };
        }
        case css_what_1.SelectorType.Adjacent: {
          if (adapter.prevElementSibling) {
            return function adjacent(elem) {
              var previous = adapter.prevElementSibling(elem);
              return previous != null && next(previous);
            };
          }
          return function adjacent(elem) {
            var siblings = adapter.getSiblings(elem);
            var lastElement;
            for (var i = 0; i < siblings.length; i++) {
              var currentSibling = siblings[i];
              if (equals(elem, currentSibling))
                break;
              if (adapter.isTag(currentSibling)) {
                lastElement = currentSibling;
              }
            }
            return !!lastElement && next(lastElement);
          };
        }
        case css_what_1.SelectorType.Universal: {
          if (selector.namespace != null && selector.namespace !== "*") {
            throw new Error("Namespaced universal selectors are not yet supported by css-select");
          }
          return next;
        }
      }
    }
    exports.compileGeneralSelector = compileGeneralSelector;
  }
});

// node_modules/css-select/lib/compile.js
var require_compile2 = __commonJS({
  "node_modules/css-select/lib/compile.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.compileToken = exports.compileUnsafe = exports.compile = void 0;
    var css_what_1 = require_commonjs();
    var boolbase_1 = __importDefault(require_boolbase());
    var sort_js_1 = __importStar(require_sort());
    var general_js_1 = require_general();
    var subselects_js_1 = require_subselects();
    function compile(selector, options, context) {
      var next = compileUnsafe(selector, options, context);
      return (0, subselects_js_1.ensureIsTag)(next, options.adapter);
    }
    exports.compile = compile;
    function compileUnsafe(selector, options, context) {
      var token = typeof selector === "string" ? (0, css_what_1.parse)(selector) : selector;
      return compileToken(token, options, context);
    }
    exports.compileUnsafe = compileUnsafe;
    function includesScopePseudo(t) {
      return t.type === css_what_1.SelectorType.Pseudo && (t.name === "scope" || Array.isArray(t.data) && t.data.some(function(data) {
        return data.some(includesScopePseudo);
      }));
    }
    var DESCENDANT_TOKEN = { type: css_what_1.SelectorType.Descendant };
    var FLEXIBLE_DESCENDANT_TOKEN = {
      type: "_flexibleDescendant"
    };
    var SCOPE_TOKEN = {
      type: css_what_1.SelectorType.Pseudo,
      name: "scope",
      data: null
    };
    function absolutize(token, _a, context) {
      var adapter = _a.adapter;
      var hasContext = !!(context === null || context === void 0 ? void 0 : context.every(function(e) {
        var parent = adapter.isTag(e) && adapter.getParent(e);
        return e === subselects_js_1.PLACEHOLDER_ELEMENT || parent && adapter.isTag(parent);
      }));
      for (var _i = 0, token_1 = token; _i < token_1.length; _i++) {
        var t = token_1[_i];
        if (t.length > 0 && (0, sort_js_1.isTraversal)(t[0]) && t[0].type !== css_what_1.SelectorType.Descendant) {
        } else if (hasContext && !t.some(includesScopePseudo)) {
          t.unshift(DESCENDANT_TOKEN);
        } else {
          continue;
        }
        t.unshift(SCOPE_TOKEN);
      }
    }
    function compileToken(token, options, context) {
      var _a;
      token.forEach(sort_js_1.default);
      context = (_a = options.context) !== null && _a !== void 0 ? _a : context;
      var isArrayContext = Array.isArray(context);
      var finalContext = context && (Array.isArray(context) ? context : [context]);
      if (options.relativeSelector !== false) {
        absolutize(token, options, finalContext);
      } else if (token.some(function(t) {
        return t.length > 0 && (0, sort_js_1.isTraversal)(t[0]);
      })) {
        throw new Error("Relative selectors are not allowed when the `relativeSelector` option is disabled");
      }
      var shouldTestNextSiblings = false;
      var query = token.map(function(rules) {
        if (rules.length >= 2) {
          var first = rules[0], second = rules[1];
          if (first.type !== css_what_1.SelectorType.Pseudo || first.name !== "scope") {
          } else if (isArrayContext && second.type === css_what_1.SelectorType.Descendant) {
            rules[1] = FLEXIBLE_DESCENDANT_TOKEN;
          } else if (second.type === css_what_1.SelectorType.Adjacent || second.type === css_what_1.SelectorType.Sibling) {
            shouldTestNextSiblings = true;
          }
        }
        return compileRules(rules, options, finalContext);
      }).reduce(reduceRules, boolbase_1.default.falseFunc);
      query.shouldTestNextSiblings = shouldTestNextSiblings;
      return query;
    }
    exports.compileToken = compileToken;
    function compileRules(rules, options, context) {
      var _a;
      return rules.reduce(function(previous, rule) {
        return previous === boolbase_1.default.falseFunc ? boolbase_1.default.falseFunc : (0, general_js_1.compileGeneralSelector)(previous, rule, options, context, compileToken);
      }, (_a = options.rootFunc) !== null && _a !== void 0 ? _a : boolbase_1.default.trueFunc);
    }
    function reduceRules(a, b) {
      if (b === boolbase_1.default.falseFunc || a === boolbase_1.default.trueFunc) {
        return a;
      }
      if (a === boolbase_1.default.falseFunc || b === boolbase_1.default.trueFunc) {
        return b;
      }
      return function combine(elem) {
        return a(elem) || b(elem);
      };
    }
  }
});

// node_modules/css-select/lib/index.js
var require_lib7 = __commonJS({
  "node_modules/css-select/lib/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.aliases = exports.pseudos = exports.filters = exports.is = exports.selectOne = exports.selectAll = exports.prepareContext = exports._compileToken = exports._compileUnsafe = exports.compile = void 0;
    var DomUtils = __importStar(require_lib5());
    var boolbase_1 = __importDefault(require_boolbase());
    var compile_js_1 = require_compile2();
    var subselects_js_1 = require_subselects();
    var defaultEquals = function(a, b) {
      return a === b;
    };
    var defaultOptions = {
      adapter: DomUtils,
      equals: defaultEquals
    };
    function convertOptionFormats(options) {
      var _a, _b, _c, _d;
      var opts = options !== null && options !== void 0 ? options : defaultOptions;
      (_a = opts.adapter) !== null && _a !== void 0 ? _a : opts.adapter = DomUtils;
      (_b = opts.equals) !== null && _b !== void 0 ? _b : opts.equals = (_d = (_c = opts.adapter) === null || _c === void 0 ? void 0 : _c.equals) !== null && _d !== void 0 ? _d : defaultEquals;
      return opts;
    }
    function wrapCompile(func) {
      return function addAdapter(selector, options, context) {
        var opts = convertOptionFormats(options);
        return func(selector, opts, context);
      };
    }
    exports.compile = wrapCompile(compile_js_1.compile);
    exports._compileUnsafe = wrapCompile(compile_js_1.compileUnsafe);
    exports._compileToken = wrapCompile(compile_js_1.compileToken);
    function getSelectorFunc(searchFunc) {
      return function select(query, elements, options) {
        var opts = convertOptionFormats(options);
        if (typeof query !== "function") {
          query = (0, compile_js_1.compileUnsafe)(query, opts, elements);
        }
        var filteredElements = prepareContext(elements, opts.adapter, query.shouldTestNextSiblings);
        return searchFunc(query, filteredElements, opts);
      };
    }
    function prepareContext(elems, adapter, shouldTestNextSiblings) {
      if (shouldTestNextSiblings === void 0) {
        shouldTestNextSiblings = false;
      }
      if (shouldTestNextSiblings) {
        elems = appendNextSiblings(elems, adapter);
      }
      return Array.isArray(elems) ? adapter.removeSubsets(elems) : adapter.getChildren(elems);
    }
    exports.prepareContext = prepareContext;
    function appendNextSiblings(elem, adapter) {
      var elems = Array.isArray(elem) ? elem.slice(0) : [elem];
      var elemsLength = elems.length;
      for (var i = 0; i < elemsLength; i++) {
        var nextSiblings = (0, subselects_js_1.getNextSiblings)(elems[i], adapter);
        elems.push.apply(elems, nextSiblings);
      }
      return elems;
    }
    exports.selectAll = getSelectorFunc(function(query, elems, options) {
      return query === boolbase_1.default.falseFunc || !elems || elems.length === 0 ? [] : options.adapter.findAll(query, elems);
    });
    exports.selectOne = getSelectorFunc(function(query, elems, options) {
      return query === boolbase_1.default.falseFunc || !elems || elems.length === 0 ? null : options.adapter.findOne(query, elems);
    });
    function is(elem, query, options) {
      var opts = convertOptionFormats(options);
      return (typeof query === "function" ? query : (0, compile_js_1.compile)(query, opts))(elem);
    }
    exports.is = is;
    exports.default = exports.selectAll;
    var index_js_1 = require_pseudo_selectors();
    Object.defineProperty(exports, "filters", { enumerable: true, get: function() {
      return index_js_1.filters;
    } });
    Object.defineProperty(exports, "pseudos", { enumerable: true, get: function() {
      return index_js_1.pseudos;
    } });
    Object.defineProperty(exports, "aliases", { enumerable: true, get: function() {
      return index_js_1.aliases;
    } });
  }
});

// node_modules/node-html-parser/dist/back.js
var require_back = __commonJS({
  "node_modules/node-html-parser/dist/back.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function arr_back(arr) {
      return arr[arr.length - 1];
    }
    exports.default = arr_back;
  }
});

// node_modules/node-html-parser/dist/matcher.js
var require_matcher = __commonJS({
  "node_modules/node-html-parser/dist/matcher.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var type_1 = __importDefault(require_type());
    function isTag(node) {
      return node && node.nodeType === type_1.default.ELEMENT_NODE;
    }
    function getAttributeValue(elem, name) {
      return isTag(elem) ? elem.getAttribute(name) : void 0;
    }
    function getName(elem) {
      return (elem && elem.rawTagName || "").toLowerCase();
    }
    function getChildren(node) {
      return node && node.childNodes;
    }
    function getParent(node) {
      return node ? node.parentNode : null;
    }
    function getText(node) {
      return node.text;
    }
    function removeSubsets(nodes) {
      var idx = nodes.length;
      var node;
      var ancestor;
      var replace;
      while (--idx > -1) {
        node = ancestor = nodes[idx];
        nodes[idx] = null;
        replace = true;
        while (ancestor) {
          if (nodes.indexOf(ancestor) > -1) {
            replace = false;
            nodes.splice(idx, 1);
            break;
          }
          ancestor = getParent(ancestor);
        }
        if (replace) {
          nodes[idx] = node;
        }
      }
      return nodes;
    }
    function existsOne(test, elems) {
      return elems.some(function(elem) {
        return isTag(elem) ? test(elem) || existsOne(test, getChildren(elem)) : false;
      });
    }
    function getSiblings(node) {
      var parent = getParent(node);
      return parent ? getChildren(parent) : [];
    }
    function hasAttrib(elem, name) {
      return getAttributeValue(elem, name) !== void 0;
    }
    function findOne(test, elems) {
      var elem = null;
      for (var i = 0, l = elems === null || elems === void 0 ? void 0 : elems.length; i < l && !elem; i++) {
        var el = elems[i];
        if (test(el)) {
          elem = el;
        } else {
          var childs = getChildren(el);
          if (childs && childs.length > 0) {
            elem = findOne(test, childs);
          }
        }
      }
      return elem;
    }
    function findAll(test, nodes) {
      var result = [];
      for (var i = 0, j = nodes.length; i < j; i++) {
        if (!isTag(nodes[i]))
          continue;
        if (test(nodes[i]))
          result.push(nodes[i]);
        var childs = getChildren(nodes[i]);
        if (childs)
          result = result.concat(findAll(test, childs));
      }
      return result;
    }
    exports.default = {
      isTag,
      getAttributeValue,
      getName,
      getChildren,
      getParent,
      getText,
      removeSubsets,
      existsOne,
      getSiblings,
      hasAttrib,
      findOne,
      findAll
    };
  }
});

// node_modules/node-html-parser/dist/void-tag.js
var require_void_tag = __commonJS({
  "node_modules/node-html-parser/dist/void-tag.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var VoidTag = (
      /** @class */
      (function() {
        function VoidTag2(addClosingSlash, tags) {
          if (addClosingSlash === void 0) {
            addClosingSlash = false;
          }
          this.addClosingSlash = addClosingSlash;
          if (Array.isArray(tags)) {
            this.voidTags = tags.reduce(function(set, tag) {
              return set.add(tag.toLowerCase()).add(tag.toUpperCase()).add(tag);
            }, /* @__PURE__ */ new Set());
          } else {
            this.voidTags = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"].reduce(function(set, tag) {
              return set.add(tag.toLowerCase()).add(tag.toUpperCase()).add(tag);
            }, /* @__PURE__ */ new Set());
          }
        }
        VoidTag2.prototype.formatNode = function(tag, attrs, innerHTML) {
          var addClosingSlash = this.addClosingSlash;
          var closingSpace = addClosingSlash && attrs && !attrs.endsWith(" ") ? " " : "";
          var closingSlash = addClosingSlash ? "".concat(closingSpace, "/") : "";
          return this.isVoidElement(tag.toLowerCase()) ? "<".concat(tag).concat(attrs).concat(closingSlash, ">") : "<".concat(tag).concat(attrs, ">").concat(innerHTML, "</").concat(tag, ">");
        };
        VoidTag2.prototype.isVoidElement = function(tag) {
          return this.voidTags.has(tag);
        };
        return VoidTag2;
      })()
    );
    exports.default = VoidTag;
  }
});

// node_modules/node-html-parser/dist/nodes/text.js
var require_text = __commonJS({
  "node_modules/node-html-parser/dist/nodes/text.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var he_1 = require_he();
    var node_1 = __importDefault(require_node());
    var type_1 = __importDefault(require_type());
    var TextNode = (
      /** @class */
      (function(_super) {
        __extends(TextNode2, _super);
        function TextNode2(rawText, parentNode, range) {
          if (parentNode === void 0) {
            parentNode = null;
          }
          var _this = _super.call(this, parentNode, range) || this;
          _this.nodeType = type_1.default.TEXT_NODE;
          _this.rawTagName = "";
          _this._rawText = rawText;
          return _this;
        }
        TextNode2.prototype.clone = function() {
          return new TextNode2(this._rawText, null);
        };
        Object.defineProperty(TextNode2.prototype, "rawText", {
          get: function() {
            return this._rawText;
          },
          /**
           * Set rawText and invalidate trimmed caches
           */
          set: function(text) {
            this._rawText = text;
            this._trimmedRawText = void 0;
            this._trimmedText = void 0;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(TextNode2.prototype, "trimmedRawText", {
          /**
           * Returns raw text with all whitespace trimmed except single leading/trailing non-breaking space
           */
          get: function() {
            if (this._trimmedRawText !== void 0)
              return this._trimmedRawText;
            this._trimmedRawText = trimText(this.rawText);
            return this._trimmedRawText;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(TextNode2.prototype, "trimmedText", {
          /**
           * Returns text with all whitespace trimmed except single leading/trailing non-breaking space
           */
          get: function() {
            if (this._trimmedText !== void 0)
              return this._trimmedText;
            this._trimmedText = trimText(this.text);
            return this._trimmedText;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(TextNode2.prototype, "text", {
          /**
           * Get unescaped text value of current node and its children.
           * @return {string} text content
           */
          get: function() {
            return (0, he_1.decode)(this.rawText);
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(TextNode2.prototype, "isWhitespace", {
          /**
           * Detect if the node contains only white space.
           * @return {boolean}
           */
          get: function() {
            return /^(\s|&nbsp;)*$/.test(this.rawText);
          },
          enumerable: false,
          configurable: true
        });
        TextNode2.prototype.toString = function() {
          return this.rawText;
        };
        return TextNode2;
      })(node_1.default)
    );
    exports.default = TextNode;
    function trimText(text) {
      var i = 0;
      var startPos;
      var endPos;
      while (i >= 0 && i < text.length) {
        if (/\S/.test(text[i])) {
          if (startPos === void 0) {
            startPos = i;
            i = text.length;
          } else {
            endPos = i;
            i = void 0;
          }
        }
        if (startPos === void 0)
          i++;
        else
          i--;
      }
      if (startPos === void 0)
        startPos = 0;
      if (endPos === void 0)
        endPos = text.length - 1;
      var hasLeadingSpace = startPos > 0 && /[^\S\r\n]/.test(text[startPos - 1]);
      var hasTrailingSpace = endPos < text.length - 1 && /[^\S\r\n]/.test(text[endPos + 1]);
      return (hasLeadingSpace ? " " : "") + text.slice(startPos, endPos + 1) + (hasTrailingSpace ? " " : "");
    }
  }
});

// node_modules/node-html-parser/dist/nodes/html.js
var require_html = __commonJS({
  "node_modules/node-html-parser/dist/nodes/html.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parse = exports.base_parse = void 0;
    var css_select_1 = require_lib7();
    var he_1 = __importDefault(require_he());
    var back_1 = __importDefault(require_back());
    var matcher_1 = __importDefault(require_matcher());
    var void_tag_1 = __importDefault(require_void_tag());
    var comment_1 = __importDefault(require_comment());
    var node_1 = __importDefault(require_node());
    var text_1 = __importDefault(require_text());
    var type_1 = __importDefault(require_type());
    function decode(val) {
      return JSON.parse(JSON.stringify(he_1.default.decode(val)));
    }
    var Htags = ["h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup"];
    var Dtags = ["details", "dialog", "dd", "div", "dt"];
    var Ftags = ["fieldset", "figcaption", "figure", "footer", "form"];
    var tableTags = ["table", "td", "tr"];
    var htmlTags = ["address", "article", "aside", "blockquote", "br", "hr", "li", "main", "nav", "ol", "p", "pre", "section", "ul"];
    var kBlockElements = /* @__PURE__ */ new Set();
    function addToKBlockElement() {
      var args = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
      }
      var addToSet = function(array) {
        for (var index = 0; index < array.length; index++) {
          var element = array[index];
          kBlockElements.add(element);
          kBlockElements.add(element.toUpperCase());
        }
      };
      for (var _a = 0, args_1 = args; _a < args_1.length; _a++) {
        var arg = args_1[_a];
        addToSet(arg);
      }
    }
    addToKBlockElement(Htags, Dtags, Ftags, tableTags, htmlTags);
    var DOMTokenList = (
      /** @class */
      (function() {
        function DOMTokenList2(valuesInit, afterUpdate) {
          if (valuesInit === void 0) {
            valuesInit = [];
          }
          if (afterUpdate === void 0) {
            afterUpdate = function() {
              return null;
            };
          }
          this._set = new Set(valuesInit);
          this._afterUpdate = afterUpdate;
        }
        DOMTokenList2.prototype._validate = function(c) {
          if (/\s/.test(c)) {
            throw new Error("DOMException in DOMTokenList.add: The token '".concat(c, "' contains HTML space characters, which are not valid in tokens."));
          }
        };
        DOMTokenList2.prototype.add = function(c) {
          this._validate(c);
          this._set.add(c);
          this._afterUpdate(this);
        };
        DOMTokenList2.prototype.replace = function(c1, c2) {
          this._validate(c2);
          this._set.delete(c1);
          this._set.add(c2);
          this._afterUpdate(this);
        };
        DOMTokenList2.prototype.remove = function(c) {
          this._set.delete(c) && this._afterUpdate(this);
        };
        DOMTokenList2.prototype.toggle = function(c) {
          this._validate(c);
          if (this._set.has(c))
            this._set.delete(c);
          else
            this._set.add(c);
          this._afterUpdate(this);
        };
        DOMTokenList2.prototype.contains = function(c) {
          return this._set.has(c);
        };
        Object.defineProperty(DOMTokenList2.prototype, "length", {
          get: function() {
            return this._set.size;
          },
          enumerable: false,
          configurable: true
        });
        DOMTokenList2.prototype.values = function() {
          return this._set.values();
        };
        Object.defineProperty(DOMTokenList2.prototype, "value", {
          get: function() {
            return Array.from(this._set.values());
          },
          enumerable: false,
          configurable: true
        });
        DOMTokenList2.prototype.toString = function() {
          return Array.from(this._set.values()).join(" ");
        };
        return DOMTokenList2;
      })()
    );
    var HTMLElement = (
      /** @class */
      (function(_super) {
        __extends(HTMLElement2, _super);
        function HTMLElement2(tagName, keyAttrs, rawAttrs, parentNode, range, voidTag, _parseOptions) {
          if (rawAttrs === void 0) {
            rawAttrs = "";
          }
          if (parentNode === void 0) {
            parentNode = null;
          }
          if (voidTag === void 0) {
            voidTag = new void_tag_1.default();
          }
          if (_parseOptions === void 0) {
            _parseOptions = {};
          }
          var _this = _super.call(this, parentNode, range) || this;
          _this.rawAttrs = rawAttrs;
          _this.voidTag = voidTag;
          _this.nodeType = type_1.default.ELEMENT_NODE;
          _this.rawTagName = tagName;
          _this.rawAttrs = rawAttrs || "";
          _this.id = keyAttrs.id || "";
          _this.childNodes = [];
          _this._parseOptions = _parseOptions;
          _this.classList = new DOMTokenList(
            keyAttrs.class ? keyAttrs.class.split(/\s+/) : [],
            function(classList) {
              return _this.setAttribute("class", classList.toString());
            }
            // eslint-disable-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
          );
          if (keyAttrs.id) {
            if (!rawAttrs) {
              _this.rawAttrs = 'id="'.concat(keyAttrs.id, '"');
            }
          }
          if (keyAttrs.class) {
            if (!rawAttrs) {
              var cls = 'class="'.concat(_this.classList.toString(), '"');
              if (_this.rawAttrs) {
                _this.rawAttrs += " ".concat(cls);
              } else {
                _this.rawAttrs = cls;
              }
            }
          }
          return _this;
        }
        HTMLElement2.prototype.quoteAttribute = function(attr2) {
          if (attr2 == null) {
            return "null";
          }
          return JSON.stringify(attr2.replace(/"/g, "&quot;")).replace(/\\t/g, "	").replace(/\\n/g, "\n").replace(/\\r/g, "\r").replace(/\\/g, "");
        };
        HTMLElement2.prototype.removeChild = function(node) {
          this.childNodes = this.childNodes.filter(function(child) {
            return child !== node;
          });
          return this;
        };
        HTMLElement2.prototype.exchangeChild = function(oldNode, newNode) {
          var children = this.childNodes;
          this.childNodes = children.map(function(child) {
            if (child === oldNode) {
              return newNode;
            }
            return child;
          });
          return this;
        };
        Object.defineProperty(HTMLElement2.prototype, "tagName", {
          get: function() {
            return this.rawTagName ? this.rawTagName.toUpperCase() : this.rawTagName;
          },
          set: function(newname) {
            this.rawTagName = newname.toLowerCase();
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "localName", {
          get: function() {
            return this.rawTagName.toLowerCase();
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "isVoidElement", {
          get: function() {
            return this.voidTag.isVoidElement(this.localName);
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "rawText", {
          /**
           * Get escpaed (as-it) text value of current node and its children.
           * @return {string} text content
           */
          get: function() {
            if (/^br$/i.test(this.rawTagName)) {
              return "\n";
            }
            return this.childNodes.reduce(function(pre, cur) {
              return pre += cur.rawText;
            }, "");
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "textContent", {
          get: function() {
            return decode(this.rawText);
          },
          set: function(val) {
            var content = [new text_1.default(val, this)];
            this.childNodes = content;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "text", {
          /**
           * Get unescaped text value of current node and its children.
           * @return {string} text content
           */
          get: function() {
            return decode(this.rawText);
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "structuredText", {
          /**
           * Get structured Text (with '\n' etc.)
           * @return {string} structured text
           */
          get: function() {
            var currentBlock = [];
            var blocks = [currentBlock];
            function dfs(node) {
              if (node.nodeType === type_1.default.ELEMENT_NODE) {
                if (kBlockElements.has(node.rawTagName)) {
                  if (currentBlock.length > 0) {
                    blocks.push(currentBlock = []);
                  }
                  node.childNodes.forEach(dfs);
                  if (currentBlock.length > 0) {
                    blocks.push(currentBlock = []);
                  }
                } else {
                  node.childNodes.forEach(dfs);
                }
              } else if (node.nodeType === type_1.default.TEXT_NODE) {
                if (node.isWhitespace) {
                  currentBlock.prependWhitespace = true;
                } else {
                  var text = node.trimmedText;
                  if (currentBlock.prependWhitespace) {
                    text = " ".concat(text);
                    currentBlock.prependWhitespace = false;
                  }
                  currentBlock.push(text);
                }
              }
            }
            dfs(this);
            return blocks.map(function(block) {
              return block.join("").replace(/\s{2,}/g, " ");
            }).join("\n").replace(/\s+$/, "");
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.toString = function() {
          var tag = this.rawTagName;
          if (tag) {
            var attrs = this.rawAttrs ? " ".concat(this.rawAttrs) : "";
            return this.voidTag.formatNode(tag, attrs, this.innerHTML);
          }
          return this.innerHTML;
        };
        Object.defineProperty(HTMLElement2.prototype, "innerHTML", {
          get: function() {
            return this.childNodes.map(function(child) {
              return child.toString();
            }).join("");
          },
          set: function(content) {
            var r = parse2(content, this._parseOptions);
            var nodes = r.childNodes.length ? r.childNodes : [new text_1.default(content, this)];
            resetParent(nodes, this);
            resetParent(this.childNodes, null);
            this.childNodes = nodes;
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.set_content = function(content, options) {
          if (options === void 0) {
            options = {};
          }
          if (content instanceof node_1.default) {
            content = [content];
          } else if (typeof content == "string") {
            options = __assign(__assign({}, this._parseOptions), options);
            var r = parse2(content, options);
            content = r.childNodes.length ? r.childNodes : [new text_1.default(r.innerHTML, this)];
          }
          resetParent(this.childNodes, null);
          resetParent(content, this);
          this.childNodes = content;
          return this;
        };
        HTMLElement2.prototype.replaceWith = function() {
          var _this = this;
          var nodes = [];
          for (var _i = 0; _i < arguments.length; _i++) {
            nodes[_i] = arguments[_i];
          }
          var parent = this.parentNode;
          var content = nodes.map(function(node) {
            if (node instanceof node_1.default) {
              return [node];
            } else if (typeof node == "string") {
              var r = parse2(node, _this._parseOptions);
              return r.childNodes.length ? r.childNodes : [new text_1.default(node, _this)];
            }
            return [];
          }).flat();
          var idx = parent.childNodes.findIndex(function(child) {
            return child === _this;
          });
          resetParent([this], null);
          parent.childNodes = __spreadArray(__spreadArray(__spreadArray([], parent.childNodes.slice(0, idx), true), resetParent(content, parent), true), parent.childNodes.slice(idx + 1), true);
          return this;
        };
        Object.defineProperty(HTMLElement2.prototype, "outerHTML", {
          get: function() {
            return this.toString();
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.trimRight = function(pattern) {
          for (var i = 0; i < this.childNodes.length; i++) {
            var childNode = this.childNodes[i];
            if (childNode.nodeType === type_1.default.ELEMENT_NODE) {
              childNode.trimRight(pattern);
            } else {
              var index = childNode.rawText.search(pattern);
              if (index > -1) {
                childNode.rawText = childNode.rawText.substr(0, index);
                this.childNodes.length = i + 1;
              }
            }
          }
          return this;
        };
        Object.defineProperty(HTMLElement2.prototype, "structure", {
          /**
           * Get DOM structure
           * @return {string} structure
           */
          get: function() {
            var res = [];
            var indention = 0;
            function write(str) {
              res.push("  ".repeat(indention) + str);
            }
            function dfs(node) {
              var idStr = node.id ? "#".concat(node.id) : "";
              var classStr = node.classList.length ? ".".concat(node.classList.value.join(".")) : "";
              write("".concat(node.rawTagName).concat(idStr).concat(classStr));
              indention++;
              node.childNodes.forEach(function(childNode) {
                if (childNode.nodeType === type_1.default.ELEMENT_NODE) {
                  dfs(childNode);
                } else if (childNode.nodeType === type_1.default.TEXT_NODE) {
                  if (!childNode.isWhitespace) {
                    write("#text");
                  }
                }
              });
              indention--;
            }
            dfs(this);
            return res.join("\n");
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.removeWhitespace = function() {
          var _this = this;
          var o = 0;
          this.childNodes.forEach(function(node) {
            if (node.nodeType === type_1.default.TEXT_NODE) {
              if (node.isWhitespace) {
                return;
              }
              node.rawText = node.trimmedRawText;
            } else if (node.nodeType === type_1.default.ELEMENT_NODE) {
              node.removeWhitespace();
            }
            _this.childNodes[o++] = node;
          });
          this.childNodes.length = o;
          return this;
        };
        HTMLElement2.prototype.querySelectorAll = function(selector) {
          return (0, css_select_1.selectAll)(selector, this, {
            xmlMode: true,
            adapter: matcher_1.default
          });
        };
        HTMLElement2.prototype.querySelector = function(selector) {
          return (0, css_select_1.selectOne)(selector, this, {
            xmlMode: true,
            adapter: matcher_1.default
          });
        };
        HTMLElement2.prototype.getElementsByTagName = function(tagName) {
          var upperCasedTagName = tagName.toUpperCase();
          var re = [];
          var stack = [];
          var currentNodeReference = this;
          var index = 0;
          while (index !== void 0) {
            var child = void 0;
            do {
              child = currentNodeReference.childNodes[index++];
            } while (index < currentNodeReference.childNodes.length && child === void 0);
            if (child === void 0) {
              currentNodeReference = currentNodeReference.parentNode;
              index = stack.pop();
              continue;
            }
            if (child.nodeType === type_1.default.ELEMENT_NODE) {
              if (tagName === "*" || child.tagName === upperCasedTagName)
                re.push(child);
              if (child.childNodes.length > 0) {
                stack.push(index);
                currentNodeReference = child;
                index = 0;
              }
            }
          }
          return re;
        };
        HTMLElement2.prototype.getElementById = function(id) {
          var stack = [];
          var currentNodeReference = this;
          var index = 0;
          while (index !== void 0) {
            var child = void 0;
            do {
              child = currentNodeReference.childNodes[index++];
            } while (index < currentNodeReference.childNodes.length && child === void 0);
            if (child === void 0) {
              currentNodeReference = currentNodeReference.parentNode;
              index = stack.pop();
              continue;
            }
            if (child.nodeType === type_1.default.ELEMENT_NODE) {
              if (child.id === id) {
                return child;
              }
              ;
              if (child.childNodes.length > 0) {
                stack.push(index);
                currentNodeReference = child;
                index = 0;
              }
            }
          }
          return null;
        };
        HTMLElement2.prototype.closest = function(selector) {
          var mapChild = /* @__PURE__ */ new Map();
          var el = this;
          var old = null;
          function findOne(test, elems) {
            var elem = null;
            for (var i = 0, l = elems.length; i < l && !elem; i++) {
              var el_1 = elems[i];
              if (test(el_1)) {
                elem = el_1;
              } else {
                var child = mapChild.get(el_1);
                if (child) {
                  elem = findOne(test, [child]);
                }
              }
            }
            return elem;
          }
          while (el) {
            mapChild.set(el, old);
            old = el;
            el = el.parentNode;
          }
          el = this;
          while (el) {
            var e = (0, css_select_1.selectOne)(selector, el, {
              xmlMode: true,
              adapter: __assign(__assign({}, matcher_1.default), { getChildren: function(node) {
                var child = mapChild.get(node);
                return child && [child];
              }, getSiblings: function(node) {
                return [node];
              }, findOne, findAll: function() {
                return [];
              } })
            });
            if (e) {
              return e;
            }
            el = el.parentNode;
          }
          return null;
        };
        HTMLElement2.prototype.appendChild = function(node) {
          node.remove();
          this.childNodes.push(node);
          node.parentNode = this;
          return node;
        };
        Object.defineProperty(HTMLElement2.prototype, "firstChild", {
          /**
           * Get first child node
           * @return {Node | undefined} first child node; or undefined if none
           */
          get: function() {
            return this.childNodes[0];
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "lastChild", {
          /**
           * Get last child node
           * @return {Node | undefined} last child node; or undefined if none
           */
          get: function() {
            return (0, back_1.default)(this.childNodes);
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "attrs", {
          /**
           * Get attributes
           * @access private
           * @return {Object} parsed and unescaped attributes
           */
          get: function() {
            if (this._attrs) {
              return this._attrs;
            }
            this._attrs = {};
            var attrs = this.rawAttributes;
            for (var key in attrs) {
              var val = attrs[key] || "";
              this._attrs[key.toLowerCase()] = decode(val);
            }
            return this._attrs;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "attributes", {
          get: function() {
            var ret_attrs = {};
            var attrs = this.rawAttributes;
            for (var key in attrs) {
              var val = attrs[key] || "";
              ret_attrs[key] = decode(val);
            }
            return ret_attrs;
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "rawAttributes", {
          /**
           * Get escaped (as-is) attributes
           * @return {Object} parsed attributes
           */
          get: function() {
            if (this._rawAttrs) {
              return this._rawAttrs;
            }
            var attrs = {};
            if (this.rawAttrs) {
              var re = /([a-zA-Z()[\]#@$.?:][a-zA-Z0-9-_:()[\]#]*)(?:\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+))?/g;
              var match = void 0;
              while (match = re.exec(this.rawAttrs)) {
                var key = match[1];
                var val = match[2] || null;
                if (val && (val[0] === "'" || val[0] === '"'))
                  val = val.slice(1, val.length - 1);
                attrs[key] = attrs[key] || val;
              }
            }
            this._rawAttrs = attrs;
            return attrs;
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.removeAttribute = function(key) {
          var _this = this;
          var attrs = this.rawAttributes;
          delete attrs[key];
          if (this._attrs) {
            delete this._attrs[key];
          }
          this.rawAttrs = Object.keys(attrs).map(function(name) {
            var val = _this.quoteAttribute(attrs[name]);
            if (val === "null" || val === '""')
              return name;
            return "".concat(name, "=").concat(val);
          }).join(" ");
          if (key === "id") {
            this.id = "";
          }
          return this;
        };
        HTMLElement2.prototype.hasAttribute = function(key) {
          return key.toLowerCase() in this.attrs;
        };
        HTMLElement2.prototype.getAttribute = function(key) {
          return this.attrs[key.toLowerCase()];
        };
        HTMLElement2.prototype.setAttribute = function(key, value) {
          var _this = this;
          if (arguments.length < 2) {
            throw new Error("Failed to execute 'setAttribute' on 'Element'");
          }
          var k2 = key.toLowerCase();
          var attrs = this.rawAttributes;
          for (var k in attrs) {
            if (k.toLowerCase() === k2) {
              key = k;
              break;
            }
          }
          attrs[key] = String(value);
          if (this._attrs) {
            this._attrs[k2] = decode(attrs[key]);
          }
          this.rawAttrs = Object.keys(attrs).map(function(name) {
            var val = _this.quoteAttribute(attrs[name]);
            if (val === "null" || val === '""')
              return name;
            return "".concat(name, "=").concat(val);
          }).join(" ");
          if (key === "id") {
            this.id = value;
          }
          return this;
        };
        HTMLElement2.prototype.setAttributes = function(attributes) {
          var _this = this;
          if (this._attrs) {
            delete this._attrs;
          }
          if (this._rawAttrs) {
            delete this._rawAttrs;
          }
          this.rawAttrs = Object.keys(attributes).map(function(name) {
            var val = attributes[name];
            if (val === "null" || val === '""')
              return name;
            return "".concat(name, "=").concat(_this.quoteAttribute(String(val)));
          }).join(" ");
          return this;
        };
        HTMLElement2.prototype.insertAdjacentHTML = function(where, html) {
          var _a, _b, _c;
          var _this = this;
          if (arguments.length < 2) {
            throw new Error("2 arguments required");
          }
          var p = parse2(html, this._parseOptions);
          if (where === "afterend") {
            var idx = this.parentNode.childNodes.findIndex(function(child) {
              return child === _this;
            });
            resetParent(p.childNodes, this.parentNode);
            (_a = this.parentNode.childNodes).splice.apply(_a, __spreadArray([idx + 1, 0], p.childNodes, false));
          } else if (where === "afterbegin") {
            resetParent(p.childNodes, this);
            (_b = this.childNodes).unshift.apply(_b, p.childNodes);
          } else if (where === "beforeend") {
            p.childNodes.forEach(function(n) {
              _this.appendChild(n);
            });
          } else if (where === "beforebegin") {
            var idx = this.parentNode.childNodes.findIndex(function(child) {
              return child === _this;
            });
            resetParent(p.childNodes, this.parentNode);
            (_c = this.parentNode.childNodes).splice.apply(_c, __spreadArray([idx, 0], p.childNodes, false));
          } else {
            throw new Error("The value provided ('".concat(where, "') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'"));
          }
          return this;
        };
        Object.defineProperty(HTMLElement2.prototype, "nextSibling", {
          get: function() {
            if (this.parentNode) {
              var children = this.parentNode.childNodes;
              var i = 0;
              while (i < children.length) {
                var child = children[i++];
                if (this === child)
                  return children[i] || null;
              }
              return null;
            }
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "nextElementSibling", {
          get: function() {
            if (this.parentNode) {
              var children = this.parentNode.childNodes;
              var i = 0;
              var find = false;
              while (i < children.length) {
                var child = children[i++];
                if (find) {
                  if (child instanceof HTMLElement2) {
                    return child || null;
                  }
                } else if (this === child) {
                  find = true;
                }
              }
              return null;
            }
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "previousSibling", {
          get: function() {
            if (this.parentNode) {
              var children = this.parentNode.childNodes;
              var i = children.length;
              while (i > 0) {
                var child = children[--i];
                if (this === child)
                  return children[i - 1] || null;
              }
              return null;
            }
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "previousElementSibling", {
          get: function() {
            if (this.parentNode) {
              var children = this.parentNode.childNodes;
              var i = children.length;
              var find = false;
              while (i > 0) {
                var child = children[--i];
                if (find) {
                  if (child instanceof HTMLElement2) {
                    return child || null;
                  }
                } else if (this === child) {
                  find = true;
                }
              }
              return null;
            }
          },
          enumerable: false,
          configurable: true
        });
        Object.defineProperty(HTMLElement2.prototype, "classNames", {
          get: function() {
            return this.classList.toString();
          },
          enumerable: false,
          configurable: true
        });
        HTMLElement2.prototype.clone = function() {
          return parse2(this.toString(), this._parseOptions).firstChild;
        };
        return HTMLElement2;
      })(node_1.default)
    );
    exports.default = HTMLElement;
    var kMarkupPattern = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/g;
    var kAttributePattern = /(?:^|\s)(id|class)\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+)/gi;
    var kElementsClosedByOpening = {
      li: { li: true, LI: true },
      LI: { li: true, LI: true },
      p: { p: true, div: true, P: true, DIV: true },
      P: { p: true, div: true, P: true, DIV: true },
      b: { div: true, DIV: true },
      B: { div: true, DIV: true },
      td: { td: true, th: true, TD: true, TH: true },
      TD: { td: true, th: true, TD: true, TH: true },
      th: { td: true, th: true, TD: true, TH: true },
      TH: { td: true, th: true, TD: true, TH: true },
      h1: { h1: true, H1: true },
      H1: { h1: true, H1: true },
      h2: { h2: true, H2: true },
      H2: { h2: true, H2: true },
      h3: { h3: true, H3: true },
      H3: { h3: true, H3: true },
      h4: { h4: true, H4: true },
      H4: { h4: true, H4: true },
      h5: { h5: true, H5: true },
      H5: { h5: true, H5: true },
      h6: { h6: true, H6: true },
      H6: { h6: true, H6: true }
    };
    var kElementsClosedByClosing = {
      li: { ul: true, ol: true, UL: true, OL: true },
      LI: { ul: true, ol: true, UL: true, OL: true },
      a: { div: true, DIV: true },
      A: { div: true, DIV: true },
      b: { div: true, DIV: true },
      B: { div: true, DIV: true },
      i: { div: true, DIV: true },
      I: { div: true, DIV: true },
      p: { div: true, DIV: true },
      P: { div: true, DIV: true },
      td: { tr: true, table: true, TR: true, TABLE: true },
      TD: { tr: true, table: true, TR: true, TABLE: true },
      th: { tr: true, table: true, TR: true, TABLE: true },
      TH: { tr: true, table: true, TR: true, TABLE: true }
    };
    var frameflag = "documentfragmentcontainer";
    function base_parse(data, options) {
      var _a, _b;
      if (options === void 0) {
        options = {};
      }
      var voidTag = new void_tag_1.default((_a = options === null || options === void 0 ? void 0 : options.voidTag) === null || _a === void 0 ? void 0 : _a.closingSlash, (_b = options === null || options === void 0 ? void 0 : options.voidTag) === null || _b === void 0 ? void 0 : _b.tags);
      var elements = options.blockTextElements || {
        script: true,
        noscript: true,
        style: true,
        pre: true
      };
      var element_names = Object.keys(elements);
      var kBlockTextElements = element_names.map(function(it) {
        return new RegExp("^".concat(it, "$"), "i");
      });
      var kIgnoreElements = element_names.filter(function(it) {
        return Boolean(elements[it]);
      }).map(function(it) {
        return new RegExp("^".concat(it, "$"), "i");
      });
      function element_should_be_ignore(tag) {
        return kIgnoreElements.some(function(it) {
          return it.test(tag);
        });
      }
      function is_block_text_element(tag) {
        return kBlockTextElements.some(function(it) {
          return it.test(tag);
        });
      }
      var createRange = function(startPos, endPos) {
        return [startPos - frameFlagOffset, endPos - frameFlagOffset];
      };
      var root = new HTMLElement(null, {}, "", null, [0, data.length], voidTag, options);
      var currentParent = root;
      var stack = [root];
      var lastTextPos = -1;
      var noNestedTagIndex = void 0;
      var match;
      data = "<".concat(frameflag, ">").concat(data, "</").concat(frameflag, ">");
      var lowerCaseTagName = options.lowerCaseTagName, fixNestedATags = options.fixNestedATags;
      var dataEndPos = data.length - (frameflag.length + 2);
      var frameFlagOffset = frameflag.length + 2;
      while (match = kMarkupPattern.exec(data)) {
        var matchText = match[0], leadingSlash = match[1], tagName = match[2], attributes = match[3], closingSlash = match[4];
        var matchLength = matchText.length;
        var tagStartPos = kMarkupPattern.lastIndex - matchLength;
        var tagEndPos = kMarkupPattern.lastIndex;
        if (lastTextPos > -1) {
          if (lastTextPos + matchLength < tagEndPos) {
            var text = data.substring(lastTextPos, tagStartPos);
            currentParent.appendChild(new text_1.default(text, currentParent, createRange(lastTextPos, tagStartPos)));
          }
        }
        lastTextPos = kMarkupPattern.lastIndex;
        if (tagName === frameflag)
          continue;
        if (matchText[1] === "!") {
          if (options.comment) {
            var text = data.substring(tagStartPos + 4, tagEndPos - 3);
            currentParent.appendChild(new comment_1.default(text, currentParent, createRange(tagStartPos, tagEndPos)));
          }
          continue;
        }
        if (lowerCaseTagName)
          tagName = tagName.toLowerCase();
        if (!leadingSlash) {
          var attrs = {};
          for (var attMatch = void 0; attMatch = kAttributePattern.exec(attributes); ) {
            var key = attMatch[1], val = attMatch[2];
            var isQuoted = val[0] === "'" || val[0] === '"';
            attrs[key.toLowerCase()] = isQuoted ? val.slice(1, val.length - 1) : val;
          }
          var parentTagName = currentParent.rawTagName;
          if (!closingSlash && kElementsClosedByOpening[parentTagName]) {
            if (kElementsClosedByOpening[parentTagName][tagName]) {
              stack.pop();
              currentParent = (0, back_1.default)(stack);
            }
          }
          if (fixNestedATags && (tagName === "a" || tagName === "A")) {
            if (noNestedTagIndex !== void 0) {
              stack.splice(noNestedTagIndex);
              currentParent = (0, back_1.default)(stack);
            }
            noNestedTagIndex = stack.length;
          }
          var tagEndPos_1 = kMarkupPattern.lastIndex;
          var tagStartPos_1 = tagEndPos_1 - matchLength;
          currentParent = currentParent.appendChild(
            // Initialize range (end position updated later for closed tags)
            new HTMLElement(tagName, attrs, attributes.slice(1), null, createRange(tagStartPos_1, tagEndPos_1), voidTag, options)
          );
          stack.push(currentParent);
          if (is_block_text_element(tagName)) {
            var closeMarkup = "</".concat(tagName, ">");
            var closeIndex = lowerCaseTagName ? data.toLocaleLowerCase().indexOf(closeMarkup, kMarkupPattern.lastIndex) : data.indexOf(closeMarkup, kMarkupPattern.lastIndex);
            var textEndPos = closeIndex === -1 ? dataEndPos : closeIndex;
            if (element_should_be_ignore(tagName)) {
              var text = data.substring(tagEndPos_1, textEndPos);
              if (text.length > 0 && /\S/.test(text)) {
                currentParent.appendChild(new text_1.default(text, currentParent, createRange(tagEndPos_1, textEndPos)));
              }
            }
            if (closeIndex === -1) {
              lastTextPos = kMarkupPattern.lastIndex = data.length + 1;
            } else {
              lastTextPos = kMarkupPattern.lastIndex = closeIndex + closeMarkup.length;
              leadingSlash = "/";
            }
          }
        }
        if (leadingSlash || closingSlash || voidTag.isVoidElement(tagName)) {
          while (true) {
            if (noNestedTagIndex != null && (tagName === "a" || tagName === "A"))
              noNestedTagIndex = void 0;
            if (currentParent.rawTagName === tagName) {
              currentParent.range[1] = createRange(-1, Math.max(lastTextPos, tagEndPos))[1];
              stack.pop();
              currentParent = (0, back_1.default)(stack);
              break;
            } else {
              var parentTagName = currentParent.tagName;
              if (kElementsClosedByClosing[parentTagName]) {
                if (kElementsClosedByClosing[parentTagName][tagName]) {
                  stack.pop();
                  currentParent = (0, back_1.default)(stack);
                  continue;
                }
              }
              break;
            }
          }
        }
      }
      return stack;
    }
    exports.base_parse = base_parse;
    function parse2(data, options) {
      if (options === void 0) {
        options = {};
      }
      var stack = base_parse(data, options);
      var root = stack[0];
      var _loop_1 = function() {
        var last = stack.pop();
        var oneBefore = (0, back_1.default)(stack);
        if (last.parentNode && last.parentNode.parentNode) {
          if (last.parentNode === oneBefore && last.tagName === oneBefore.tagName) {
            if (options.parseNoneClosedTags !== true) {
              oneBefore.removeChild(last);
              last.childNodes.forEach(function(child) {
                oneBefore.parentNode.appendChild(child);
              });
              stack.pop();
            }
          } else {
            if (options.parseNoneClosedTags !== true) {
              oneBefore.removeChild(last);
              last.childNodes.forEach(function(child) {
                oneBefore.appendChild(child);
              });
            }
          }
        } else {
        }
      };
      while (stack.length > 1) {
        _loop_1();
      }
      return root;
    }
    exports.parse = parse2;
    function resetParent(nodes, parent) {
      return nodes.map(function(node) {
        node.parentNode = parent;
        return node;
      });
    }
  }
});

// node_modules/node-html-parser/dist/parse.js
var require_parse3 = __commonJS({
  "node_modules/node-html-parser/dist/parse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = void 0;
    var html_1 = require_html();
    Object.defineProperty(exports, "default", { enumerable: true, get: function() {
      return html_1.parse;
    } });
  }
});

// node_modules/node-html-parser/dist/valid.js
var require_valid = __commonJS({
  "node_modules/node-html-parser/dist/valid.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var html_1 = require_html();
    function valid(data, options) {
      if (options === void 0) {
        options = {};
      }
      var stack = (0, html_1.base_parse)(data, options);
      return Boolean(stack.length === 1);
    }
    exports.default = valid;
  }
});

// node_modules/node-html-parser/dist/index.js
var require_dist = __commonJS({
  "node_modules/node-html-parser/dist/index.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NodeType = exports.TextNode = exports.Node = exports.valid = exports.CommentNode = exports.HTMLElement = exports.parse = void 0;
    var comment_1 = __importDefault(require_comment());
    exports.CommentNode = comment_1.default;
    var html_1 = __importDefault(require_html());
    exports.HTMLElement = html_1.default;
    var node_1 = __importDefault(require_node());
    exports.Node = node_1.default;
    var text_1 = __importDefault(require_text());
    exports.TextNode = text_1.default;
    var type_1 = __importDefault(require_type());
    exports.NodeType = type_1.default;
    var parse_1 = __importDefault(require_parse3());
    var valid_1 = __importDefault(require_valid());
    exports.valid = valid_1.default;
    function parse2(data, options) {
      if (options === void 0) {
        options = {};
      }
      return (0, parse_1.default)(data, options);
    }
    exports.default = parse2;
    exports.parse = parse2;
    parse2.parse = parse_1.default;
    parse2.HTMLElement = html_1.default;
    parse2.CommentNode = comment_1.default;
    parse2.valid = valid_1.default;
    parse2.Node = node_1.default;
    parse2.TextNode = text_1.default;
    parse2.NodeType = type_1.default;
  }
});

// audit/cli.mjs
var import_picocolors = __toESM(require_picocolors(), 1);
import { writeFile as writeFile2, mkdir as mkdir2 } from "node:fs/promises";
import { dirname as dirname2, join as join2 } from "node:path";

// audit/lib/util.mjs
var UA = "Mozilla/5.0 (compatible; SEOLaunchKit/2.0; +https://github.com/nordicaseo/astro-seo-launch-kit)";
var DEFAULT_TIMEOUT = 15e3;
var currentUa = UA;
function setUserAgent(ua) {
  currentUa = ua || UA;
}
function getUserAgent() {
  return currentUa;
}
function headerObj(headers) {
  const out = {};
  if (!headers) return out;
  for (const [k, v] of headers.entries()) out[k.toLowerCase()] = v;
  return out;
}
async function get(url, opts = {}) {
  const { method = "GET", redirect = "follow", timeout = DEFAULT_TIMEOUT, headers = {}, body } = opts;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method,
      redirect,
      signal: ctrl.signal,
      headers: { "user-agent": currentUa, accept: "*/*", "accept-encoding": "br, gzip", ...headers },
      body
    });
    const timeMs = Date.now() - start;
    const h = headerObj(res.headers);
    let text = "";
    if (method !== "HEAD") {
      try {
        text = await res.text();
      } catch {
        text = "";
      }
    }
    return {
      ok: res.status >= 200 && res.status < 300,
      status: res.status,
      url: res.url || url,
      requestedUrl: url,
      headers: h,
      body: text,
      timeMs,
      redirected: res.redirected,
      location: h["location"],
      error: null
    };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      url,
      requestedUrl: url,
      headers: {},
      body: "",
      timeMs: Date.now() - start,
      redirected: false,
      error: e?.name === "AbortError" ? "timeout" : e?.message || String(e)
    };
  } finally {
    clearTimeout(t);
  }
}
async function follow(url, { maxHops = 8, timeout = DEFAULT_TIMEOUT } = {}) {
  const chain = [];
  let current = url;
  for (let i = 0; i < maxHops; i++) {
    const res = await get(current, { redirect: "manual", timeout });
    if (res.status >= 300 && res.status < 400 && res.location) {
      const next = abs(res.location, current);
      chain.push({ url: current, status: res.status, location: next });
      if (chain.some((c, idx) => idx < chain.length - 1 && c.url === next)) {
        return { chain, final: res, loop: true };
      }
      current = next;
      continue;
    }
    return { chain, final: res, loop: false };
  }
  return { chain, final: await get(current, { redirect: "manual", timeout }), loop: chain.length >= maxHops };
}
function abs(href, base) {
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}
function normalizeTarget(input) {
  let t = String(input || "").trim();
  if (!/^https?:\/\//i.test(t)) t = "https://" + t;
  const u = new URL(t);
  return u;
}
function toggleWww(host) {
  return host.startsWith("www.") ? host.slice(4) : "www." + host;
}
function isPlatformDefaultDomain(host) {
  return /\.(pages\.dev|vercel\.app|netlify\.app|workers\.dev)$/i.test(host);
}
var HASHED_ASSET = /\/(?:_astro|_next\/static|_nuxt|_app\/immutable)\/[^"'\s]+\.(?:js|mjs|css)(?:\?|$)|\/assets\/[^/"'\s]+[-.][A-Za-z0-9_-]{8,}\.(?:js|mjs|css)(?:\?|$)/;
function looksLikeHtml(res) {
  if (!res) return false;
  if (/text\/html|application\/xhtml/i.test(res.headers?.["content-type"] || "")) return true;
  return /^\s*(<!doctype html|<html[\s>])/i.test((res.body || "").slice(0, 300));
}
function isRealFile(res) {
  return !!res && res.ok && !looksLikeHtml(res) && (res.body || "").trim().length > 0;
}
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker));
  return out;
}
function sameUrl(a, b) {
  const norm = (u) => {
    try {
      const x = new URL(u);
      return (x.origin + (x.pathname.replace(/\/+$/, "") || "/") + x.search).toLowerCase();
    } catch {
      return String(u || "").toLowerCase();
    }
  };
  return norm(a) === norm(b);
}

// audit/lib/dom.mjs
var import_node_html_parser = __toESM(require_dist(), 1);
function parseHtml(html) {
  return (0, import_node_html_parser.parse)(html || "", {
    lowerCaseTagName: true,
    comment: false,
    blockTextElements: { script: true, style: true, noscript: false }
  });
}
var attr = (el, name) => el ? el.getAttribute(name) : void 0;
var txt = (el) => el ? el.text.trim() : "";
function metaMap(root) {
  const map = {};
  for (const m2 of root.querySelectorAll("meta")) {
    const key = (m2.getAttribute("name") || m2.getAttribute("property") || m2.getAttribute("http-equiv") || "").toLowerCase();
    if (key && map[key] === void 0) map[key] = m2.getAttribute("content") ?? "";
  }
  return map;
}
function metaAll(root, key) {
  key = key.toLowerCase();
  return root.querySelectorAll("meta").filter(
    (m2) => (m2.getAttribute("name") || m2.getAttribute("property") || "").toLowerCase() === key
  );
}
function canonical(root) {
  const el = root.querySelector('link[rel="canonical"]');
  return el ? el.getAttribute("href") : void 0;
}
function linkRel(root, rel) {
  return root.querySelectorAll("link").filter(
    (l) => (l.getAttribute("rel") || "").toLowerCase().split(/\s+/).includes(rel)
  );
}
function jsonLd(root) {
  const out = [];
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    const raw = s.text || s.innerHTML || "";
    try {
      out.push({ raw, json: JSON.parse(raw), error: null });
    } catch (e) {
      out.push({ raw, json: null, error: e.message });
    }
  }
  return out;
}
function jsonLdNodes(root) {
  const nodes = [];
  for (const block of jsonLd(root)) {
    if (!block.json) continue;
    const items = Array.isArray(block.json) ? block.json : [block.json];
    for (const item of items) {
      if (item && Array.isArray(item["@graph"])) nodes.push(...item["@graph"]);
      else nodes.push(item);
    }
  }
  return nodes;
}
function hasSchemaType(root, type) {
  const want = String(type).toLowerCase();
  return jsonLdNodes(root).some((n) => {
    const t = n && n["@type"];
    if (!t) return false;
    const types = Array.isArray(t) ? t : [t];
    return types.some((x) => String(x).toLowerCase() === want);
  });
}
var images = (root) => root.querySelectorAll("img");
var internalLinks = (root, origin) => root.querySelectorAll("a[href]").map((a) => a.getAttribute("href")).filter(Boolean);
function domSize(root) {
  let n = 0;
  const walk = (el) => {
    if (el.nodeType === 1) n++;
    for (const c of el.childNodes || []) walk(c);
  };
  walk(root);
  return n;
}
function visibleTextLength(root) {
  const body = root.querySelector("body") || root;
  const clone = parseHtml(body.toString());
  clone.querySelectorAll("script, style, noscript, template, svg").forEach((e) => e.remove());
  return clone.text.replace(/\s+/g, " ").trim().length;
}
function robotsDirectives(root, headers = {}) {
  const m2 = metaMap(root);
  return [m2["robots"], m2["googlebot"], headers["x-robots-tag"]].filter(Boolean).join(", ").toLowerCase();
}
var MOUNT_NODES = ["#root", "#app", "#__next", "#__nuxt", "#svelte", "#q-app", "#___gatsby"];
function emptyMountNode(root) {
  for (const sel of MOUNT_NODES) {
    const el = root.querySelector(sel);
    if (el && el.querySelectorAll("*").length === 0 && !el.text.trim()) return sel;
  }
  return null;
}
function pageSignals(root) {
  const m2 = metaMap(root);
  return {
    textLen: visibleTextLength(root),
    links: root.querySelectorAll("a[href]").length,
    h1: root.querySelectorAll("h1").length,
    title: txt(root.querySelector("title")),
    description: m2["description"] || "",
    canonical: canonical(root) || "",
    emptyMount: emptyMountNode(root)
  };
}

// audit/lib/robots.mjs
function parseRobots(body) {
  const sitemaps = [];
  const groups = [];
  let cur = null;
  let lastWasAgent = false;
  for (const raw of String(body || "").split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) continue;
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim().toLowerCase();
    const val = line.slice(i + 1).trim();
    if (key === "sitemap") {
      sitemaps.push(val);
      continue;
    }
    if (key === "user-agent") {
      if (!cur || !lastWasAgent) {
        cur = { agents: [], rules: [] };
        groups.push(cur);
      }
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    if (key === "allow" || key === "disallow") {
      lastWasAgent = false;
      if (cur) cur.rules.push({ type: key, path: val });
    }
  }
  const starRules = rulesFor({ groups }, "*").rules;
  return {
    sitemaps,
    groups,
    // Kept for the older checks: the `*` group as two plain lists.
    star: {
      disallow: starRules.filter((r) => r.type === "disallow").map((r) => r.path),
      allow: starRules.filter((r) => r.type === "allow").map((r) => r.path)
    }
  };
}
function rulesFor(robots, token) {
  const t = String(token || "*").toLowerCase();
  const groups = robots?.groups || [];
  const named = t === "*" ? [] : groups.filter((g) => g.agents.includes(t));
  if (named.length) return { group: t, rules: named.flatMap((g) => g.rules) };
  const star = groups.filter((g) => g.agents.includes("*"));
  if (star.length) return { group: "*", rules: star.flatMap((g) => g.rules) };
  return { group: null, rules: [] };
}
var escapeRe = (s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
function pathRegex(pattern) {
  const anchored = pattern.endsWith("$");
  const p = anchored ? pattern.slice(0, -1) : pattern;
  return new RegExp("^" + p.split("*").map(escapeRe).join(".*") + (anchored ? "$" : ""));
}
function matchRules(rules, path) {
  let best = null;
  for (const r of rules || []) {
    if (!r.path) continue;
    let hit = false;
    try {
      hit = pathRegex(r.path).test(path);
    } catch {
      hit = false;
    }
    if (!hit) continue;
    const len = r.path.length;
    if (!best || len > best.len || len === best.len && r.type === "allow") best = { len, type: r.type, path: r.path };
  }
  return { allowed: !best || best.type === "allow", rule: best ? `${best.type === "allow" ? "Allow" : "Disallow"}: ${best.path}` : null };
}
function canFetch(robots, token, path = "/") {
  const { group, rules } = rulesFor(robots, token);
  const m2 = matchRules(rules, path || "/");
  return { allowed: m2.allowed, rule: m2.rule, group };
}

// audit/lib/bots.mjs
var BOTS = [
  {
    token: "Googlebot",
    label: "Google Search",
    kind: "search",
    ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
  },
  {
    token: "Bingbot",
    label: "Bing (also feeds Copilot and ChatGPT search)",
    kind: "search",
    ua: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"
  },
  {
    token: "OAI-SearchBot",
    label: "ChatGPT search",
    kind: "ai-search",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot"
  },
  {
    token: "ChatGPT-User",
    label: "ChatGPT (a user asked it to open the page)",
    kind: "ai-search",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"
  },
  {
    token: "PerplexityBot",
    label: "Perplexity search",
    kind: "ai-search",
    ua: "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"
  },
  {
    token: "Perplexity-User",
    label: "Perplexity (a user asked it to open the page)",
    kind: "ai-search",
    ua: "Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)"
  },
  {
    token: "Claude-SearchBot",
    label: "Claude search",
    kind: "ai-search",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)"
  },
  {
    token: "Claude-User",
    label: "Claude (a user asked it to open the page)",
    kind: "ai-search",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +https://www.anthropic.com)"
  },
  {
    token: "GPTBot",
    label: "OpenAI model training",
    kind: "ai-training",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot"
  },
  {
    token: "ClaudeBot",
    label: "Anthropic model training",
    kind: "ai-training",
    ua: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"
  },
  { token: "Google-Extended", label: "Google Gemini training control", kind: "ai-training", ua: null },
  { token: "Applebot-Extended", label: "Apple AI training control", kind: "ai-training", ua: null },
  {
    token: "CCBot",
    label: "Common Crawl (used for AI training)",
    kind: "ai-training",
    ua: "CCBot/2.0 (https://commoncrawl.org/faq/)"
  }
];
var PROBE_BOTS = BOTS.filter((b) => b.ua && ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "GPTBot", "ClaudeBot"].includes(b.token));
var BROWSER_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// audit/lib/render.mjs
var MAC = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
];
var LINUX = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser"];
var WIN = [
  "Google\\Chrome\\Application\\chrome.exe",
  "Microsoft\\Edge\\Application\\msedge.exe",
  "BraveSoftware\\Brave-Browser\\Application\\brave.exe"
];
var cached;
async function findBrowser() {
  if (cached !== void 0) return cached;
  cached = null;
  try {
    const fs = await import("node:fs");
    const path = await import("node:path");
    const exists = (p) => {
      try {
        fs.accessSync(p, fs.constants.X_OK);
        return true;
      } catch {
        return false;
      }
    };
    const env = process.env.CHROME_PATH;
    if (env && exists(env)) return cached = env;
    const candidates = [];
    if (process.platform === "darwin") {
      candidates.push(...MAC, ...MAC.map((p) => path.join(process.env.HOME || "", p)));
    } else if (process.platform === "win32") {
      for (const base of [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA]) {
        if (base) candidates.push(...WIN.map((p) => path.join(base, p)));
      }
    } else {
      for (const dir of (process.env.PATH || "").split(path.delimiter)) {
        if (dir) candidates.push(...LINUX.map((b) => path.join(dir, b)));
      }
    }
    cached = candidates.find(exists) || null;
  } catch {
    cached = null;
  }
  return cached;
}
async function screenshotFile(htmlPath, pngPath, { width = 1200, height = 675, scale = 2, timeout = 3e4 } = {}) {
  const bin = await findBrowser();
  if (!bin) return false;
  let profile;
  let fs;
  try {
    fs = await import("node:fs/promises");
    const os = await import("node:os");
    const path = await import("node:path");
    const { pathToFileURL } = await import("node:url");
    const { execFile } = await import("node:child_process");
    profile = await fs.mkdtemp(path.join(os.tmpdir(), "seo-audit-chrome-"));
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--hide-scrollbars",
      `--user-data-dir=${profile}`,
      `--window-size=${width},${height}`,
      `--force-device-scale-factor=${scale}`,
      "--virtual-time-budget=4000",
      `--screenshot=${path.resolve(pngPath)}`,
      pathToFileURL(path.resolve(htmlPath)).href
    ];
    if (typeof process.getuid === "function" && process.getuid() === 0) args.unshift("--no-sandbox");
    await new Promise((resolve) => execFile(bin, args, { timeout, windowsHide: true }, () => resolve()));
    return (await fs.stat(pngPath).catch(() => null))?.size > 0;
  } catch {
    return false;
  } finally {
    if (profile && fs) {
      try {
        await fs.rm(profile, { recursive: true, force: true });
      } catch {
      }
    }
  }
}
async function renderUrl(url, { timeout = 3e4, budget = 8e3 } = {}) {
  const bin = await findBrowser();
  if (!bin) return null;
  let profile;
  let fs;
  try {
    fs = await import("node:fs/promises");
    const os = await import("node:os");
    const path = await import("node:path");
    const { execFile } = await import("node:child_process");
    profile = await fs.mkdtemp(path.join(os.tmpdir(), "seo-audit-chrome-"));
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--hide-scrollbars",
      "--mute-audio",
      `--user-data-dir=${profile}`,
      `--user-agent=${BROWSER_UA}`,
      `--virtual-time-budget=${budget}`,
      "--dump-dom",
      url
    ];
    if (typeof process.getuid === "function" && process.getuid() === 0) args.unshift("--no-sandbox");
    const html = await new Promise((resolve) => {
      execFile(bin, args, { timeout, maxBuffer: 64 * 1024 * 1024, windowsHide: true }, (err, stdout) => {
        resolve(stdout && stdout.length > 0 ? String(stdout) : null);
      });
    });
    return html;
  } catch {
    return null;
  } finally {
    if (profile && fs) {
      try {
        await fs.rm(profile, { recursive: true, force: true });
      } catch {
      }
    }
  }
}

// audit/lib/framework.mjs
var has = (re, s) => re.test(s || "");
function detectFramework(page) {
  const html = page?.html || "";
  const h = page?.headers || {};
  const powered = `${h["x-powered-by"] || ""} ${h["server"] || ""}`;
  const generator = (html.match(/<meta[^>]+name=["']generator["'][^>]*content=["']([^"']+)/i) || [])[1] || "";
  if (has(/astro/i, generator) || has(/\/_astro\/|astro-island|data-astro-/i, html)) return { id: "astro", name: "Astro" };
  if (has(/next\.js/i, powered) || has(/\/_next\/static\/|__NEXT_DATA__|self\.__next_f/i, html)) return { id: "next", name: "Next.js" };
  if (has(/\/_nuxt\/|__NUXT__|id=["']__nuxt["']/i, html)) return { id: "nuxt", name: "Nuxt" };
  if (has(/\/_app\/immutable\/|__sveltekit/i, html)) return { id: "sveltekit", name: "SvelteKit" };
  if (has(/__remixContext|__reactRouterContext/i, html)) return { id: "remix", name: "React Router / Remix" };
  if (has(/gatsby/i, generator) || has(/id=["']___gatsby["']/i, html)) return { id: "gatsby", name: "Gatsby" };
  if (has(/wordpress/i, generator) || has(/\/wp-content\/|\/wp-includes\//i, html)) return { id: "wordpress", name: "WordPress" };
  if (has(/webflow/i, generator) || has(/data-wf-site=/i, html)) return { id: "webflow", name: "Webflow" };
  if (has(/framer/i, generator) || has(/framerusercontent\.com/i, html)) return { id: "framer", name: "Framer" };
  if (has(/shopify/i, powered) || has(/cdn\.shopify\.com/i, html)) return { id: "shopify", name: "Shopify" };
  if (has(/<div[^>]+id=["'](root|app)["'][^>]*>\s*<\/div>/i, html) || has(/\/assets\/index-[\w-]+\.js|lovable|gptengineer/i, html)) {
    return { id: "spa", name: "a client-rendered app (Vite / React single-page app)" };
  }
  return { id: "unknown", name: "an unknown stack" };
}
var HINTS = {
  "crawlability-content-in-initial-html": {
    spa: "A single-page app sends an empty page and builds the content in the browser. Prerender the public pages to HTML at build time (for Vite: a static-site plugin such as vite-react-ssg or vike), or move the marketing pages to a framework that renders on the server (Next.js, Astro, React Router framework mode). Keep the logged-in app client-rendered if you like; only public pages need HTML.",
    next: 'In Next.js, a page is in the HTML only when it renders on the server. Fetch page data in a Server Component (or generateStaticParams for static pages), not in useEffect. A "use client" component still renders on the server, but data it loads after mount is not in the HTML.'
  },
  "crawlability-sitemap-present-and-served": {
    spa: "Add a real file at public/sitemap.xml that lists every public URL on your production domain, or generate it in your build step. Check that /sitemap.xml returns XML and not your app page.",
    next: "Add app/sitemap.ts that returns every public URL with your production domain (Next.js serves it at /sitemap.xml)."
  },
  "crawlability-robots-references-sitemap": {
    spa: 'Add a real file at public/robots.txt with a line "Sitemap: https://your-domain.com/sitemap.xml".',
    next: 'Add app/robots.ts and return `sitemap: "https://your-domain.com/sitemap.xml"`.'
  },
  "foundations-robots-txt-200-text-plain": {
    spa: "Your host answers /robots.txt with the app page. Add a real file at public/robots.txt so the host serves it before the catch-all route.",
    next: "Add app/robots.ts (or public/robots.txt). Do not let a catch-all route or middleware answer /robots.txt."
  },
  "crawlability-404-real-status": {
    spa: "A catch-all rewrite to index.html answers every unknown URL with 200. Prerender the real pages and let the host return its 404 page for all other paths.",
    next: 'Call notFound() for unknown records and add app/not-found.tsx. Do not render a "not found" message with a 200 status.'
  },
  "foundations-custom-404-returns-404": {
    spa: "A catch-all rewrite to index.html answers every unknown URL with 200. Prerender the real pages and let the host return its 404 page for all other paths.",
    next: 'Call notFound() for unknown records and add app/not-found.tsx. Do not render a "not found" message with a 200 status.'
  },
  "urls-self-referencing-canonical": {
    spa: "One index.html means one <head> for all routes. Each public page needs its own canonical in the HTML the server sends, which needs prerendering or server rendering.",
    next: 'Set metadataBase in the root layout and `alternates: { canonical: "/path" }` in each page\'s metadata or generateMetadata.'
  },
  "foundations-site-config-production-url": {
    spa: 'Put <link rel="canonical" href="https://your-domain.com/"> in the HTML the server sends, with your real production domain.',
    next: 'Set `metadataBase: new URL("https://your-domain.com")` in the root layout metadata, and `alternates: { canonical: "/" }`.'
  },
  "metadata-meta-description": {
    spa: "Tags set in the browser (react-helmet and similar) are not in the HTML most crawlers read. Prerender the public pages so each one ships its own description.",
    next: "Export `metadata` (or generateMetadata) with a `description` from every page."
  },
  "metadata-title-present-and-unique": {
    spa: "One index.html gives every route the same title. Prerender the public pages so each one ships its own <title>.",
    next: "Export `metadata` (or generateMetadata) with a `title` from every page. Use a title template in the root layout."
  },
  "metadata-og-image": {
    spa: "Social and chat apps do not run JavaScript. Put og:image in the HTML the server sends, with an absolute https URL.",
    next: "Add opengraph-image.png (or opengraph-image.tsx) next to the page, or set `openGraph.images` in metadata."
  },
  "metadata-og-core-properties": {
    spa: "Social and chat apps do not run JavaScript. Put the og: tags in the HTML the server sends.",
    next: "Set `openGraph: { title, description, url, siteName, type }` in metadata."
  },
  "crawlability-no-accidental-noindex": {
    next: "Look for `robots: { index: false }` in a layout's metadata (it applies to every page below it) and for an X-Robots-Tag header in next.config or middleware."
  }
};
function frameworkHint(ruleId, frameworkId) {
  return HINTS[ruleId]?.[frameworkId];
}

// audit/lib/crawl.mjs
var MAX_CHILD_SITEMAPS = 25;
var MAX_SITEMAP_FILES = 80;
var MAX_SITEMAP_DEPTH = 3;
var MAX_SITEMAP_URLS = 5e4;
var locRe = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
var unXml = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
function extractLocs(xml) {
  const out = [];
  let m2;
  locRe.lastIndex = 0;
  while (m2 = locRe.exec(xml)) out.push(unXml(m2[1].trim()));
  return out;
}
var isSitemapXml = (res) => res.ok && /<(urlset|sitemapindex)[\s>]/i.test(res.body);
var looksLikeSitemapFile = (u) => {
  try {
    return /\.xml$/i.test(new URL(u).pathname);
  } catch {
    return false;
  }
};
async function loadSitemap(origin, robots) {
  const fetched = /* @__PURE__ */ new Map();
  const load = (url) => {
    if (!fetched.has(url)) {
      fetched.set(url, (async () => {
        if (fetched.size > MAX_SITEMAP_FILES) return { url, ok: false, error: "not read (too many sitemap files)" };
        const res = await get(url);
        if (!isSitemapXml(res)) return { url, ok: false, error: res.status || res.error };
        return {
          url,
          ok: true,
          status: res.status,
          contentType: res.headers["content-type"] || "",
          body: res.body,
          isIndex: /<sitemapindex[\s>]/i.test(res.body),
          locs: extractLocs(res.body)
        };
      })());
    }
    return fetched.get(url);
  };
  const walked = /* @__PURE__ */ new Set();
  const announced = /* @__PURE__ */ new Set();
  const childSitemaps = [];
  const childErrors = [];
  const nested = [];
  let childrenSkipped = 0;
  const splitUrlset = async (file) => {
    const probe = [...new Set(file.locs.filter(looksLikeSitemapFile))].slice(0, MAX_CHILD_SITEMAPS);
    const found = /* @__PURE__ */ new Map();
    await mapLimit(probe, 4, async (u) => {
      const f = await load(u);
      if (f.ok) found.set(u, f);
    });
    if (found.size) nested.push({ file: file.url, sitemaps: [...found.keys()], entries: new Set(file.locs).size });
    return { pages: file.locs.filter((u) => !found.has(u)), sitemaps: [...found.values()] };
  };
  const walk = async (file, depth) => {
    if (walked.has(file.url) || depth > MAX_SITEMAP_DEPTH) return [];
    walked.add(file.url);
    if (file.isIndex) {
      const children = file.locs.slice(0, MAX_CHILD_SITEMAPS);
      childSitemaps.push(...file.locs);
      childrenSkipped += file.locs.length - children.length;
      const lists3 = await mapLimit(children, 4, async (child) => {
        announced.add(child);
        const f = await load(child);
        if (!f.ok) {
          childErrors.push(`${child} -> ${f.error}`);
          return [];
        }
        return walk(f, depth + 1);
      });
      return lists3.flat();
    }
    const { pages, sitemaps } = await splitUrlset(file);
    const lists2 = await mapLimit(sitemaps, 4, (f) => walk(f, depth + 1));
    return [...pages, ...lists2.flat()];
  };
  const fromRobots = [...new Set((robots?.sitemaps || []).filter((s) => /^https?:\/\//i.test(s)))].slice(0, MAX_CHILD_SITEMAPS);
  const usual = [`${origin}/sitemap-index.xml`, `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`, `${origin}/sitemap-0.xml`];
  let entries = (await mapLimit(fromRobots, 4, load)).filter((f) => f.ok);
  for (const url of usual) {
    if (entries.length) break;
    const f = await load(url);
    if (f.ok) entries = [f];
  }
  if (!entries.length) {
    return { ok: false, url: usual[usual.length - 1], status: 0, urls: [], isIndex: false, entryUrls: [], childSitemaps: [], childErrors: [], nested: [], announced: [], childCount: 0, body: "" };
  }
  for (const f of entries) announced.add(f.url);
  const lists = [];
  for (const f of entries) lists.push(await walk(f, 0));
  const rootUrl = `${origin}/sitemap.xml`;
  if (!walked.has(rootUrl)) {
    const root = await load(rootUrl);
    if (root.ok && !root.isIndex) await splitUrlset(root);
  }
  const urls = [...new Set(lists.flat())].slice(0, MAX_SITEMAP_URLS);
  const first = entries[0];
  return {
    ok: true,
    url: first.url,
    status: first.status,
    contentType: first.contentType,
    body: first.body,
    isIndex: first.isIndex,
    entryUrls: entries.map((f) => f.url),
    childSitemaps,
    childErrors,
    childrenSkipped,
    nested,
    announced: [...announced],
    urls,
    childCount: urls.length
  };
}
function makePage(res) {
  const root = parseHtml(res.body);
  return {
    requestedUrl: res.requestedUrl,
    url: res.url,
    status: res.status,
    ok: res.ok,
    headers: res.headers,
    html: res.body,
    bytes: Buffer.byteLength(res.body || "", "utf8"),
    timeMs: res.timeMs,
    redirected: res.redirected,
    root
  };
}
function pickSample(urls, homepageUrl, n) {
  const buckets = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  for (const x of urls) {
    if (!/^https?:\/\//i.test(x) || sameUrl(x, homepageUrl)) continue;
    let key;
    try {
      const u = new URL(x);
      key = u.pathname.split("/").filter(Boolean)[0] || "/";
      if (seen.has(u.href)) continue;
      seen.add(u.href);
    } catch {
      continue;
    }
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(x);
  }
  const out = [];
  const lists = [...buckets.values()];
  for (let i = 0; out.length < n && lists.some((l) => l.length > i); i++) {
    for (const l of lists) {
      if (l[i] && out.length < n) out.push(l[i]);
    }
  }
  return out;
}
function sameOriginLinks(root, baseUrl, origin, limit) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const href of internalLinks(root, origin)) {
    try {
      const au = new URL(abs(href, baseUrl));
      au.hash = "";
      if (au.origin !== origin || sameUrl(au.href, baseUrl) || seen.has(au.href)) continue;
      seen.add(au.href);
      out.push(au.href);
    } catch {
    }
    if (out.length >= limit) break;
  }
  return out;
}
function spread(list2, max) {
  if (list2.length <= max) return list2;
  const out = [];
  for (let i = 0; i < max; i++) out.push(list2[Math.floor(i * list2.length / max)]);
  return out;
}
async function crawlSitemapUrls(sitemap, { maxUrls, host, robots }) {
  if (!sitemap.ok || !sitemap.urls.length || maxUrls <= 0) return { tested: false, entries: [], checked: 0, total: sitemap.urls.length };
  const list2 = spread(sitemap.urls.filter((u) => /^https?:\/\//i.test(u)), maxUrls);
  const entries = await mapLimit(list2, 6, async (url) => {
    const e = { url, status: 0, location: null, noindex: false, canonical: null, canonicalElsewhere: false, hostMismatch: false, blockedForGoogle: false };
    let u;
    try {
      u = new URL(url);
    } catch {
      return e;
    }
    e.hostMismatch = u.hostname !== host;
    if (e.hostMismatch) return e;
    e.blockedForGoogle = robots.ok ? !canFetch(robots, "googlebot", u.pathname + u.search).allowed : false;
    const r = await get(url, { redirect: "manual" });
    e.status = r.status;
    e.error = r.error || null;
    e.location = r.location ? abs(r.location, url) : null;
    if (r.ok && looksLikeHtml(r)) {
      const root = parseHtml(r.body);
      e.noindex = /\b(noindex|none)\b/.test(robotsDirectives(root, r.headers));
      const c = canonical(root);
      e.canonical = c ? abs(c, url) : null;
      e.canonicalElsewhere = !!e.canonical && !sameUrl(e.canonical, url);
    } else if (r.ok) {
      e.noindex = /\b(noindex|none)\b/i.test(r.headers["x-robots-tag"] || "");
    }
    return e;
  });
  return { tested: true, entries, checked: list2.length, total: sitemap.urls.length, sampled: list2.length < sitemap.urls.length };
}
async function probeImages(homepage) {
  const root = homepage.root;
  const urls = /* @__PURE__ */ new Set();
  const add = (v) => {
    if (v && !/^data:/i.test(v)) urls.add(abs(v, homepage.url));
  };
  root.querySelectorAll('link[rel="preload"]').filter((l) => (l.getAttribute("as") || "") === "image").forEach((l) => add(l.getAttribute("href")));
  root.querySelectorAll("svg image").forEach((i) => add(i.getAttribute("href") || i.getAttribute("xlink:href")));
  root.querySelectorAll("img").forEach((i) => add(i.getAttribute("src")));
  const list2 = [...urls].filter((x) => /^https?:\/\//i.test(x)).slice(0, 8);
  const items = await mapLimit(list2, 4, async (url) => {
    const r = await get(url, { method: "HEAD" });
    const cc = r.headers["cache-control"] || "";
    const m2 = cc.match(/(?:^|[\s,])max-age=(\d+)/i);
    const maxAge = m2 ? Number(m2[1]) : null;
    return { url, ok: r.ok, status: r.status, bytes: Number(r.headers["content-length"]) || null, type: r.headers["content-type"] || "", cacheControl: cc, maxAge, immutable: /immutable/i.test(cc) };
  });
  return { tested: items.length > 0, items: items.filter((i) => i.ok && /^image\//i.test(i.type)) };
}
async function probeVariants({ host, protocol, origin, homepage, slashSample }) {
  const alt = toggleWww(host);
  const main2 = homepage.url;
  const list2 = [];
  if (protocol === "https:") {
    list2.push({ kind: "http", label: "http://", url: `http://${host}/`, expect: main2 });
    list2.push({ kind: "www", label: alt.startsWith("www.") ? "www" : "no www", url: `https://${alt}/`, expect: main2 });
    list2.push({ kind: "http+www", label: `http:// + ${alt.startsWith("www.") ? "www" : "no www"}`, url: `http://${alt}/`, expect: main2 });
  } else {
    list2.push({ kind: "www", label: alt.startsWith("www.") ? "www" : "no www", url: `${protocol}//${alt}/`, expect: main2 });
  }
  list2.push({ kind: "index.html", label: "/index.html", url: `${origin}/index.html`, expect: main2 });
  list2.push({ kind: "parameter", label: "tracking parameter", url: `${origin}/?utm_source=seo-launch-kit-test`, expect: main2 });
  if (slashSample) {
    const su = new URL(slashSample.url);
    const toggled = su.pathname.endsWith("/") ? su.pathname.replace(/\/+$/, "") : su.pathname + "/";
    const c = canonical(slashSample.root);
    list2.push({ kind: "slash", label: su.pathname.endsWith("/") ? "no trailing slash" : "trailing slash", url: `${su.origin}${toggled}`, expect: c ? abs(c, slashSample.url) : slashSample.url });
  }
  return mapLimit(list2, 3, async (v) => {
    const f = await follow(v.url);
    const out = { ...v, hops: f.chain.length, chain: f.chain.map((c) => c.status), status: f.final.status, finalUrl: f.final.url || v.url, error: f.final.error || null, canonical: null };
    if (f.final.ok && looksLikeHtml(f.final)) {
      const c = canonical(parseHtml(f.final.body));
      out.canonical = c ? abs(c, out.finalUrl) : null;
    }
    out.redirectsToMain = out.hops > 0 && out.status === 200 && sameUrl(out.finalUrl, v.expect);
    out.canonicalToMain = !!out.canonical && sameUrl(out.canonical, v.expect);
    return out;
  });
}
var CHALLENGE_WORDS = /just a moment|attention required|verify you are human|are you a robot|captcha|access denied|request blocked|bot detected|security checkpoint/i;
function isChallenge(r, browserLen = 0) {
  if (/challenge|block/i.test(r.headers?.["cf-mitigated"] || "")) return true;
  const head = (r.body || "").slice(0, 6e3);
  if ([401, 403, 406, 429, 503].includes(r.status) && CHALLENGE_WORDS.test(head)) return true;
  return r.ok && browserLen > 2e3 && r.body.length < browserLen * 0.3 && CHALLENGE_WORDS.test(head);
}
async function probeBots(url) {
  const b = await get(url, { headers: { "user-agent": BROWSER_UA } });
  const browser = { status: b.status, ok: b.ok, len: b.body.length, challenge: isChallenge(b) };
  const results = await mapLimit(PROBE_BOTS, 3, async (bot) => {
    const r = await get(url, { headers: { "user-agent": bot.ua } });
    return { token: bot.token, label: bot.label, kind: bot.kind, status: r.status, ok: r.ok, error: r.error, challenge: isChallenge(r, browser.len) };
  });
  return { tested: true, browser, results };
}
async function canonicalTwin(homepage, host) {
  if (!homepage.ok) return null;
  let target;
  try {
    target = new URL(canonical(homepage.root) || "", homepage.url);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(target.protocol) || target.hostname === host || target.hostname !== toggleWww(host)) return null;
  const start = `${target.origin}/`;
  const f = await follow(start);
  const res = await get(f.final.url || start);
  if (!res.ok || looksLikeHtml(res) === false) return null;
  const page = makePage({ ...res, requestedUrl: start });
  let selfHost;
  try {
    selfHost = new URL(canonical(page.root) || "", page.url).hostname;
  } catch {
    return null;
  }
  if (new URL(page.url).hostname !== target.hostname || selfHost !== target.hostname) return null;
  page.redirectChain = f.chain;
  page.redirectLoop = f.loop;
  return { page };
}
async function buildContext(target, opts = {}) {
  const maxPages = opts.maxPages ?? 6;
  const maxUrls = opts.maxUrls ?? 200;
  const u = normalizeTarget(target);
  let origin = u.origin;
  let host = u.hostname;
  let protocol = u.protocol;
  setUserAgent(null);
  let homeFollow = await follow(u.href);
  let homeRes = await get(homeFollow.final.url || u.href);
  let uaFallback = null;
  if (!homeRes.ok && [401, 403, 406, 429, 503].includes(homeRes.status)) {
    const asBrowser = await get(homeFollow.final.url || u.href, { headers: { "user-agent": BROWSER_UA } });
    if (asBrowser.ok) {
      uaFallback = { blockedStatus: homeRes.status };
      setUserAgent(BROWSER_UA);
      homeFollow = await follow(u.href);
      homeRes = await get(homeFollow.final.url || u.href);
    }
  }
  if (!homeRes.ok) {
    throw new Error(homeRes.status === 0 ? `Could not reach ${u.href} (${homeRes.error || "network error"}). Check the address and that the site is online.` : `${u.href} answered HTTP ${homeRes.status}, also to a browser user agent, so there is no page to audit.`);
  }
  let homepage = makePage({ ...homeRes, requestedUrl: u.href });
  homepage.redirectChain = homeFollow.chain;
  homepage.redirectLoop = homeFollow.loop;
  if (homepage.ok) {
    try {
      const fu = new URL(homepage.url);
      origin = fu.origin;
      host = fu.hostname;
      protocol = fu.protocol;
    } catch {
    }
  }
  let canonicalSwitch = null;
  const twin = await canonicalTwin(homepage, host);
  if (twin) {
    canonicalSwitch = { from: homepage.url, to: twin.page.url };
    homepage = twin.page;
    const fu = new URL(homepage.url);
    origin = fu.origin;
    host = fu.hostname;
    protocol = fu.protocol;
  }
  const robotsRes = await get(`${origin}/robots.txt`);
  const robotsIsHtml = robotsRes.ok && looksLikeHtml(robotsRes);
  const robotsOk = robotsRes.ok && !robotsIsHtml;
  const robots = {
    ok: robotsOk,
    isHtml: robotsIsHtml,
    status: robotsRes.status,
    contentType: robotsRes.headers["content-type"] || "",
    body: robotsRes.body,
    ...parseRobots(robotsOk ? robotsRes.body : "")
  };
  const sitemap = await loadSitemap(origin, robots);
  const render = { requested: !!opts.render, available: false, pages: 0 };
  if (opts.render) render.available = !!await findBrowser();
  const renderPage = async (page) => {
    if (!render.available || !page.ok || !looksLikeHtml({ headers: page.headers, body: page.html })) return;
    const html = await renderUrl(page.url);
    if (!html) return;
    page.rendered = { html, root: parseHtml(html) };
    render.pages++;
  };
  await renderPage(homepage);
  let sampleUrls = pickSample(sitemap.urls.filter((x) => {
    try {
      return new URL(x).hostname === host;
    } catch {
      return false;
    }
  }), homepage.url, maxPages - 1);
  let sampleSource = "sitemap";
  if (!sampleUrls.length) {
    sampleUrls = sameOriginLinks(homepage.root, homepage.url, origin, maxPages - 1);
    sampleSource = "homepage links";
  }
  if (!sampleUrls.length && homepage.rendered) {
    sampleUrls = sameOriginLinks(homepage.rendered.root, homepage.url, origin, maxPages - 1);
    sampleSource = "links found after JavaScript ran";
  }
  const pages = [homepage];
  for (const su of sampleUrls) {
    const r = await get(su);
    const page = makePage({ ...r, requestedUrl: su });
    if (pages.some((p) => sameUrl(p.url, page.url))) continue;
    pages.push(page);
    await renderPage(page);
  }
  const sitemapCrawl = await crawlSitemapUrls(sitemap, { maxUrls, host, robots });
  const botAccess = opts.probeBots === false ? { tested: false, results: [] } : await probeBots(homepage.url);
  const redirects = {};
  if (protocol === "https:") {
    const httpProbe = await follow(`http://${host}/`);
    const last = httpProbe.chain[0];
    redirects.httpToHttps = {
      tested: true,
      ok: !!last && last.status >= 300 && last.status < 400 && /^https:/i.test(last.location || ""),
      status: last?.status ?? httpProbe.final.status,
      to: last?.location,
      permanent: last ? [301, 308].includes(last.status) : false
    };
  } else {
    redirects.httpToHttps = { tested: false };
  }
  const altHost = toggleWww(host);
  const altProbe = await follow(`${protocol}//${altHost}/`);
  const altFirst = altProbe.chain[0];
  redirects.wwwVariant = {
    tested: true,
    from: altHost,
    canonicalHost: host,
    ok: !!altFirst && altFirst.status >= 300 && altFirst.status < 400,
    status: altFirst?.status ?? altProbe.final.status,
    to: altFirst?.location,
    permanent: altFirst ? [301, 308].includes(altFirst.status) : false,
    sameContent: altProbe.final.status === 200 && !altFirst
    // serves 200 on both -> duplicate
  };
  const slashSample = pages.find((p) => {
    try {
      return new URL(p.url).pathname !== "/";
    } catch {
      return false;
    }
  });
  if (slashSample) {
    const su = new URL(slashSample.url);
    const toggled = su.pathname.endsWith("/") ? su.pathname.replace(/\/+$/, "") : su.pathname + "/";
    const probe = await follow(`${su.origin}${toggled}${su.search}`);
    const first = probe.chain[0];
    redirects.trailingSlash = {
      tested: true,
      from: toggled,
      ok: !!first && first.status >= 300 && first.status < 400,
      status: first?.status ?? probe.final.status,
      bothResolve: !first && probe.final.status === 200
    };
  } else {
    redirects.trailingSlash = { tested: false };
  }
  const variants = await probeVariants({ host, protocol, origin, homepage, slashSample });
  const imageProbe = await probeImages(homepage);
  const probe404 = await follow(`${origin}/__seo-launch-kit-404-probe-${Math.floor(homepage.timeMs)}xyz`);
  const status404 = {
    status: probe404.final.status,
    isSoft: probe404.final.status === 200,
    redirectedTo: probe404.chain.length ? probe404.chain[probe404.chain.length - 1].location : null,
    firstStatus: probe404.chain[0]?.status ?? probe404.final.status
  };
  let assetCache = { tested: false };
  const assetEl = homepage.root.querySelectorAll("link[href], script[src]").map((e) => e.getAttribute("href") || e.getAttribute("src")).find((s) => s && HASHED_ASSET.test(s));
  if (assetEl) {
    const assetUrl = abs(assetEl, homepage.url);
    const a = await get(assetUrl);
    if (a.ok && !looksLikeHtml(a)) {
      assetCache = {
        tested: true,
        url: assetUrl,
        status: a.status,
        cacheControl: a.headers["cache-control"] || "",
        immutable: /immutable/.test(a.headers["cache-control"] || "") || /max-age=(\d{6,})/.test(a.headers["cache-control"] || "")
      };
    }
  }
  const userAgent = getUserAgent();
  return {
    input: target,
    origin,
    host,
    protocol,
    homepage,
    pages,
    sampleSource,
    robots,
    sitemap,
    sitemapCrawl,
    botAccess,
    render,
    framework: detectFramework(homepage),
    userAgent,
    uaFallback,
    canonicalSwitch,
    redirects,
    variants,
    imageProbe,
    status404,
    assetCache,
    options: opts,
    psi: null
    // filled by runner if a key is provided
  };
}

// audit/lib/checks.mjs
var pass = (detail, evidence) => ({ status: "pass", detail, evidence });
var fail = (detail, evidence) => ({ status: "fail", detail, evidence });
var warn = (detail, evidence) => ({ status: "warn", detail, evidence });
var manual = (detail, evidence) => ({ status: "manual", detail, evidence });
var skip = (detail, evidence) => ({ status: "skip", detail, evidence });
var htmlPages = (ctx) => ctx.pages.filter((p) => p.ok && /html/i.test(p.headers["content-type"] || "") && p.html);
var bcp47 = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
var isAstro = (ctx) => ctx.framework?.id === "astro";
var pathOf = (url) => {
  try {
    const u = new URL(url);
    return u.pathname + u.search;
  } catch {
    return "/";
  }
};
var hasNoindex = (root, headers) => /\b(noindex|none)\b/.test(robotsDirectives(root, headers));
var list = (arr, max = 20) => arr.slice(0, max).join("\n") + (arr.length > max ? `
\u2026 and ${arr.length - max} more` : "");
var NO_JS_NOTE = "Google renders JavaScript later and not always. The crawlers of ChatGPT, Claude and Perplexity do not run JavaScript, so they get the page without this content.";
function normUrl(u) {
  try {
    const x = new URL(u);
    let path = x.pathname.replace(/\/+$/, "") || "/";
    return (x.origin + path + x.search).toLowerCase();
  } catch {
    return String(u || "").toLowerCase();
  }
}
var CHECKS = {
  // ---------------------------------------------------------------- foundations
  "foundations-site-config-production-url": (ctx) => {
    const c = canonical(ctx.homepage.root);
    if (!c) return fail(isAstro(ctx) ? "No canonical tag on the homepage \u2014 Astro `site` is likely unset." : 'No canonical tag in the homepage HTML. Add <link rel="canonical"> with your production URL.');
    if (!/^https:\/\//i.test(c)) return fail(isAstro(ctx) ? "Canonical is not absolute HTTPS \u2014 check the `site` value." : "The canonical URL is not an absolute https:// URL.", c);
    try {
      const h = new URL(c).hostname;
      if (h !== ctx.host) return fail(`Canonical host (${h}) does not match the audited host (${ctx.host}).`, c);
    } catch {
      return fail("Canonical is not a valid URL.", c);
    }
    if (/localhost|127\.0\.0\.1/.test(ctx.homepage.html)) return warn('"localhost" appears in the HTML \u2014 a development URL may have leaked into production.');
    return pass("Homepage canonical is absolute HTTPS and matches the production host.", c);
  },
  "foundations-jsonld-injection-safe": (ctx) => {
    const blocks = jsonLd(ctx.homepage.root);
    if (!blocks.length) return manual("No JSON-LD on the homepage to validate. Add Organization/WebSite schema.");
    const bad = blocks.filter((b) => b.error);
    if (bad.length) return fail(`${bad.length}/${blocks.length} JSON-LD block(s) fail to parse \u2014 likely a template-literal/escaping bug. Use set:html={JSON.stringify(...)}.`, bad[0].error);
    return pass(`${blocks.length} JSON-LD block(s) parse as valid JSON.`);
  },
  "foundations-robots-txt-200-text-plain": (ctx) => {
    if (ctx.robots.isHtml) return fail("/robots.txt returns an HTML page (your app answers every URL), so the site has no robots file. Add a real robots.txt file.");
    if (!ctx.robots.ok) return fail(`robots.txt did not return 200 (got ${ctx.robots.status}).`);
    if (!/text\/plain/i.test(ctx.robots.contentType)) return warn(`robots.txt served as "${ctx.robots.contentType}" (expected text/plain).`);
    return pass("robots.txt returns 200 with Content-Type text/plain.");
  },
  "foundations-custom-404-returns-404": (ctx) => {
    if (ctx.status404.isSoft && ctx.status404.redirectedTo) return fail(`A URL that does not exist redirects (HTTP ${ctx.status404.firstStatus}) to ${ctx.status404.redirectedTo}, which returns 200. That is a soft 404: unknown URLs must return status 404.`);
    if (ctx.status404.isSoft) return fail(isAstro(ctx) ? "A missing URL returned HTTP 200 (soft 404). Astro static 404s should yield a real 404 \u2014 set up _routes / 404 handling on your platform." : "A URL that does not exist returned HTTP 200 (soft 404). Search engines then index error pages. Unknown URLs must return status 404.");
    if (ctx.status404.status === 404 || ctx.status404.status === 410) return pass(`Missing URLs return HTTP ${ctx.status404.status}.`);
    return warn(`Missing URL returned HTTP ${ctx.status404.status} (expected 404).`);
  },
  "foundations-trailing-slash-enforced": (ctx) => {
    const t = ctx.redirects.trailingSlash;
    if (!t.tested) return manual("Could not sample a non-root page to test trailing-slash enforcement.");
    if (t.bothResolve) return warn("Both trailing-slash and non-trailing-slash forms return 200 (duplicate URLs). Enforce one with a 301.");
    if (t.ok) return pass(`The non-canonical slash form redirects (HTTP ${t.status}).`);
    return warn(`Toggled slash form returned HTTP ${t.status} \u2014 verify one canonical form is enforced.`);
  },
  "foundations-single-basehead-no-duplicate-tags": (ctx) => {
    const r = ctx.homepage.root;
    const dupes = [];
    if (r.querySelectorAll("title").length > 1) dupes.push("title");
    if (linkRel(r, "canonical").length > 1) dupes.push("canonical");
    if (metaAll(r, "viewport").length > 1) dupes.push("viewport");
    if (metaAll(r, "description").length > 1) dupes.push("description");
    if (r.querySelectorAll("meta[charset]").length > 1) dupes.push("charset");
    if (dupes.length) return fail(`Duplicate head tags found: ${dupes.join(", ")}. Centralize the <head> in one BaseHead component.`);
    return pass("No duplicate title/canonical/viewport/description/charset tags.");
  },
  "foundations-clean-lowercase-slugs": (ctx) => slugCheck(ctx),
  // -------------------------------------------------------------- crawlability
  "crawlability-no-disallow-all-production": (ctx) => {
    if (ctx.robots.isHtml) return warn("/robots.txt returns an HTML page, so there is no robots file. Crawlers assume full access, but add a real one with a Sitemap line.");
    if (!ctx.robots.ok) return warn("No robots.txt found \u2014 crawlers assume full access, but you should add one with a Sitemap line.");
    const blocked = ["*", "Googlebot", "Bingbot"].map((t) => ({ t, v: canFetch(ctx.robots, t, "/") })).filter((x) => !x.v.allowed && (x.t === "*" ? true : x.v.group !== "*"));
    if (blocked.length) {
      const names = blocked.map((x) => x.t === "*" ? "all crawlers (User-agent: *)" : x.t).join(", ");
      return fail(`robots.txt blocks the site for ${names}. The pages cannot be crawled or indexed.`, blocked.map((x) => `User-agent: ${x.t}  ->  ${x.v.rule}`).join("\n"));
    }
    const pagesBlocked = ctx.pages.filter((p) => !canFetch(ctx.robots, "googlebot", pathOf(p.url)).allowed).map((p) => p.url);
    if (pagesBlocked.length) return warn(`robots.txt blocks ${pagesBlocked.length} sampled page(s) for Googlebot.`, list(pagesBlocked));
    return pass("robots.txt lets Googlebot, Bingbot and all other crawlers fetch the site.");
  },
  "crawlability-no-accidental-noindex": (ctx) => {
    const offenders = /* @__PURE__ */ new Set();
    for (const p of htmlPages(ctx)) if (hasNoindex(p.root, p.headers)) offenders.add(p.url);
    const sc = ctx.sitemapCrawl || { entries: [], checked: 0 };
    for (const e of sc.entries) if (e.noindex) offenders.add(e.url);
    const checked = (/* @__PURE__ */ new Set([...htmlPages(ctx).map((p) => p.url), ...sc.entries.filter((e) => e.status === 200).map((e) => e.url)])).size;
    const cap = sc.sampled ? ` The sitemap has ${sc.total} URLs and ${sc.checked} were checked; raise --max-urls to check all.` : "";
    if (hasNoindex(ctx.homepage.root, ctx.homepage.headers)) return fail("The homepage carries a noindex directive. Search engines will drop the site.", list([...offenders]));
    if (offenders.size) return fail(`${offenders.size} of ${checked} pages checked carry a noindex directive.${cap}`, list([...offenders]));
    return pass(`No noindex on the ${checked} pages checked (the sitemap URLs and the page sample).${cap}`);
  },
  "crawlability-sitemap-present-and-served": (ctx) => {
    if (!ctx.sitemap.ok) return fail("No XML sitemap found at the robots.txt Sitemap: line, /sitemap-index.xml or /sitemap.xml." + (ctx.status404?.isSoft ? " (The site answers those URLs with an HTML page, not XML.)" : ""));
    const urls = ctx.sitemap.urls;
    if (!urls.length) return fail("The sitemap is served but lists no URLs.", ctx.sitemap.url);
    const wrong = /* @__PURE__ */ new Map();
    for (const u of urls) {
      try {
        const h = new URL(u).hostname;
        if (h !== ctx.host) wrong.set(h, (wrong.get(h) || 0) + 1);
      } catch {
        wrong.set("(not a URL)", (wrong.get("(not a URL)") || 0) + 1);
      }
    }
    if (wrong.size) {
      const n = [...wrong.values()].reduce((a, b) => a + b, 0);
      return fail(`${n} of ${urls.length} sitemap URLs are not on ${ctx.host}. Search engines ignore sitemap URLs for another host.`, [...wrong].map(([h, c]) => `${h}  (${c} URLs)`).join("\n"));
    }
    const nonAbs = urls.filter((u) => !/^https:\/\//i.test(u)).slice(0, 3);
    if (nonAbs.length && ctx.protocol === "https:") return warn("Sitemap contains non-HTTPS <loc> entries.", nonAbs.join("\n"));
    if (ctx.sitemap.childErrors?.length) return warn(`${ctx.sitemap.childErrors.length} child sitemap(s) in the sitemap index did not load.`, list(ctx.sitemap.childErrors));
    const more = (ctx.sitemap.entryUrls?.length || 1) - 1;
    return pass(`Sitemap served at ${ctx.sitemap.url}${more > 0 ? ` (and ${more} more named in robots.txt)` : ""} with ${ctx.sitemap.childCount} URL(s), all on ${ctx.host}.`);
  },
  "crawlability-sitemap-files-listed-in-sitemapindex": (ctx) => {
    if (!ctx.sitemap.ok) return skip("No sitemap to check.");
    const nested = ctx.sitemap.nested || [];
    if (!nested.length) return pass("No sitemap lists another sitemap file as a page.");
    const files = [...new Set(nested.flatMap((n) => n.sitemaps))];
    const known = new Set([...ctx.robots.ok ? ctx.robots.sitemaps : [], ...ctx.sitemap.announced || []].map(normUrl));
    const lost = files.filter((f) => !known.has(normUrl(f)));
    const where = nested.map((n) => n.file).join(" and ");
    const evidence = nested.map((n) => `${n.file} lists as pages:
${n.sitemaps.map((x) => `  ${x}`).join("\n")}`).join("\n");
    const allEntries = nested.every((n) => n.sitemaps.length === n.entries);
    const count = files.length === 1 ? allEntries ? "its one entry is a sitemap file" : "one of its entries is a sitemap file" : `${allEntries ? `all ${files.length}` : files.length} of its entries are sitemap files`;
    const head = `${where} is a <urlset>, and ${count}. A <urlset> lists pages; a list of sitemap files must be a <sitemapindex>.`;
    if (lost.length) {
      return fail(`${head} robots.txt does not name ${lost.length === files.length ? "these files" : `${lost.length} of these files`}, so a search engine that reads ${where} gets the sitemap files as pages and does not read the page URLs in them.`, evidence);
    }
    const inRobots = ctx.robots.ok && files.every((f) => ctx.robots.sitemaps.map(normUrl).includes(normUrl(f)));
    return warn(`${head} ${inRobots ? "robots.txt names" : "A correct sitemap index also names"} ${files.length === 1 ? "this file" : "each of these files"}, so search engines still find the pages. But a tool or a crawler that reads ${where} gets the sitemap files as pages, and not one real page.`, evidence);
  },
  "crawlability-404-real-status": (ctx) => CHECKS["foundations-custom-404-returns-404"](ctx),
  "crawlability-jsonld-pages-crawlable": (ctx) => {
    const withLd = htmlPages(ctx).filter((p) => jsonLd(p.root).length);
    if (!withLd.length) return manual("No sampled pages carry JSON-LD.");
    const bad = withLd.filter((p) => (metaMap(p.root)["robots"] || "").includes("noindex"));
    if (bad.length) return fail("Pages with structured data are noindexed.", bad.map((p) => p.url).join("\n"));
    return pass(`${withLd.length} page(s) with structured data are indexable.`);
  },
  "crawlability-robots-references-sitemap": (ctx) => {
    if (!ctx.robots.ok) return fail("No robots.txt to carry a Sitemap directive.");
    if (!ctx.robots.sitemaps.length) return fail('robots.txt has no "Sitemap:" directive.');
    const rel = ctx.robots.sitemaps.filter((s) => !/^https?:\/\//i.test(s));
    if (rel.length) return warn("Sitemap directive uses a relative URL (must be absolute).", rel.join("\n"));
    return pass("robots.txt references the sitemap with an absolute URL.", ctx.robots.sitemaps.join("\n"));
  },
  "crawlability-robots-allows-css-js": (ctx) => {
    if (!ctx.robots.ok) return pass("No robots.txt (nothing blocked).");
    const disallows = [...ctx.robots.star.disallow, ...rulesFor(ctx.robots, "googlebot").rules.filter((r) => r.type === "disallow").map((r) => r.path)];
    const bad = [...new Set(disallows)].filter((d) => /_astro|_next|_nuxt|\.css|\.js|\/assets|\/scripts|\/styles/i.test(d));
    if (bad.length) return fail("robots.txt blocks CSS/JS/asset paths \u2014 this breaks rendering for Google.", bad.join("\n"));
    return pass("robots.txt does not block CSS/JS assets.");
  },
  "crawlability-sitemap-only-indexable-canonical-urls": (ctx) => {
    const sc = ctx.sitemapCrawl;
    if (!sc?.tested) return skip("No sitemap URLs to check.");
    const own = sc.entries.filter((e) => !e.hostMismatch);
    if (!own.length) return skip("No sitemap URLs on this host to check.");
    const groups = [
      ["not found or error", own.filter((e) => e.status >= 400 || e.status === 0), (e) => `${e.url} -> ${e.status || e.error}`],
      ["redirect", own.filter((e) => e.status >= 300 && e.status < 400), (e) => `${e.url} -> ${e.status} ${e.location || ""}`],
      ["noindex", own.filter((e) => e.noindex), (e) => `${e.url} -> noindex`],
      ["canonical points to another URL", own.filter((e) => e.canonicalElsewhere && !e.noindex), (e) => `${e.url} -> canonical ${e.canonical}`],
      ["blocked for Googlebot in robots.txt", own.filter((e) => e.blockedForGoogle), (e) => `${e.url} -> blocked in robots.txt`]
    ].filter(([, items]) => items.length);
    const cap = sc.sampled ? ` The sitemap has ${sc.total} URLs and ${sc.checked} were checked; raise --max-urls to check all.` : "";
    if (groups.length) {
      const bad = new Set(groups.flatMap(([, items]) => items.map((e) => e.url))).size;
      return fail(`${bad} of ${own.length} sitemap URLs checked cannot be indexed as listed: ${groups.map(([name, items]) => `${items.length} ${name}`).join(", ")}.${cap}`, list(groups.flatMap(([, items, fmt]) => items.map(fmt))));
    }
    return pass(`All ${own.length} sitemap URLs checked return 200, are indexable and are their own canonical.${cap}`);
  },
  "crawlability-sitemap-size-and-index-submission": (ctx) => {
    if (!ctx.sitemap.ok) return fail("No sitemap found.");
    if (ctx.sitemap.childCount > 5e4) return fail(`Sitemap has ${ctx.sitemap.childCount} URLs (>50,000 limit). Split it.`);
    return pass(`Sitemap ${ctx.sitemap.isIndex ? "(index) " : ""}within size limits (${ctx.sitemap.childCount} URLs).`);
  },
  "crawlability-sitemap-valid-xml": (ctx) => {
    if (!ctx.sitemap.ok) return fail("No sitemap found.");
    if (!/^<\?xml|<(urlset|sitemapindex)/i.test(ctx.sitemap.body.trim())) return warn("Sitemap does not start with an XML declaration or urlset/sitemapindex root.");
    if (/[<>&](?![a-z#])/i.test(ctx.sitemap.body.replace(/<[^>]+>/g, ""))) return warn("Sitemap may contain unescaped entities.");
    return pass("Sitemap is well-formed XML.");
  },
  "crawlability-preview-deploys-noindexed": (ctx) => {
    if (!isPlatformDefaultDomain(ctx.host)) return pass("Audited host is a custom domain (not a preview/default domain).");
    const noindex = (metaMap(ctx.homepage.root)["robots"] || "").includes("noindex") || (ctx.homepage.headers["x-robots-tag"] || "").includes("noindex");
    return noindex ? pass("Preview/default domain is noindexed.") : fail("This is a *.pages.dev/*.vercel.app preview domain and it is NOT noindexed \u2014 it can get indexed as duplicate content.");
  },
  "crawlability-no-broken-or-orphan-pages": async (ctx) => {
    const links = [...new Set(
      ctx.homepage.root.querySelectorAll("a[href]").map((a) => abs(a.getAttribute("href"), ctx.homepage.url)).filter((u) => {
        try {
          return new URL(u).origin === ctx.origin && !u.includes("#");
        } catch {
          return false;
        }
      })
    )].slice(0, 12);
    if (!links.length) return manual("No internal links found in the homepage HTML to sample.");
    if (ctx.status404?.isSoft) return warn("Broken links cannot be detected: the site answers every URL, also wrong ones, with HTTP 200. Fix the soft 404 first.");
    const broken = [];
    for (const u of links) {
      const r = await get(u, { redirect: "manual" });
      if (r.status >= 400 || r.status === 0) broken.push(`${u} -> ${r.status || r.error}`);
    }
    if (broken.length) return fail(`${broken.length}/${links.length} sampled internal links are broken.`, broken.join("\n"));
    return pass(`All ${links.length} sampled internal links resolve.`);
  },
  "crawlability-content-in-initial-html": (ctx) => {
    const rows = htmlPages(ctx).map((p) => ({ url: p.url, raw: pageSignals(p.root), js: p.rendered ? pageSignals(p.rendered.root) : null }));
    if (!rows.length) return manual("No HTML page could be fetched.");
    const rendered = rows.filter((x) => x.js);
    if (rendered.length) {
      const jsOnly = [], partly = [], lateTags = [];
      for (const x of rendered) {
        const share = x.js.textLen ? x.raw.textLen / x.js.textLen : 1;
        const line = `${x.url}  text: ${x.raw.textLen} chars in the HTML, ${x.js.textLen} after JavaScript; links: ${x.raw.links} in the HTML, ${x.js.links} after JavaScript`;
        if (x.js.textLen >= 200 && (share < 0.25 || x.raw.textLen < 100)) jsOnly.push(line);
        else if (x.js.links >= 3 && x.raw.links === 0) jsOnly.push(line);
        else if (x.js.textLen >= 200 && share < 0.6) partly.push(line);
        const late = ["title", "description", "canonical"].filter((k) => !x.raw[k] && x.js[k]);
        if (!x.raw.h1 && x.js.h1) late.push("h1");
        if (late.length) lateTags.push(`${x.url}  only after JavaScript: ${late.join(", ")}`);
      }
      if (jsOnly.length) return fail(`${jsOnly.length} of ${rendered.length} pages have their content only after JavaScript runs. ${NO_JS_NOTE}`, list([...jsOnly, ...lateTags]));
      if (partly.length) return warn(`${partly.length} of ${rendered.length} pages have less than 60% of their text in the HTML; the rest needs JavaScript. ${NO_JS_NOTE}`, list([...partly, ...lateTags]));
      if (lateTags.length) return warn(`${lateTags.length} of ${rendered.length} pages set head tags or the H1 only after JavaScript runs. ${NO_JS_NOTE}`, list(lateTags));
      return pass(`The HTML of all ${rendered.length} pages already holds the content (compared with each page after JavaScript ran in a browser).`);
    }
    const how = ctx.render?.requested ? " No Chrome-family browser was found, so the pages were not compared with their rendered version." : " Turn rendering on to compare each page with its rendered version.";
    const shells = rows.filter((x) => x.raw.emptyMount && x.raw.textLen < 200);
    if (shells.length) return fail(`${shells.length} of ${rows.length} pages are an empty app shell: an empty ${shells[0].raw.emptyMount} element and under 200 characters of text in the HTML. ${NO_JS_NOTE}`, list(shells.map((x) => `${x.url}  ${x.raw.textLen} chars of text, ${x.raw.links} links`)));
    const thin = rows.filter((x, i) => x.raw.textLen < 200 || i === 0 && x.raw.links < 3);
    if (thin.length) return warn(`${thin.length} of ${rows.length} pages have very little text or links in the HTML. Make sure the content is not added by JavaScript only.${how}`, list(thin.map((x) => `${x.url}  ${x.raw.textLen} chars of text, ${x.raw.links} links`)));
    return pass(`All ${rows.length} pages have text and links in the HTML (homepage: ${rows[0].raw.textLen} chars, ${rows[0].raw.links} links).${how}`);
  },
  "crawlability-ai-crawler-policy-intentional": (ctx) => {
    if (!ctx.robots.ok) return pass("There is no robots.txt, so no AI crawler is blocked there.");
    const ai = BOTS.filter((b) => b.kind !== "search").map((b) => ({ ...b, v: canFetch(ctx.robots, b.token, "/") }));
    const line = (b) => `${b.token} (${b.label})  ->  ${b.v.rule} in the "User-agent: ${b.v.group}" group`;
    const search = ai.filter((b) => b.kind === "ai-search" && !b.v.allowed);
    const training = ai.filter((b) => b.kind === "ai-training" && !b.v.allowed);
    if (search.length) {
      return warn(`robots.txt blocks ${search.length} AI search crawler(s): ${search.map((b) => b.token).join(", ")}. Those assistants cannot read or cite the site. Remove the block unless you chose it.`, list([...search, ...training].map(line)));
    }
    if (training.length) return pass(`AI search crawlers are allowed. Blocked for model training: ${training.map((b) => b.token).join(", ")}. That is a valid choice and does not remove the site from AI search.`, list(training.map(line)));
    return pass("robots.txt blocks no AI crawler (search or training).");
  },
  "crawlability-bots-not-blocked-by-firewall": (ctx) => {
    const ba = ctx.botAccess;
    if (!ba?.tested) return manual("The crawler user-agent test did not run.");
    if (!ba.browser.ok || ba.browser.challenge) {
      return warn(`The homepage answered a normal browser request with HTTP ${ba.browser.status}${ba.browser.challenge ? " and a challenge page" : ""}. The site refuses requests from this network, so the crawler test gives no answer. Run the audit from another network.`);
    }
    const state = (r) => r.challenge ? `challenge page (HTTP ${r.status})` : `HTTP ${r.status || r.error}`;
    const blocked = ba.results.filter((r) => !r.ok || r.challenge);
    if (!blocked.length) return pass(`The homepage answers ${ba.results.length} crawler user agents the same as a browser (HTTP 200): ${ba.results.map((r) => r.token).join(", ")}.`);
    const evidence = list(ba.results.map((r) => `${r.token} (${r.label})  ->  ${state(r)}`));
    const onlySearch = blocked.every((r) => r.kind === "search");
    if (onlySearch) {
      return warn(`A browser gets HTTP 200, but a request that names ${blocked.map((r) => r.token).join(" and ")} does not. Most often this is protection against fake copies of the crawler, and the real one is not affected. Confirm with the URL Inspection live test in Google Search Console.`, evidence);
    }
    return warn(`A browser gets HTTP 200, but ${blocked.length} crawler user agent(s) do not: ${blocked.map((r) => r.token).join(", ")}. A firewall, a bot-protection setting or a host rule refuses these crawlers by name. Check the bot settings of your host or CDN (for example "Block AI bots" in Cloudflare).`, evidence);
  },
  "crawlability-rss-feed-autodiscoverable": async (ctx) => {
    const link = ctx.homepage.root.querySelectorAll('link[rel="alternate"]').find((l) => /rss|atom/i.test(l.getAttribute("type") || ""));
    if (link) return pass('RSS/Atom feed is autodiscoverable via <link rel="alternate">.', link.getAttribute("href"));
    for (const path of ["/rss.xml", "/feed.xml", "/atom.xml"]) {
      const r = await get(ctx.origin + path);
      if (r.ok && /<(rss|feed)/i.test(r.body)) return warn(`A feed exists at ${path} but is not linked via <link rel="alternate"> for autodiscovery.`);
    }
    return manual("No RSS/Atom feed found. Add one with @astrojs/rss if you publish content.");
  },
  "crawlability-no-deprecated-rich-result-schema": (ctx) => deprecatedSchema(ctx),
  "crawlability-llms-txt-optional": async (ctx) => {
    const r = await get(ctx.origin + "/llms.txt");
    if (!isRealFile(r)) return manual("Optional: add /llms.txt to guide AI assistants to your key content.");
    if (!/^#\s+\S/m.test(r.body)) return warn('/llms.txt exists but has no Markdown H1 heading ("# Site name"). The format is a Markdown file with at least one H1.');
    return pass("/llms.txt is present and has a Markdown H1.");
  },
  // ------------------------------------------------------------------ metadata
  "metadata-title-present-and-unique": (ctx) => {
    const titles = htmlPages(ctx).map((p) => ({ url: p.url, title: txt(p.root.querySelector("title")) }));
    const empty = titles.filter((t) => !t.title);
    if (empty.length) return fail(`${empty.length} sampled page(s) have an empty/missing <title>.`, empty.map((e) => e.url).join("\n"));
    const seen = /* @__PURE__ */ new Map();
    for (const t of titles) seen.set(t.title, (seen.get(t.title) || 0) + 1);
    const dup = [...seen].filter(([, n]) => n > 1);
    if (dup.length && titles.length > 1) return warn("Duplicate <title> across sampled pages.", dup.map(([t]) => t).join("\n"));
    return pass(`Every sampled page has a non-empty, unique <title> (${titles.length} checked).`);
  },
  "metadata-html-lang": (ctx) => langCheck(ctx),
  "metadata-charset-utf8": (ctx) => {
    const head = ctx.homepage.html.slice(0, 1024);
    if (!/<meta\s+charset=["']?utf-8/i.test(ctx.homepage.html)) return fail('No <meta charset="UTF-8"> found.');
    if (!/<meta\s+charset=["']?utf-8/i.test(head)) return warn("<meta charset> exists but not within the first 1024 bytes of <head>.");
    return pass('<meta charset="UTF-8"> present early in <head>.');
  },
  "metadata-viewport": (ctx) => {
    const v = metaMap(ctx.homepage.root)["viewport"];
    if (!v) return fail("No viewport meta tag.");
    if (!/width=device-width/i.test(v)) return warn("Viewport does not include width=device-width.", v);
    return pass("Responsive viewport meta tag present.", v);
  },
  "metadata-og-image": (ctx) => {
    const m2 = metaMap(ctx.homepage.root);
    const img = m2["og:image"] || m2["twitter:image"];
    if (!img) return fail("No og:image / twitter:image \u2014 shared links will have no preview image.");
    if (!/^https:\/\//i.test(img)) return warn("og:image is not an absolute HTTPS URL (required by most platforms).", img);
    return pass("og:image present as an absolute HTTPS URL (recommend 1200\xD7630).", img);
  },
  "metadata-og-core-properties": (ctx) => {
    const m2 = metaMap(ctx.homepage.root);
    const need = ["og:title", "og:description", "og:url", "og:type", "og:site_name"];
    const missing = need.filter((k) => !m2[k]);
    if (missing.length >= 3) return fail(`Missing core Open Graph properties: ${missing.join(", ")}.`);
    if (missing.length) return warn(`Missing Open Graph properties: ${missing.join(", ")}.`);
    return pass("Core Open Graph properties present.");
  },
  "metadata-twitter-card": (ctx) => {
    const card = metaMap(ctx.homepage.root)["twitter:card"];
    if (!card) return warn("No twitter:card tag \u2014 set it to summary_large_image.");
    if (card !== "summary_large_image") return warn(`twitter:card is "${card}" (recommend summary_large_image).`);
    return pass("twitter:card = summary_large_image.");
  },
  "metadata-meta-description": (ctx) => {
    const descs = htmlPages(ctx).map((p) => ({ url: p.url, d: metaMap(p.root)["description"] || "" }));
    const missing = descs.filter((x) => !x.d);
    if (missing.length) return fail(`${missing.length} sampled page(s) have no meta description.`, missing.map((m2) => m2.url).join("\n"));
    const bad = descs.filter((x) => x.d.length < 70 || x.d.length > 165);
    if (bad.length) return warn(`${bad.length} description(s) are outside the ~130\u2013160 char sweet spot.`, bad.map((b) => `${b.d.length}c ${b.url}`).join("\n"));
    return pass(`All ${descs.length} sampled pages have a well-sized meta description.`);
  },
  "metadata-favicon-set-complete": async (ctx) => {
    const r = ctx.homepage.root;
    const hasIcon = linkRel(r, "icon").length > 0 || linkRel(r, "shortcut").length > 0;
    const hasApple = r.querySelectorAll('link[rel="apple-touch-icon"]').length > 0;
    const ico = await get(ctx.origin + "/favicon.ico", { method: "GET" });
    const missing = [];
    if (!ico.ok || looksLikeHtml(ico)) missing.push("favicon.ico");
    if (!hasIcon) missing.push('<link rel="icon">');
    if (!hasApple) missing.push("apple-touch-icon");
    if (missing.length >= 2) return warn(`Incomplete favicon set: missing ${missing.join(", ")}.`);
    if (missing.length) return warn(`Favicon set nearly complete; missing ${missing.join(", ")}.`);
    return pass("Favicon set looks complete (icon, apple-touch-icon, favicon.ico).");
  },
  "metadata-single-h1-heading-hierarchy": (ctx) => h1Check(ctx),
  "metadata-title-length-brand-pattern": (ctx) => {
    const t = txt(ctx.homepage.root.querySelector("title"));
    if (!t) return fail("No <title> on the homepage.");
    if (t.length > 65) return warn(`Title is ${t.length} chars (may truncate in SERPs).`, t);
    if (t.length < 20) return warn(`Title is only ${t.length} chars (likely under-using the space).`, t);
    return pass(`Homepage title length is ${t.length} chars.`, t);
  },
  "metadata-dynamic-og-images": (ctx) => {
    const imgs = htmlPages(ctx).map((p) => metaMap(p.root)["og:image"]).filter(Boolean);
    if (imgs.length < 2) return manual("Not enough sampled pages to tell if OG images are per-page.");
    const unique = new Set(imgs).size;
    if (unique === 1) return warn("All sampled pages share one og:image. Generate per-page OG images for articles/products.");
    return pass(`OG images vary across pages (${unique}/${imgs.length} unique).`);
  },
  "metadata-web-app-manifest": async (ctx) => {
    const link = ctx.homepage.root.querySelector('link[rel="manifest"]');
    if (!link) return manual("No web app manifest linked (optional but recommended).");
    const r = await get(abs(link.getAttribute("href"), ctx.homepage.url));
    if (!r.ok) return warn("Manifest is linked but did not load.", link.getAttribute("href"));
    try {
      JSON.parse(r.body);
    } catch {
      return warn("Manifest is linked but is not valid JSON.");
    }
    return pass("Web app manifest linked and valid.");
  },
  "metadata-theme-color": (ctx) => metaMap(ctx.homepage.root)["theme-color"] ? pass("theme-color meta present.") : warn("No theme-color meta tag (minor)."),
  "metadata-no-keywords-meta": (ctx) => noKeywords(ctx),
  // ------------------------------------------------------------ structured-data
  "structured-data-valid-json-ld-clean": (ctx) => {
    const all = htmlPages(ctx).flatMap((p) => jsonLd(p.root));
    if (!all.length) return manual("No JSON-LD found on sampled pages.");
    const bad = all.filter((b) => b.error);
    if (bad.length) return fail(`${bad.length}/${all.length} JSON-LD block(s) are invalid JSON.`, bad[0].error);
    return pass(`All ${all.length} JSON-LD block(s) are valid JSON. Confirm zero errors in the Schema.org validator.`);
  },
  "structured-data-organization-homepage": (ctx) => {
    const org = jsonLdNodes(ctx.homepage.root).find((n) => {
      const t = [].concat(n["@type"] || []).map((x) => String(x).toLowerCase());
      return t.some((x) => x === "organization" || x.endsWith("business") || x === "corporation" || x === "ngo");
    });
    if (!org) {
      const person = jsonLdNodes(ctx.homepage.root).find((n) => [].concat(n?.["@type"] || []).some((t) => String(t).toLowerCase() === "person"));
      if (!person) return warn("No Organization (or subtype) JSON-LD on the homepage. For a personal site, a Person node does the same job.");
      return person.sameAs ? pass("Person JSON-LD on the homepage (a personal site), with sameAs.") : warn("Person JSON-LD on the homepage, but no sameAs links to the person's profiles.");
    }
    const miss = [];
    if (!org.logo) miss.push("logo");
    if (!org.sameAs) miss.push("sameAs");
    if (miss.length) return warn(`Organization schema present but missing ${miss.join(", ")}.`);
    return pass("Organization JSON-LD on homepage with logo and sameAs.");
  },
  "structured-data-website-site-name": (ctx) => hasSchemaType(ctx.homepage.root, "WebSite") ? pass("WebSite JSON-LD present on the homepage.") : warn("No WebSite JSON-LD on the homepage (helps site-name eligibility)."),
  "structured-data-breadcrumblist-inner-pages": (ctx) => {
    const inner = htmlPages(ctx).filter((p) => {
      try {
        return new URL(p.url).pathname !== "/";
      } catch {
        return false;
      }
    });
    if (!inner.length) return manual("No inner pages sampled to check BreadcrumbList.");
    const withBc = inner.filter((p) => hasSchemaType(p.root, "BreadcrumbList"));
    if (!withBc.length) return warn("No BreadcrumbList JSON-LD found on sampled inner pages.");
    return pass(`BreadcrumbList present on ${withBc.length}/${inner.length} sampled inner pages.`);
  },
  "structured-data-faqpage-howto-deprecated": (ctx) => deprecatedSchema(ctx),
  // ------------------------------------------------------------------ performance
  "performance-img-explicit-dimensions": (ctx) => imgDimensions(ctx),
  "performance-lcp-image-priority": (ctx) => {
    const lh = ctx.psi?.lab?.lcpDiscovery;
    if (lh && lh.score !== null) {
      return lh.score >= 0.9 ? pass("Lighthouse: the LCP image is in the HTML, is not lazy-loaded and is prioritized.") : fail('Lighthouse: the LCP image is lazy-loaded, is not discoverable in the HTML, or has no fetchpriority="high".');
    }
    const root = ctx.homepage.root;
    const preload = linkRel(root, "preload").find((l) => (l.getAttribute("as") || "") === "image");
    const imgs = images(root);
    if (preload) {
      const high = (attr(preload, "fetchpriority") || "").toLowerCase() === "high";
      return pass(`The page preloads its hero image${high ? ' with fetchpriority="high"' : ""}, so the browser finds it early.`, preload.getAttribute("href") || preload.getAttribute("imagesrcset"));
    }
    if (!imgs.length) return manual("No <img> elements on the homepage.");
    const first = imgs[0];
    const note = " The LCP element is not always the first <img> (it can be an SVG or CSS image); PageSpeed Insights names it.";
    if ((attr(first, "loading") || "").toLowerCase() === "lazy") return warn('The first image in the HTML is lazy-loaded. If it is the hero (LCP) image, this delays LCP: load it eagerly with fetchpriority="high".' + note, attr(first, "src"));
    if ((attr(first, "fetchpriority") || "").toLowerCase() !== "high") return warn('The first image in the HTML has no fetchpriority="high" (recommended if it is the hero image).' + note, attr(first, "src"));
    return pass('The first image is eager with fetchpriority="high".');
  },
  "performance-lcp-preload-link": (ctx) => {
    const root = ctx.homepage.root;
    const preloads = linkRel(root, "preload").filter((l) => (l.getAttribute("as") || "") === "image");
    const pl = preloads[0];
    if (preloads.length > 3) return warn(`${preloads.length} images are preloaded. Preload only the LCP image (one, at most two); the rest compete with it for bandwidth.`, list(preloads.map((l) => l.getAttribute("href") || l.getAttribute("imagesrcset") || ""), 8));
    if (pl) return pass("An image is preloaded in <head>.", pl.getAttribute("href") || pl.getAttribute("imagesrcset"));
    const lh = ctx.psi?.lab?.lcpDiscovery;
    if (lh && lh.score !== null) {
      return lh.score >= 0.9 ? pass("Lighthouse: the LCP element is found early; no preload is needed.") : warn('Lighthouse: the LCP image is found late. Preload it with <link rel="preload" as="image" fetchpriority="high">.');
    }
    const hasImage = images(root).length || root.querySelector("picture, svg image, video[poster]") || /url\(\s*['"]?[^'")\s]+\.(?:avif|webp|jpe?g|png|gif)/i.test(ctx.homepage.html);
    if (!hasImage) return manual("No image in the homepage HTML, so the largest element is likely text and needs no preload. A hero set as a CSS background in a stylesheet does not show here: PageSpeed Insights names the LCP element.");
    return warn('No <link rel="preload" as="image"> for the LCP image (recommended if the hero is an image).');
  },
  "performance-third-party-scripts-deferred": (ctx) => {
    const ext = ctx.homepage.root.querySelectorAll("script[src]").filter((s) => {
      try {
        return new URL(abs(s.getAttribute("src"), ctx.homepage.url)).origin !== ctx.origin;
      } catch {
        return false;
      }
    });
    const blocking = ext.filter((s) => attr(s, "async") === null && attr(s, "defer") === null && (attr(s, "type") || "") !== "module");
    if (blocking.length) return warn(`${blocking.length} third-party script(s) are render-blocking (no async/defer).`, blocking.map((s) => s.getAttribute("src")).slice(0, 5).join("\n"));
    return pass(ext.length ? `All ${ext.length} third-party scripts are async/defer/module.` : "No third-party scripts on the homepage.");
  },
  "performance-preconnect-third-party-origins": (ctx) => {
    const ext = /* @__PURE__ */ new Set();
    const FETCHING_REL = /\b(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)\b/i;
    ctx.homepage.root.querySelectorAll("script[src], link[href]").filter((e) => e.tagName.toLowerCase() === "script" || FETCHING_REL.test(e.getAttribute("rel") || "")).forEach((e) => {
      const s = e.getAttribute("src") || e.getAttribute("href");
      try {
        const o = new URL(abs(s, ctx.homepage.url)).origin;
        if (o !== ctx.origin) ext.add(o);
      } catch {
      }
    });
    if (!ext.size) return pass("No third-party origins to preconnect.");
    const pc2 = new Set(linkRel(ctx.homepage.root, "preconnect").concat(linkRel(ctx.homepage.root, "dns-prefetch")).map((l) => {
      try {
        return new URL(abs(l.getAttribute("href"), ctx.homepage.url)).origin;
      } catch {
        return "";
      }
    }));
    const missing = [...ext].filter((o) => !pc2.has(o));
    if (missing.length) return warn(`Third-party origins without preconnect/dns-prefetch hints: ${missing.slice(0, 4).join(", ")}.`);
    return pass("Third-party origins have resource hints.");
  },
  "performance-fonts-self-host-display-swap": (ctx) => {
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(ctx.homepage.html)) return warn("Google Fonts loaded from Google servers. Self-host WOFF2 with font-display:swap to cut a third-party round trip.");
    return pass("No external Google Fonts requests detected (self-hosting recommended).");
  },
  "performance-cache-hashed-assets-immutable": (ctx) => {
    if (!ctx.assetCache.tested) return manual("No hashed build asset (JS/CSS) found on the homepage to test caching.");
    if (ctx.assetCache.immutable) return pass("Hashed assets are served with a long-lived/immutable Cache-Control.", ctx.assetCache.cacheControl);
    return warn("Hashed build assets are not served immutable / with a long max-age.", `${ctx.assetCache.url}
${ctx.assetCache.cacheControl || "(no cache-control)"}`);
  },
  "performance-compression-enabled": (ctx) => {
    const ce = ctx.homepage.headers["content-encoding"] || "";
    if (/br|gzip|zstd/i.test(ce)) return pass(`Text responses are compressed (${ce}).`);
    return warn('Could not confirm Brotli/gzip from response headers (the runtime may have decoded it). Verify with curl -I -H "Accept-Encoding: br".');
  },
  "performance-no-redirect-chains": (ctx) => {
    const n = ctx.homepage.redirectChain?.length || 0;
    if (n === 0) return pass("Homepage serves directly with no redirects.");
    if (n === 1) return warn("Homepage has 1 redirect hop before serving.");
    return fail(`Homepage goes through ${n} redirect hops.`, ctx.homepage.redirectChain.map((c) => `${c.status} ${c.url}`).join("\n"));
  },
  "performance-dom-size-under-1400": (ctx) => {
    const n = domSize(ctx.homepage.root);
    if (n > 1400) return warn(`Homepage DOM has ~${n} nodes (>1400). Large DOMs hurt INP/CLS.`);
    return pass(`Homepage DOM is ~${n} nodes.`);
  },
  "performance-prefetch-prerender-navigation": (ctx) => /data-astro-prefetch|rel=["']prefetch/i.test(ctx.homepage.html) ? pass("Prefetch hints detected for instant navigation.") : manual("Enable Astro prefetch for instant internal navigation (optional)."),
  // -------------------------------------------------------------------- images
  "images-explicit-width-height-cls": (ctx) => imgDimensions(ctx),
  "images-use-astro-assets-component": (ctx) => {
    const imgs = images(ctx.homepage.root);
    if (!imgs.length) return manual("No images on the homepage.");
    const optimized = imgs.filter((i) => /\/_astro\//.test(attr(i, "src") || "") || attr(i, "srcset")).length;
    const ratio = optimized / imgs.length;
    if (ratio < 0.5) return warn(`Only ${optimized}/${imgs.length} homepage images look optimized (via astro:assets / srcset). Use <Image>/<Picture>.`);
    return pass(`${optimized}/${imgs.length} homepage images use astro:assets/srcset.`);
  },
  "images-descriptive-alt-text": (ctx) => altTextCheck(ctx),
  "images-modern-formats-avif-webp": (ctx) => {
    const imgs = images(ctx.homepage.root);
    if (!imgs.length) return manual("No images on the homepage.");
    const legacy = imgs.filter((i) => /\.(jpe?g|png)(\?|$)/i.test(attr(i, "src") || "") && !attr(i, "srcset")).length;
    if (legacy > Math.ceil(imgs.length / 2)) return warn(`${legacy}/${imgs.length} images are raw JPEG/PNG with no modern-format srcset. Serve AVIF/WebP via astro:assets.`);
    return pass("Most homepage images use modern formats or responsive srcset.");
  },
  "images-responsive-srcset-sizes": (ctx) => {
    const imgs = images(ctx.homepage.root).filter((i) => !/icon|logo|sprite/i.test(attr(i, "src") || ""));
    if (!imgs.length) return manual("No content images on the homepage.");
    const withSrcset = imgs.filter((i) => attr(i, "srcset")).length;
    if (withSrcset / imgs.length < 0.4) return warn(`Only ${withSrcset}/${imgs.length} content images use responsive srcset/sizes.`);
    return pass(`${withSrcset}/${imgs.length} content images are responsive.`);
  },
  "images-descriptive-filenames": (ctx) => {
    const bad = images(ctx.homepage.root).map((i) => attr(i, "src") || "").filter((s) => /\/(img_|dsc_|image\d|photo\d|untitled|screenshot)[^/]*\.(jpe?g|png|webp|avif)/i.test(s));
    if (bad.length) return warn("Some images use non-descriptive filenames (IMG_1234.jpg etc.).", bad.slice(0, 4).join("\n"));
    return pass("Image filenames look descriptive.");
  },
  // ---------------------------------------------------------------------- urls
  "urls-self-referencing-canonical": (ctx) => {
    const offenders = [];
    for (const p of htmlPages(ctx)) {
      const c = canonical(p.root);
      if (!c) {
        offenders.push(`${p.url} (no canonical)`);
        continue;
      }
      if (normUrl(abs(c, p.url)) !== normUrl(p.url)) offenders.push(`${p.url} -> ${c}`);
    }
    if (offenders.length) return fail(`${offenders.length}/${htmlPages(ctx).length} sampled pages lack a self-referencing canonical.`, offenders.join("\n"));
    return pass(`All ${htmlPages(ctx).length} sampled pages have a self-referencing canonical.`);
  },
  "urls-canonical-not-blocked-by-robots": (ctx) => {
    if (!ctx.robots.ok) return pass("No robots.txt (nothing blocked).");
    const blocked = [];
    for (const p of htmlPages(ctx)) {
      const c = canonical(p.root);
      if (!c) continue;
      const target = abs(c, p.url);
      try {
        if (new URL(target).origin !== ctx.origin) continue;
      } catch {
        continue;
      }
      if (!canFetch(ctx.robots, "googlebot", pathOf(target)).allowed) blocked.push(target);
    }
    if (blocked.length) return fail(`${blocked.length} canonical URL(s) are disallowed for Googlebot in robots.txt.`, list([...new Set(blocked)]));
    return pass("Canonical URLs of the sampled pages are not blocked by robots.txt.");
  },
  "urls-www-nonwww-single-domain": (ctx) => {
    const w = ctx.redirects.wwwVariant;
    if (w.sameContent) return fail(`Both ${w.from} and ${w.canonicalHost} serve 200 \u2014 pick one canonical host and 301 the other.`);
    if (w.ok) return pass(`${w.from} redirects (HTTP ${w.status}) to the canonical host.`, w.to);
    return warn(`Could not confirm a redirect from ${w.from} (status ${w.status}). It may not have DNS \u2014 verify both hosts resolve to one canonical.`);
  },
  "urls-http-to-https-redirect": (ctx) => {
    const h = ctx.redirects.httpToHttps;
    if (!h.tested) return skip("Site audited over HTTP.");
    if (h.ok) return h.permanent ? pass(`HTTP redirects to HTTPS (${h.status}).`, h.to) : warn(`HTTP redirects to HTTPS but with ${h.status} (use 301/308).`, h.to);
    return fail(`HTTP did not redirect to HTTPS (status ${h.status}).`);
  },
  "urls-no-redirect-loops": (ctx) => ctx.homepage.redirectLoop ? fail("Homepage redirect chain loops.") : pass("No redirect loop on the homepage."),
  "urls-redirects-are-http-not-meta-refresh": (ctx) => {
    const bad = htmlPages(ctx).filter((p) => p.root.querySelector('meta[http-equiv="refresh" i]'));
    if (bad.length) return fail("Meta-refresh redirect found \u2014 use a real HTTP 301/308 instead.", bad.map((p) => p.url).join("\n"));
    return pass("No meta-refresh redirects on sampled pages.");
  },
  "urls-trailing-slash-consistency": (ctx) => CHECKS["foundations-trailing-slash-enforced"](ctx),
  "urls-hreflang-annotations": (ctx) => {
    const hl = linkRel(ctx.homepage.root, "alternate").filter((l) => l.getAttribute("hreflang"));
    if (!hl.length) return manual("No hreflang tags found (fine for a single-language site; required for multilingual).");
    const hasXDefault = hl.some((l) => (l.getAttribute("hreflang") || "").toLowerCase() === "x-default");
    if (!hasXDefault) return warn(`${hl.length} hreflang tags but no x-default.`);
    return pass(`${hl.length} hreflang annotations including x-default.`);
  },
  "urls-canonical-no-chain": (ctx) => {
    const c = canonical(ctx.homepage.root);
    if (!c) return skip("No canonical on homepage.");
    return normUrl(abs(c, ctx.homepage.url)) === normUrl(ctx.homepage.url) ? pass("Homepage canonical points to itself (no chain).") : warn("Homepage canonical points elsewhere \u2014 verify it is not chained.", c);
  },
  "urls-no-session-tokens": (ctx) => {
    const bad = ctx.homepage.root.querySelectorAll("a[href]").map((a) => a.getAttribute("href")).filter((h) => /([?&])(sessionid|sid|phpsessid|jsessionid|token|auth)=/i.test(h || ""));
    if (bad.length) return fail("Internal links contain session/auth tokens in the URL.", bad.slice(0, 4).join("\n"));
    return pass("No session/auth tokens in sampled URLs.");
  },
  "urls-slug-hygiene": (ctx) => slugCheck(ctx),
  "urls-hreflang-language-codes": (ctx) => {
    const codes = linkRel(ctx.homepage.root, "alternate").map((l) => l.getAttribute("hreflang")).filter(Boolean);
    if (!codes.length) return skip("No hreflang tags.");
    const bad = codes.filter((c) => c.toLowerCase() !== "x-default" && !bcp47.test(c));
    if (bad.length) return fail("Invalid hreflang codes (must be BCP 47).", bad.join(", "));
    return pass("hreflang codes are valid BCP 47.");
  },
  "urls-internal-links-no-redirect": async (ctx) => {
    const links = [...new Set(ctx.homepage.root.querySelectorAll("a[href]").map((a) => abs(a.getAttribute("href"), ctx.homepage.url)).filter((u) => {
      try {
        return new URL(u).origin === ctx.origin && !u.includes("#");
      } catch {
        return false;
      }
    }))].slice(0, 10);
    if (!links.length) return manual("No internal links to sample.");
    const redirecting = [];
    for (const u of links) {
      const r = await get(u, { redirect: "manual" });
      if (r.status >= 300 && r.status < 400) redirecting.push(`${u} -> ${r.status}`);
    }
    if (redirecting.length) return warn(`${redirecting.length}/${links.length} internal links hit a redirect instead of the final URL.`, redirecting.join("\n"));
    return pass(`All ${links.length} sampled internal links point directly to 200s.`);
  },
  // ------------------------------------------------------------- accessibility
  "accessibility-html-lang-valid": (ctx) => langCheck(ctx),
  "accessibility-viewport-allows-zoom": (ctx) => {
    const v = (metaMap(ctx.homepage.root)["viewport"] || "").toLowerCase();
    if (/user-scalable\s*=\s*(no|0)/.test(v) || /maximum-scale\s*=\s*1(\.0)?\b/.test(v)) return fail("Viewport disables zoom (user-scalable=no / maximum-scale=1) \u2014 an accessibility failure.", v);
    return pass("Viewport allows user zoom.");
  },
  "accessibility-skip-to-content-link": (ctx) => {
    const a = ctx.homepage.root.querySelectorAll('a[href^="#"]').find((x) => /skip/i.test(x.text) || /skip/i.test(x.getAttribute("href") || ""));
    return a ? pass("Skip-to-content link present.", a.getAttribute("href")) : warn("No skip-to-content link found as an early focusable element.");
  },
  "accessibility-image-alt-text": (ctx) => altTextCheck(ctx),
  "accessibility-page-title-unique": (ctx) => CHECKS["metadata-title-present-and-unique"](ctx),
  "accessibility-heading-structure": (ctx) => h1Check(ctx),
  "accessibility-semantic-landmarks": (ctx) => {
    const r = ctx.homepage.root;
    const mains = r.querySelectorAll("main").length;
    const missing = [];
    if (mains === 0) missing.push("<main>");
    if (!r.querySelector("header")) missing.push("<header>");
    if (!r.querySelector("nav")) missing.push("<nav>");
    if (!r.querySelector("footer")) missing.push("<footer>");
    if (mains > 1) return warn(`${mains} <main> landmarks (should be exactly one).`);
    if (missing.length) return warn(`Missing semantic landmarks: ${missing.join(", ")}.`);
    return pass("Semantic landmarks present (header, nav, main, footer).");
  },
  "accessibility-form-inputs-labeled": (ctx) => {
    const inputs = ctx.homepage.root.querySelectorAll("input, select, textarea").filter((i) => !["hidden", "submit", "button"].includes((i.getAttribute("type") || "").toLowerCase()));
    if (!inputs.length) return manual("No form inputs on the homepage to check.");
    const labels = ctx.homepage.root.querySelectorAll("label[for]").map((l) => l.getAttribute("for"));
    const unlabeled = inputs.filter((i) => !(i.getAttribute("aria-label") || i.getAttribute("aria-labelledby") || i.getAttribute("id") && labels.includes(i.getAttribute("id"))));
    if (unlabeled.length) return warn(`${unlabeled.length}/${inputs.length} form inputs have no associated label.`);
    return pass(`All ${inputs.length} form inputs are labeled.`);
  },
  "accessibility-buttons-links-accessible-names": (ctx) => {
    const els = ctx.homepage.root.querySelectorAll("a[href], button");
    const empty = els.filter((e) => !e.text.trim() && !e.getAttribute("aria-label") && !e.getAttribute("title") && !e.querySelector('img[alt]:not([alt=""])') && !e.querySelector("svg[aria-label], svg title"));
    if (empty.length) return warn(`${empty.length} link(s)/button(s) have no accessible name (icon-only without aria-label).`);
    return pass("Links and buttons have accessible names.");
  },
  // ----------------------------------------------------------------- platform
  "platform-https-enforced-no-mixed-content": (ctx) => {
    const h = ctx.redirects.httpToHttps;
    const mixed = (ctx.homepage.html.match(/(?:src|href)=["']http:\/\/(?!localhost)/gi) || []).length;
    if (mixed) return fail(`${mixed} mixed-content (http://) resource reference(s) on an HTTPS page.`);
    if (h.tested && !h.ok) return fail("HTTP is not redirected to HTTPS.");
    return pass("HTTPS enforced with no mixed-content references detected.");
  },
  "platform-custom-domain-configured": (ctx) => {
    if (isPlatformDefaultDomain(ctx.host)) return warn(`Audited host ${ctx.host} is a platform default domain \u2014 attach and audit your custom domain.`);
    return pass(`Custom domain in use (${ctx.host}).`);
  },
  "platform-www-apex-canonical-redirect": (ctx) => CHECKS["urls-www-nonwww-single-domain"](ctx),
  "platform-default-domain-noindex": (ctx) => CHECKS["crawlability-preview-deploys-noindexed"](ctx),
  "platform-security-headers-baseline": (ctx) => {
    const h = ctx.homepage.headers;
    const checks = {
      "Strict-Transport-Security": h["strict-transport-security"],
      "X-Content-Type-Options": h["x-content-type-options"],
      "Referrer-Policy": h["referrer-policy"],
      "Permissions-Policy": h["permissions-policy"],
      "frame protection": h["x-frame-options"] || (/frame-ancestors/i.test(h["content-security-policy"] || "") ? "csp" : void 0)
    };
    const missing = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
    if (missing.includes("Strict-Transport-Security")) return fail(`Missing security headers: ${missing.join(", ")}.`);
    if (missing.length) return warn(`Missing security headers: ${missing.join(", ")}.`);
    return pass("Baseline security headers are present.");
  },
  "platform-content-security-policy": (ctx) => ctx.homepage.headers["content-security-policy"] ? pass("Content-Security-Policy header present.") : warn(`No Content-Security-Policy header. Add one${isAstro(ctx) ? " (Astro 5 has built-in CSP support)" : ""}; even \`frame-ancestors 'self'; base-uri 'self'; object-src 'none'\` blocks framing and plugin abuse without touching your scripts.`),
  "platform-security-txt-present": async (ctx) => {
    const r = await get(ctx.origin + "/.well-known/security.txt");
    return isRealFile(r) && /contact:/i.test(r.body) ? pass("security.txt present at /.well-known/security.txt.") : manual("Optional: add /.well-known/security.txt (RFC 9116).");
  },
  // -------------------------------------------------------------------- trust
  "trust-analytics-installed-firing": (ctx) => {
    const html = htmlPages(ctx).map((p) => p.html).join("\n");
    const found = [];
    if (/googletagmanager\.com\/gtag|gtag\(/.test(html)) found.push("GA4/gtag");
    if (/googletagmanager\.com\/gtm/.test(html)) found.push("GTM");
    if (/plausible\.io|data-domain=/.test(html)) found.push("Plausible");
    if (/static\.cloudflareinsights\.com|cloudflare.*beacon/.test(html)) found.push("Cloudflare Web Analytics");
    if (/cdn\.usefathom|umami|posthog|matomo/.test(html)) found.push("other analytics");
    if (!found.length) return warn("No analytics snippet detected. Install GA4 or a privacy-friendly analytics tool.");
    return pass(`Analytics detected: ${found.join(", ")}. (Confirm it fires across View Transitions.)`);
  },
  "trust-gsc-domain-property-dns-verified": (ctx) => {
    const tag = metaAll(ctx.homepage.root, "google-site-verification").length || ctx.homepage.root.querySelector('meta[name="google-site-verification"]');
    return tag ? pass("Google site-verification meta tag present (prefer a DNS-verified Domain property too).") : manual("Verify a Google Search Console Domain property (DNS TXT preferred).");
  },
  "trust-privacy-policy-present-linked": (ctx) => {
    const link = ctx.homepage.root.querySelectorAll("a[href]").find((a) => /privacy/i.test(a.text) || /privacy/i.test(a.getAttribute("href") || ""));
    return link ? pass("Privacy policy is linked from the homepage.", link.getAttribute("href")) : warn("No privacy policy link found on the homepage.");
  },
  "trust-about-contact-pages-present": (ctx) => {
    const links = ctx.homepage.root.querySelectorAll("a[href]");
    const about = links.find((a) => /about/i.test(a.getAttribute("href") || "") || /about/i.test(a.text));
    const contact = links.find((a) => /contact|^\s*(mailto|tel):/i.test(a.getAttribute("href") || "") || /contact/i.test(a.text));
    const miss = [];
    if (!about) miss.push("About");
    if (!contact) miss.push("Contact");
    if (miss.length === 2) return warn("No About or Contact links found (E-E-A-T trust signals).");
    if (miss.length) return warn(`Missing ${miss.join(" & ")} link.`);
    return pass("About and Contact pages are linked.");
  },
  "trust-broken-link-check": (ctx) => CHECKS["crawlability-no-broken-or-orphan-pages"](ctx),
  // ------------------------------------------------------------- antipatterns
  "antipatterns-no-indexable-staging-preview": (ctx) => CHECKS["crawlability-preview-deploys-noindexed"](ctx),
  "antipatterns-no-blocking-css-js-in-robots": (ctx) => CHECKS["crawlability-robots-allows-css-js"](ctx),
  "antipatterns-no-noindex-plus-disallow-conflict": (ctx) => {
    if (!ctx.robots.ok) return pass("No robots.txt.");
    const conflicts = /* @__PURE__ */ new Set();
    for (const p of htmlPages(ctx)) {
      if (hasNoindex(p.root, p.headers) && !canFetch(ctx.robots, "googlebot", pathOf(p.url)).allowed) conflicts.add(p.url);
    }
    for (const e of ctx.sitemapCrawl?.entries || []) if (e.noindex && e.blockedForGoogle) conflicts.add(e.url);
    if (conflicts.size) return fail("Pages are both noindex AND disallowed in robots.txt \u2014 Google can never see the noindex.", list([...conflicts]));
    return pass("No noindex + Disallow conflicts detected.");
  },
  "antipatterns-no-fake-or-misused-structured-data": (ctx) => CHECKS["structured-data-valid-json-ld-clean"](ctx),
  "antipatterns-no-keywords-meta-tag": (ctx) => noKeywords(ctx),
  "antipatterns-no-rel-next-prev-for-google": (ctx) => {
    const has2 = linkRel(ctx.homepage.root, "next").length || linkRel(ctx.homepage.root, "prev").length;
    return has2 ? warn("rel=next/prev present \u2014 harmless, but Google ignores it for indexing. Do not rely on it.") : pass("No rel=next/prev relied upon.");
  },
  "antipatterns-no-hidden-text-keyword-stuffing": (ctx) => {
    const hidden = inlineHiddenText(ctx.homepage.root);
    const shown = hidden.map(({ tag, text }) => `<${tag}> "${text.length > 80 ? `${text.slice(0, 80)}\u2026` : text}"`);
    if (hidden.length > 3) return warn(`${hidden.length} elements with text are hidden by an inline style \u2014 verify none hide keyword-stuffed text.`, list(shown, 10));
    return pass("No obvious hidden-text/keyword-stuffing patterns.", shown.length ? list(shown, 10) : void 0);
  }
};
Object.assign(CHECKS, {
  "performance-lcp-threshold": (ctx) => psiLab(ctx, "lcpMs", 2500, 4e3, "LCP", "ms"),
  "performance-cls-threshold": (ctx) => psiLab(ctx, "cls", 0.1, 0.25, "CLS", ""),
  "performance-inp-threshold": (ctx) => psiInp(ctx),
  "performance-crux-field-data-passing": (ctx) => psiCrux(ctx),
  "performance-fcp-speed-index": (ctx) => psiFcpSi(ctx),
  "performance-lighthouse-score-90-plus": (ctx) => psiScore(ctx),
  "performance-no-render-blocking-resources": (ctx) => psiRenderBlock(ctx),
  "performance-no-unused-js-css-tbt": (ctx) => psiTbt(ctx),
  "accessibility-color-contrast": (ctx) => psiA11y(ctx),
  "images-lcp-eager-priority": (ctx) => CHECKS["performance-lcp-image-priority"](ctx),
  "images-lazy-load-below-fold": (ctx) => belowFoldLazy(ctx),
  "performance-below-fold-image-loading": (ctx) => belowFoldLazy(ctx)
});
function needPsi() {
  return manual("Add a PAGESPEED_API_KEY (or run Lighthouse) to measure this automatically.");
}
function psiLab(ctx, key, good, poor, label, unit) {
  if (!ctx.psi) return needPsi();
  const v = ctx.psi.lab[key];
  if (v == null) return needPsi();
  const show = unit === "ms" ? `${Math.round(v)}ms` : v.toFixed(3);
  if (v <= good) return pass(`Lab ${label} ${show} (good).`);
  if (v <= poor) return warn(`Lab ${label} ${show} (needs improvement; target \u2264 ${good}${unit}).`);
  return fail(`Lab ${label} ${show} (poor; target \u2264 ${good}${unit}).`);
}
function psiInp(ctx) {
  if (!ctx.psi) return needPsi();
  const f = ctx.psi.field.inp;
  if (!f) return manual("INP needs CrUX field data (not enough traffic). Measure with web-vitals RUM.");
  if (f.p75 <= 200) return pass(`Field INP ${f.p75}ms (good).`);
  if (f.p75 <= 500) return warn(`Field INP ${f.p75}ms (needs improvement; target \u2264 200ms).`);
  return fail(`Field INP ${f.p75}ms (poor; target \u2264 200ms).`);
}
function psiCrux(ctx) {
  if (!ctx.psi) return needPsi();
  if (!ctx.psi.field.hasData) return manual("No CrUX field data yet (low traffic). Re-check after launch or use RUM.");
  const o = ctx.psi.field.overall;
  if (o === "FAST") return pass("CrUX field data: all Core Web Vitals pass at p75.");
  if (o === "AVERAGE") return warn("CrUX field data: Core Web Vitals partially passing.");
  return fail("CrUX field data: Core Web Vitals failing at p75.");
}
function psiFcpSi(ctx) {
  if (!ctx.psi) return needPsi();
  const { fcpMs, siMs } = ctx.psi.lab;
  if (fcpMs == null) return needPsi();
  const okFcp = fcpMs <= 1800, okSi = siMs == null || siMs <= 3400;
  if (okFcp && okSi) return pass(`Lab FCP ${Math.round(fcpMs)}ms, Speed Index ${siMs ? Math.round(siMs) + "ms" : "n/a"}.`);
  return warn(`Lab FCP ${Math.round(fcpMs)}ms / SI ${siMs ? Math.round(siMs) + "ms" : "n/a"} (targets \u22641800 / \u22643400).`);
}
function psiScore(ctx) {
  if (!ctx.psi || ctx.psi.perfScore == null) return needPsi();
  const s = ctx.psi.perfScore;
  if (s >= 90) return pass(`Lighthouse Performance ${s}/100 (mobile).`);
  if (s >= 50) return warn(`Lighthouse Performance ${s}/100 (mobile; aim for 90+).`);
  return fail(`Lighthouse Performance ${s}/100 (mobile; poor).`);
}
function psiRenderBlock(ctx) {
  if (!ctx.psi) return needPsi();
  const s = ctx.psi.lab.renderBlocking;
  if (s && s.score !== null) return s.score >= 0.9 ? pass("No render-blocking requests flagged by Lighthouse.") : warn(`Lighthouse found render-blocking requests${s.text ? ` (${s.text})` : ""}.`);
  const n = ctx.psi.lab.renderBlockingItems;
  if (!n) return pass("No render-blocking resources flagged by Lighthouse.");
  return warn(`${n} render-blocking resource(s) (~${Math.round(ctx.psi.lab.renderBlockingMs || 0)}ms potential savings).`);
}
function psiTbt(ctx) {
  if (!ctx.psi) return needPsi();
  const v = ctx.psi.lab.tbtMs;
  if (v == null) return needPsi();
  if (v <= 200) return pass(`Total Blocking Time ${Math.round(v)}ms.`);
  if (v <= 600) return warn(`Total Blocking Time ${Math.round(v)}ms (target \u2264200ms).`);
  return fail(`Total Blocking Time ${Math.round(v)}ms (poor).`);
}
function psiA11y(ctx) {
  if (!ctx.psi || ctx.psi.a11yScore == null) return manual("Run Lighthouse/axe to verify WCAG AA color contrast.");
  const s = ctx.psi.a11yScore;
  if (s >= 95) return pass(`Lighthouse Accessibility ${s}/100 (contrast included).`);
  return warn(`Lighthouse Accessibility ${s}/100 \u2014 review contrast and a11y audits.`);
}
function belowFoldLazy(ctx) {
  const imgs = images(ctx.homepage.root);
  if (imgs.length <= 2) return manual("Too few images to assess below-fold lazy-loading.");
  const below = imgs.slice(2);
  const notLazy = below.filter((i) => (i.getAttribute("loading") || "") !== "lazy");
  if (notLazy.length > below.length / 2) return warn(`${notLazy.length}/${below.length} likely below-fold images are not loading="lazy".`);
  return pass('Below-the-fold images use loading="lazy".');
}
Object.assign(CHECKS, {
  "urls-no-redirect-chains": (ctx) => {
    const homeHops = ctx.homepage.redirectChain?.length || 0;
    if (homeHops > 1) return fail(`Homepage resolves through ${homeHops} redirect hops.`);
    const chains = (ctx.variants || []).filter((v) => v.hops >= 2);
    if (chains.length) return warn(`${chains.length} address(es) need 2 or more redirects to reach the main URL. Redirect each one straight to the final URL.`, list(chains.map((v) => `${v.url}  ->  ${v.chain.join(" -> ")}  ->  ${v.finalUrl}`)));
    return pass("Tested redirects resolve in a single hop.");
  },
  "urls-redirect-type-correct": (ctx) => {
    const issues = [];
    if (ctx.redirects.httpToHttps?.ok && !ctx.redirects.httpToHttps.permanent) issues.push("HTTP\u2192HTTPS is not 301/308");
    if (ctx.redirects.wwwVariant?.ok && !ctx.redirects.wwwVariant.permanent) issues.push("www\u2194apex is not 301/308");
    if (issues.length) return warn(`Canonicalization redirects should be permanent: ${issues.join("; ")}.`);
    return pass("Canonicalization redirects use permanent 301/308 (where tested).");
  },
  "platform-trailingslash-consistent": (ctx) => CHECKS["foundations-trailing-slash-enforced"](ctx),
  "platform-preview-deployments-noindex": (ctx) => CHECKS["crawlability-preview-deploys-noindexed"](ctx),
  "performance-http2-http3-enabled": () => manual("Verify HTTP/2 or HTTP/3 with a tool like `curl -I --http2`/`--http3` or webpagetest. Cloudflare and Vercel both enable HTTP/2+3 by default on custom domains."),
  "trust-per-page-head-meta-complete": (ctx) => {
    const bad = [];
    for (const p of htmlPages(ctx)) {
      const miss = [];
      if (!txt(p.root.querySelector("title"))) miss.push("title");
      if (!canonical(p.root)) miss.push("canonical");
      if (!metaMap(p.root)["description"]) miss.push("description");
      if (miss.length) bad.push(`${p.url} (${miss.join(",")})`);
    }
    if (bad.length) return warn(`${bad.length} sampled page(s) have an incomplete <head>.`, bad.join("\n"));
    return pass(`All ${htmlPages(ctx).length} sampled pages emit a complete title/canonical/description.`);
  },
  "performance-build-minified": async (ctx) => {
    const asset = ctx.homepage.root.querySelectorAll("link[href], script[src]").map((e) => e.getAttribute("href") || e.getAttribute("src")).find((s) => s && HASHED_ASSET.test(s));
    if (!asset) return manual("No hashed CSS/JS build asset found to test minification.");
    const r = await get(abs(asset, ctx.homepage.url));
    if (!r.ok || looksLikeHtml(r)) return manual("Could not fetch a build asset to test minification.");
    const nl = (r.body.match(/\n/g) || []).length;
    const ratio = nl / Math.max(1, r.body.length);
    if (ratio > 0.02) return warn("A build asset looks unminified (many newlines). Ensure production minification is on.");
    if (/\/\/[#@]\s*sourceMappingURL/.test(r.body)) return warn("Source map reference shipped in a production asset.");
    return pass("Build assets are minified.");
  },
  "structured-data-article-blog-posts": (ctx) => {
    const articles = htmlPages(ctx).filter((p) => jsonLdNodes(p.root).some(isArticleNode) || ARTICLE_URL.test(pathOf(p.url)) && !isListingPage(p));
    if (!articles.length) return manual("No article/blog pages sampled.");
    const bad = [];
    for (const p of articles) {
      const node = jsonLdNodes(p.root).find(isArticleNode);
      if (!node) {
        bad.push(`${p.url} (no Article schema)`);
        continue;
      }
      const miss = ["headline", "image", "datePublished", "author"].filter((k) => !node[k]);
      if (miss.length) bad.push(`${p.url} (missing ${miss.join(",")})`);
    }
    if (bad.length) return warn(`${bad.length}/${articles.length} article page(s) have incomplete Article schema.`, bad.join("\n"));
    return pass(`Article schema complete on ${articles.length} sampled article page(s).`);
  },
  "structured-data-article-author-person": (ctx) => {
    const nodes = htmlPages(ctx).flatMap((p) => jsonLdNodes(p.root)).filter((n) => /article|blogposting/i.test([].concat(n["@type"] || []).join(",")));
    if (!nodes.length) return manual("No Article schema sampled.");
    const bad = nodes.filter((n) => n.author && (Array.isArray(n.author) ? n.author : [n.author]).some((a) => a && a["@type"] && String(a["@type"]).toLowerCase() !== "person"));
    if (bad.length) return warn("Some Article author entries are not @type Person.");
    return pass("Article authors are typed as Person (where present).");
  }
});
var HIDING_STYLE = /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0(?:\.0+)?(?:px|em|rem|pt|%)?\s*(?:!important\s*)?(?:;|$)|text-indent\s*:\s*-\d{3,})/i;
var NOT_PAGE_TEXT = /* @__PURE__ */ new Set(["noscript", "iframe", "svg", "template", "script", "style"]);
function inlineHiddenText(root) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const el of root.querySelectorAll("[style]")) {
    if (!HIDING_STYLE.test(el.getAttribute("style") || "")) continue;
    let skip2 = false;
    for (let a = el; a && a.tagName; a = a.parentNode) {
      if (NOT_PAGE_TEXT.has(a.tagName.toLowerCase()) || a !== el && seen.has(a)) {
        skip2 = true;
        break;
      }
    }
    if (skip2) continue;
    const text = el.text.replace(/\s+/g, " ").trim();
    if (!text) continue;
    seen.add(el);
    out.push({ tag: el.tagName.toLowerCase(), text });
  }
  return out;
}
var LISTING_TYPES = /^(blog|collectionpage|itemlist|searchresultspage)$/i;
var ARTICLE_URL = /\/(?:blog|articles?|posts?|news)\/[^/?#]+/i;
var LISTING_URL = /\/(?:blog|articles?|posts?|news)\/(?:page|category|categories|tags?|authors?)(?:\/|$)/i;
function isListingPage(p) {
  if (LISTING_URL.test(pathOf(p.url))) return true;
  return jsonLdNodes(p.root).some((n) => [].concat(n?.["@type"] || []).some((t) => LISTING_TYPES.test(String(t))));
}
var ARTICLE_TYPE = /^(article|blogposting|newsarticle|techarticle|report|scholarlyarticle)$/i;
var isArticleNode = (n) => [].concat(n?.["@type"] || []).some((t) => ARTICLE_TYPE.test(String(t)));
function slugCheck(ctx) {
  const bad = ctx.pages.map((p) => {
    try {
      return new URL(p.url).pathname;
    } catch {
      return "";
    }
  }).filter((path) => path && path !== "/" && (/[A-Z]/.test(path) || /[_ ]/.test(path) || /[^\x00-\x7F]/.test(path)));
  if (bad.length) return warn("Some URLs are not clean (uppercase, underscores, spaces, or non-ASCII).", [...new Set(bad)].join("\n"));
  return pass("Sampled URL slugs are lowercase and hyphenated.");
}
function langCheck(ctx) {
  const html = ctx.homepage.root.querySelector("html");
  const lang = html ? html.getAttribute("lang") : void 0;
  if (!lang) return fail("No lang attribute on <html>.");
  if (!bcp47.test(lang)) return warn(`lang="${lang}" is not a valid BCP 47 code.`);
  return pass(`<html lang="${lang}"> set and valid.`);
}
function h1Check(ctx) {
  const offenders = [];
  for (const p of htmlPages(ctx)) {
    const h1 = p.root.querySelectorAll("h1").length;
    if (h1 !== 1) offenders.push(`${p.url} (${h1} h1)`);
  }
  if (offenders.length) return warn("Pages without exactly one H1.", offenders.join("\n"));
  return pass(`Every sampled page has exactly one H1 (${htmlPages(ctx).length} checked).`);
}
function reservesSpace(img) {
  if (img.getAttribute("width") && img.getAttribute("height")) return true;
  let el = img;
  for (let depth = 0; depth < 4 && el && el.getAttribute; depth++, el = el.parentNode) {
    const st = el.getAttribute("style") || "";
    if (/aspect-ratio\s*:/i.test(st)) return true;
    const h = st.match(/(?:^|;)\s*height\s*:\s*([^;]+)/i);
    if (h && !/%|auto/i.test(h[1]) && depth > 0) return true;
    const w = st.match(/(?:^|;)\s*width\s*:\s*([^;]+)/i);
    if (h && w && !/%|auto/i.test(h[1]) && !/%|auto/i.test(w[1])) return true;
  }
  return false;
}
function imgDimensions(ctx) {
  const lh = ctx.psi?.lab?.unsizedImages;
  if (lh && lh.score !== null) {
    return lh.score >= 0.9 ? pass("Lighthouse: image elements have an explicit width and height.") : fail(`Lighthouse: ${lh.items ?? "some"} image(s) have no explicit width and height \u2014 a layout-shift (CLS) risk.`);
  }
  const imgs = images(ctx.homepage.root);
  if (!imgs.length) return manual("No images on the homepage.");
  const missing = imgs.filter((i) => !reservesSpace(i));
  if (!missing.length) return pass(`All ${imgs.length} homepage images reserve their space (width/height attributes or a CSS aspect-ratio).`);
  return warn(`${missing.length}/${imgs.length} images have no width/height attributes and no inline aspect-ratio. A stylesheet can still reserve the space, so this is not proof of a layout shift: confirm with PageSpeed Insights ("Image elements have explicit width and height").`, list(missing.map((i) => i.getAttribute("src") || "(no src)"), 5));
}
function altTextCheck(ctx) {
  const imgs = images(ctx.homepage.root);
  if (!imgs.length) return manual("No images on the homepage.");
  const missing = imgs.filter((i) => i.getAttribute("alt") === null || i.getAttribute("alt") === void 0);
  if (missing.length) return fail(`${missing.length}/${imgs.length} images have NO alt attribute (use alt="" for decorative).`, missing.map((i) => i.getAttribute("src")).slice(0, 5).join("\n"));
  return pass(`All ${imgs.length} homepage images have an alt attribute.`);
}
function noKeywords(ctx) {
  return metaMap(ctx.homepage.root)["keywords"] !== void 0 ? warn('Legacy <meta name="keywords"> present \u2014 Google ignores it; remove it.') : pass("No legacy keywords meta tag.");
}
function deprecatedSchema(ctx) {
  const found = /* @__PURE__ */ new Set();
  for (const p of htmlPages(ctx)) for (const n of jsonLdNodes(p.root)) {
    const t = [].concat(n["@type"] || []).map((x) => String(x).toLowerCase());
    if (t.includes("faqpage")) found.add("FAQPage");
    if (t.includes("howto")) found.add("HowTo");
  }
  if (found.size) return warn(`Deprecated rich-result schema in use: ${[...found].join(", ")} (Google retired these rich results for most sites).`);
  return pass("No deprecated FAQPage/HowTo rich-result schema relied upon.");
}
var kib = (bytes) => `${Math.round(bytes / 1024)} KiB`;
Object.assign(CHECKS, {
  "performance-static-assets-cache-lifetime": (ctx) => {
    const items = ctx.imageProbe?.items || [];
    if (!items.length) return manual("No homepage image could be fetched to read its cache lifetime.");
    const month = 30 * 24 * 3600;
    const short = items.filter((i) => !i.immutable && (i.maxAge === null || i.maxAge < month));
    if (!short.length) return pass(`All ${items.length} homepage images checked are cached for 30 days or more.`);
    return warn(`${short.length} of ${items.length} homepage images are cached for less than 30 days. A returning visitor downloads them again.`, list(short.map((i) => `${i.url}  ->  ${i.cacheControl || "(no cache-control)"}`)));
  },
  "images-file-size-reasonable": (ctx) => {
    const items = (ctx.imageProbe?.items || []).filter((i) => i.bytes);
    if (!items.length) return manual("No homepage image size could be read.");
    const big = items.filter((i) => i.bytes > 200 * 1024).sort((a, b) => b.bytes - a.bytes);
    const line = (i) => `${kib(i.bytes)}  ${i.url}`;
    if (big.some((i) => i.bytes > 1024 * 1024)) return fail(`${big.length} of ${items.length} homepage images are over 200 KiB, and the largest is ${kib(big[0].bytes)}. Large images are the most common cause of a slow LCP.`, list(big.map(line)));
    if (big.length) return warn(`${big.length} of ${items.length} homepage images are over 200 KiB (largest ${kib(big[0].bytes)}). Resize or compress them; this is the file in \`src\`, a \`srcset\` can serve a smaller one to phones.`, list(big.map(line)));
    return pass(`All ${items.length} homepage images checked are under 200 KiB.`);
  },
  "urls-no-duplicate-url-versions": (ctx) => {
    const vs = ctx.variants || [];
    if (!vs.length) return manual("The URL variants were not tested.");
    const rows = vs.map((v) => {
      const hostKind = v.kind === "http" || v.kind === "www" || v.kind === "http+www" || v.kind === "slash";
      let level = "ok", text;
      if (v.status === 0) text = "does not answer (no copy of the site there)";
      else if (v.status >= 400) text = `HTTP ${v.status} (no copy of the site there)`;
      else if (v.status >= 300) {
        level = "warn";
        text = `redirects (${v.chain.join(" -> ")}) but does not end on a page`;
      } else if (v.redirectsToMain) {
        text = `redirects (${v.chain.join(" -> ")}) to the main URL`;
        if (v.hops >= 2) {
          level = "warn";
          text += `, in ${v.hops} hops`;
        }
        if (v.chain.some((c) => c === 302 || c === 303 || c === 307)) {
          level = "warn";
          text += ", with a temporary redirect (use 301 or 308)";
        }
      } else if (v.canonicalToMain) {
        if (hostKind) {
          level = "warn";
          text = `answers 200 at ${v.finalUrl}; only its canonical tag points to the main URL (a redirect is stronger)`;
        } else text = "answers 200, and its canonical tag points to the main URL";
      } else {
        level = "fail";
        text = `answers 200 at ${v.finalUrl} with ${v.canonical ? `canonical ${v.canonical}` : "no canonical"}: a duplicate copy`;
      }
      return { level, line: `${v.label.padEnd(18)} ${v.url}  ->  ${text}` };
    });
    const evidence = rows.map((r) => `${r.level === "ok" ? "ok  " : r.level === "warn" ? "warn" : "FAIL"}  ${r.line}`).join("\n");
    const failed = rows.filter((r) => r.level === "fail").length;
    const warned = rows.filter((r) => r.level === "warn").length;
    if (failed) return fail(`${failed} other address(es) serve a copy of the site with no redirect and no canonical to the main URL. Search engines can index both.`, evidence);
    if (warned) return warn(`${warned} other address(es) of the site are joined to the main URL in a weak way (canonical tag only, a temporary redirect, or a redirect chain).`, evidence);
    return pass(`All ${rows.length} other addresses tested (http, www, /index.html, a tracking parameter, the other slash form) lead to one main URL.`, evidence);
  },
  "urls-parameters-handled": (ctx) => {
    const v = (ctx.variants || []).find((x) => x.kind === "parameter");
    if (!v || v.status === 0) return manual("The parameter URL could not be tested.");
    if (v.status >= 400) return warn(`The homepage with a tracking parameter returns HTTP ${v.status}. Links from ads and newsletters carry such parameters and must load.`, v.url);
    if (v.redirectsToMain || v.canonicalToMain) return pass("A URL with a tracking parameter names the clean URL as its canonical (or redirects to it).");
    return fail(`The homepage with a tracking parameter ${v.canonical ? `has the canonical ${v.canonical}` : "has no canonical tag"}, so each parameter version can be indexed as a duplicate.`, v.url);
  }
});

// audit/lib/psi.mjs
async function runPsi(url, apiKey, strategy = "mobile") {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", strategy);
  api.searchParams.append("category", "performance");
  api.searchParams.append("category", "accessibility");
  if (apiKey) api.searchParams.set("key", apiKey);
  const res = await get(api.href, { timeout: 6e4 });
  if (!res.ok) return { ok: false, error: `PSI ${res.status} ${res.error || ""}`.trim() };
  let data;
  try {
    data = JSON.parse(res.body);
  } catch {
    return { ok: false, error: "PSI: invalid JSON" };
  }
  if (data.error) return { ok: false, error: data.error.message };
  const lh = data.lighthouseResult || {};
  const audits = lh.audits || {};
  const num = (id) => audits[id]?.numericValue;
  const pick = (...ids) => ids.map((id) => audits[id]).find((a) => a && a.scoreDisplayMode !== "notApplicable") || null;
  const state = (...ids) => {
    const a = pick(...ids);
    return a ? { score: a.score ?? null, text: a.displayValue || "", items: a.details?.items?.length ?? null } : null;
  };
  const cat = lh.categories || {};
  const field = data.loadingExperience?.metrics || {};
  const fieldMetric = (k) => {
    const m2 = field[k];
    if (!m2) return null;
    return { p75: m2.percentile, category: m2.category };
  };
  return {
    ok: true,
    strategy,
    perfScore: cat.performance ? Math.round(cat.performance.score * 100) : null,
    a11yScore: cat.accessibility ? Math.round(cat.accessibility.score * 100) : null,
    lab: {
      lcpMs: num("largest-contentful-paint"),
      cls: num("cumulative-layout-shift"),
      fcpMs: num("first-contentful-paint"),
      siMs: num("speed-index"),
      tbtMs: num("total-blocking-time"),
      domSize: num("dom-size") ?? num("dom-size-insight"),
      renderBlockingMs: audits["render-blocking-resources"]?.details?.overallSavingsMs ?? null,
      renderBlockingItems: audits["render-blocking-resources"]?.details?.items?.length ?? 0,
      renderBlocking: state("render-blocking-insight", "render-blocking-resources"),
      // Lighthouse measures these in a real browser, so they overrule the
      // auditor's reading of the HTML.
      unsizedImages: state("unsized-images"),
      lcpDiscovery: state("lcp-discovery-insight", "lcp-lazy-loaded"),
      cacheLifetimes: state("cache-insight", "uses-long-cache-ttl"),
      imageDelivery: state("image-delivery-insight", "uses-optimized-images"),
      unusedJsKib: audits["unused-javascript"]?.details?.overallSavingsBytes ? Math.round(audits["unused-javascript"].details.overallSavingsBytes / 1024) : null
    },
    field: {
      lcp: fieldMetric("LARGEST_CONTENTFUL_PAINT_MS"),
      inp: fieldMetric("INTERACTION_TO_NEXT_PAINT"),
      cls: fieldMetric("CUMULATIVE_LAYOUT_SHIFT_SCORE"),
      overall: data.loadingExperience?.overall_category || null,
      hasData: Object.keys(field).length > 0
    }
  };
}

// audit/lib/rules-data.mjs
var rules_data_default = { "name": "SEO Launch Kit", "description": "A comprehensive, current, myth-free SEO launch checklist. Written for Astro sites on Cloudflare Pages or Vercel; the crawl, indexing and AI-crawler checks work on any site.", "version": "1.0.0", "rulesVersion": "2026-11-30", "counts": { "total": 214, "bySeverity": { "critical": 49, "high": 101, "medium": 49, "low": 15 }, "automatable": 191, "astroOnly": 19 }, "sections": [{ "key": "foundations", "name": "Foundations & Astro Config", "description": "The config and architecture decisions everything else depends on: the site URL, static prerendering, the right adapter, content collections, and how the <head> is assembled." }, { "key": "crawlability", "name": "Crawlability & Indexation", "description": "Whether search engines can find, fetch, and index your pages: robots.txt, sitemaps, noindex hygiene, and content/links that exist in the server-rendered HTML." }, { "key": "metadata", "name": "Metadata, Head & Social", "description": "The per-page tags that decide how pages look in search results and when shared: titles, descriptions, Open Graph, Twitter cards, favicons, charset, and language." }, { "key": "structured-data", "name": "Structured Data (Schema.org)", "description": "JSON-LD that makes pages eligible for rich results and helps engines understand entities: Organization, WebSite, Article, Product, and BreadcrumbList." }, { "key": "performance", "name": "Performance & Core Web Vitals", "description": "The speed and stability signals Google measures from real users: LCP, INP, and CLS, plus the loading, caching, font, and JS tactics that move them." }, { "key": "images", "name": "Images & Media", "description": "Fast, accessible, indexable media via astro:assets: explicit dimensions, modern formats, responsive srcset, alt text, and correct lazy/eager loading." }, { "key": "urls", "name": "URLs, Redirects & i18n", "description": "A clean, canonical, non-duplicating URL surface: canonical tags, www/HTTPS/trailing-slash redirects, parameter handling, and hreflang." }, { "key": "accessibility", "name": "Accessibility & Mobile UX", "description": "Inclusive, mobile-friendly markup that overlaps strongly with quality/UX signals: landmarks, headings, contrast, focus, labels, and tap targets." }, { "key": "platform", "name": "Platform & Deployment (Cloudflare / Vercel)", "description": "Getting the deploy right: the correct adapter, HTTPS/SSL, a single canonical host, security headers, caching, and platform-specific gotchas." }, { "key": "trust", "name": "Analytics, Monitoring & Trust", "description": "Proving the site works and earning trust: analytics, Search Console/Bing verification, uptime/error monitoring, and the E-E-A-T pages users and Google expect." }, { "key": "antipatterns", "name": "Anti-Patterns to Avoid", "description": "Outdated or risky tactics that waste effort or get you penalized: keyword stuffing, cloaking, indexable staging, dead meta tags, and FID-era advice." }], "rules": [{ "id": "foundations-content-collections-routes-generated", "section": "foundations", "title": "Generate every content-collection page via getStaticPaths (v5 entry.id)", "severity": "critical", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Markdown/MDX in content collections does not auto-create pages. A dynamic route (src/pages/blog/[...id].astro in v5) must call getCollection() in getStaticPaths() and return every entry. In the v5 content layer entries expose `id` (the old `slug` property was removed) and the config lives at src/content.config.ts (not src/content/config.ts).", "why": "Without getStaticPaths the collection content has no URL: no page is built, nothing enters the sitemap, and the content is unindexable.", "fix": "In src/pages/blog/[...id].astro:\n```js\nexport async function getStaticPaths() {\n  const posts = await getCollection('blog');\n  return posts.map(p => ({ params: { id: p.id }, props: { post: p } }));\n}\n```\nUse p.id (not p.slug). Define the collection with a loader in src/content.config.ts.", "how_to_check": "Compare counts: `find src/content/blog -name '*.md' | wc -l` against `find dist/blog -name '*.html' | wc -l` (allowing for drafts). They should match; a mismatch means routes are missing.", "common_mistakes": "Using removed entry.slug in v5; keeping the old src/content/config.ts path; filtering getStaticPaths by an env flag that silently drops posts in production.", "platform_notes": "None \u2014 getStaticPaths runs at build time on both platforms' CI.", "sources": ["https://docs.astro.build/en/guides/content-collections/", "https://docs.astro.build/en/guides/upgrade-to/v5/"], "astro_only": true }, { "id": "foundations-jsonld-injection-safe", "section": "foundations", "title": "Inject JSON-LD with set:html + JSON.stringify inside <head>", "severity": "critical", "stage": "build", "automatable": true, "check_type": "json_ld", "what": 'Emit every JSON-LD block as `<script type="application/ld+json" set:html={JSON.stringify(schemaObj)} />` and place it in the document <head>. Never build JSON-LD with raw string interpolation or template literals, and avoid injecting it client-side into <body> after hydration.', "why": "Astro escapes element text by default; set:html bypasses that, and JSON.stringify handles quote/character escaping so titles with quotes or angle brackets cannot corrupt the JSON or open an injection vector. <head> placement also avoids Googlebot's ~2MB crawl cutoff (data low in a large <body> may never be parsed) and is parsed more reliably by AI/third-party crawlers; client-injected schema may be missed before the crawl timeout.", "fix": "In a layout/BaseHead component within <head>: `<script type=\"application/ld+json\" set:html={JSON.stringify(schema)} />`. For typed authoring, optionally use astro-seo-schema (schema-dts backed): `import { Schema } from 'astro-seo-schema'`.", "how_to_check": "Parse built HTML, select `head script[type='application/ld+json']` (cheerio), assert >= 1 node on pages carrying structured data, and JSON.parse each block's contents \u2014 any parse failure or a block found only in <body> is a fail.", "common_mistakes": "Backtick template literals embedding dynamic values instead of JSON.stringify on an object; appending the schema via a client framework after page load.", "platform_notes": "None \u2014 both platforms serve the prerendered <head> as-is.", "sources": ["https://stephen-lunt.dev/blog/astro-structured-data/", "https://docs.astro.build/en/reference/directives-reference/", "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"], "title_plain": "JSON-LD blocks are valid JSON" }, { "id": "foundations-robots-txt-200-text-plain", "section": "foundations", "title": "robots.txt returns 200 with Content-Type text/plain", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "GET /robots.txt must return HTTP 200 with Content-Type: text/plain.", "why": "A 404/5xx robots.txt makes crawlers fall back to crawling everything, while a 401/403 is treated by Google as a site-wide crawl block. A wrong content type can cause the file to download instead of being read.", "fix": "Static sites: put robots.txt in public/. Dynamic: src/pages/robots.txt.ts returning `new Response(body, { headers: { 'Content-Type': 'text/plain' } })`. Avoid having both a public/robots.txt and a conflicting src/pages route.", "how_to_check": "`curl -I https://example.com/robots.txt` -> status 200 and a Content-Type header containing text/plain.", "common_mistakes": "Two conflicting robots.txt sources; serving application/octet-stream so the browser downloads the file.", "platform_notes": "Both Cloudflare Pages and Vercel serve public/ files directly; no extra config for a static robots.txt.", "sources": ["https://ai-kit.net/blog/robots-txt-astro-cloudflare", "https://docs.astro.build/en/reference/configuration-reference/"], "fix_plain": "Serve a real text file at /robots.txt with status 200 and Content-Type text/plain. Minimum content: `User-agent: *`, `Allow: /`, and a `Sitemap:` line." }, { "id": "foundations-site-config-production-url", "section": "foundations", "title": "Set site in astro.config to the exact production HTTPS origin", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_head", "what": "The `site` option in astro.config.mjs must be the full production HTTPS origin (e.g. https://www.example.com) with no trailing slash. It must not be localhost, an http:// URL, a *.vercel.app/*.pages.dev preview URL, or undefined.", "why": "Astro.site is the base for every absolute URL the site emits: canonical tags, og:url, og:image, hreflang hrefs, and all @astrojs/sitemap <loc> values are built from `new URL(path, Astro.site)`. If unset, canonicals become undefined/relative and the sitemap integration refuses to emit absolute URLs; if set to a staging/preview domain, every canonical and sitemap entry points at the wrong host. This is a compound critical failure touching nearly every other SEO signal.", "fix": "defineConfig({ site: 'https://www.example.com' }) with no trailing slash. For multi-environment builds read an env var: `site: process.env.SITE_URL ?? 'https://www.example.com'`, and set SITE_URL in the platform's environment-variable settings (production = canonical domain, preview = preview URL). Build canonicals with `new URL(Astro.url.pathname, Astro.site).href`.", "how_to_check": "GET / and parse <link rel=\"canonical\"> href: assert it is absolute and its scheme+host exactly match the production origin. In CI also assert dist/sitemap-0.xml exists and every <loc> starts with the production origin, and that `grep -r 'localhost' dist/ --include='*.html' --include='*.xml'` returns nothing.", "common_mistakes": "Never updating the initial scaffold value http://localhost:4321; pointing site at the Vercel/Pages preview URL instead of the custom domain; including a trailing slash, which produces doubled slashes in generated URLs; leaving site unset entirely.", "platform_notes": "Cloudflare Pages: set SITE_URL under Settings > Environment Variables (Production). Vercel: set SITE_URL under Project Settings > Environment Variables (Production). Otherwise build-time only, no platform difference.", "sources": ["https://docs.astro.build/en/reference/configuration-reference/", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"], "title_plain": "The canonical URL uses the exact production HTTPS domain", "fix_plain": 'Put `<link rel="canonical" href="https://your-domain.com/...">` in the <head> of every page, with the real production domain and https. Check that no page points to localhost or a preview domain.' }, { "id": "foundations-ssr-adapter-installed", "section": "foundations", "title": "Install the correct platform adapter when any route uses SSR", "severity": "critical", "stage": "build", "automatable": true, "check_type": "manual", "what": "If output is 'server' or any route sets prerender=false, the matching adapter must be installed and configured: @astrojs/cloudflare for Cloudflare Pages/Workers, @astrojs/vercel for Vercel. Pure static sites need no adapter.", "why": "Without the right adapter, server-rendered routes throw build errors or silently fall back, producing broken pages/404s in production. The adapter also wires up redirects, image optimization, and edge/function deployment.", "fix": "Run `npx astro add cloudflare` or `npx astro add vercel` to add the adapter to defineConfig. On Cloudflare use `adapter: cloudflare({ platformProxy: { enabled: true } })` so local dev simulates D1/KV/R2. Ensure the adapter matches the actual deployment target.", "how_to_check": "If any .astro file contains `export const prerender = false` or output is 'server', grep astro.config.* for an adapter import and confirm it matches the deploy target; the build must complete with no adapter-related errors. Then deploy and confirm SSR routes return dynamic (not stale static) content.", "common_mistakes": "Installing @astrojs/vercel but deploying to Cloudflare (or vice versa), causing runtime failures; forgetting platformProxy for Cloudflare local dev.", "platform_notes": "Cloudflare: @astrojs/cloudflare with platformProxy for local bindings. Vercel: @astrojs/vercel auto-detects region from Vercel env.", "sources": ["https://docs.astro.build/en/guides/on-demand-rendering/", "https://docs.astro.build/en/guides/deploy/cloudflare/"], "astro_only": true }, { "id": "foundations-static-prerender-indexable-pages", "section": "foundations", "title": "Prerender all indexable pages to static HTML (output static, no needless SSR)", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_element", "what": "Every SEO-critical route must be statically prerendered. In Astro v5 output defaults to 'static'; routes with `export const prerender = false` are server-rendered per request and excluded from the auto-generated sitemap. output: 'hybrid' was removed in v5 \u2014 use 'static' with per-route prerender=false opt-out (or 'server' with explicit prerender=true on static pages).", "why": "Static HTML is immediately available, cache-friendly at the edge, and delivers identical content to every requester including crawlers. SSR pages are not auto-listed in the sitemap and can drift from the static contract. Data needed at build time should be fetched in getStaticPaths, not by flipping a content page to SSR.", "fix": "Keep the default `output: 'static'` and do nothing extra for content pages. Fetch remote data at build time via getStaticPaths instead of setting prerender=false on an article/listing route. Reserve prerender=false for genuinely request-dependent routes (forms, auth, personalization). Do not use output: 'hybrid' in v5 \u2014 it throws a build error.", "how_to_check": "After build, assert dist/ contains a .html file for every content page and that no server-only route appears in /sitemap-0.xml. Pages with prerender=false will be absent from dist/.", "common_mistakes": "Setting prerender=false on a blog post just because it calls an API; using output: 'hybrid' (removed in v5).", "platform_notes": "SSR routes require the matching adapter (covered separately). Pure static sites need no adapter.", "sources": ["https://docs.astro.build/en/guides/on-demand-rendering/", "https://docs.astro.build/en/guides/upgrade-to/v5/", "https://astro.build/blog/astro-5/"], "astro_only": true }, { "id": "foundations-base-config-matches-deployment", "section": "foundations", "title": "Set base only for subdirectory deployments, otherwise leave it default", "severity": "high", "stage": "build", "automatable": true, "check_type": "http_status", "what": "The astro `base` option must match the deployment path: set `base: '/blog'` only when the site lives at example.com/blog/, and leave it unset (default '/') for root deployments. A wrong base prefixes all asset and internal-link paths incorrectly.", "why": "A mismatched base breaks asset URLs (404s on /_astro/ files), internal navigation, and canonical URLs. Cloudflare Pages and Vercel both deploy to root by default, so base is usually unnecessary.", "fix": "For subdirectory deployments set `defineConfig({ base: '/blog' })` and reference internal URLs and public/ assets with the base prefix (import.meta.env.BASE_URL). For root deployments on Cloudflare Pages/Vercel, do not set base (avoid even base: '/', which can introduce double-slash issues). Note BASE_URL is also affected by trailingSlash.", "how_to_check": "Fetch the homepage and inspect <script src> / <link href> for /_astro/ assets: paths must carry the correct base prefix and return 200. Confirm <link rel=canonical> has no unexpected path prefix or double slash.", "common_mistakes": "Setting base on a root-deployed site (assets 404); forgetting base on a subdirectory deployment; forgetting to update internal hrefs after setting base.", "platform_notes": "Cloudflare Pages and Vercel deploy to root by default (no base). GitHub Pages-style subdirectory hosting requires base.", "sources": ["https://docs.astro.build/en/reference/configuration-reference/", "https://github.com/withastro/astro/issues/4229"], "astro_only": true }, { "id": "foundations-clean-lowercase-slugs", "section": "foundations", "title": "Use lowercase, hyphen-separated, human-readable URL slugs", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Generated URLs should be /blog/my-post-title \u2014 lowercase, words separated by hyphens, no uppercase letters or underscores (e.g. not /blog/MyPostTitle or /blog/my_post_title).", "why": "Search engines and users prefer lowercase hyphenated URLs; case-sensitive hosts can serve mixed-case variants as duplicate content.", "fix": "The v5 content layer derives the entry id from the filename \u2014 name files lowercase-hyphenated. To normalize programmatically, supply a custom `generateId()` in the loader that lowercases and slugifies. The frontmatter `slug` override field does not exist in the v5 content layer; use generateId() instead. Add 301 redirects when changing existing URLs.", "how_to_check": "`find dist -name '*[A-Z_]*' -name '*.html'` should return nothing; spot-check several sitemap URLs for lowercase/hyphen formatting.", "common_mistakes": "CMS content with camelCase filenames producing camelCase ids; underscore URLs migrated without redirects; expecting a frontmatter slug field to override the URL in v5.", "platform_notes": "Both Cloudflare Pages and Vercel treat file paths as case-sensitive by default.", "sources": ["https://docs.astro.build/en/guides/content-collections/", "https://fsjs.dev/build-seo-optimized-static-sites-astro/"] }, { "id": "foundations-collection-schema-required-seo-fields", "section": "foundations", "title": "Enforce required SEO frontmatter via the collection Zod schema", "severity": "high", "stage": "build", "automatable": true, "check_type": "manual", "what": "The defineCollection Zod schema (in src/content.config.ts, the v5 path) must mark title, description, and pubDate as required, ideally with sensible length bounds, and must use a loader. Missing fields should fail the build, not ship.", "why": "A missing title or description breaks that page's meta tags and OG card. Build-time schema validation catches it before deploy instead of silently publishing SEO-broken content.", "fix": "In src/content.config.ts:\n```js\nconst blog = defineCollection({\n  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),\n  schema: z.object({\n    title: z.string().min(10).max(65),\n    description: z.string().min(50).max(160),\n    pubDate: z.coerce.date(),\n    draft: z.boolean().default(false),\n  }),\n});\n```\nUse z.coerce.date() since frontmatter dates are strings.", "how_to_check": "Add a markdown file missing `title` and run `astro build`; it must throw a Zod validation error and fail the build. Statically, confirm title/description are not .optional() in src/content.config.ts.", "common_mistakes": "Making all fields optional; omitting length validation; using the old src/content/config.ts path; using z.date() instead of z.coerce.date(); forgetting the required v5 loader.", "platform_notes": "None \u2014 Zod validation runs at build time.", "sources": ["https://docs.astro.build/en/guides/content-collections/", "https://joost.blog/astro-seo-complete-guide/"], "astro_only": true }, { "id": "foundations-custom-404-returns-404", "section": "foundations", "title": "Custom 404 page returns a real HTTP 404 (no soft 404)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "src/pages/404.astro must exist and be served with an HTTP 404 status for unknown URLs \u2014 never a 200 (soft 404) or a 302.", "why": "Soft 404s confuse Googlebot, which can index empty error pages as real content and waste crawl budget. A true 404 tells crawlers the URL does not exist.", "fix": "Create src/pages/404.astro. On Cloudflare Pages (static) 404.html is auto-served with a 404 status. On Cloudflare Workers add `not_found_handling` to wrangler.toml. For SSR, return the 404 response from middleware/the adapter. Verify on a real deployment.", "how_to_check": "`curl -s -o /dev/null -w '%{http_code}' https://example.com/this-does-not-exist-xyz123` must print 404 (not 200/302).", "common_mistakes": "Cloudflare Workers missing not_found_handling; Vercel static output showing the platform default 404 without the custom 404 status; assuming dev behavior matches production.", "platform_notes": "Cloudflare Pages static: auto 404. Cloudflare Workers: wrangler.toml not_found_handling. Vercel: confirm on a real deploy; may need adapter-level config.", "sources": ["https://docs.astro.build/en/guides/deploy/cloudflare/", "https://github.com/withastro/astro/issues/9578"], "fix_plain": 'A URL that does not exist must return HTTP status 404, not 200 with a "not found" message. Configure the 404 page of your host, and do not send unknown paths to the app shell with a 200.' }, { "id": "foundations-drafts-excluded-from-production", "section": "foundations", "title": "Exclude draft entries from production pages and sitemap", "severity": "high", "stage": "build", "automatable": true, "check_type": "sitemap", "what": "Content entries with draft: true must not generate HTML pages or sitemap entries in production builds \u2014 and the filter must be applied to both the listing AND the getStaticPaths route, not just the index.", "why": "Accidentally published drafts can be indexed, leak unreleased content, and waste crawl budget. Filtering only the index leaves the individual page reachable and indexable.", "fix": "Filter in getStaticPaths and in any listing query: `await getCollection('blog', ({ data }) => import.meta.env.PROD ? !data.draft : true)` (drafts visible in dev, hidden in prod). Define `draft: z.boolean().default(false)` in the schema.", "how_to_check": "Build, then confirm no known draft slug exists in dist/ (e.g. `find dist -name 'draft-*.html'` empty) and that /sitemap-0.xml contains no draft URLs.", "common_mistakes": "Filtering drafts from the index listing but still generating the individual route, leaving an unlisted-but-live page.", "platform_notes": "import.meta.env.PROD is true in both Cloudflare Pages and Vercel build environments.", "sources": ["https://docs.astro.build/en/guides/content-collections/"] }, { "id": "foundations-faceted-nav-param-urls-managed", "section": "foundations", "title": "Control faceted/filter parameter URLs to prevent index bloat", "severity": "high", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "On sites with faceted navigation (filter/sort parameters), parameter combinations that create duplicate or low-value pages must be kept from being crawled/indexed \u2014 via robots.txt Disallow patterns, canonicals to the unfiltered page, or by keeping filter state out of indexable URLs (URL fragments or JS-only filtering).", "why": "Each filter combination is a unique URL; a modest catalogue times several filter dimensions can generate millions of near-duplicate URLs, exhausting crawl budget and bloating the index. Google's GSC URL Parameters tool was removed, so it cannot be relied on.", "fix": "In Astro SSG, implement filtering client-side and keep state in URL fragments (#color=red) or apply it via JS without changing the URL. If filter state lives in query params (?color=red), add Disallow patterns in public/robots.txt (e.g. Disallow: /*?color=) or set a canonical on every filter variant pointing to the unfiltered page.", "how_to_check": "Crawl from internal links, collect param-bearing URLs, and verify each is either Disallowed in robots.txt, carries a canonical to the base URL, or simply returns the base content with that canonical.", "common_mistakes": "Letting all query params be crawled/indexed; misapplied canonicals on filter pages; relying on the removed GSC URL Parameters tool.", "platform_notes": "None.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation"] }, { "id": "foundations-minimal-deferred-client-directives", "section": "foundations", "title": "Hydrate islands with the least-eager client directive that works", "severity": "high", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "Each interactive island should use the least-eager directive that still delivers the needed UX: client:load only for truly critical first-screen interactions, client:idle for secondary above-fold UI, client:visible for below-fold, client:media for viewport-conditional. Avoid wrapping whole layout shells or static lists in hydrated framework components.", "why": "Every client:load island adds JS to the initial bundle evaluated on the main thread, raising TBT/INP and delaying LCP. client:idle (requestIdleCallback) and client:visible (IntersectionObserver) defer hydration so the first paint and Core Web Vitals improve. A content-focused Astro page should ship very little JS.", "fix": 'Audit every `client:` directive and downgrade where possible: nav dropdown above the fold = client:load; comments at page bottom = client:visible; sidebar newsletter = client:idle; mobile-only menu = client:media="(max-width: 768px)". Wrap a list in one island rather than rendering many tiny islands.', "how_to_check": "Run Lighthouse / measure CWV (TBT/INP) and total JS: `find dist/_astro -name '*.js' | xargs wc -c | tail -1` \u2014 a content page should ship well under ~20 KB JS. In DevTools Coverage, unused JS on initial load should be low. Justify each `client:load` occurrence.", "common_mistakes": "Defaulting to client:load everywhere; mapping a list into many small islands; hydrating a framework component that has no interactivity.", "platform_notes": "None.", "sources": ["https://docs.astro.build/en/concepts/islands/", "https://dev.to/lovestaco/astros-client-directives-when-and-where-to-use-each-165g"], "astro_only": true }, { "id": "foundations-no-seo-content-in-unrendered-islands", "section": "foundations", "title": "Keep SEO-critical content out of client:only and server:defer islands", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "H1s, primary article/body text, and important metadata must live in server-rendered HTML, not inside client:only components (which emit zero server HTML) or server:defer Server Islands (whose deferred content is fetched client-side, leaving only the fallback slot server-rendered). client:load/idle/visible components DO include static HTML and are safe for content.", "why": "Googlebot may not execute the client-side JS that hydrates client:only or fetches server:defer content, so that content can go unindexed. Only what is present in the raw initial HTML is guaranteed to be crawled.", "fix": "Reserve client:only and server:defer for personalized/non-critical UI (avatars, cart counts, recommendations). Keep all crawlable content in the static shell. For Server Islands, ensure the fallback slot contains real content. Audit usages: `grep -r 'client:only\\|server:defer' src/`.", "how_to_check": "`curl -s https://example.com/blog/sample-post | grep -o '<h1[^>]*>.*</h1>'` should return the post H1; load a page with JS disabled and confirm primary content is still readable.", "common_mistakes": "Wrapping a whole section (headings + body) in a client:only React component when only one button needed hydration; putting the article H1/body inside a server:defer island for personalization.", "platform_notes": "client:only and Server Islands need an SSR adapter on both platforms; the static shell is served from the edge while island content is fetched from the origin function.", "sources": ["https://docs.astro.build/en/concepts/islands/", "https://docs.astro.build/en/guides/server-islands/"], "astro_only": true }, { "id": "foundations-single-basehead-no-duplicate-tags", "section": "foundations", "title": "Emit all head metadata from one BaseHead component with no duplicate tags", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "All head metadata (title, description, canonical, OG, Twitter, icons, charset, viewport, robots) must come from a single reusable component (e.g. src/components/BaseHead.astro) included once in every layout, and each tag must appear exactly once in the rendered <head> \u2014 one <title>, one meta description, one canonical, one of each OG/Twitter tag.", "why": "A single source of truth guarantees every page has the complete, consistent set of head tags. Astro appends page-level <head> content to layout <head> content rather than replacing it, so defining a tag in both a page and BaseHead produces duplicates; Google uses the first canonical it sees and social scrapers get confused by duplicate OG tags.", "fix": "Build src/components/BaseHead.astro with a typed props interface (title, description, ogImage, ogType, robots, canonicalOverride) and import it in every layout. Pass page/post-specific values as props \u2014 never re-declare the same meta tags in a page-level <head> block. Avoid mixing a hand-built BaseHead with a third-party SEO component that emits the same tags.", "how_to_check": "Static: `grep -r '<title>' src/ --include='*.astro' | grep -v 'BaseHead'` should return nothing. Runtime/built HTML: assert each of <title>, meta[name=description], link[rel=canonical], og:title, twitter:card occurs exactly once per page (count > 1 = fail).", "common_mistakes": "A page bypassing BaseHead via a different layout that also emits <title>; meta description in both BaseHead and a page <head>; astro-seo plus a hand-built BaseHead both rendering the same tags.", "platform_notes": "None \u2014 build-time concern.", "sources": ["https://eastondev.com/blog/en/posts/dev/20251202-astro-seo-complete-guide/", "https://joost.blog/astro-seo-complete-guide/", "https://github.com/jonasmerlin/astro-seo"], "title_plain": "No duplicate title, canonical, viewport or description tags" }, { "id": "foundations-trailing-slash-enforced", "section": "foundations", "title": "Enforce one trailing-slash form with a 301 redirect at the platform", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Pick one trailing-slash convention and enforce it with a server-side redirect: with trailingSlash 'never', /page/ must 301 to /page; with 'always', /page must 301 to /page/. Both forms must never serve 200 simultaneously. Astro's trailingSlash config controls route matching/build output only \u2014 it does NOT emit HTTP redirects.", "why": "/page and /page/ are distinct URLs to Google; serving both is duplicate content and splits link equity.", "fix": "Set trailingSlash in astro.config.mjs, then enforce the matching redirect at the platform. Cloudflare Pages: add `_redirects` entries (or a Redirect Rule). Vercel: set the `trailingSlash` key in vercel.json. Make the platform setting consistent with Astro's config to avoid conflicting redirects.", "how_to_check": "GET the wrong form (e.g. /any-page/ when config is 'never') and assert status 301 with Location pointing to the canonical form; run the reverse test for 'always'.", "common_mistakes": "Setting trailingSlash in Astro but nowhere at the platform; platform config conflicting with astro.config; Cloudflare emitting 308 instead of 301.", "platform_notes": "Cloudflare Pages needs explicit _redirects. Vercel uses the trailingSlash key in vercel.json. Both can conflict with Astro config \u2014 test on a real deploy.", "sources": ["https://realmorrisliu.com/thoughts/fixing-astro-seo-cloudflare-trailing-slash/", "https://mirzapandzo.com/astro-vercel-trailingslash-and-redirects", "https://developers.cloudflare.com/pages/configuration/serving-pages/"], "title_plain": "One trailing-slash form is enforced with a 301 redirect", "fix_plain": "Choose one URL form (with or without the trailing slash). Redirect the other form to it with a 301, and use the chosen form in canonicals, links and the sitemap." }, { "id": "foundations-jsonld-single-graph-no-mixed-formats", "section": "foundations", "title": "Consolidate multiple schemas into one @graph and use JSON-LD only", "severity": "medium", "stage": "build", "automatable": true, "check_type": "json_ld", "what": "When a page needs several schema types (e.g. Article + BreadcrumbList + WebPage), combine them in a single ld+json block using a top-level @graph array with @id cross-references, rather than many separate script blocks. Use JSON-LD exclusively \u2014 do not also describe the same entity in Microdata or RDFa.", "why": "@graph lets entities reference each other via @id (the pattern major SEO frameworks use) and keeps @context declared once. Multiple separate blocks are valid but weaker; describing the same entity in both JSON-LD and Microdata/RDFa sends conflicting signals and adds maintenance overhead (Google treats the three formats as equally valid but duplication is the real risk).", "fix": "Use a SchemaGraph.astro component that emits `{ '@context': 'https://schema.org', '@graph': [...schemas] }`, giving each entity an @id like `${canonicalUrl}#article` / `#breadcrumb`. Remove leftover itemscope/itemprop/typeof/RDFa attributes from migrated themes once JSON-LD is in place.", "how_to_check": 'Per page, count `script[type=\'application/ld+json\']` blocks; if >1, recommend @graph consolidation, and when @graph is used assert it is a non-empty array. Grep rendered HTML for `itemscope`, `itemprop`, `typeof="schema:`, `property="schema:`, `vocab="https://schema.org"` and flag any entity described in both JSON-LD and Microdata/RDFa.', "common_mistakes": "Each component emitting its own ld+json block; repeating @context inside @graph; adding JSON-LD without removing original Microdata attributes from a purchased theme.", "platform_notes": "None.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data", "https://developer.yoast.com/features/schema/functional-specification/"] }, { "id": "foundations-view-transitions-no-cls", "section": "foundations", "title": "Prevent layout shift when using View Transitions (ClientRouter)", "severity": "medium", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "If using Astro's <ClientRouter /> (the v5 rename of <ViewTransitions />), page navigations must not cause layout shifts. Shared elements need matching transition:name values and matching computed dimensions across pages, since post-navigation shifts count toward CLS.", "why": "View Transitions animate between source and target elements; mismatched sizes/positions produce visible jumps that hurt UX and CLS.", "fix": 'Add <ClientRouter /> to the layout <head>. Tag shared elements with the same `transition:name` on both pages and give them identical width/height. Test a baseline with `<ClientRouter fallback="none">`. Use the current <ClientRouter /> name (the <ViewTransitions /> alias still works).', "how_to_check": "Navigate between pages with the DevTools Performance panel recording and look for Layout Shift entries during the transition; CLS should stay < 0.1 across navigation events.", "common_mistakes": "Tagging hero images with transition:name but not matching width/height across pages; assuming post-navigation shifts do not count toward CLS; using the deprecated <ViewTransitions /> name.", "platform_notes": "None \u2014 browser feature. Cross-document transitions are native in Chrome/Edge 126+; Firefox 144 and Safari 18.2+ support same-document transitions (cross-document support is partial/in progress).", "sources": ["https://docs.astro.build/en/guides/view-transitions/"], "astro_only": true }, { "id": "crawlability-404-real-status", "section": "crawlability", "title": "404 pages return HTTP 404/410, not a soft 404", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "http_status", "what": "Requests to non-existent URLs must return HTTP 404 (or 410 for permanently removed pages), not HTTP 200 with not-found content. Empty search/filter result pages must not present as thin 200 pages.", "why": "Soft 404s waste crawl budget (Googlebot re-fetches them as valid pages), pollute the index with thin pages, and are flagged as errors in Search Console.", "fix": "Create `src/pages/404.astro`. In static output Astro emits a `404.html` served with a true 404 by both platforms. In SSR output you must set `Astro.response.status = 404` in the frontmatter, or it returns 200.", "how_to_check": "curl -sI https://example.com/this-does-not-exist-xyz123 -> assert HTTP 404 (or 410). Repeat for several random paths and a known empty-results URL.", "common_mistakes": "Catch-all routes returning 200; zero-result search pages returning 200; SSR 404.astro missing the explicit status; old pages redirecting to the homepage (a soft 404).", "platform_notes": "Cloudflare Pages SSR/hybrid: do NOT add `export const prerender = true` to 404.astro \u2014 it triggers Cloudflare error 1042 (Astro GH #13932, open as of 2025). Vercel SSR has had a 404-status regression (GH #14877) \u2014 verify on your adapter version.", "sources": ["https://developers.google.com/crawling/docs/crawl-budget", "https://github.com/withastro/astro/issues/13932", "https://vercel.com/kb/guide/custom-404-page"], "fix_plain": 'A URL that does not exist must return HTTP status 404, not 200 with a "not found" message. Configure the 404 page of your host, and do not send unknown paths to the app shell with a 200.' }, { "id": "crawlability-jsonld-matches-visible-content", "section": "crawlability", "title": "Structured data marks up only content visible on the same page", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every JSON-LD field must correspond to content genuinely visible to a human on the same page, and the @type must match the page's primary content. Do not mark up hidden, modal, off-page, or JS-lazy-loaded content. AggregateRating may only appear when the rating and representative reviews are visible (ratingValue 1.0-5.0; ratingCount matching the visible count).", "why": "Google's policies prohibit marking up hidden or mismatched content; violations trigger a structured-data manual action that suppresses all rich results for the property.", "fix": "Drive schema values from the same frontmatter/API data that renders the visible page. Conditionally include AggregateRating only when `reviews.length > 0` and compute ratingValue from the rendered reviews. Add a build-time check that key fields (e.g. Article.headline) appear in the rendered text/`<h1>`.", "how_to_check": "For Article: assert ld+json `headline` matches `<h1>` after normalization. For Product: assert `offers.price` matches the visible price. For AggregateRating: assert ratingValue 1.0-5.0, integer ratingCount, and at least one visible review element on the page.", "common_mistakes": "AggregateRating with no visible reviews; Article schema on a hub/nav page; `ratingValue: '4.8/5'` (must be `'4.8'`); schema for content injected only by client-side JS.", "platform_notes": "For Astro SSR on Cloudflare/Vercel, ensure server-rendered HTML matches the data used to build the JSON-LD.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/sd-policies", "https://developers.google.com/search/docs/appearance/structured-data/review-snippet"] }, { "id": "crawlability-jsonld-pages-crawlable", "section": "crawlability", "title": "Pages with structured data are crawlable and indexable", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every page carrying JSON-LD must be crawlable (not Disallowed in robots.txt) and indexable (no noindex meta tag or X-Robots-Tag). Blocked or noindexed pages are ineligible for rich results regardless of markup quality.", "why": "Google's structured data policies explicitly state pages with restricted Googlebot access cannot be served rich results.", "fix": "Ensure robots.txt does not Disallow key paths (/blog/, /products/) and that those pages set no noindex. For SSR (prerender=false) pages, confirm they do not inherit a stale default noindex from the layout.", "how_to_check": "For each URL with ld+json: test the path against robots.txt rules (no Disallow match) and GET it asserting no `noindex` in `meta[name=robots]` or the `X-Robots-Tag` header. Confirm via the Rich Results Test (no 'Page could not be fetched').", "common_mistakes": "Staging robots.txt deployed to production blocking the path; SSR pages inheriting a default noindex.", "platform_notes": "Audit Cloudflare Pages `_headers` and Vercel `vercel.json` headers for X-Robots-Tag rules affecting these paths.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/sd-policies"] }, { "id": "crawlability-no-accidental-noindex", "section": "crawlability", "title": "No production page carries an accidental noindex directive", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": 'No page intended to be indexed may contain `<meta name="robots" content="noindex">` / `<meta name="googlebot" content="noindex">`, nor an `X-Robots-Tag: noindex` response header. This is the #1 cause of \'why is my site not in Google\' at launch.', "why": "A stray noindex from dev/staging carried into production removes pages from the index entirely within days, and is invisible to standard uptime monitoring.", "fix": "Audit your base layout for conditional noindex logic. Gate on `import.meta.env.PROD` and never default to noindex: `const robots = import.meta.env.PROD ? undefined : 'noindex,nofollow'`. Only render the tag for genuinely restricted pages. Ensure the production deploy is a true production build (PROD true).", "how_to_check": "GET every intended-to-be-indexed page -> parse <head> for `meta[name=robots]` / `meta[name=googlebot]` and assert content does not contain `noindex`; also assert the `X-Robots-Tag` response header has no `noindex`.", "common_mistakes": "A layout with `noindex={isDev || isPreview}` that evaluates true in prod; a CMS/template field left at noindex from a migration; a per-page default never overridden.", "platform_notes": "Cloudflare Pages `_headers` and Vercel `vercel.json` headers can set `X-Robots-Tag` globally \u2014 audit those files for accidental noindex rules.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag", "https://developers.google.com/search/docs/crawling-indexing/block-indexing"], "fix_plain": 'Remove the noindex from every page that must rank: the `<meta name="robots" content="noindex">` tag and the `X-Robots-Tag: noindex` response header. Look for a noindex that was set for a staging site, a layout or a template and then shipped to production.' }, { "id": "crawlability-no-disallow-all-production", "section": "crawlability", "title": "Production robots.txt must not block crawling of the site", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "The production robots.txt must not contain a catch-all `Disallow: /` under `User-agent: *` (or `User-agent: Googlebot`), nor any rule that blocks the main site content. robots.txt must also be reachable at /robots.txt with HTTP 200 and Content-Type text/plain.", "why": "A staging robots.txt copied to production is the most common catastrophic launch bug: a single `Disallow: /` silently deindexes the entire site within days, and is invisible to uptime monitors. A 5xx on robots.txt makes Googlebot fall back to its last cached version.", "fix": "Prefer a static `public/robots.txt`. For environment-specific rules, generate it from `src/pages/robots.txt.ts` (`export const GET`) gated on `import.meta.env.PROD` (Vite replaces it at build time) and mark `export const prerender = true` for SSR/hybrid. Add a post-deploy CI assertion: `curl -s https://yourdomain.com/robots.txt | grep -i 'disallow: /'` must return nothing.", "how_to_check": "GET /robots.txt -> assert HTTP 200 and Content-Type text/plain; parse all User-agent groups and assert no bare `Disallow: /` (or `/*`) applies to `*` or any Googlebot agent. Evaluate `/` for `User-agent: *` and for the groups that name Googlebot and Bingbot: a crawler obeys the group that names it, so `Allow: /` under `*` does not undo `Disallow: /` under `User-agent: Googlebot`.", "common_mistakes": "Copying a staging/preview robots.txt to production; a CI pipeline that does not differentiate environments; placing robots.txt in src/ instead of public/.", "platform_notes": "Neither Cloudflare Pages nor Vercel injects a default robots.txt; the file is entirely owned by your project and served from the build output root.", "sources": ["https://searchengineland.com/robots-txt-seo-453779", "https://www.searchviu.com/en/robots-txt-staging-environment/", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"], "fix_plain": "Open /robots.txt. Remove `Disallow: /` from the `User-agent: *` group and from every group that names Googlebot or Bingbot. A crawler obeys the group that names it, so a block for one named crawler stays in force even when `User-agent: *` allows all." }, { "id": "crawlability-sitemap-present-and-served", "section": "crawlability", "title": "sitemap-index.xml is present, returns 200, and uses absolute HTTPS URLs", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "@astrojs/sitemap must be installed and registered, and the generated sitemap-index.xml must be served at the site root with HTTP 200, an XML Content-Type, and a `<sitemapindex>` root. Every `<loc>` in the child sitemaps must be an absolute `https://` URL on the canonical hostname.", "why": "A missing/404 sitemap or one with relative or wrong-origin URLs is one of the most common crawlability failures on freshly launched sites; without it Google relies solely on link discovery and may index the wrong origin.", "fix": "`npx astro add sitemap`, then set `site: 'https://www.example.com'` in astro.config.mjs (required \u2014 the integration uses it as the base for all `<loc>` and throws without it). The sitemap is generated only at build, never by `astro dev`. For SSR/hybrid ensure the sitemap files land in the prerendered (static) portion of the build.", "how_to_check": "GET /sitemap-index.xml -> assert 200, Content-Type contains `xml`, body contains `<sitemapindex`. GET each child /sitemap-N.xml -> assert every `<loc>` starts with the canonical `https://` origin and none start with `/` or `http://`.", "common_mistakes": "Installing the package but not adding `sitemap()` to integrations; omitting `site:` or pointing it at localhost/staging; checking only in dev; assuming SSR auto-generates sitemap entries.", "platform_notes": "Both Cloudflare Pages and Vercel serve the static XML from the build root with no extra config.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"], "title_plain": "An XML sitemap is present, returns 200, and lists absolute HTTPS URLs on this domain", "fix_plain": "Serve an XML sitemap at /sitemap.xml that lists every public page as an absolute https:// URL on your production domain. Rebuild it on each deploy. Check that it returns XML, and that no URL is on localhost, a preview domain or an old domain." }, { "id": "crawlability-content-in-initial-html", "section": "crawlability", "title": "Indexable content and links are in the HTML the server sends, not added by JavaScript only", "severity": "critical", "stage": "build", "automatable": true, "check_type": "rendered_html", "what": "All indexable content (body text, headings, internal links, structured data) must be present in the initial HTML response, not injected only by client-side JavaScript after load.", "why": "Googlebot indexes raw HTML at once and renders JavaScript later, with a delay that can be hours to weeks, and not always. The crawlers of ChatGPT, Claude and Perplexity do not run JavaScript at all: a page whose content is built in the browser is an empty page to them. Astro SSG delivers full HTML by default; a client-rendered single-page app delivers none.", "fix": "Keep primary content in `.astro` templates. Ensure Astro Islands (client:load/visible/idle) render only supplementary UI, never the main indexable text or navigation links.", "how_to_check": "GET the page and read the raw HTML without running JavaScript -> assert the main text, the headings and the internal `<a href>` links are in it. The auditor does this for every sampled page and, when Chrome is installed, compares the raw HTML with the page after JavaScript ran (text length, links, title, description, canonical, H1).", "common_mistakes": "Shipping a single-page app (Vite, Create React App, an AI app builder) as the public marketing site; loading the page body in useEffect or a client-only island; setting title and meta tags with a browser-side helper; fetching navigation links via JavaScript (orphaning downstream pages).", "sources": ["https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics", "https://docs.astro.build/en/reference/configuration-reference/"], "fix_plain": "Send the content in the HTML. Render public pages on the server or prerender them to static HTML at build time, so the text, headings, links, title, description and canonical are in the first response. Test it: open the page with JavaScript turned off, or run `curl -s URL` and look for your headline." }, { "id": "crawlability-gsc-verified-and-monitored", "section": "crawlability", "title": "Search Console property is verified and indexation is monitored", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "The production domain must be verified in Google Search Console (Domain property preferred), and the Pages/Coverage report must show no significant unintended exclusions ('Crawled - currently not indexed', 'Discovered - currently not indexed', 'Blocked by robots.txt') for pages you want to rank.", "why": "GSC is the primary feedback loop for indexation, coverage errors, and crawl-budget pressure \u2014 failures here are invisible to plain HTTP checks. High 'Discovered - not indexed' volume signals crawl-budget or quality problems.", "fix": "Verify via a DNS TXT record (easiest on Cloudflare/Vercel) or by placing the HTML verification file in `public/`. Then review the Pages report weekly for the first month and via the URL Inspection API for key pages.", "how_to_check": "GSC URL Inspection API (`searchconsole.urlInspection.index.inspect`) on a sample of key pages -> assert indexingState INDEXING_ALLOWED and crawlState CRAWLED; review the Pages report's Excluded buckets for important URLs.", "common_mistakes": "Verifying only a URL-prefix property (misses http/https/www variants); ignoring GSC for months; treating all exclusions as harmless.", "platform_notes": "DNS TXT verification is simplest when DNS is managed in Cloudflare or Vercel.", "sources": ["https://support.google.com/webmasters/answer/7451001", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"] }, { "id": "crawlability-no-broken-or-orphan-pages", "section": "crawlability", "title": "No broken internal links and no orphaned indexable pages", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "No internal `<a href>` may point to a 4xx/5xx URL, and every indexable page must be reachable from at least one internal anchor link (not just the XML sitemap).", "why": "Broken links waste crawl budget and signal poor quality; orphan pages (sitemap-only, no internal links) are crawled rarely, lack hierarchy context, and rank poorly because Google discovers pages primarily through links.", "fix": "Run a post-build/live crawl (e.g. `astro-broken-link-checker`, Screaming Frog) \u2014 note `astro check` validates TypeScript, not link targets. Ensure every content-collection entry generated by `getStaticPaths` is linked from an index/archive/category page built via `getCollection`.", "how_to_check": "Crawl from the homepage following only `<a href>` links: collect all discovered URLs, GET each and assert HTTP 200; then diff the sitemap URL set against the crawled set and flag any sitemap URL not reachable by link.", "common_mistakes": "Markdown links to deleted pages; renamed slugs without redirects; hardcoded localhost/staging links; customPages entries with no internal links.", "sources": ["https://developers.google.com/crawling/docs/crawl-budget"] }, { "id": "crawlability-noindex-not-disallowed-and-not-in-sitemap", "section": "crawlability", "title": "noindex pages are crawlable but excluded from the sitemap", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "Pages you want deindexed must use noindex WITHOUT a robots.txt Disallow (the crawler must fetch the page to see the directive), and they must NOT appear in the XML sitemap. Conversely, sitemap entries must point only to indexable pages.", "why": "A page blocked by robots.txt can never have its noindex read, so it can persist in the index indefinitely. Listing a noindex page in the sitemap sends contradictory signals, wastes crawl budget, and surfaces GSC data-quality errors.", "fix": "Choose one method per page: noindex (no Disallow) for removal from results; Disallow only for pages you never want crawled. Keep a shared `NOINDEX_PATTERNS` constant referenced by both the layout's noindex logic and the sitemap `filter()`: `sitemap({ filter: (page) => !NOINDEX_PATTERNS.some(p => page.includes(p)) })`.", "how_to_check": "For each noindex URL: assert it is NOT disallowed by robots.txt. For each `<loc>` in the sitemap: GET it and assert no `noindex` meta tag or X-Robots-Tag header.", "common_mistakes": "Combining Disallow + noindex thinking they 'double block'; adding noindex in a template but forgetting the sitemap filter.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/block-indexing", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"] }, { "id": "crawlability-preview-deploys-noindexed", "section": "crawlability", "title": "Preview/staging deployments are blocked from indexing", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Preview and staging environments must not be indexable. Both platforms auto-noindex some preview surfaces but leave notable gaps that must be closed manually.", "why": "Indexed preview deployments create duplicate content that dilutes signals and can cause Google to pick the wrong canonical.", "fix": "Vercel: auto-sets `X-Robots-Tag: noindex` on non-production *.vercel.app previews, but NOT on a custom domain assigned to a non-production branch \u2014 add it via vercel.json headers. Cloudflare Pages: auto-noindexes branch preview hash URLs but NOT the production `project.pages.dev` subdomain \u2014 add `https://*.pages.dev/* X-Robots-Tag: noindex` to `_headers`.", "how_to_check": "curl -I against each preview URL (and the *.pages.dev / preview custom domain) -> assert the `X-Robots-Tag` header contains `noindex`.", "common_mistakes": "Assuming Vercel auto-noindex covers custom domains on preview branches; assuming the Cloudflare production pages.dev subdomain is auto-noindexed.", "platform_notes": "Vercel: gap is custom domains on non-prod branches. Cloudflare Pages: gap is the production project.pages.dev subdomain \u2014 must be set in _headers.", "sources": ["https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines", "https://developers.cloudflare.com/pages/configuration/preview-deployments/"], "fix_plain": "Send `X-Robots-Tag: noindex` on preview and default platform domains (*.vercel.app, *.pages.dev, *.netlify.app), or protect them with a login. Keep the production domain indexable." }, { "id": "crawlability-robots-allows-css-js", "section": "crawlability", "title": "robots.txt does not block CSS/JS assets and is syntactically valid", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "No Disallow rule may block paths serving CSS or JavaScript Googlebot needs to render pages (Astro emits hashed assets to `/_astro/`). The file must also be valid per the Robots Exclusion Protocol (UTF-8, no BOM, each directive on its own line, User-agent before Allow/Disallow).", "why": "Googlebot renders with headless Chromium; blocking CSS/JS forces blind rendering that suppresses rankings and can break layout. Malformed robots.txt causes crawlers to mis-parse or ignore rules entirely.", "fix": "Ensure `public/robots.txt` has no `Disallow: /_astro/`, `/assets/`, `/css/`, or `/js/`. Validate with a parser such as the `robots-parser` npm package in a build/CI test, or GSC Settings > robots.txt.", "how_to_check": "GET /robots.txt -> resolve all Disallow rules against known asset dirs (/_astro/, /assets/, /js/, /css/) and flag any match -> feed the file to a robots.txt parser and assert 0 parse errors.", "common_mistakes": "Blanket-blocking `/_astro/` to 'hide' design; copy-pasting a CMS robots.txt with legacy paths; missing blank line between agent groups; CRLF line endings.", "sources": ["https://searchengineland.com/robots-txt-seo-453779", "https://www.conductor.com/academy/robotstxt/"] }, { "id": "crawlability-robots-references-sitemap", "section": "crawlability", "title": "robots.txt references the sitemap with an absolute URL", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "robots.txt must contain a `Sitemap:` directive pointing to the absolute URL of the sitemap index, e.g. `Sitemap: https://example.com/sitemap-index.xml` (not the relative path and not sitemap-0.xml).", "why": "The `Sitemap:` directive is the lightest-weight way for all crawlers (not just Googlebot) to discover the sitemap without manual submission. The robots spec requires an absolute URL.", "fix": "Add `Sitemap: https://yoursite.com/sitemap-index.xml` to `public/robots.txt`, or in a `src/pages/robots.txt.ts` endpoint return `Sitemap: ${new URL('sitemap-index.xml', site).href}`. The URL must match `site` in astro.config.mjs.", "how_to_check": "GET /robots.txt -> grep `^Sitemap:` -> assert value is an absolute https:// URL ending in sitemap-index.xml -> GET that URL -> assert HTTP 200.", "common_mistakes": "Relative path; pointing to sitemap-0.xml instead of the index; omitting the directive.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"], "fix_plain": "Add one line to robots.txt: `Sitemap: https://your-domain.com/sitemap.xml` (an absolute URL)." }, { "id": "crawlability-sitemap-files-listed-in-sitemapindex", "section": "crawlability", "title": "A list of sitemap files is a <sitemapindex>, not a <urlset>", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "A sitemap file has one of two roots. A `<urlset>` lists pages. A `<sitemapindex>` lists other sitemap files. When a site has more than one sitemap file (for example pages-sitemap.xml and news-sitemap.xml), the file that names them, usually /sitemap.xml, must be a `<sitemapindex>` with one `<sitemap><loc>` entry for each file. It must not be a `<urlset>` that lists the sitemap files in `<url><loc>` entries as if they were pages.", "why": "A crawler that follows the sitemap standard reads each `<url><loc>` of a `<urlset>` as a page. It does not open that entry as a sitemap, so it does not get the page URLs in it. Search engines still find the sitemap files when robots.txt names each one in a `Sitemap:` line. But /sitemap.xml is the address that SEO tools, site crawlers and many AI crawlers read first, and those get a list of XML files and not one real page. If robots.txt names only /sitemap.xml, search engines also get no page URLs from the sitemap.", "fix": 'With @astrojs/sitemap the build writes a correct `sitemap-index.xml`; point robots.txt and Search Console at that file and do not hand-write a second /sitemap.xml. If a custom endpoint (for example `src/pages/sitemap.xml.ts`) writes the list of sitemap files, change its root from `<urlset>` to `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` and write each file as `<sitemap><loc>https://www.example.com/pages-sitemap.xml</loc><lastmod>...</lastmod></sitemap>`.', "how_to_check": "GET /sitemap.xml and each sitemap that robots.txt names. If the root is `<urlset>`, GET each `<loc>` that ends in `.xml`: none may return a document with a `<urlset>` or `<sitemapindex>` root. A file that lists sitemap files must have the root `<sitemapindex>`.", "common_mistakes": "A CMS or a hand-written sitemap route that uses the `<urlset>` template for the list of sitemap files; a test that only checks that /sitemap.xml returns valid XML; robots.txt that names the child sitemaps, so Search Console shows no fault while every tool that reads /sitemap.xml gets no pages.", "platform_notes": "The same on Cloudflare Pages and Vercel: the fault is in the file's content, not in how it is served.", "sources": ["https://www.sitemaps.org/protocol.html#index", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps"], "fix_plain": 'Open the file that lists your sitemap files (usually /sitemap.xml). Change its root element from `<urlset>` to `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`, and write each sitemap file as `<sitemap><loc>https://your-domain.com/pages-sitemap.xml</loc></sitemap>` (not as `<url><loc>`). Keep the `Sitemap:` lines in robots.txt, or replace them with one line that names the index.' }, { "id": "crawlability-sitemap-only-indexable-canonical-urls", "section": "crawlability", "title": "Sitemap lists only canonical, indexable, live URLs", "severity": "high", "stage": "build", "automatable": true, "check_type": "sitemap", "what": "Every publicly indexable route must appear in the sitemap, and only those: no draft/admin pages, no redirects, no 4xx/5xx, no parameter/facet/tag-archive duplicates. Draft posts should never generate routes in the first place.", "why": "Omitting published pages causes crawl gaps; including drafts, redirects, or non-canonical URLs wastes crawl budget, weakens the sitemap's (weak) canonical signal, and triggers GSC coverage errors.", "fix": "Filter routes at generation: `getCollection('blog', ({data}) => !data.draft)` so drafts never become pages. Exclude utility paths with the sitemap `filter()` option (e.g. exclude `/admin/`, `/tags/`, URLs with `?`); use `serialize()` returning undefined for fine-grained exclusion. Remember content-collection entries do not auto-create routes.", "how_to_check": "Count `<url>` entries vs `find dist -name '*.html' | wc -l` (minus known non-indexable pages); diff should be zero or explained. Then GET each `<loc>` and assert HTTP 200 (no 3xx/4xx) and no noindex.", "common_mistakes": "Including tag/author/paginated pages that are noindexed; including parameter URLs from filters; not removing deleted pages from the sitemap.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"], "fix_plain": "List only pages that return 200, have no noindex, are not blocked in robots.txt and are their own canonical. Remove redirected, deleted and noindex URLs from the sitemap, or fix those pages." }, { "id": "crawlability-sitemap-size-and-index-submission", "section": "crawlability", "title": "Sitemap files stay within size limits and the index URL is submitted", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "sitemap", "what": "Each sitemap file must stay under 50,000 URLs and 50 MB uncompressed; larger sites use a sitemap index of numbered child files. The sitemap-index.xml (not sitemap-0.xml) is what gets submitted to Google Search Console and Bing Webmaster Tools.", "why": "Google ignores entries beyond the limits, leaving URLs undiscovered. Submitting sitemap-0.xml on a large site submits only the first batch; submitting the index covers every child sitemap.", "fix": "@astrojs/sitemap defaults `entryLimit` to 45,000 and auto-splits into sitemap-index.xml + sitemap-0/1/2.xml. Tune with `sitemap({ entryLimit: 10000 })` if needed. Submit /sitemap-index.xml in GSC and import the GSC property (or submit the index URL) in Bing Webmaster Tools.", "how_to_check": "Parse sitemap-index.xml -> for each child GET it -> assert `<url>` count <= 50000 and byte size <= 52428800. Via GSC Sitemaps API assert a submitted sitemap with errors:0 and isPending:false.", "common_mistakes": "Submitting sitemap-0.xml on a large site; submitting before DNS propagates; not re-submitting after a domain migration; skipping Bing.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap", "https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://support.google.com/webmasters/answer/7451001"] }, { "id": "crawlability-sitemap-ssr-routes-included", "section": "crawlability", "title": "Indexable SSR (prerender=false) routes are added to the sitemap manually", "severity": "high", "stage": "build", "automatable": false, "check_type": "manual", "what": "@astrojs/sitemap auto-discovers only statically built routes. On-demand rendered routes (prerender=false / output:'server') that should be indexed must be added via the `customPages` option or a custom sitemap endpoint.", "why": "Indexable SSR content (e.g. DB-driven product pages) never appears in the auto-generated sitemap, so Googlebot must rely on internal links alone, slowing indexation.", "fix": "Add known SSR URLs via `sitemap({ customPages: ['https://example.com/product/123', ...] })` (note: customPages accepts only a static string array \u2014 passing an async function throws a build error). For DB-driven sites, build `src/pages/sitemap.xml.ts` that queries at build/request time, or set `prerender = true` on the pages so the integration discovers them.", "how_to_check": "List all routes with `prerender = false` that should be indexed and confirm each appears in /sitemap-0.xml (via customPages or a custom endpoint).", "common_mistakes": "Assuming the integration includes SSR routes because they work in the browser; passing a function to customPages; generating a build-time sitemap that omits dynamic DB content.", "platform_notes": "Applies identically with the @astrojs/cloudflare and @astrojs/vercel SSR adapters.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://github.com/withastro/astro/issues/12437"], "astro_only": true }, { "id": "crawlability-sitemap-trailingslash-consistency", "section": "crawlability", "title": "Sitemap URLs match the site's trailing-slash convention", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Every sitemap URL must use the same trailing-slash convention as the live, canonicalized site, and requesting each `<loc>` must not redirect. Align `site`, `trailingSlash`, and `build.format` in astro.config.mjs.", "why": "Google treats `/page/` and `/page` as distinct URLs. If the sitemap URL redirects to the canonical form, the sitemap entry becomes a non-canonical/soft mismatch that weakens the canonical signal and wastes crawl budget.", "fix": "Set `trailingSlash: 'never'` or `'always'` and a matching `build.format` ('file' = no slash, 'directory' = slash). @astrojs/sitemap inherits trailingSlash. On Cloudflare Pages, add explicit `_redirects` to enforce trailing-slash at the HTTP level (config alone can cause unexpected 308s). On Vercel, set `trailingSlash` in `vercel.json`.", "how_to_check": "Parse all `<loc>` -> assert consistent trailing slash per config -> GET each and assert the final URL after redirects equals the sitemap URL exactly (no 3xx).", "common_mistakes": "Mixing `build.format: 'directory'` with `trailingSlash: 'never'`; relying on Astro config alone on Cloudflare Pages without _redirects.", "platform_notes": "Cloudflare Pages needs explicit `_redirects` entries; Vercel honors `trailingSlash` in vercel.json at the edge. Both can override/conflict with Astro's config.", "sources": ["https://realmorrisliu.com/thoughts/fixing-astro-seo-cloudflare-trailing-slash/", "https://mirzapandzo.com/astro-vercel-trailingslash-and-redirects", "https://docs.astro.build/en/reference/configuration-reference/"] }, { "id": "crawlability-ai-crawler-policy-intentional", "section": "crawlability", "title": "robots.txt AI crawler policy is intentional (training vs search bots)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "robots.txt should make a deliberate, documented choice for AI training crawlers (GPTBot, ClaudeBot, Google-Extended, Bytespider) vs AI search/retrieval bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot), which are distinct bots with different purposes.", "why": "Blocking GPTBot stops training-data collection but does NOT remove the site from ChatGPT search answers (OAI-SearchBot does that). Conflating them causes either unwanted training use or invisible AI-answer presence; AI search drives meaningful referral traffic by 2026.", "fix": "In `public/robots.txt`, add explicit rules per business intent, e.g. allow retrieval bots and block training bots, while keeping `User-agent: *` / `Allow: /` so Googlebot is never blocked. Include the `Sitemap:` directive. The `astro-ai-robots-txt` package can help generate these rules.", "how_to_check": "Parse robots.txt and evaluate `/` for each AI crawler by its own group (falling back to `User-agent: *`): the AI search and user crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User) and the training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot). Warn when a search or user crawler is blocked; report blocked training crawlers as a choice.", "common_mistakes": "An accidental `User-agent: * / Disallow: /` from dev that also blocks Google; blocking GPTBot expecting it to remove the site from ChatGPT search.", "sources": ["https://www.mersel.ai/blog/how-to-block-or-allow-ai-bots-on-your-website", "https://delucis.github.io/astro-ai-robots-txt/"], "fix_plain": "Decide per crawler. To be found and cited in AI answers, allow the search and user crawlers: OAI-SearchBot and ChatGPT-User (ChatGPT), PerplexityBot and Perplexity-User (Perplexity), Claude-SearchBot and Claude-User (Claude). To keep content out of model training, block only the training crawlers: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot. Some hosts and CDNs add AI blocks to robots.txt for you (for example the managed robots.txt in Cloudflare); turn that off if you did not choose it." }, { "id": "crawlability-bots-not-blocked-by-firewall", "section": "crawlability", "title": "Search and AI crawlers are not refused by a firewall, CDN or host rule", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "A request that carries a crawler's user agent (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, GPTBot, ClaudeBot) must get the same 200 response as a browser, not a 403, a 429 or a challenge page.", "why": "Bot protection works at the network edge and is invisible in robots.txt and in the page source. A site can have a perfect robots.txt and still refuse every AI crawler, because a CDN or host setting that blocks AI bots is on, sometimes by default. The page then cannot be read or cited by those assistants, and the owner sees nothing wrong in a browser.", "fix": 'Open the bot settings of your CDN or host and allow the crawlers you want. In Cloudflare, look for the "Block AI bots" setting, AI Crawl Control and the managed robots.txt setting, and allow the search crawlers there. On other hosts, check the firewall and bot-protection rules for user-agent blocks and for challenges on non-browser clients. Keep protection against fake copies of a crawler: that is correct behaviour.', "how_to_check": "GET the homepage with a browser user agent, then with each crawler's user agent, from the same network -> compare the status codes and look for a challenge page (403/429/503 with a challenge body, or a `cf-mitigated` header). A firewall that verifies crawler IP addresses also refuses this test for Googlebot and Bingbot, so a refusal of only those two is a warning to confirm in Search Console (URL Inspection, live test), not proof of a block.", "common_mistakes": "Leaving a CDN's AI-bot block on without knowing it; a rate limit or challenge rule that matches every non-browser user agent; blocking by user agent in middleware; checking only robots.txt and concluding that crawlers have access.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot", "https://developers.openai.com/api/docs/bots", "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler", "https://docs.perplexity.ai/guides/bots"], "fix_plain": 'Open the bot settings of your CDN or host and allow the crawlers you want. In Cloudflare, look for the "Block AI bots" setting, AI Crawl Control and the managed robots.txt setting, and allow the search crawlers there. On other hosts, check the firewall and bot-protection rules for user-agent blocks and for challenges on non-browser clients. Keep protection against fake copies of a crawler: that is correct behaviour.' }, { "id": "crawlability-content-images-use-img", "section": "crawlability", "title": "Content images use <img>/astro:assets, not CSS background-image", "severity": "medium", "stage": "build", "automatable": false, "check_type": "manual", "what": "Information-carrying images (product photos, article heroes, team photos) must be rendered as HTML `<img>` (ideally via astro:assets), not CSS `background-image`, which Google does not index for Google Images. Purely decorative backgrounds (gradients, textures) may stay in CSS.", "why": "Background images are not indexed for Google Images and cannot carry alt text. Using `<Image>` also enables alt text, srcset/format optimization, and CLS prevention.", "fix": "Replace CSS background-image heroes with `<Image src={heroImg} alt='...' />` plus `object-fit: cover` for the same visual effect.", "how_to_check": "Audit rendered CSS for `background-image: url()` declarations and cross-reference against the content-image inventory; content-carrying images in background-image are violations (human judgment required for content-vs-decorative).", "common_mistakes": "Hero/feature sections built with `div style='background-image:url(...)'`, blocking Google Images indexing.", "sources": ["https://developers.google.com/search/docs/appearance/google-images"], "title_plain": "Content images use <img>, not CSS background-image" }, { "id": "crawlability-image-sitemap-entries", "section": "crawlability", "title": "Image sitemap entries are present for indexable images", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "For sites where image search matters, the sitemap should include `<image:image>` entries (xmlns:image namespace) with `<image:loc>` for indexable images. @astrojs/sitemap declares the namespace by default but does NOT auto-populate image entries.", "why": "Image sitemaps help Google discover images (especially JS-rendered ones) and are a positive signal for Google Images traffic. Only `image:image` + `image:loc` are supported \u2014 Google removed image:caption/title/geo_location/license in May 2022.", "fix": "Populate image entries via the `serialize()` hook in astro.config.mjs, returning an object with an `images` array (each at minimum `{ url }` as an absolute HTTPS URL). For large sites, enumerate images per page with `getCollection()`. Ensure `site:` is set so URLs are absolute.", "how_to_check": "GET /sitemap-0.xml -> assert root declares `xmlns:image='http://www.google.com/schemas/sitemap-image/1.1'` -> count `<image:image>` children (must be >0 for image-heavy sites) -> assert every `<image:loc>` is absolute HTTPS and returns 200.", "common_mistakes": "Assuming the integration auto-adds image entries (it only declares the namespace); adding deprecated image child tags; relative image:loc URLs.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"] }, { "id": "crawlability-no-deprecated-rich-result-schema", "section": "crawlability", "title": "No deprecated Google rich-result schema types in production", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Remove JSON-LD using types whose Google rich-result support was retired: HowTo, Book Actions, ClaimReview, Course Info/EmployerAggregateRating, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing (June 2025), and Sitelinks Search Box/SearchAction-on-WebSite (Nov 2024). FAQPage rich results retired May 2026 \u2014 treat as informational only, not an error.", "why": "Deprecated rich-result markup generates Search Console warnings and false expectations and bloats markup. These types remain valid schema.org; the issue is the absence of SERP features, not a syntax error.", "fix": "Audit `dist/` for deprecated type names and maintain an allowlist of currently supported types. `schema-dts` helps but may lag Google's deprecations \u2014 treat it as a dev aid, not a complete policy check.", "how_to_check": "For every ld+json block (including nested @type), assert none match the hard-deprecated list (HowTo, BookAction, ClaimReview, CourseInstance, EmployerAggregateRating, LearningResource, SpecialAnnouncement, Vehicle); flag FAQPage and SearchAction-on-WebSite as informational warnings.", "common_mistakes": "Copying an older Astro SEO template with HowTo/FAQPage; a generic schema library that still ships deprecated types.", "sources": ["https://www.engagecoders.com/google-retires-7-structured-data-features-to-streamline-search-results/", "https://developers.google.com/search/blog/2024/10/sitelinks-search-box"], "fix_plain": "Search the built HTML for rich-result types Google has retired: HowTo, and FAQPage for most sites. The markup does no harm, but it no longer gets a rich result. Keep it only where it matches visible content, or remove it to save page weight. Check each type you use against Google's list of supported structured data." }, { "id": "crawlability-pagination-crawlable-urls", "section": "crawlability", "title": "Paginated content uses crawlable URLs, anchor links, and self-canonicals", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": "Each page in a paginated series must have a unique crawlable URL via path or query parameter (never a `#` fragment), standard `<a href>` links to adjacent pages, and a self-referencing canonical (page 2 canonicals to page 2, not page 1). Do not rely on rel=next/prev for Google.", "why": "Google deprecated rel=next/prev (2019) and does not crawl URLs discovered only through them \u2014 only via visible anchor links. Fragment-based pagination (`#page=2`) is never sent to the server, so those pages are invisible to crawlers.", "fix": "Use `getStaticPaths` with the `paginate()` helper (generates `/blog/2/`, `/blog/3/`). Render `<a href={page.url.prev}>`/`<a href={page.url.next}>` and a self-canonical: `new URL(Astro.url.pathname, Astro.site).href`. rel=next/prev may stay for Bing/accessibility but not as the only discovery path.", "how_to_check": "GET page 2 of a series -> assert the URL uses a path/query segment and no `#` fragment -> assert `<link rel=canonical>` is self-referencing -> assert at least one visible `<a href>` pagination link exists.", "common_mistakes": "Canonicalizing all paginated pages to page 1; rel-only links with no anchors; JS infinite scroll or `#page=2` with no unique URLs.", "sources": ["https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading", "https://www.journeyfurther.com/articles/how-does-google-handle-pagination-links-in-2025"] }, { "id": "crawlability-rss-feed-autodiscoverable", "section": "crawlability", "title": "RSS feed exists and is autodiscoverable", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": "Blog/news sites should expose /rss.xml (or /feed.xml) and include `<link rel='alternate' type='application/rss+xml' href='/rss.xml'>` in the `<head>` of every page.", "why": "RSS feeds are consumed by aggregators, Google News, and increasingly AI agents; the autodiscovery link lets browsers and crawlers find the feed without guessing the URL.", "fix": "Install @astrojs/rss and create `src/pages/rss.xml.ts` with `export async function GET(ctx)` returning `rss({ title, description, site: ctx.site, items })`. In Astro v5 use `p.id` (not `p.slug`) and build links from it. Add the autodiscovery `<link>` to the shared layout head.", "how_to_check": "GET /rss.xml -> assert 200 and Content-Type application/rss+xml (or xml), with `<channel><title>`, `<link>`, and >=1 `<item>` having `<link>` and `<pubDate>`. Fetch the homepage HTML -> assert the `link[rel=alternate][type='application/rss+xml']` is present in `<head>`.", "common_mistakes": "Using `Astro.site` instead of `ctx.site`; using deprecated `export const get`; `p.slug` instead of `p.id` in v5; not adding the autodiscovery link to every page.", "sources": ["https://docs.astro.build/en/recipes/rss/", "https://joost.blog/astro-seo-complete-guide/"] }, { "id": "crawlability-sitemap-lastmod-accurate", "section": "crawlability", "title": "Sitemap lastmod reflects real content changes (omit changefreq/priority)", "severity": "medium", "stage": "build", "automatable": false, "check_type": "manual", "what": "`<lastmod>` should reflect when the page content actually changed, not the build timestamp. changefreq and priority are ignored by Google \u2014 omit them or leave at defaults.", "why": "Google uses lastmod to prioritize re-crawling only when it is consistently accurate; a lastmod that always equals the build date is treated as unreliable and ignored.", "fix": "Use the sitemap `serialize()` hook to derive lastmod from git commit date (`execSync('git log -1 --format=%cI -- <file>')`) or a frontmatter `updatedAt` field (see docs.astro.build/en/recipes/modified-time/). Never set `lastmod: new Date()` globally.", "how_to_check": "GET /sitemap-0.xml -> parse `<lastmod>` for a page unchanged for weeks -> assert it does not equal today's date. Edit one post, rebuild, and confirm only its lastmod changed.", "common_mistakes": "Global `lastmod: new Date()` destroying Google's trust in the signal; believing changefreq/priority affect crawl scheduling.", "platform_notes": "Git history is available in both Cloudflare Pages and Vercel build environments for the serialize() hook.", "sources": ["https://docs.astro.build/en/recipes/modified-time/", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"] }, { "id": "crawlability-sitemap-valid-xml", "section": "crawlability", "title": "Sitemap XML is UTF-8 encoded with properly escaped URLs", "severity": "medium", "stage": "build", "automatable": true, "check_type": "sitemap", "what": "Sitemap files must be UTF-8 and valid XML: `&`, `'`, `\"`, `<`, `>` entity-escaped (e.g. `&` -> `&amp;`) and non-ASCII characters percent-encoded in URLs.", "why": "An invalid XML sitemap (encoding errors, un-escaped entities) is rejected by Google entirely \u2014 a single malformed `<loc>` can invalidate the whole file.", "fix": "@astrojs/sitemap escapes URLs from getStaticPaths automatically. When injecting URLs via `customPages` or `serialize()`, escape `&` as `&amp;` and percent-encode non-ASCII/space characters before injection.", "how_to_check": "GET /sitemap-0.xml -> run through an XML parser (xmllint/DOMParser) -> assert 0 parse errors and UTF-8 charset (or absent, which defaults to UTF-8).", "common_mistakes": "Injecting raw DB URLs with `&` into customPages without escaping; URLs with unencoded spaces.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"] }, { "id": "crawlability-xrobots-for-non-html", "section": "crawlability", "title": "Non-HTML files use X-Robots-Tag for indexing control", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "For non-HTML resources (PDFs, Word docs, images) that should not be indexed, use the `X-Robots-Tag: noindex` HTTP response header \u2014 `<meta>` robots tags only work in HTML.", "why": "Meta robots tags are ignored in non-HTML files; X-Robots-Tag is the only mechanism that controls indexing for those file types (and PDFs are crawled).", "fix": "Cloudflare Pages: add `/docs/* \\n  X-Robots-Tag: noindex` to `_headers`. Vercel: add a rule under `headers` in `vercel.json`. Astro SSR: set the header in the API route/middleware response.", "how_to_check": "curl -I each non-HTML URL meant to be noindexed -> assert the `X-Robots-Tag` response header contains `noindex`.", "common_mistakes": "Putting a meta noindex on the linking HTML instead of the file header; assuming PDFs aren't crawled.", "platform_notes": "Both Cloudflare `_headers` and Vercel `vercel.json` headers support glob patterns for these files.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Robots-Tag"] }, { "id": "crawlability-large-site-crawl-budget", "section": "crawlability", "title": "Large sites (10k+ pages) block crawl-budget-wasting URLs", "severity": "low", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "For sites with 10,000+ frequently-changing indexable pages, audit and eliminate crawl-budget waste: infinite calendar/date paths, session-ID and sort/order/ref parameters, printer-friendly variants, and low-value tag/category combinations. Block via robots.txt or consolidate via canonicals. Typical Astro blogs/portfolios do not need this.", "why": "Google's crawl-budget guidance is explicitly scoped to large/frequently-updated sites; for smaller sites crawl budget is not a practical concern (per Google's Gary Illyes).", "fix": "Use @astrojs/sitemap `filter()` to exclude low-value pages and robots.txt Disallow patterns for parameter-based duplicates.", "how_to_check": "Crawl the site and count URLs bearing ?sort=, ?order=, ?ref=, ?session= -> assert each is robots-blocked or canonicalized to the parameter-free URL. In GSC Crawl Stats, a crawled:indexed ratio > 3:1 indicates waste.", "common_mistakes": "Applying crawl-budget work to small sites; ignoring GSC Crawl Stats; not auditing parameters from tag clouds/sorting controls.", "sources": ["https://developers.google.com/crawling/docs/crawl-budget"] }, { "id": "crawlability-llms-txt-optional", "section": "crawlability", "title": "llms.txt (and optional llms-full.txt) for AI/LLM guidance", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "Optionally provide a curated Markdown `/llms.txt` mapping the site's most important pages, and optionally `/llms-full.txt` with full content. Low effort, negligible downside; most useful for developer-tool/documentation sites.", "why": "Google confirmed (July 2025, Gary Illyes) it does not use llms.txt, and no major LLM provider has committed to production use as of 2026. Some AI coding assistants and developer tools do retrieve it; it has no confirmed effect on Google rankings or AI Overview citations.", "fix": "Create `public/llms.txt` (or `src/pages/llms.txt.ts` with `export const prerender = true`) starting with an H1, a one-line blockquote description, and a curated list of Markdown links to real pages. For llms-full.txt, render content to plain Markdown with `Content-Type: text/plain; charset=utf-8`.", "how_to_check": "GET /llms.txt -> assert a real text or Markdown file (not the app's HTML page) with at least one Markdown H1 (`# Name`), the same test Lighthouse runs in its Agentic Browsing category. Absent = optional, not a fault.", "common_mistakes": "Overstating SEO value; dumping all pages instead of a curated subset; serving as text/html; linking to 404/redirect URLs; making llms-full.txt excessively large (>~5 MB).", "platform_notes": "Static file in public/ works identically on Cloudflare Pages and Vercel.", "sources": ["https://llmstxt.org/", "https://www.itechmanthra.com/blog/google-says-normal-seo-works-for-ranking-in-ai-overviews-and-llms-txt-wont-be-used/"], "fix_plain": "Optional. Add a Markdown file at /llms.txt that starts with an H1 with the site name (`# Name`), then a short summary and links to the key pages. Check that the URL returns that file and not your app page." }, { "id": "crawlability-prefetch-strategy-appropriate", "section": "crawlability", "title": "Prefetch strategy is appropriate for site size and SSR cost", "severity": "low", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "Avoid prefetch `strategy: 'load'` with `prefetchAll: true` on large or SSR-heavy sites \u2014 it fetches every link on page load, generating excessive requests. Prefer the more conservative `'viewport'` strategy.", "why": "Prefetch is transparent to Googlebot (it doesn't run prefetch scripts), but 'load' on a link-heavy or SSR site generates thousands of requests per page load, slowing real users and raising server costs.", "fix": "In astro.config: `prefetch: { prefetchAll: true, defaultStrategy: 'viewport' }`. ClientRouter sets prefetchAll: true by default \u2014 review it for large/SSR sites.", "how_to_check": "Load a content-heavy page (50+ links) with DevTools Network open and count prefetch requests on load; with 'viewport' only visible-link requests should appear (far fewer than 'load').", "common_mistakes": "prefetchAll with strategy:'load' on a site with hundreds of internal links.", "platform_notes": "Vercel Serverless Functions cost per invocation \u2014 be cautious with 'load' if prefetched routes are server-rendered. Cloudflare Pages has no egress fees for static assets.", "sources": ["https://docs.astro.build/en/guides/prefetch/"] }, { "id": "metadata-charset-utf8", "section": "metadata", "title": '<meta charset="UTF-8"> first in <head>, within first 1024 bytes', "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_head", "what": '<meta charset="UTF-8"> is the first child of <head> and appears within the first 1024 bytes of the document.', "why": "HTML5 requires UTF-8 declared early; otherwise browsers guess the encoding and render mojibake on accented/CJK/emoji characters, and Google can misparse titles and descriptions.", "fix": 'Keep Astro\'s default `<meta charset="UTF-8" />` as the very first child of <head> in BaseHead.astro. Do not let any integration inject elements (scripts, etc.) before it, and do not replace it with the legacy http-equiv Content-Type form.', "how_to_check": "`curl -s https://example.com | head -c 1024 | grep -i 'charset'` must match, and the charset meta must be the first meta tag in <head>.", "common_mistakes": 'A third-party script injected via injectElement before charset; copying a legacy `<meta http-equiv="Content-Type">` template.', "sources": ["https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta", "https://web.dev/learn/html/metadata"] }, { "id": "metadata-html-lang", "section": "metadata", "title": "html[lang] set to a valid BCP-47 language code", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_element", "what": `The root <html> element carries a non-empty lang attribute with a valid BCP-47 tag matching the page's actual language (e.g. lang="en", lang="en-US", lang="is").`, "why": "Google and screen readers use lang for language serving, translation suppression, and hreflang matching. Missing lang fails WCAG 3.1.1 (Level A) and breaks Google language targeting.", "fix": "In the root layout: `<html lang={lang ?? 'en'}>`, exposing `lang` as a prop. For multilingual sites set it from Astro's built-in i18n routing via `Astro.currentLocale`.", "how_to_check": "Assert document.documentElement.getAttribute('lang') is non-empty and matches /^[a-z]{2,3}(-[A-Z]{2,3})?$/. Lighthouse accessibility audit also flags a missing/invalid lang.", "common_mistakes": 'lang left empty; lang="en" on a non-English site; lang missing so the document inherits no language.', "sources": ["https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta", "https://www.w3.org/WAI/WCAG21/Understanding/language-of-page.html"], "fix_plain": 'Set the language on the root element, for example `<html lang="en">`.' }, { "id": "metadata-og-image", "section": "metadata", "title": "Valid og:image (and twitter:image) at 1200x630 with absolute HTTPS URL", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": 'Every page has <meta property="og:image"> and <meta name="twitter:image"> pointing to an absolute HTTPS URL that returns HTTP 200 with image/* content type. The image is 1200x630 px (1.91:1), JPEG or PNG (WebP acceptable as of 2025), under ~300 KB, with og:image:width=1200, og:image:height=630, and og:image:alt declared.', "why": "og:image controls the share preview on Slack, X, LinkedIn, Facebook, iMessage, and WhatsApp; missing or broken images yield blank previews and lost clicks. Relative URLs are not resolved by Facebook/X. Declaring width/height saves the crawler an extra fetch; 1200x630 is the cross-platform standard.", "fix": 'In BaseHead.astro build an absolute URL: `<meta property="og:image" content={new URL(ogImage, Astro.site).href} />` (set `site` in astro.config.mjs). Add og:image:width/height/alt and mirror to twitter:image. Store static images at 1200x630 in public/og/, or generate them (see dynamic OG rule).', "how_to_check": "Extract og:image from HTML; assert it is absolute https://, then `curl -sI <url>` returns 200 with Content-Type image/*; verify actual dimensions are 1200x630 (image-size lib) and width/height/alt meta are present. Validate visually in opengraph.xyz or the Facebook Sharing Debugger.", "common_mistakes": "Relative path in content; image behind auth (401/403); the homepage image reused on every page; 1200x675 (YouTube ratio); missing og:image:width/height.", "platform_notes": "Vercel: generate on demand with @vercel/og in an Astro endpoint. Cloudflare Pages: use workers-og / Satori in a Pages Function.", "sources": ["https://opengraphdebug.com/posts/og-image-requirements", "https://www.krumzi.com/blog/open-graph-image-sizes-for-social-media-the-complete-2026-guide", "https://myogimage.com/blog/og-image-tips-2025-social-sharing-guide"], "fix_plain": 'Add `<meta property="og:image">` with an absolute https URL to a 1200x630 image, and the same for twitter:image. Social and chat apps do not run JavaScript, so the tag must be in the HTML the server sends.' }, { "id": "metadata-title-present-and-unique", "section": "metadata", "title": "Unique, non-empty <title> on every page", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Every page has exactly one non-empty <title> element in <head>, and no two pages share the same title value (home, blog index, pagination, tag archives, and 404 all included).", "why": "The title is the strongest on-page relevance signal; a missing title forces Google to fabricate one. Duplicate titles cause keyword cannibalization and crawl-quality flags in GSC, and Google rewrites duplicated titles.", "fix": "In src/layouts/BaseHead.astro accept a required `title` prop (no default fallback) and render `<title>{title}</title>`; type it as `string` so the build errors when omitted. For content collections, mark `title` required in the Zod schema in src/content.config.ts. Add an `astro:build:done` integration that collects all titles from dist/**/*.html into a Set and fails on duplicates.", "how_to_check": "Parse build output: `find dist -name '*.html' | xargs grep -L '<title>'` must be empty, and `grep -rh '<title>' dist --include='*.html' | sort | uniq -d` must return nothing. In a request, assert document.querySelector('title') exists with trimmed length > 0.", "common_mistakes": "Layout renders an empty <title></title> fallback; blog posts inherit a generic site title; /blog/page/2 reuses the /blog title; 404 reuses the home title.", "platform_notes": "Build-time concern; no Cloudflare Pages / Vercel difference.", "sources": ["https://developers.google.com/search/docs/appearance/title-link", "https://www.semrush.com/blog/duplicate-title-tags/"], "fix_plain": "Give every page its own <title> in the HTML the server sends. Do not use one title for the whole site." }, { "id": "metadata-viewport", "section": "metadata", "title": "Mobile viewport meta tag present and non-restrictive", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_head", "what": 'Every page has <meta name="viewport" content="width=device-width, initial-scale=1"> and does NOT set user-scalable=no or maximum-scale=1.', "why": "Without a viewport tag mobile browsers render at 980px desktop width and scale down, harming mobile-first indexing and Core Web Vitals; Lighthouse flags it as critical. Disabling zoom violates WCAG 1.4.4.", "fix": 'In BaseHead.astro: `<meta name="viewport" content="width=device-width, initial-scale=1" />`. Never add user-scalable=no or maximum-scale=1.', "how_to_check": `Assert document.querySelector('meta[name="viewport"]').content includes width=device-width and initial-scale=1 and excludes user-scalable=no / maximum-scale=1. Lighthouse 'Viewport' audit automates the presence check.`, "common_mistakes": "Adding user-scalable=no or maximum-scale=1; placing the viewport tag after scripts.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/special-tags", "https://web.dev/learn/html/metadata"] }, { "id": "metadata-favicon-set-complete", "section": "metadata", "title": "Complete favicon set: favicon.ico, 32px PNG, SVG, and apple-touch-icon", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "The site serves a complete icon set: /favicon.ico (32x32, no redirect) as universal fallback; a 32x32 PNG (`<link rel=icon type=image/png sizes=32x32>`); an SVG favicon (`<link rel=icon type=image/svg+xml>`, ideally dark-mode aware); and a 180x180 apple-touch-icon (`<link rel=apple-touch-icon>`). All referenced links resolve to HTTP 200 with correct content types.", "why": "Browsers, OS bookmark folders, RSS readers, and Slack fetch /favicon.ico unconditionally; iOS uses apple-touch-icon for home-screen icons (falling back to an ugly screenshot otherwise); modern browsers prefer SVG/PNG. An incomplete set means blank tab/home-screen icons and 404s in logs - a trust signal.", "fix": 'Put favicon.ico, favicon.svg, favicon-32x32.png, apple-touch-icon.png in public/ (copied verbatim to dist root). In BaseHead.astro add `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`, `<link rel="icon" href="/favicon.ico" sizes="32x32" />`, `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`. Use the astro-favicons integration to generate all sizes from one source image.', "how_to_check": "GET /favicon.ico -> 200 (image/x-icon); GET /favicon.svg -> 200 (image/svg+xml); GET the 32x32 PNG -> 200 (image/png); GET /apple-touch-icon.png -> 200 (image/png), dimensions 180x180. Parse <head> and assert all four link tags present. Audit with realfavicongenerator.net/favicon_checker.", "common_mistakes": "favicon.ico in a subdirectory; apple-touch-icon missing or 16x16 upscaled (blurry); rel=apple-touch-icon-precomposed (deprecated since iOS 7); SVG link present but file 404s.", "platform_notes": "Both Cloudflare Pages and Vercel serve public/ at root automatically. Cloudflare Pages applies long-lived cache headers - rename icon files (or set must-revalidate) when changing them.", "sources": ["https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs", "https://rodneylab.com/astro-js-favicon/"], "fix_plain": 'Serve /favicon.ico (16 and 32 px), an SVG or 32 px PNG icon, and a 180 px /apple-touch-icon.png with no transparency. Link them in the <head> of every page: `<link rel="icon" href="/favicon.ico" sizes="32x32">`, `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`, `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`.' }, { "id": "metadata-meta-description", "section": "metadata", "title": "Unique meta description on every page, 130-160 chars", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": 'Every page has a non-empty, page-specific <meta name="description">, no two pages share the same value, and length is roughly 130-160 chars (core message within the first ~120 chars for mobile/rewritten snippets; hard cap 160).', "why": "Without a description Google pulls an arbitrary body snippet. A unique, well-sized description is the main lever for SERP click-through (though not a ranking factor); duplicate descriptions are flagged in GSC and over-length ones are truncated.", "fix": 'Accept a required `description` prop in BaseHead.astro and render `<meta name="description" content={description} />`. In content collections enforce `description: z.string().min(70).max(165)`. Add an astro:build:done check for empties, duplicates, and length outliers.', "how_to_check": `\`grep -rL 'name="description"' dist --include='*.html'\` empty (none missing); \`grep -roh 'name="description" content="[^"]*"' dist --include='*.html' | sort | uniq -d\` empty (no duplicates); measure content length and flag <70 or >165.`, "common_mistakes": "content={description ?? ''} so the tag exists but is empty; tag/pagination pages share one templated description; auto-generated first-paragraph descriptions running 200+ chars.", "sources": ["https://developers.google.com/search/docs/appearance/snippet", "https://sitebulb.com/hints/duplicate-content/urls-with-duplicate-title-and-meta-descriptions/"], "fix_plain": 'Give every page its own `<meta name="description">` of about 130 to 160 characters, in the HTML the server sends.' }, { "id": "metadata-og-core-properties", "section": "metadata", "title": "Core Open Graph properties set (title, description, url, type, site_name)", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Every page sets og:title, og:description, og:url, og:type, and og:site_name using the `property` attribute. og:url is absolute https:// and equals the canonical href; og:type is 'website' (or 'article' for posts); og:site_name is the brand name (not the URL).", "why": "These are the required/expected OGP fields that build the link unfurl card on LinkedIn, Slack, Discord, Facebook, and iMessage. Mismatched og:url vs canonical splits social share counts; using `name` instead of `property` is a frequent breakage.", "fix": 'In BaseHead.astro: `<meta property="og:title" content={title} />`, `<meta property="og:description" content={description} />`, `<meta property="og:url" content={canonicalURL} />` (reuse the canonical variable), `<meta property="og:type" content={ogType ?? \'website\'} />` (\'article\' in post layouts), and `<meta property="og:site_name" content={SITE_NAME} />` from src/config.ts. Always use `property=`, not `name=`.', "how_to_check": "Assert each og:* tag exists with non-empty content; og:url is absolute https:// and equals link[rel=canonical] href; og:type is lowercase 'website'/'article'; blog posts use 'article'. View in opengraph.xyz / LinkedIn Post Inspector.", "common_mistakes": `Using name="og:title"; og:url with UTM params or http://; trailing-slash mismatch with canonical; capital 'Article'; og:site_name set to the domain.`, "sources": ["https://ogp.me/", "https://env.dev/guides/opengraph"], "fix_plain": "Add og:title, og:description, og:url, og:type and og:site_name to the <head> of every page, in the HTML the server sends." }, { "id": "metadata-twitter-card", "section": "metadata", "title": "twitter:card set to summary_large_image (with Twitter card fields)", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": 'Every page has <meta name="twitter:card" content="summary_large_image">. twitter:title, twitter:description, twitter:image, twitter:image:alt and (when the brand has an account) twitter:site=@handle are recommended; all use the `name` attribute. X falls back to og:* for content but NOT for card type, so twitter:card must be set explicitly.', "why": "Without twitter:card, X renders a minimal/no-image card; summary_large_image produces the large banner that maximizes click-through. Card type has no OG equivalent, so it cannot be inherited. twitter:image:alt provides accessibility for the card.", "fix": 'In BaseHead.astro: `<meta name="twitter:card" content="summary_large_image" />` plus `<meta name="twitter:title" content={title} />`, `<meta name="twitter:description" content={description} />`, `<meta name="twitter:image" content={socialImageURL} />`, `<meta name="twitter:image:alt" content={ogImageAlt ?? title} />`. Add twitter:site only if a handle is configured; never render it empty. Use `name=`, not `property=`.', "how_to_check": `Assert meta[name="twitter:card"].content === 'summary_large_image'. Assert twitter:image (if present) is absolute https://; twitter:image:alt non-empty; twitter:site (if present) starts with '@'. Validate with a Twitter/X card validator.`, "common_mistakes": `property="twitter:card"; using 'summary' instead of summary_large_image; relative twitter:image; rendering empty twitter:site="" when no account exists.`, "sources": ["https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/summary-card-with-large-image", "https://www.opengraph.to/articles/missing-twitter-card"], "fix_plain": 'Add `<meta name="twitter:card" content="summary_large_image">` to the <head>.' }, { "id": "metadata-dynamic-og-images", "section": "metadata", "title": "Per-page dynamic OG images, not one shared fallback", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "Content pages (blog posts, products) reference a unique, programmatically generated 1200x630 OG image embedding the page title/brand, rather than a single static /og.png reused everywhere.", "why": "Cards showing the actual page title materially lift social click-through. One shared image across all pages triggers duplicate-image warnings in social validators and signals low effort.", "fix": 'Create a prerendered Astro endpoint, e.g. src/pages/og/[slug].png.ts with `export const prerender = true`, using @vercel/og (Satori) or astro-og-canvas to render to PNG at build time; reference it per page as `<meta property="og:image" content={new URL(`/og/${slug}.png`, Astro.site).href} />` plus og:image:width/height.', "how_to_check": "For sample pages, extract og:image from HTML, GET it, and assert status 200, Content-Type image/png|jpeg, size > ~5 KB, and that the path is page-specific (not one shared /og.png). Confirm distinct cards in the X Card Validator and Facebook Sharing Debugger.", "common_mistakes": "One static /og.png for all pages; generating at runtime on SSR routes without caching; dimensions not exactly 1200x630; forgetting og:image:width/height.", "platform_notes": "Cloudflare Pages SSR runs @vercel/og in the Worker (128 MB limit; prefer prerendered output). Vercel supports @vercel/og natively in Edge Functions.", "sources": ["https://knaap.dev/posts/dynamic-og-images-with-any-static-site-generator/", "https://astro-paper.pages.dev/posts/dynamic-og-image-generation-in-astropaper-blog-posts/"], "fix_plain": "Give each page its own og:image at 1200\xD7630: the page's main photo, or a picture made at build time with the page title on it (for example with Satori / @vercel/og, or an HTML template rendered to PNG). Set `og:image`, `og:image:width` and `og:image:height` on each page, and keep the site image only as the fallback." }, { "id": "metadata-single-h1-heading-hierarchy", "section": "metadata", "title": "One H1 per page with a logical, unskipped heading hierarchy", "severity": "medium", "stage": "build", "automatable": true, "check_type": "html_element", "what": "Each page has exactly one <h1> and headings descend without skipping levels (H1 -> H2 -> H3; H1 -> H3 is invalid). Google does not penalize multiple H1s, but a single focused H1 and ordered headings are the accessibility best practice (WCAG 1.3.1 / 2.4.6).", "why": "71.6% of screen-reader users navigate by headings (WebAIM 2024); a single H1 and ordered nesting give clear document structure and help engines infer topic/subtopic relationships. This is best practice, not a hard ranking signal.", "fix": "Keep the H1 in page content (not BaseHead.astro); for Markdown/MDX ensure exactly one top-level `# Heading` and avoid a duplicate H1 in the layout. Enforce heading order in content via a remark/rehype plugin, and add an astro:build:done check (or axe 'heading-order' rule) over dist HTML.", "how_to_check": "`find dist -name '*.html' | xargs grep -c '<h1' | grep -v ':1$'` lists pages with zero or multiple H1s. Run axe 'heading-order' to flag skipped levels per page.", "common_mistakes": "Header logo wrapped in H1 plus a content H1; blog template emits H1 for the title and the markdown also starts with '# Title'; jumping H2 -> H4 for visual styling.", "sources": ["https://yoast.com/how-to-use-headings-on-your-site/", "https://www.w3.org/WAI/tutorials/page-structure/headings/"], "fix_plain": "Use exactly one <h1> per page for the main heading, then <h2> and <h3> in order." }, { "id": "metadata-title-length-brand-pattern", "section": "metadata", "title": "Title length ~50-60 chars with a consistent brand suffix", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "Inner-page titles are ~50-60 characters (front-loaded topic) and append the brand as a suffix, e.g. 'Page Title | Brand'; the home page uses 'Brand - Tagline'. Total stays under ~65 chars / ~600 px so the brand isn't truncated.", "why": "Titles over ~600 px are truncated in SERPs, cutting the brand or key qualifier. Google rewrote 76% of titles in Q1 2025; brand-prefix removal was the most common action (63% of rewrites), so a front-loaded topic with a brand suffix and a controlled length survives rewrites best.", "fix": "In BaseHead.astro: `<title>{title} | {SITE_NAME}</title>` (SITE_NAME from src/config.ts), with a flag for the home-page format. Add a build-time `astro:build:done` warning when title length < 30 or > 65, or when a non-home title doesn't end with the configured ` | Brand` / ` - Brand` suffix.", "how_to_check": "Parse each dist title, strip entities, and flag length < 30 or > 65; assert non-home titles match /[|\\-] BrandName$/. Confirm no truncation in totheweb.com's title/description pixel tool.", "common_mistakes": "Brand suffix pushes long organic titles over 65 chars; some pages add the brand and others don't; inconsistent brand spelling; not stripping HTML entities before measuring.", "sources": ["https://searchengineland.com/google-changed-76-of-title-tags-in-q1-2025-heres-what-that-means-454847", "https://zyppy.com/title-tags/meta-title-tag-length/"], "fix_plain": "Keep each title near 50 to 60 characters: the words that matter first, one brand suffix (` | Brand`) at the end. Google cuts titles at about 600 pixels, so a long title loses its end, often the brand. Build titles in one shared head template so every page follows the same pattern." }, { "id": "metadata-web-app-manifest", "section": "metadata", "title": "Complete web app manifest with required PWA fields and icons", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "A manifest.webmanifest is linked in <head> and contains name, short_name, start_url, display (standalone/minimal-ui), background_color, theme_color (matching the theme-color meta), and an icons array with at least 192x192 and 512x512 PNGs plus a maskable variant.", "why": "A valid manifest is the prerequisite for the browser install prompt and is gated by Lighthouse's installability audit. short_name labels the installed app, theme_color tints chrome, and maskable icons prevent clipping on Android adaptive shapes.", "fix": 'Place public/manifest.webmanifest with the required fields and a maskable icon (`purpose: \'maskable\'`). In BaseHead.astro: `<link rel="manifest" href="/manifest.webmanifest" />`. Keep manifest theme_color in sync with `<meta name="theme-color">`.', "how_to_check": "GET /manifest.webmanifest -> 200 with Content-Type application/manifest+json; parse JSON and assert name non-empty, display in {standalone,minimal-ui,fullscreen}, start_url present, and icons include 192x192 and 512x512; GET each icon -> 200. Run Lighthouse and assert installable.", "common_mistakes": "display: browser (no install prompt); manifest linked but 404; missing maskable icon; icon paths that 404; theme_color mismatch with the meta tag.", "platform_notes": "Both Cloudflare Pages and Vercel serve public/ at root with the correct Content-Type; no extra config needed.", "sources": ["https://web.dev/learn/pwa/web-app-manifest", "https://developer.chrome.com/docs/lighthouse/pwa/installable-manifest"] }, { "id": "metadata-no-keywords-meta", "section": "metadata", "title": 'No legacy <meta name="keywords"> tag', "severity": "low", "stage": "build", "automatable": true, "check_type": "body_regex", "what": `No <meta name="keywords"> appears in any page's HTML.`, "why": "Google has ignored the keywords meta since 2009 and Bing/Yandex ignore it too; it adds noise and needlessly exposes keyword strategy to competitors.", "fix": 'Remove any `<meta name="keywords">` from Layout/Head components and audit third-party SEO integrations (some inject it by default).', "how_to_check": "`grep -r 'name=\"keywords\"' dist/` returns empty.", "common_mistakes": "Legacy SEO component libraries that still inject keywords meta by default.", "sources": ["https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag"], "fix_plain": 'Remove `<meta name="keywords">` from your head template. Google and Bing ignore it, and it shows competitors your target words. Check SEO plugins and themes: some add it by default.' }, { "id": "metadata-service-worker-offline", "section": "metadata", "title": "Service worker registered with an offline fallback (PWA baseline)", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "lighthouse", "what": "A service worker is registered that caches static assets (cache-first) and returns a branded offline fallback page when the network is unavailable, with the manifest start_url served by the SW.", "why": "A service worker is required for the PWA install prompt and is checked by Lighthouse; an offline fallback reduces bounce on flaky networks. Not a direct ranking factor, but installable PWAs index reliably and see higher engagement.", "fix": "Add vite-plugin-pwa in astro.config.mjs (VitePWA with registerType:'autoUpdate', a Workbox globPatterns set, and a manifest) and create a src/pages/offline.astro fallback preloaded in the SW install event. For static sites use Workbox generateSW mode.", "how_to_check": "Run Lighthouse and assert the installability/SW checks pass; in DevTools > Application > Service Workers confirm status 'activated and running', then toggle Offline and reload to confirm the branded fallback renders.", "common_mistakes": "Registering a SW with no offline fallback; caching HTML cache-first indefinitely (stale content); not clearing old caches on update.", "platform_notes": "The SW is a plain JS file served identically by Cloudflare Pages and Vercel; for SSR routes the SW can cache responses but not intercept dynamic rendering.", "sources": ["https://vite-pwa-org.netlify.app/frameworks/astro", "https://web.dev/articles/install-criteria"] }, { "id": "metadata-theme-color", "section": "metadata", "title": "theme-color meta tag(s) for browser chrome tinting", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": 'A <meta name="theme-color" content="#RRGGBB"> is present; sites with dark mode declare two, each with a prefers-color-scheme media attribute. Values are static hex/rgb, not CSS variables.', "why": "Mobile Chrome and Samsung Internet tint the address bar and task switcher to the brand color, giving a polished, PWA-like feel even when the site is not installed.", "fix": 'In BaseHead.astro: `<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />` and `<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a" />`, matching each mode\'s background and the manifest theme_color.', "how_to_check": 'Assert meta[name="theme-color"] exists with a valid hex/rgb value; if two are declared, assert both carry a media attribute. Verify the address bar tint on Android Chrome.', "common_mistakes": "Using a CSS variable like var(--color) (must be a literal); omitting the tag entirely; theme-color not matching the manifest.", "sources": ["https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/theme-color", "https://css-tricks.com/meta-theme-color-and-trickery/"], "fix_plain": 'Add `<meta name="theme-color" content="#\u2026">` to the <head> of every page, in the color of your header or background. For light and dark modes, use two tags with `media="(prefers-color-scheme: light)"` and `media="(prefers-color-scheme: dark)"`.' }, { "id": "structured-data-product-content-match", "section": "structured-data", "title": "Product/LocalBusiness schema values match visible page content", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "json_ld", "what": "Price, priceCurrency, availability, and NAP (name/address/phone) emitted in Product, Offer, or LocalBusiness JSON-LD must match the values visibly rendered on the page (and, for local businesses, the Google Business Profile listing). Markup must never assert data the user cannot see on the page.", "why": "Google's structured-data spam policies prohibit markup that misrepresents visible content. A mismatch is a documented manual-action trigger that suppresses ALL rich results for the site. The Rich Results Test only validates syntax and does NOT catch this.", "fix": "Derive schema values from the same data source as the rendered HTML. Use one frontmatter/collection field (e.g. post.data.price) for both the visible `<p>{price}</p>` and offers.price, and store NAP once in src/consts.ts for both the visible `<address>` and the LocalBusiness block. Never hardcode values in schema separately from the UI. After a CMS price change, rebuild static pages (webhook-triggered deploy) or use SSR for frequently changing prices.", "how_to_check": "For each product/local page: extract offers.price (and address/telephone) from ld+json and the visible price/NAP via a CSS selector. Normalize (strip currency symbols and whitespace) and assert equality within 0.01 tolerance for price and exact-after-normalization for NAP.", "common_mistakes": "Showing a sale price on the page but the regular price in schema; CMS price updated without a static rebuild; JS-rendered price differing from server-rendered schema; schema phone '555-555-5555' vs visible '(555) 555-5555'.", "platform_notes": "On Cloudflare Pages and Vercel static builds, a CMS data change requires a rebuild to resync schema with HTML; use a deploy webhook or SSR (Workers/Vercel Functions) for volatile data.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/sd-policies", "https://developers.google.com/search/docs/appearance/structured-data/local-business"] }, { "id": "structured-data-valid-json-ld-clean", "section": "structured-data", "title": "All JSON-LD is valid and passes the Schema.org validator with zero errors", "severity": "critical", "stage": "build", "automatable": true, "check_type": "json_ld", "what": 'Every page\'s `<script type="application/ld+json">` block must contain syntactically valid JSON and pass the Schema.org Markup Validator (validator.schema.org) with zero errors (warnings reviewed). The schema.org validator catches type mismatches and invalid property values the Google Rich Results Test ignores.', "why": "Invalid JSON-LD (trailing commas, unescaped quotes from improper serialization) silently disqualifies a page from all rich results. The schema.org validator checks the full vocabulary, not just Google-supported types.", "fix": 'Always serialize objects with `<script type="application/ld+json" set:html={JSON.stringify(schema)} />` (Astro\'s set:html avoids HTML-entity escaping that double-quote interpolation `{...}` introduces and produces invalid JSON). Optionally use `schema-dts` TypeScript types (via astro-seo-schema) for build-time type safety. In CI, extract ld+json from dist/ with cheerio and validate each block; cache results per content hash because validator.schema.org is rate-limited (~50 req/hour) \u2014 a third-party validator API or schema-dts is preferable for per-build runs.', "how_to_check": "Parse every ld+json block as JSON (assert no parse error). POST each to validator.schema.org/validate (or a third-party equivalent) and assert the errors array is empty; alternatively rely on schema-dts build-time type checking.", "common_mistakes": "Using `{JSON.stringify(...)}` interpolation instead of set:html (escapes quotes -> invalid JSON); only running the Rich Results Test (misses schema.org violations); calling the official validator for every page on every build and getting 429s.", "sources": ["https://schema.org/docs/validator.html", "https://stephen-lunt.dev/blog/astro-structured-data/"] }, { "id": "structured-data-article-author-person", "section": "structured-data", "title": "Article author is a Person with name (no titles) and a working bio URL/sameAs", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "The Article author must be `@type: Person` (not Organization) with author.name containing only the person's name (no job titles, honorifics, or publisher info) and a url to an on-site author bio page plus sameAs to professional profiles. The bio page must actually exist and not 404 (an orphaned author URL is worse than no schema).", "why": "Author schema tied to a real, linkable bio page is a core E-E-A-T signal in 2026 and feeds author-entity disambiguation against the Knowledge Graph, especially for YMYL content and AI Overview citation. Google documents that titles/honorifics in author.name are a common quality error.", "fix": "Define authors as a content collection in src/content/authors/. In the article schema (Astro v5 uses `id`, not `slug`, for collection entries): `author:{ '@type':'Person', name: author.name, url: new URL(`/authors/${author.id}`, Astro.site).toString(), sameAs: author.sameAs }`. Ensure the bio page at that url is built and linked from the article.", "how_to_check": "Parse Article ld+json; assert author['@type'] === 'Person' and author.name is non-empty and does not match title patterns (Dr., CEO, Editor, '|', 'posted by'). If author.url present, GET it and assert 200. Warn (not error) if neither url nor sameAs is present.", "common_mistakes": "author set to @type Organization for human-written content; author.name = 'Jane Smith, CEO of Acme'; author.url pointing at the homepage; orphaned bio pages; using `slug` instead of `id` in Astro v5 collections.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/article", "https://docs.astro.build/en/guides/upgrade-to/v5/"], "fix_plain": 'In the Article schema, name a real person: `"author": {"@type": "Person", "name": "\u2026", "url": "https://your-site/authors/\u2026", "sameAs": ["https://\u2026"]}`. Make that author page exist and link it from the article. An Organization as author is valid, but a named person shows readers and search engines who stands behind the content.' }, { "id": "structured-data-article-blog-posts", "section": "structured-data", "title": "Article/BlogPosting JSON-LD on every article with headline, image, dates, author", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every blog/editorial page must include an Article or BlogPosting block. Google lists no strictly required properties, but for rich-result eligibility emit headline, image (array of ImageObject, each >=50,000 px area and ideally >=1200px wide), datePublished (ISO 8601, timezone preferred), dateModified, and author. Providing 16:9, 4:3, and 1:1 image variants maximizes eligibility across surfaces.", "why": "Article structured data enables Top Stories eligibility, article rich snippets, and Google News indexing. Google enforces headline, image, and author most strictly in practice; a missing image is the most common reason for ineligibility.", "fix": "In src/layouts/BlogPost.astro using typed `CollectionEntry<'blog'>` props: `{ '@context':'https://schema.org','@type':'BlogPosting', headline: post.data.title, image:[{ '@type':'ImageObject', url: ogImageUrl, width:1200, height:630 }], datePublished: post.data.pubDate.toISOString(), dateModified:(post.data.updatedDate ?? post.data.pubDate).toISOString(), author:{...} }`. Generate aspect-ratio variants with astro:assets getImage(). Always call .toISOString() on Date objects (type frontmatter as `z.date()` in the collection schema).", "how_to_check": "For each article URL: parse ld+json, find @type Article/BlogPosting; assert headline non-empty; image is a non-empty array whose urls return 200 image content-type; datePublished matches a strict ISO 8601 regex; if dateModified present it is ISO and >= datePublished; author.name non-empty. Warn if no image >=1200px wide.", "common_mistakes": "Omitting image; passing a Date object without .toISOString() (serializes to [object Object] or a locale string); merging multiple authors into one author.name string; single landscape image assumed to cover all surfaces.", "platform_notes": "With static output on Cloudflare Pages/Vercel, JSON-LD is pre-rendered at build; rerun `astro build` after content changes so new posts get schema.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/article"] }, { "id": "structured-data-breadcrumblist-inner-pages", "section": "structured-data", "title": "BreadcrumbList on inner pages with sequential, canonical item URLs", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every page at depth >= 2 (blog posts, product, category, docs) must include a BreadcrumbList. Each ListItem needs position (integer starting at 1, sequential, no gaps), name, and item (absolute URL); the final ListItem may omit item. Each item URL must exactly match that page's canonical URL (https, same trailing-slash convention, no params).", "why": "BreadcrumbList unlocks breadcrumb rich results on desktop SERPs (Google removed the mobile visual in January 2025) and helps Google map site structure and entities for AI Overviews. URL/canonical mismatches confuse the URL graph and can void breadcrumb eligibility.", "fix": "Generate breadcrumbs in the layout from `Astro.site` + `Astro.url.pathname` so URLs always match the canonical tag and respect trailingSlash. e.g. `[{pos:1,name:'Home',url:site},{pos:2,name:'Blog',url:`${site}blog/`},{pos:3,name:post.data.title}]` mapped to ListItem objects. Use data-vocabulary-free schema.org markup.", "how_to_check": "For sample inner URLs: parse ld+json, find @type 'BreadcrumbList', assert itemListElement length >= 2, positions are positive integers sequential from 1, names non-empty. For each item URL: GET (follow redirects) and assert the final URL matches the declared item and the page's canonical tag points to the same URL.", "common_mistakes": "position starting at 0; skipping intermediate levels (Home -> Post without Blog); relative or http:// item URLs while the canonical is https; trailing-slash mismatch causing redirects; using deprecated data-vocabulary.org markup.", "platform_notes": "Align Cloudflare Pages / Vercel trailing-slash redirect rules with Astro `trailingSlash` to avoid redirect chains in breadcrumb URLs.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/breadcrumb", "https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs"], "fix_plain": "On every inner page, add BreadcrumbList JSON-LD that follows the URL path: Home, then each section, then the page, with `position` 1, 2, 3 and each `item` the canonical URL of that level. Build it from the page path in one shared template, so the URLs always match your canonical tags and slash form." }, { "id": "structured-data-faqpage-howto-deprecated", "section": "structured-data", "title": "Do not rely on FAQPage or HowTo schema for rich results (deprecated)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "FAQPage rich results stopped appearing in Google Search on May 7, 2026 (Rich Results Test support removed June 2026, Search Console API support August 2026). HowTo was removed from desktop in September 2023. Several other types were retired in June 2025 (ClaimReview, Special Announcement, Estimated Salary, Course Info, Book Actions, Learning Video, Vehicle Listing). The markup remains valid schema.org and causes no penalty, but generates no SERP feature \u2014 do not implement it expecting rich results.", "why": "Teams maintaining FAQPage/HowTo markup expecting expandable rich results are wasting effort and page weight after these deprecations.", "fix": "Do not add new FAQPage/HowTo implementations for SERP enhancement. Existing markup may be left (no penalty) or removed to reduce page weight. Remove HowTo schema if present.", "how_to_check": "Detect FAQPage, HowTo, or the June 2025 retired types in ld+json and emit an informational warning (not a blocking error) noting no rich result will be generated.", "common_mistakes": "Following pre-2024 guides that recommend FAQPage on all blog posts; expecting FAQ accordion content to render as expandable SERP rich results after May 2026.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/faqpage", "https://www.engagecoders.com/google-retires-7-structured-data-features-to-streamline-search-results/"], "fix_plain": "Do not add new FAQPage or HowTo markup to get a search result feature: Google shows FAQ results only for a few authoritative government and health sites, and no HowTo results. Existing markup does no harm and may stay if it matches visible content, or go to save page weight." }, { "id": "structured-data-localbusiness-schema", "section": "structured-data", "title": "LocalBusiness JSON-LD on homepage for local/physical businesses", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "If the site represents a physical or local-service business, the homepage must include a LocalBusiness block (or a specific subtype: Restaurant, MedicalClinic, LegalService). No properties are strictly required, but emit name, a structured PostalAddress (streetAddress, addressLocality, addressRegion, postalCode, addressCountry), telephone in E.164 (+countrycode) format, url, and ideally geo, image, and structured openingHoursSpecification.", "why": "LocalBusiness schema is a primary input to Google's local pack and Maps. NAP consistency between schema, visible page, and the Google Business Profile is critical for local ranking (NAP inconsistency is a leading cause of local ranking suppression).", "fix": "In the homepage layout for local sites: `{ '@context':'https://schema.org','@type':'LocalBusiness', name: BIZ_NAME, address:{ '@type':'PostalAddress', streetAddress:'...', addressLocality:'...', addressRegion:'...', postalCode:'...', addressCountry:'US' }, telephone:'+1-555-555-5555', url: Astro.site }`. Store all NAP and hours constants once in src/consts.ts and reuse them for the visible `<address>` element.", "how_to_check": "Fetch homepage ld+json; find @type matching LocalBusiness or subtype; assert name, address.streetAddress, address.addressLocality, address.addressCountry non-empty; assert telephone (if present) starts with '+'. (NAP-vs-visible matching is covered by the content-match rule.)", "common_mistakes": "Using generic @type 'Organization' when a subtype applies; omitting addressCountry; telephone without country code; free-text opening hours instead of structured dayOfWeek/opens/closes.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/local-business"] }, { "id": "structured-data-organization-homepage", "section": "structured-data", "title": "Organization (or specific subtype) JSON-LD on the homepage with logo and sameAs", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "The homepage must include an Organization block (or a more specific subtype: LocalBusiness, OnlineStore, NGO). Google documents no required properties, but emit @context, @type, name, url, logo, and a sameAs array of official social/directory profiles. The logo must be a publicly reachable raster image (PNG/JPEG/WebP, not SVG) at least 112x112 px. Place Organization schema only on the homepage, not every page.", "why": "Organization schema is the primary signal Google uses to build the Knowledge Panel, disambiguate brand identity, and attach the logo/social profiles to the site, supporting E-E-A-T and (in 2026) AI Overview brand citation. sameAs links are independent entity-existence evidence; Wikidata is the strongest sameAs target for Knowledge Graph reconciliation.", "fix": "In src/pages/index.astro (or a layout gated on `Astro.url.pathname === '/'`): `{ '@context':'https://schema.org','@type':'Organization', name: SITE_NAME, url: import.meta.env.SITE, logo:{ '@type':'ImageObject', url: LOGO_URL }, sameAs: SOCIAL_LINKS }`. Serve the logo via astro:assets from src/assets/ (PNG >=112px). Keep SITE_NAME and a SOCIAL_LINKS array (LinkedIn, X, Facebook, Instagram, YouTube, GitHub, Wikidata) in src/consts.ts.", "how_to_check": "Fetch homepage; parse ld+json; find @type matching Organization or subtype; assert name and url are non-empty. GET logo.url -> assert 200, Content-Type starts with image/ and is not image/svg+xml, dimensions >=112x112. For each sameAs URL assert absolute HTTPS and 200 (warn, not error, if sameAs absent).", "common_mistakes": "Using @type 'WebSite' alone to represent the brand; omitting or pointing logo at an SVG; putting Organization schema on every page; listing a personal social account instead of the brand page; omitting Wikidata.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/organization", "https://ahrefs.com/blog/google-knowledge-graph/"], "fix_plain": 'Add one `<script type="application/ld+json">` block to the homepage with an Organization object: name, url, logo and sameAs (your social profiles). Build it with JSON.stringify so it is valid JSON.' }, { "id": "structured-data-product-schema", "section": "structured-data", "title": "Product JSON-LD on product pages with name and offers/rating", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every single-product page must include Product JSON-LD with name plus at least one of review, aggregateRating, or offers. In offers, price must be a numeric string with no currency symbol, priceCurrency a valid ISO 4217 code, and availability a schema.org URL. priceValidUntil is optional but, if present, must be a future date.", "why": "Product schema unlocks product snippets (price, availability, star ratings) in SERPs. Missing name or all three of review/aggregateRating/offers prevents eligibility. An expired priceValidUntil can silently suppress the snippet.", "fix": "In src/layouts/Product.astro: `{ '@context':'https://schema.org','@type':'Product', name: product.name, image:[product.image], offers:{ '@type':'Offer', price: product.price.toString(), priceCurrency:'USD', availability:'https://schema.org/InStock' } }`. Omit priceValidUntil on static sites unless you can keep it current (rebuild cron or SSR); if included, set a future date.", "how_to_check": "For each product URL: parse ld+json, find @type 'Product'; assert name non-empty and at least one of review/aggregateRating/offers present. If offers: assert price is numeric-only string, priceCurrency is a 3-letter ISO 4217 code, availability is a schema.org URL. If priceValidUntil present, assert it parses as ISO and is > Date.now().", "common_mistakes": "price formatted as '$19.99'; availability as plain text 'In Stock'; Product schema on a category/listing page; a stale priceValidUntil copied from a template.", "platform_notes": "For static builds, ensure price data is available at build time or use SSR (Cloudflare Workers / Vercel Functions) for frequently changing prices; a stale priceValidUntil silently suppresses snippets after it passes.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/product-snippet"] }, { "id": "structured-data-rich-results-test-eligible", "section": "structured-data", "title": "Rich Results Test confirms eligibility for each schema type in use", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "After deploy, run Google's Rich Results Test on at least one representative live URL per schema type in use (homepage for Organization/WebSite, an article for Article, a product page for Product, an inner page for BreadcrumbList, a video page for VideoObject). Each should show eligible with zero ERROR-severity issues.", "why": "The Rich Results Test exercises Google's actual parser and Google-specific field requirements, not just schema.org validity. It is the authoritative tool for Google rich-result eligibility.", "fix": "Test the live preview URL after deploy. Automate via the API: `POST https://searchconsole.googleapis.com/v1/urlTestingTools/richResultsTest:run?url=<url>` with a Google API key, in a post-deploy CI step against the preview URL.", "how_to_check": "Call the Rich Results Test API for each representative URL; assert testStatus.status is 'COMPLETE', richResultsItems is non-empty for types expected to produce rich results, and each item has zero ERROR-severity issues.", "common_mistakes": "Testing only localhost (the tool needs a public URL); checking only the homepage and missing article/product template errors; expecting FAQPage/HowTo to show eligibility (deprecated).", "platform_notes": "Cloudflare Pages (`<branch>.<project>.pages.dev`) and Vercel (`<project>-<hash>.vercel.app`) preview URLs are public and work with the Rich Results Test.", "sources": ["https://search.google.com/test/rich-results", "https://developers.google.com/search/docs/appearance/structured-data"] }, { "id": "structured-data-videoobject-video-pages", "section": "structured-data", "title": "VideoObject JSON-LD on pages where a video is the primary content", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Any page whose primary content is a video (embedded YouTube/Vimeo, self-hosted, or `<video>`) must include a VideoObject block with name, description, a publicly fetchable thumbnailUrl, uploadDate (ISO 8601), and contentUrl or embedUrl. Include duration (ISO 8601, e.g. PT5M30S) to improve eligibility.", "why": "VideoObject markup is the only path to Google's Video rich results (video carousel, key moments, SERP thumbnail). Pages embedding video without it get no SERP video treatment, and in 2026 AI search uses VideoObject alongside transcripts for video understanding.", "fix": "In the video/blog layout, inject VideoObject (in the same @graph as Article if applicable): `{ '@type':'VideoObject', name: post.data.videoTitle, description: post.data.videoDescription, thumbnailUrl: post.data.videoThumbnail, uploadDate: post.data.pubDate.toISOString(), contentUrl: post.data.videoUrl, duration:'PT5M30S' }` via `<script type=\"application/ld+json\" set:html={JSON.stringify(schema)} />`.", "how_to_check": "For each page containing an `<iframe>` or `<video>`: parse ld+json, assert a VideoObject node with non-empty name, description, thumbnailUrl, uploadDate (ISO 8601) and at least one of contentUrl/embedUrl. Validate via Rich Results Test selecting 'Video'.", "common_mistakes": "thumbnailUrl behind auth or robots-blocked so Googlebot cannot fetch it; non-ISO uploadDate; VideoObject on a page where the video is not actually watchable; hardcoded view counts that go stale; omitting duration.", "platform_notes": "Pure JSON-LD in static HTML on both platforms; ensure the thumbnailUrl domain is not blocked in robots.txt.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/video"] }, { "id": "structured-data-website-site-name", "section": "structured-data", "title": "WebSite JSON-LD on homepage for site-name eligibility (no SearchAction)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "The homepage must include a WebSite block with @type 'WebSite', name (the display site name), and url (canonical homepage). Do NOT add a potentialAction SearchAction block: Google deprecated the Sitelinks Search Box on November 21, 2024 and it produces no SERP feature (leaving it in causes no error, but should not be added to new builds). Place WebSite schema only on the homepage.", "why": "Google's site-name feature in SERPs reads from WebSite.name; without it Google guesses from the <title> and may truncate or pick wrongly. The WebSite type and site-name function remain fully supported after the SearchAction deprecation.", "fix": "Co-locate with the Organization block on the homepage: `{ '@context':'https://schema.org','@type':'WebSite', name: SITE_NAME, url: import.meta.env.SITE }`. Set `site:` in astro.config.mjs to the deployed domain so url matches the canonical. If a legacy potentialAction/SearchAction block exists, remove it.", "how_to_check": "Fetch homepage; parse ld+json; find @type 'WebSite'; assert name non-empty and url matches the canonical homepage URL (respecting Astro trailingSlash). Flag any potentialAction SearchAction as an informational deprecated-markup notice (not a blocking error).", "common_mistakes": "Relying on <title> instead of WebSite schema; url pointing at a non-root page; name/url mismatch between WebSite and Organization; copying older tutorials that still add SearchAction.", "platform_notes": "Ensure Astro `site` matches the actual deployed domain on Cloudflare Pages or Vercel.", "sources": ["https://developers.google.com/search/blog/2024/10/sitelinks-search-box", "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"], "fix_plain": "Add a WebSite object (name and url) to the JSON-LD on the homepage." }, { "id": "structured-data-gsc-enhancements-monitoring", "section": "structured-data", "title": "Monitor Search Console Enhancements for structured-data errors post-launch", "severity": "medium", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "After indexing begins, check Google Search Console > Search Appearance > Rich Results (Enhancements). Every active schema type should show a Valid count; investigate and resolve any Error or Warning items. Connect GSC to the property before launch and check within 1-2 weeks of the first crawl.", "why": "GSC is the only surface that reports structured-data errors at scale across all indexed pages, catching issues Google's crawler finds that the Rich Results Test (single-URL) does not.", "fix": "No Astro code change. Verify ownership (HTML file or DNS TXT; Vercel offers a GSC marketplace integration) before launch, then monitor the Enhancements section. Optionally query the URL Inspection API with a service account for per-URL rich-result status.", "how_to_check": "Log in to GSC > Search Appearance > Rich Results and review each enhancement type's error/warning counts; or query the URL Inspection API (requires OAuth/service-account) and flag any type with error_count > 0. Human interpretation of trends is required, so this is not fully automatable.", "common_mistakes": "Never checking GSC after launch; ignoring warnings that suppress rich results; not connecting GSC before launch; looking for FAQPage/HowTo reports that no longer exist.", "platform_notes": "Both Cloudflare Pages and Vercel support HTML-file or DNS-TXT verification; Vercel has a GSC marketplace integration that simplifies it.", "sources": ["https://support.google.com/webmasters/answer/9044175"] }, { "id": "structured-data-imageobject-primary-image", "section": "structured-data", "title": "Primary content image has ImageObject markup with stable URL and dimensions", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Pages with a primary content image (articles, products) should expose that image as an ImageObject with @type, url (or contentUrl), width, and height \u2014 either standalone or nested as the Article/Product image property. The image URL must be stable across deploys (not a hash that changes every build). For licensing-eligible images, add license and creditText.", "why": "Google uses ImageObject markup (and og:image) as primary sources for selecting thumbnails in Search and Discover and for Google Images rich features. For Article rich results, the image property with dimensions is what satisfies the recommended image requirement.", "fix": "Inject in <head>: `<script type=\"application/ld+json\" set:html={JSON.stringify({ '@context':'https://schema.org','@type':'ImageObject', url: imageUrl, width:1200, height:800, name:'Alt text' })} />`, or nest the same object as the Article/Product `image` property. Ensure imageUrl is a stable path (avoid a build-hash URL that rotates each deploy).", "how_to_check": "GET page HTML, extract ld+json; assert @type 'ImageObject' (correct casing) OR that the Article/Product/Recipe schema includes an image with url and width/height. Validate via Rich Results Test.", "common_mistakes": "Omitting width/height; using @type 'image' (lowercase) instead of 'ImageObject'; pointing url at a build-hash URL that changes every deploy.", "platform_notes": "On Cloudflare Pages/Vercel ensure the schema image URL is content-stable (astro:assets content-hashed URLs are stable across deploys when the source is unchanged).", "sources": ["https://developers.google.com/search/docs/appearance/google-images", "https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata"] }, { "id": "structured-data-profilepage-author-bio", "section": "structured-data", "title": "ProfilePage JSON-LD on author bio pages", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Each author bio page should include a ProfilePage block whose @id is the bio page's canonical URL and whose mainEntity is a Person with name, image, description, and a non-empty sameAs array of absolute social/profile URLs.", "why": "Google's ProfilePage documentation explicitly supports static author bio pages, enabling the author photo/handle in SERPs. In 2026, Person sameAs in ProfilePage markup aids entity disambiguation against the Knowledge Graph and supports AI Overview author resolution and E-E-A-T.", "fix": "In src/pages/authors/[id].astro or AuthorLayout.astro: `{ '@context':'https://schema.org','@type':'ProfilePage', '@id': Astro.url.href, mainEntity:{ '@type':'Person', name: author.name, image: author.photo, description: author.bio, sameAs:[author.twitter, author.linkedin, author.github] } }` injected with set:html.", "how_to_check": "For each author page URL: parse ld+json, assert a ProfilePage node with @id matching the canonical URL, mainEntity['@type'] === 'Person', mainEntity.name non-empty, and mainEntity.sameAs a non-empty array of absolute URLs. Validate via Rich Results Test.", "common_mistakes": "Placing Person schema only on article pages without a dedicated bio page; relative URLs in sameAs; omitting @id; placing the schema on the homepage instead of the bio URL.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/profile-page"] }, { "id": "structured-data-webpage-graph-linking", "section": "structured-data", "title": "Connect entities in a single @graph with @id cross-references (WebPage layer)", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "As a quality-of-implementation enhancement, emit one @graph per page that links the entities via @id: a WebPage (or subtype AboutPage/ContactPage/CollectionPage/ItemPage) tying together WebSite (isPartOf), BreadcrumbList (breadcrumb), and the primary Article/Product entity. Not required for any current rich result.", "why": "WebPage entities form the linking layer of a well-formed @graph, giving Google explicit relationships between Page, breadcrumb, primary entity, and site \u2014 improving entity understanding in the Knowledge Graph (the pattern used by Yoast and The SEO Framework).", "fix": "Add to the page @graph: `{ '@type':'WebPage', '@id':`${canonicalUrl}#webpage`, url: canonicalUrl, name: pageTitle, isPartOf:{ '@id':`${siteUrl}#website` }, breadcrumb:{ '@id':`${canonicalUrl}#breadcrumb` } }`, and for articles add `mainEntity:{ '@id':`${canonicalUrl}#article` }`. Give each entity a matching @id so they cross-reference.", "how_to_check": "For each page @graph, if a WebPage (or subtype) entity is present assert its url matches the canonical URL and its isPartOf/breadcrumb @id references resolve to other entities in the same graph. Absence is an informational note, not an error.", "common_mistakes": "Confusing WebSite (the whole site) with WebPage (one page); emitting disconnected ld+json blocks with no shared @id linking instead of a single @graph.", "sources": ["https://developer.yoast.com/features/schema/functional-specification/"] }, { "id": "performance-cls-threshold", "section": "performance", "title": "CLS is under 0.1 at the 75th percentile", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "Cumulative Layout Shift must be <=0.1 at the 75th percentile (0.1-0.25 = needs improvement; >0.25 = poor). CLS accumulates across the entire page lifetime, not just load.", "why": "Layout shifts degrade UX and are a Core Web Vitals ranking input. They commonly spike on launch day when real fonts, ads, banners, or embeds load for the first time.", "fix": "Use astro:assets <Image /> (auto-injects width/height); supply explicit dimensions for public-folder, Markdown/MDX and remote images; self-host fonts with tuned fallback metrics; reserve space for dynamic content and wrap iframes in aspect-ratio containers. See the dedicated image-dimension, font, dynamic-content and iframe CLS rules below.", "how_to_check": `Lighthouse: lighthouse <URL> --output=json | jq '.audits["cumulative-layout-shift"].numericValue' must be < 0.1. For field data, CrUX cumulative_layout_shift p75 < 0.1.`, "common_mistakes": "Images without explicit width/height; web fonts loaded without preload/fallback tuning; banners or cookie notices injected above-the-fold after load without reserved space.", "platform_notes": "No platform difference for CLS itself.", "sources": ["https://web.dev/articles/optimize-cls", "https://docs.astro.build/en/guides/images/"] }, { "id": "performance-crux-field-data-passing", "section": "performance", "title": "All three Core Web Vitals pass in CrUX field data at p75", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "After ~28 days of real-user traffic, the Chrome User Experience Report (CrUX) field data at the 75th percentile must show 'Good' for LCP (<2.5 s), INP (<200 ms), and CLS (<0.1). This is the ground-truth signal Google uses for the Page Experience ranking input.", "why": "Google ranks on CrUX field data, not lab scores. A perfect Lighthouse score does not guarantee good field metrics \u2014 real users on slow mobile networks frequently experience worse. CrUX is the only authoritative pass/fail.", "fix": "There is no single config change \u2014 field metrics are the combined outcome of all LCP/INP/CLS optimizations below. Monitor via Google Search Console's Core Web Vitals report, the PageSpeed Insights field-data panel, the CrUX API, or a RUM tool. Astro's static output gives a strong baseline; keep islands minimal.", "how_to_check": `CrUX API: POST https://chromeuxreport.googleapis.com/v1/records:queryRecord?key=<KEY> with body {"origin":"https://yourdomain.com","metrics":["largest_contentful_paint","interaction_to_next_paint","cumulative_layout_shift"]} and assert all three show category FAST at p75. Or open pagespeed.web.dev and verify the field-data panel shows three green 'Good' badges.`, "common_mistakes": "Celebrating a 100 lab score on launch day without rechecking ~30 days later; CrUX lags by 28 days. New/low-traffic sites may never appear in CrUX (requires roughly 1000+ Chrome users/month) \u2014 fall back to RUM and lab data.", "sources": ["https://www.corewebvitals.io/core-web-vitals", "https://github.com/GoogleChrome/web-vitals", "https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide"] }, { "id": "performance-img-explicit-dimensions", "section": "performance", "title": "Every <img> has explicit width and height (or layout prop) to reserve space", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_element", "what": "All <img> elements must carry numeric width and height attributes (or an astro:assets layout prop) so the browser can compute the intrinsic aspect ratio and reserve space before the image downloads.", "why": "Without dimensions, browsers render images at 0x0 until download completes, then reflow \u2014 a primary CLS source. The 2025 Web Almanac reports 62% of mobile pages (65% desktop) still have at least one unsized image.", "fix": "Local imports: Astro infers width/height automatically. Public-folder images: pass width/height explicitly. Remote images: pass width+height, or inferSize={true} (build-time request), or layout='constrained'|'full-width'|'fixed' (stable since v5.10) which auto-generates sizes/srcset. In CSS pair with img { height: auto; max-width: 100%; } \u2014 never width: auto, which overrides the aspect-ratio hint.", "how_to_check": "Parse rendered HTML: document.querySelectorAll('img') with a missing width or height attribute (and no inline aspect-ratio) should be empty. Run Lighthouse --only-audits=cls and assert CLS < 0.1. The space can also be reserved in CSS (an `aspect-ratio` on the image or its wrapper), so missing attributes alone are a warning; Lighthouse's \"Image elements have explicit width and height\" audit is the proof.", "common_mistakes": "Public-folder images without explicit dimensions; CSS width: auto overriding the HTML aspect-ratio hint; inferSize on a remote domain not in image.domains/remotePatterns (silently no-ops).", "platform_notes": "No platform difference \u2014 this is a build-time HTML output check.", "sources": ["https://web.dev/articles/optimize-cls", "https://docs.astro.build/en/reference/modules/astro-assets/", "https://almanac.httparchive.org/en/2025/performance"], "fix_plain": "Give every `<img>` its real `width` and `height` attributes (the file's pixel size), and in CSS use `img { max-width: 100%; height: auto; }`. The browser then reserves the right space before the image loads. Your framework's image component (next/image, for example) can set them for you. For icons, the displayed size is enough." }, { "id": "performance-inp-threshold", "section": "performance", "title": "INP is under 200 ms at the 75th percentile", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "Interaction to Next Paint (which replaced FID on 12 March 2024) measures the worst interaction latency across the full page lifetime. Good: <=200 ms; needs improvement: 200-500 ms; poor: >500 ms. Lighthouse cannot measure INP \u2014 only field data (CrUX) reveals it.", "why": "INP is an official Core Web Vitals ranking input. It catches post-load interaction freezes that FID missed. Astro's zero-JS default makes INP failures rare for content sites but they appear once interactive islands and third-party scripts are added.", "fix": "Prefer client:idle / client:visible over client:load for non-critical islands; avoid spawning large islands inside map() loops; keep DOM under ~1400 nodes; break long event handlers into smaller tasks; defer/facade third-party scripts. See dedicated INP/TBT rules below.", "how_to_check": 'CrUX API: POST https://chromeuxreport.googleapis.com/v1/records:queryRecord?key=<KEY> with metrics ["interaction_to_next_paint"] and assert p75 < 200. Use Lighthouse TBT (<200 ms) only as a directional lab proxy; for the live page use the Web Vitals Chrome extension while interacting.', "common_mistakes": "Wrapping entire page sections in client:load components; running heavy synchronous JS in click handlers without yielding; loading chat/GTM scripts synchronously.", "platform_notes": "No platform difference \u2014 INP is purely a client-side JS execution concern.", "sources": ["https://web.dev/blog/inp-cwv-march-12", "https://web.dev/articles/optimize-inp"] }, { "id": "performance-lcp-image-priority", "section": "performance", "title": "LCP/hero image is eager + fetchpriority=high (never lazy-loaded), exactly one per page", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_element", "what": "The image that will be the LCP element must use loading='eager' (never loading='lazy') and carry fetchpriority='high', and only one image per page should be marked high priority.", "why": "Lazy-loading the LCP image is the single largest avoidable LCP regression (the ~16-17% of pages doing it per the 2025 Web Almanac); fetchpriority='high' cuts LCP by 200-800 ms by promoting it past competing scripts/fonts. Multiple high-priority images compete and cancel the benefit.", "fix": "On the hero <Image /> or <Picture />, set priority={true} (Astro v5.10+), which atomically applies loading='eager', fetchpriority='high', and decoding='sync'. Do not set priority on more than one image per page, and do not apply a global lazy default to above-the-fold images.", "how_to_check": `Parse rendered HTML: the LCP <img> must NOT have loading='lazy' and SHOULD have fetchpriority='high'; assert document.querySelectorAll('img[fetchpriority="high"]').length === 1 and it is the visual LCP candidate. Lighthouse audit 'lcp-lazy-loaded' must report 0 violations. The LCP element is not always the first <img>: it can be an SVG <image> or a CSS background. A \`<link rel=preload as=image>\` in the head counts as early discovery; Lighthouse's "LCP request discovery" names the real element.`, "common_mistakes": "Wrapping the hero in a generic component that applies lazy by default; applying priority/fetchpriority to a logo or every image 'just in case'.", "platform_notes": "Both Cloudflare Pages and Vercel respect these attributes; no extra config needed.", "sources": ["https://unlighthouse.dev/learn-lighthouse/lcp/lcp-lazy-loaded", "https://addyosmani.com/blog/fetch-priority/", "https://docs.astro.build/en/reference/modules/astro-assets/"] }, { "id": "performance-lcp-threshold", "section": "performance", "title": "LCP is under 2.5 s at the 75th percentile", "severity": "critical", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "Largest Contentful Paint must be 2.5 s or below at the 75th percentile of real page views (2.5-4 s = needs improvement; >4 s = poor). A slow LCP is the most common reason static sites fail Core Web Vitals.", "why": "LCP is a direct Core Web Vitals ranking input. Because Astro ships zero JS by default, TTFB and resource-load duration dominate LCP, so it is highly controllable.", "fix": "Set the hero <Image /> with priority={true} (Astro v5.10+, which applies loading='eager', fetchpriority='high', decoding='sync'), use <Picture formats={['avif','webp']} /> for smaller payloads, configure site in astro.config.mjs so assets serve from the CDN edge, and keep TTFB low. See the dedicated LCP-image, preload, TTFB and render-blocking rules below.", "how_to_check": "PSI API: GET https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed?url=<URL>&strategy=mobile&category=performance and assert lighthouseResult.audits['largest-contentful-paint'].numericValue < 2500. For field data use the CrUX origin/url record.", "common_mistakes": "Lazy-loading the hero, serving the hero from public/ (bypasses astro:assets optimization), and not setting fetchpriority='high' on the LCP candidate.", "platform_notes": "Cloudflare Pages serves from a 330+ PoP edge with tiered cache; Vercel's edge cache must be warm for real-world LCP.", "sources": ["https://web.dev/articles/optimize-lcp", "https://developer.mozilla.org/en-US/blog/fix-image-lcp/"] }, { "id": "performance-cache-hashed-assets-immutable", "section": "performance", "title": "Hashed assets (_astro/*) are served immutable; HTML is served short/no-cache", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Content-hashed assets (CSS/JS/fonts/images under _astro/) must be served Cache-Control: public, max-age=31536000, immutable, while HTML documents must be served no-cache (or public, max-age=0, must-revalidate) and never immutable.", "why": "Hashed asset URLs never change, so immutable caching eliminates revalidation round trips on repeat visits. But if HTML is long-cached, returning visitors get stale HTML referencing deleted asset hashes, producing broken pages.", "fix": "Cloudflare Pages: add a public/_headers file (copied to dist/) with a /_astro/* rule setting public, max-age=31536000, immutable and a /*.html (or /*) rule setting public, max-age=0, must-revalidate. Vercel: add vercel.json headers rules: an /_astro/(.*) immutable rule and a short-TTL rule for HTML. Do not rely on platform defaults \u2014 Cloudflare Pages has shipped max-age=0, must-revalidate for ALL files including _astro/* (GitHub issue #16692), so set the rule explicitly.", "how_to_check": "curl -sI <URL>/_astro/FILE.HASH.js | grep -i cache-control must include max-age=31536000 and immutable; curl -sI <URL>/ | grep -i cache-control must show max-age=0/no-cache and must NOT contain immutable.", "common_mistakes": "Applying the immutable policy to HTML; relying on platform defaults that omit immutable on hashed assets; not adding an explicit /_astro/* rule.", "platform_notes": "Cloudflare Pages: _headers file at project root; default for hashed assets is NOT immutable (issue #16692) so override it. Vercel: static HTML is not edge-cached by default; _astro/* needs an explicit vercel.json rule (unlike _next/static which is automatic).", "sources": ["https://github.com/withastro/astro/issues/16692", "https://developers.cloudflare.com/pages/configuration/serving-pages/", "https://vercel.com/docs/caching/cache-control-headers"], "title_plain": "Hashed build assets are served immutable; HTML is served short/no-cache" }, { "id": "performance-cls-dynamic-content-iframes", "section": "performance", "title": "Dynamic content, banners, and iframes/embeds reserve space (aspect-ratio / fixed)", "severity": "high", "stage": "build", "automatable": false, "check_type": "manual", "what": "Any element inserted or expanded after first paint \u2014 cookie banners, newsletter popups, ad slots, skeleton loaders, and iframes (YouTube, Maps, Calendly, Twitter/X) \u2014 must have its space reserved before content arrives.", "why": "Content inserted around existing content, or an unsized iframe collapsing to 0 height then expanding, causes layout shift that can push CLS above 0.1 single-handedly. Cookie banners and embeds are the most common post-launch CLS sources.", "fix": "Cookie banners: position: fixed (fixed elements do not contribute to CLS). Iframes/embeds: wrap in <div style='aspect-ratio:16/9;width:100%'> with the iframe absolutely filling it, plus loading='lazy' and title. Ad slots: set min-height to the largest expected size. Skeletons: match real-content dimensions exactly. For YouTube prefer a thumbnail+play facade that swaps in the iframe on click.", "how_to_check": "curl -sL <URL> | grep '<iframe' | grep -v 'aspect-ratio\\|height' flags unsized iframes. Then throttle to Slow 3G in DevTools, reload, and watch for jumps; check Lighthouse 'Avoid large layout shifts' for dynamic-content/iframe entries.", "common_mistakes": "Injecting a cookie consent banner via JS without reserved space; pasting a YouTube/Twitter embed without an aspect-ratio container; Google Maps embed with width:100% but no height.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-cls", "https://www.corewebvitals.io/core-web-vitals/cumulative-layout-shift"] }, { "id": "performance-compression-enabled", "section": "performance", "title": "Brotli (or zstd/gzip) compression is active for text responses", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "http_header", "what": "All text responses (HTML, CSS, JS, SVG, JSON) must be served compressed, negotiated via Accept-Encoding. Brotli is preferred (~14-25% smaller than gzip); Zstandard is also valid on Cloudflare.", "why": "Compression reduces bytes on the wire, directly improving FCP and LCP for every text asset.", "fix": "No Astro config \u2014 handled at the CDN/platform layer. On Cloudflare free plan the default is zstd (not Brotli); if Safari support matters, note Safari does not accept zstd \u2014 use Cloudflare Compression Rules (available to all plans since Oct 2024) to force Brotli/gzip. Vercel negotiates Brotli/gzip automatically on all plans.", "how_to_check": "curl -sI -H 'Accept-Encoding: br, gzip, zstd' <URL> | grep -i content-encoding should return br (or zstd/gzip). Repeat for a /_astro/*.css or *.js asset. Check the header value even if curl does not decode the body.", "common_mistakes": "Assuming Cloudflare Pages free plan delivers Brotli \u2014 it defaults to Zstandard, which breaks compression negotiation on Safari. Brotli is the default only on Pro/Business; Enterprise defaults to gzip.", "platform_notes": "Cloudflare default varies by plan (Free: zstd, Pro/Business: Brotli, Enterprise: gzip); Compression Rules override it. Vercel: Brotli/gzip automatic on all plans.", "sources": ["https://developers.cloudflare.com/speed/optimization/content/compression/", "https://vercel.com/docs/edge-network/compression"] }, { "id": "performance-fonts-self-host-display-swap", "section": "performance", "title": "Web fonts are self-hosted WOFF2 with font-display:swap, preloaded, and fallback-metric tuned", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Web fonts must be (1) self-hosted from your own domain (not the Google Fonts CDN), (2) WOFF2, (3) declared font-display: swap (or optional), (4) preloaded for the critical subset with <link rel='preload' as='font' crossorigin>, and (5) given tuned fallback metrics (size-adjust / ascent-override / descent-override) so the swap causes near-zero CLS.", "why": "Third-party font CDNs add an extra DNS+TCP+TLS round trip (100-500 ms) and send the user IP to Google; font-display:swap avoids invisible text (FOIT); preloading makes the font available before first paint; matched fallback metrics eliminate the swap-time layout jump that otherwise pushes CLS above 0.1 on text-heavy pages.", "fix": "Use Astro's Fonts API (experimental experimental.fonts in v5.7+ / stable in Astro 6): configure a provider in astro.config.mjs and add <Font cssVariable='--font-inter' preload /> in the layout \u2014 it self-hosts, sets font-display, preloads, and auto-computes fallback overrides (optimizedFallbacks). On Astro 5 without the flag, self-host WOFF2 in public/fonts/ with explicit @font-face + preload, and compute size-adjust via the fontaine package or screenspan.net/fallback. Preload at most ~2 fonts to avoid competing with the LCP image.", "how_to_check": "curl -sL <URL> | grep 'fonts.googleapis' returns nothing; grep 'font-display' shows swap/optional; grep for a font preload link in <head>; @font-face for the system fallback contains size-adjust or ascent-override. In DevTools Network filter by Font and confirm all font requests hit your own domain.", "common_mistakes": "Using a Google Fonts <link> embed; font-display: block (FOIT up to 3 s); TTF/OTF instead of WOFF2; preloading too many fonts; swap without fallback-metric overrides.", "platform_notes": "Fonts are downloaded at build time into the static asset bundle, so behavior is identical on Cloudflare Pages and Vercel; hashed font files cache immutably under _astro/.", "sources": ["https://docs.astro.build/en/reference/experimental-flags/fonts/", "https://web.dev/articles/optimize-cls", "https://astro.build/blog/astro-6/"], "fix_plain": 'Serve the font files from your own domain: download the WOFF2 files (most Google Fonts use the Open Font License, which allows this), declare them with `@font-face` and `font-display: swap`, and keep only the subsets you use (for example latin and latin-ext). Preload the one or two fonts the first screen uses with `<link rel="preload" as="font" type="font/woff2" crossorigin>`, then remove the fonts.googleapis.com link.' }, { "id": "performance-http2-http3-enabled", "section": "performance", "title": "HTTP/2 or HTTP/3 (QUIC) is enabled on the domain", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "http_header", "what": "The site must be served over HTTP/2 (multiplexing) or HTTP/3 (QUIC). HTTP/1.1 forces serial asset downloads, multiplying latency on asset-heavy pages.", "why": "HTTP/2 multiplexes many assets over one connection in parallel; HTTP/3 QUIC eliminates head-of-line blocking and offers 0-RTT reconnects, especially impactful on mobile.", "fix": "Platform/CDN setting, no Astro config. Confirm the domain negotiates h2 or h3.", "how_to_check": "curl -sI --http2 <URL> | grep -i 'HTTP/' should show HTTP/2 200; for HTTP/3 use curl --http3 (curl 7.66+) or http2.pro. In DevTools enable the Protocol column \u2014 requests should show h2 or h3.", "common_mistakes": "Assuming Vercel supports HTTP/3 \u2014 as of mid-2025 it does not, with no announced timeline. On Cloudflare, HTTP/3 may need enabling in Dashboard > Speed > Optimization.", "platform_notes": "Cloudflare Pages: HTTP/2 always on; HTTP/3 available on all plans but verify it is enabled in the dashboard. Vercel: HTTP/2 default; HTTP/3 NOT supported as of mid-2025.", "sources": ["https://developers.cloudflare.com/speed/optimization/protocol/http3/", "https://community.vercel.com/t/how-do-i-get-http-3-enabled-on-my-site/11723"] }, { "id": "performance-lcp-preload-link", "section": "performance", "title": "LCP image is discoverable in initial HTML and has a <link rel=preload> in <head>", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "The LCP resource URL must appear in the initial HTML source (not be JS-injected), and a <link rel='preload' as='image' fetchpriority='high'> should be present in <head> (with imagesrcset/imagesizes for responsive images) so the preload scanner fetches it before parsing <body>.", "why": "fetchpriority raises priority but does not move discovery earlier; a preload link makes the browser start fetching the LCP image before stylesheets/scripts delay the parser. If the LCP image is set via JS (background-image resolved in JS, src in useEffect), it cannot be discovered until JS runs, adding hundreds of ms.", "fix": "Use <Image />/<Picture /> so a native <img src> is emitted at build time. For the preload, call getImage() in the layout <head> and inject <link rel='preload' as='image' href={img.src} imagesrcset={img.srcSet.attribute} imagesizes='100vw' fetchpriority='high' />. Note: priority={true} does NOT auto-inject a preload link \u2014 add it manually. Never set the LCP via CSS background-image or a JS-driven first carousel slide unless its URL is also preloaded.", "how_to_check": `GET the HTML: the LCP image URL must appear in source (curl -sL <URL> | grep the filename), and document.querySelector('link[rel="preload"][as="image"]') in <head> must exist with href/imagesrcset matching the LCP <img>. Lighthouse 'Preload Largest Contentful Paint image' must pass.`, "common_mistakes": "Preloading a different URL than the <img> resolves to (hash mismatch); preloading without imagesrcset for a responsive image; LCP src injected by a JS carousel.", "platform_notes": "Cloudflare Pages static: preload href is a hashed /_astro/ URL. Vercel: href may be /_vercel/image?url=...&w=...&q=... \u2014 verify it matches what the <img> actually loads.", "sources": ["https://web.dev/articles/preload-responsive-images", "https://www.pagespeedfix.com/blog/astro-image-optimization/", "https://developer.mozilla.org/en-US/blog/fix-image-lcp/"], "fix_plain": 'If the largest element on the first screen is an image, put it in the HTML as a normal `<img>` and preload it: `<link rel="preload" as="image" href="\u2026" fetchpriority="high">` (add `imagesrcset` and `imagesizes` when the image has a srcset). Preload a CSS background hero the same way. If the largest element is text, no image preload is needed; PageSpeed Insights names the LCP element.' }, { "id": "performance-no-render-blocking-resources", "section": "performance", "title": "No render-blocking CSS or synchronous JS in the critical path", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Above-the-fold CSS should be inlined or non-blocking, and every external <script src> in <head> must use defer, async, or type='module'. Large global stylesheets and synchronous scripts in <head> block first render.", "why": "Each blocking stylesheet adds its full load time to the LCP critical path (a 50 KB CDN stylesheet can add 300-800 ms); a synchronous <head> script pauses HTML parsing until it downloads and runs, inflating LCP/TTI and TBT.", "fix": `Astro auto-inlines CSS under 4 KB (tunable via Vite build.assetsInlineLimit) and bundled client scripts are type='module' (deferred) by default. Load non-critical external CSS with the media='print' onload="this.media='all'" pattern. Never paste a third-party snippet into Layout.astro <head> without defer/async; avoid is:inline synchronous scripts unless tiny and critical.`, "how_to_check": "Lighthouse 'Eliminate render-blocking resources' must report 0 blocking resources. curl -sL <URL> | grep '<link.*stylesheet' | grep -v 'media=' flags potentially blocking CSS; grep <head> script tags with src lacking defer/async/type=module.", "common_mistakes": "Importing a full framework CSS (Bootstrap/Tailwind CDN) via <link> in the layout head; copying Intercom/Hotjar snippets without defer.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-lcp", "https://docs.astro.build/en/guides/styling/", "https://docs.astro.build/en/reference/directives-reference/"] }, { "id": "performance-no-unused-js-css-tbt", "section": "performance", "title": "Minimal unused/heavy JS and CSS; Total Blocking Time under 200 ms", "severity": "high", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "Bundles must not ship large volumes of unused code (target <20% unused on initial load), and Lighthouse Total Blocking Time (the lab proxy for INP) must be under 200 ms.", "why": "Unused/heavy JS wastes parse and compile time on the main thread, and any task over 50 ms contributes to TBT. High TBT (>200 ms) almost always predicts poor field INP.", "fix": "Rely on Vite tree-shaking; use named imports (import { debounce } from 'lodash-es') not barrel/default imports; replace heavy libs (moment -> Intl, jQuery -> native DOM); import individual icon components, not whole icon libraries. Use Astro's Tailwind integration (v4 purges at build). Audit with npx source-map-explorer dist/_astro/*.js and investigate any JS file over ~50 KB.", "how_to_check": `lighthouse <URL> --output=json | jq '.audits["total-blocking-time"].numericValue' < 200; Lighthouse 'Remove unused JavaScript' and 'Remove unused CSS' audits must pass; DevTools Coverage should show <50% unused for any file over 20 KB.`, "common_mistakes": "Importing a whole UI framework or icon set for minor interactivity; not tree-shaking lodash; loading a below-fold slideshow library synchronously.", "platform_notes": "No platform difference.", "sources": ["https://www.debugbear.com/docs/metrics/total-blocking-time", "https://web.dev/articles/optimize-inp"] }, { "id": "performance-preconnect-third-party-origins", "section": "performance", "title": "Critical third-party origins have preconnect / dns-prefetch hints", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Add <link rel='preconnect'> (with dns-prefetch as fallback) in <head> for each third-party origin that serves a render-critical resource, limited to roughly 4-6 origins. Use dns-prefetch only for non-critical origins.", "why": "A cold connection to a third-party origin (DNS + TCP + TLS) costs 100-500 ms; preconnecting removes that latency before the first fetch. Too many preconnects waste connections.", "fix": "Add hints in Layout.astro <head>, e.g. <link rel='preconnect' href='https://your-cdn.example.com' /> (add crossorigin for font origins). Astro's Fonts API generates font preconnects automatically. Keep the total under ~6.", "how_to_check": "curl -sL <URL> | grep 'preconnect\\|dns-prefetch' and cross-reference against high-priority third-party origins in the DevTools Network panel \u2014 each render-critical third-party origin should have a matching preconnect.", "common_mistakes": "Omitting crossorigin on font-origin preconnects; preconnecting every analytics endpoint instead of using dns-prefetch; forgetting preconnect for an image CDN hosting the LCP candidate.", "platform_notes": "No platform difference.", "sources": ["https://www.debugbear.com/blog/resource-hints-rel-preload-prefetch-preconnect", "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect"], "fix_plain": 'For each third-party origin that loads early (fonts, analytics, a CDN), add `<link rel="preconnect" href="https://that-origin">` to the <head>; add `crossorigin` for font origins. Use `dns-prefetch` for origins that load later. Keep to about 6 hints. Self-hosting the file removes the extra connection altogether.' }, { "id": "performance-third-party-scripts-deferred", "section": "performance", "title": "Third-party scripts (GTM, analytics, chat) are deferred or facade-loaded", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Every non-critical third-party script (GTM, Intercom, Zendesk, Hotjar, Meta Pixel, etc.) must load with defer/async or be replaced by a click-triggered facade. Total third-party main-thread blocking should stay under ~250 ms.", "why": "A GTM container is 100-500 KB and chat widgets download 200-500 KB; loaded synchronously these are the most common cause of high TBT and poor INP in otherwise clean Astro sites.", "fix": "Add third-party snippets with defer (or at the end of <body>); GTM's head script should use async. For chat widgets, render a static button facade and load the real widget on first click. Consider Cloudflare Zaraz to proxy analytics at the edge. Verify Partytown compatibility before proxying a widget through it (many use APIs incompatible with its worker proxy).", "how_to_check": `curl -sL <URL> | grep -oP '<script[^>]+src=[^>]+>' | grep -v 'defer\\|async\\|type="module"' must return nothing. Lighthouse 'Reduce the impact of third-party code' third-party blocking time < 250 ms; in the Network panel no third-party script should show Priority: Highest.`, "common_mistakes": "Pasting the GTM head snippet without async; loading a chat widget through Partytown without confirming compatibility.", "platform_notes": "Cloudflare Zaraz can proxy analytics through Cloudflare's edge to reduce third-party origin overhead.", "sources": ["https://www.debugbear.com/blog/reduce-the-impact-of-third-party-code", "https://web.dev/articles/optimize-inp"] }, { "id": "performance-ttfb-fast-server-response", "section": "performance", "title": "Time to First Byte (TTFB) is under 800 ms", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "TTFB (navigation request to first byte of HTML) must be under 800 ms ('good'), ideally under 600 ms. A slow TTFB caps achievable LCP.", "why": "TTFB delays every subsequent resource; a page with 2 s TTFB cannot reach LCP < 2.5 s regardless of other optimizations.", "fix": "Use output: 'static' wherever there is no dynamic content so HTML is pre-rendered and served from the edge; set site in astro.config.mjs. For output: 'server'/hybrid, minimize SSR computation. Serve from Cloudflare Pages or Vercel's global edge.", "how_to_check": "curl -w 'TTFB: %{time_starttransfer}s\\n' -o /dev/null -s <URL> \u2014 assert time_starttransfer < 0.800. Or check PageSpeed Insights 'Server response time (TTFB)'.", "common_mistakes": "Deploying a static site to a single-region origin without a CDN; adding SSR middleware to pages that could be fully static; not setting output: 'static'.", "platform_notes": "Cloudflare Pages serves cached static responses with ~20-100 ms TTFB from 330+ PoPs. Vercel's first-request TTFB can be higher until the asset is promoted to the regional edge cache.", "sources": ["https://web.dev/articles/optimize-lcp", "https://developers.cloudflare.com/pages/configuration/serving-pages/"] }, { "id": "performance-below-fold-image-loading", "section": "performance", "title": "Below-fold images use loading=lazy and decoding=async", "severity": "medium", "stage": "build", "automatable": true, "check_type": "html_element", "what": "All non-LCP images below the fold should have loading='lazy' (Astro <Image /> default) and decoding='async' so they defer fetching and decode off the main thread. The LCP image must instead use loading='eager' and decoding='sync'.", "why": "Lazy-loading below-fold images cuts initial page weight and network contention (improving LCP), and async decoding keeps the main thread free during decode (improving INP). decoding='async' on the LCP image is an anti-pattern that delays its paint.", "fix": "Astro <Image /> defaults to loading='lazy' + decoding='async' when priority is not set, and priority={true} switches the LCP image to eager + sync \u2014 so correct astro:assets usage needs no manual attributes. For raw <img> in Markdown/MDX/HTML, add loading='lazy' decoding='async' manually. Do not apply a global loading='eager' to below-fold images.", "how_to_check": `Parse rendered HTML: document.querySelectorAll('img:not([fetchpriority="high"]):not([loading="lazy"])') should be empty (allowing deliberate above-fold eager cases); the fetchpriority='high' image should have decoding='sync'. Lighthouse 'Defer offscreen images' must pass.`, "common_mistakes": "Adding loading='eager' globally to fix a lazy issue then leaving it on below-fold images; raw <img> in .mdx/.html without lazy/async.", "platform_notes": "No platform difference (Cloudflare Rocket Loader does not affect image loading attributes).", "sources": ["https://docs.astro.build/en/guides/images/", "https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decoding"], "fix_plain": 'Add `loading="lazy"` and `decoding="async"` to every image below the first screen, so the browser loads them only when the reader scrolls near. Keep the hero image eager (no `loading="lazy"`, with `fetchpriority="high"`). Framework image components (next/image, for example) are lazy by default.' }, { "id": "performance-build-minified", "section": "performance", "title": "Production build output (HTML, CSS, JS) is minified and source maps are off", "severity": "medium", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "astro build must emit minified HTML, CSS, and JS with no comments, whitespace, or public source maps.", "why": "Minification cuts CSS/JS payload by 10-30%, reducing transfer and parse time; source maps in production needlessly expose source code.", "fix": "Astro minifies CSS/JS (via Vite) and HTML by default in production. Ensure astro.config.mjs does NOT contain vite: { build: { minify: false } } left over from debugging, and keep build.sourcemap off (or hidden) for production.", "how_to_check": "curl -sL <URL>/_astro/HASH.css | wc -l should be ~1 line; Lighthouse 'Minify CSS' and 'Minify JavaScript' audits must pass.", "common_mistakes": "Leaving minify:false from debugging; shipping build.sourcemap:true to production.", "platform_notes": "No platform difference.", "sources": ["https://docs.astro.build/en/guides/styling/", "https://docs.astro.build/en/reference/configuration-reference/"] }, { "id": "performance-cls-composited-animations", "section": "performance", "title": "Animations use only transform/opacity (no layout-triggering properties)", "severity": "medium", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "CSS animations/transitions must use transform and opacity rather than layout-triggering properties (top/left/right/bottom/width/height/margin/padding).", "why": "Animating layout properties forces per-frame layout recalculation, generates layout shifts (CLS), and blocks the main thread (INP); transform/opacity run on the GPU compositor and never trigger layout.", "fix": "In component <style> blocks, replace e.g. animating left:-100%->0 with transform: translateX(-100%)->translateX(0). For accordions use grid-template-rows: 0fr->1fr instead of height:0->auto; for drawers use translateX instead of margin. Add will-change: transform only to elements that genuinely animate.", "how_to_check": "Source audit: grep .astro/.css for 'transition:' or 'animation:' lines that reference layout properties without transform/opacity. Lighthouse 'Avoid non-composited animations' must pass; DevTools Rendering > Paint flashing / Layout Shift Regions confirms (green = composited, red = layout).", "common_mistakes": "Animating height:0->auto for accordions; animating top for sticky headers; margin-left:-100% for off-canvas drawers.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-cls", "https://web.dev/articles/optimize-inp"] }, { "id": "performance-dom-size-under-1400", "section": "performance", "title": "DOM size is under 1400 nodes on initial load", "severity": "medium", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "The initial page should have fewer than ~1400 DOM elements (Lighthouse warning threshold); beyond this, JS traversal and style/layout recalculation scale super-linearly and degrade INP.", "why": "Large DOMs slow hydration and inflate INP in island-based frameworks because Astro hydrates island subtrees within the surrounding static DOM.", "fix": "Paginate or virtualize large lists/tables; use client:visible for content-heavy below-fold components so they hydrate on scroll; avoid deeply nested wrapper components that add dozens of nodes per page.", "how_to_check": `Lighthouse 'Avoid an excessive DOM size' must not be flagged; lighthouse <URL> --output=json | jq '.audits["dom-size"].numericValue' < 1400. In the console, document.querySelectorAll('*').length.`, "common_mistakes": "Rendering a full post list (200 cards) on the homepage as static HTML; deep mega-menu/wrapper nesting.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-inp", "https://www.debugbear.com/docs/metrics/interaction-to-next-paint"] }, { "id": "performance-fcp-speed-index", "section": "performance", "title": "First Contentful Paint under 1.8 s and Speed Index under 3.4 s (lab)", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "Supporting Lighthouse metrics: FCP (first text/image/canvas paint) under 1.8 s and Speed Index (how quickly content visually populates) under 3.4 s on mobile. Neither is a direct ranking signal but both feed the Lighthouse score and correlate with LCP.", "why": "FCP marks the end of the blank screen; FCP > 2 s almost always implies LCP > 2.5 s. Speed Index captures perceived load completeness (10% of the Lighthouse score).", "fix": "Improved by the same levers as LCP: low TTFB, no render-blocking CSS/JS, inlined critical CSS (<4 KB), optimized/preloaded images, and font-display:swap to avoid FOIT. Astro's static HTML delivers most content in the first response, naturally producing low FCP/Speed Index.", "how_to_check": `lighthouse <URL> --output=json | jq '.audits["first-contentful-paint"].numericValue' < 1800 and '.audits["speed-index"].numericValue' < 3400. Both must be green on mobile in PageSpeed Insights.`, "common_mistakes": "@import-ing a Google Font in CSS (blocks FCP); media='all' on a non-critical stylesheet.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-lcp", "https://www.corewebvitals.io/core-web-vitals"] }, { "id": "performance-inp-long-task-breakup", "section": "performance", "title": "Event handlers over 50 ms break work into smaller tasks / yield", "severity": "medium", "stage": "build", "automatable": false, "check_type": "manual", "what": "Any event callback (onclick/onsubmit/onchange/keydown) running over 50 ms on the main thread must split work and yield using scheduler.yield(), setTimeout(0), requestAnimationFrame, or React startTransition/useTransition.", "why": "A long synchronous handler blocks the main thread and delays the next paint, extending INP by hundreds of ms from the interaction until the frame renders.", "fix": "Audit handlers in island components. Prefer await scheduler.yield() but include a cross-browser fallback (await new Promise(r => setTimeout(r, 0))) since scheduler.yield() is Chrome 129+ only (not Firefox/Safari, not Baseline). For React 18+ mark non-urgent state updates with startTransition. Move heavy sort/filter/search work off the keystroke path (debounce + yield).", "how_to_check": "In the console register a PerformanceObserver for type 'longtask', interact with the page, and assert no interaction produces a task > 50 ms. In DevTools Performance, record interactions and look for red Long Task markers on the main thread.", "common_mistakes": "Sorting/filtering a list synchronously on every keystroke; synchronous XHR in a handler; setState with a large payload synchronously; using scheduler.yield() without a fallback.", "platform_notes": "No platform difference.", "sources": ["https://web.dev/articles/optimize-inp", "https://developer.chrome.com/blog/use-scheduler-yield"] }, { "id": "performance-lighthouse-score-90-plus", "section": "performance", "title": "Lighthouse Performance score is 90+ on both mobile and desktop", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "The composite Lighthouse Performance score (FCP, LCP, TBT, CLS, Speed Index) must be 90+ on both mobile (throttled) and desktop, tested against the deployed build \u2014 not localhost.", "why": "A 90+ mobile score means all CWV thresholds pass in lab conditions; below 90, at least one metric is likely failing and will drag down field CWV.", "fix": "Astro content sites routinely score 90-100 with output: 'static' and minimal islands. Set site, run astro build, and test the built output via a preview deployment (not localhost, which skips CDN latency/compression/HTTP-2).", "how_to_check": "PSI API: GET .../runPagespeed?url=<URL>&strategy=mobile&category=performance and assert lighthouseResult.categories.performance.score * 100 >= 90; repeat with strategy=desktop.", "common_mistakes": "Testing only desktop (20-30 points higher); testing on localhost; ignoring the mobile score that reflects the median user.", "platform_notes": "No platform difference for the score.", "sources": ["https://www.corewebvitals.io/core-web-vitals", "https://web.dev/articles/optimize-lcp"] }, { "id": "performance-loaf-rum-monitoring", "section": "performance", "title": "RUM with web-vitals attribution / LoAF is set up for INP root-cause monitoring", "severity": "medium", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "Real-user monitoring (the web-vitals v4+ attribution build, or a RUM tool like DebugBear or Sentry) captures Long Animation Frame (LoAF) data alongside INP events so regressions can be attributed to specific scripts/handlers in production.", "why": "INP is a ranking factor and ~43% of sites still fail the 200 ms threshold. The LoAF API (Chrome 116+) is the only mechanism providing per-frame breakdowns (render/layout time + contributing script URLs); without it you see the symptom but not the cause, and lab tools cannot measure field INP at all.", "fix": "npm i web-vitals@^4. In a client:load inline island: import { onINP } from 'web-vitals/attribution'; onINP(({ value, attribution }) => sendToAnalytics({ value, loafScripts: attribution.longAnimationFrameEntries?.flatMap(e => e.scripts) ?? [] })). Use client:load (not client:idle, which misses early interactions) and send data to a backend for aggregation.", "how_to_check": "After interaction, confirm the analytics payload contains longAnimationFrameEntries with duration and scripts; in DevTools Performance, record an interaction and confirm the 'Long animation frames' section shows frames over 50 ms.", "common_mistakes": "Using the non-attribution web-vitals build (no LoAF); loading the RUM script with client:idle; only console.log-ing instead of aggregating server-side.", "platform_notes": "Client-side JS integration only \u2014 identical on Cloudflare Pages and Vercel.", "sources": ["https://github.com/GoogleChrome/web-vitals", "https://requestmetrics.com/web-performance/long-animation-frame-loaf/"] }, { "id": "performance-no-redirect-chains", "section": "performance", "title": "No unnecessary redirect chains on the critical path", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "redirect", "what": "The page and its LCP resource should go through 0-1 redirects. Each redirect adds at least one round trip to TTFB.", "why": "Each redirect costs 50-300 ms; a 2-hop chain adds 100-600 ms before the first HTML byte, pushing LCP above 2.5 s on mobile.", "fix": "Set trailingSlash: 'never' or 'always' consistently in astro.config.mjs and match it in the platform redirect rules to avoid double redirects; redirect HTTP->HTTPS and www<->apex in a single hop directly to the final URL. Cloudflare Pages: _redirects file. Vercel: vercel.json redirects array.", "how_to_check": "curl -sI -L --max-redirs 10 -w '%{num_redirects}' <URL> -o /dev/null must return 0 or 1; for the LCP image, curl -sI -L <IMAGE_URL> should show a single HTTP response.", "common_mistakes": "Astro trailingSlash:'always' clashing with a platform that strips slashes (double redirect); configuring both www and apex without a direct single-hop redirect.", "platform_notes": "Cloudflare Pages: _redirects. Vercel: vercel.json redirects. Keep trailing-slash behavior consistent between Astro and platform.", "sources": ["https://web.dev/articles/optimize-lcp", "https://realmorrisliu.com/thoughts/fixing-astro-seo-cloudflare-trailing-slash/"] }, { "id": "performance-vercel-isr-not-stale", "section": "performance", "title": "Vercel ISR does not serve SEO-critical pages indefinitely stale", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "http_header", "what": "When using @astrojs/vercel with ISR, pages are edge-cached indefinitely after first render unless an expiration is set. SEO-critical pages (sitemap, robots, canonical pages) must have a bounded expiration or be excluded from ISR.", "why": "Stale ISR responses can serve Googlebot outdated titles, canonical URLs, or structured data, causing stale metadata to be indexed.", "fix": "In astro.config.mjs: adapter: vercel({ isr: { expiration: 3600, exclude: ['/sitemap-index.xml', '/sitemap-0.xml', '/robots.txt', /^\\/api\\/.+/] } }) \u2014 exclude supports string paths and RegExp. Prefer export const prerender = true for sitemap/robots so they are static and not subject to ISR; use bypassToken + the Vercel revalidation API for on-demand invalidation.", "how_to_check": "curl -sI https://example.com/some-page | grep -i x-vercel-cache (HIT/MISS, not BYPASS) and curl ... | grep -i age (bounded, less than expiration). Confirm the sitemap is not served as a stale ISR response.", "common_mistakes": "Enabling isr: true with no expiration (cached until next deploy); including sitemap/robots in the ISR cache.", "platform_notes": "Vercel-specific. The Cloudflare Pages equivalent is edge caching via Cache-Control / Cache Rules, not ISR.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/vercel/", "https://vercel.com/docs/frameworks/frontend/astro"] }, { "id": "performance-static-assets-cache-lifetime", "section": "performance", "title": "Images and other static files are cached for 30 days or more", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Image files (and fonts) must be served with a long Cache-Control max-age, 30 days or more, or `immutable` when the file name carries a content hash.", "why": 'With a short cache lifetime a returning visitor downloads every image again. Lighthouse reports it as "Use efficient cache lifetimes" with the wasted bytes; on image-heavy pages that is often the largest saving in the report.', "fix": "Set a long cache lifetime for static image and font paths at the host or CDN, for example `Cache-Control: public, max-age=31536000, immutable` for files with a hash in the name and `max-age=2592000` or more for the others. On Vercel use `headers` in vercel.json; on Cloudflare Pages use the `_headers` file. Change the file name when the image changes.", "how_to_check": "HEAD up to 8 image URLs from the homepage (preloaded image, <img src>, SVG <image href>) -> read Cache-Control -> warn when max-age is under 2,592,000 seconds and the response is not `immutable`.", "common_mistakes": "A long cache on /_astro/ or /_next/static/ only, while images in /public keep the platform default; a one-day max-age left from development.", "sources": ["https://developer.chrome.com/docs/performance/insights/cache", "https://web.dev/articles/http-cache"], "fix_plain": "Set a long cache lifetime for static image and font paths at the host or CDN, for example `Cache-Control: public, max-age=31536000, immutable` for files with a hash in the name and `max-age=2592000` or more for the others. On Vercel use `headers` in vercel.json; on Cloudflare Pages use the `_headers` file. Change the file name when the image changes." }, { "id": "performance-content-visibility-offscreen", "section": "performance", "title": "Consider content-visibility:auto for large off-screen sections", "severity": "low", "stage": "build", "automatable": false, "check_type": "manual", "what": "Apply content-visibility: auto (with contain-intrinsic-size) to large, independent below-fold sections (long FAQs, comment lists) to defer their layout/paint/composite until they approach the viewport.", "why": "It skips layout, style, paint, and compositing for off-screen content, freeing the main thread earlier and improving INP. It became Baseline Newly Available on 15 September 2025 (Chrome/Edge 85+, Firefox 125+, Safari 18+).", "fix": "In component <style>: .faq { content-visibility: auto; contain-intrinsic-size: 0 500px; }. The contain-intrinsic-size placeholder prevents scrollbar jumps before the section renders. Do not apply to subtrees containing position: sticky/fixed children \u2014 they do not work inside the containment boundary.", "how_to_check": "curl -sL <URL> | grep 'content-visibility' to confirm it is applied to appropriate sections; in DevTools Rendering with Paint flashing, off-screen sections should only flash on entering the viewport, not on initial load (Lighthouse does not audit this directly).", "common_mistakes": "Applying it to sections with sticky children; omitting contain-intrinsic-size, causing scrollbar jumps.", "platform_notes": "No platform difference; safe to use without polyfill as of late 2025.", "sources": ["https://web.dev/articles/content-visibility", "https://caniuse.com/css-content-visibility"] }, { "id": "performance-prefetch-prerender-navigation", "section": "performance", "title": "Astro prefetch (and optional client prerender) enabled for instant internal navigation", "severity": "low", "stage": "build", "automatable": true, "check_type": "html_element", "what": "Astro's built-in prefetch preloads internal links on hover/focus/viewport, and optionally experimental.clientPrerender upgrades that to full Speculation Rules prerendering in Chromium (with prefetch fallback in Firefox/Safari), making subsequent navigations feel near-instant.", "why": "Prefetching/prerendering drops perceived LCP and TTFB on navigation toward zero when the next page is already cached, a meaningful perceived-performance win for content sites with heavy internal linking.", "fix": "In astro.config.mjs set prefetch: { prefetchAll: true } (or prefetch: true with per-link data-astro-prefetch). With <ClientRouter /> prefetchAll defaults to true. For full prerender add experimental: { clientPrerender: true } (requires prefetch) and tune eagerness per link (data-astro-prefetch='viewport'|'moderate'|...). Use moderate/conservative on large/dynamic sites; never prerender authenticated or mutation-on-load routes.", "how_to_check": "Confirm prefetch is not false in astro.config.mjs; in rendered HTML check for data-astro-prefetch attributes (and a <script type=speculationrules> tag in Chromium builds when clientPrerender is on). In DevTools, hovering a link should trigger a low-priority prefetch request.", "common_mistakes": "prefetchAll on a site with thousands of posts (excess bandwidth); prerendering routes that run analytics/session writes or require auth cookies; using 'immediate' eagerness site-wide.", "platform_notes": "Works on both Cloudflare Pages and Vercel; for SSR routes on Cloudflare, prerender triggers a real Worker invocation \u2014 keep such routes idempotent and watch paid compute.", "sources": ["https://docs.astro.build/en/guides/prefetch/", "https://docs.astro.build/en/reference/experimental-flags/client-prerender/"], "astro_only": true }, { "id": "images-explicit-width-height-cls", "section": "images", "title": "Every image has explicit width and height (or aspect-ratio)", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_element", "what": "All <img> elements, including those in Markdown/MDX body content, must carry explicit width and height attributes (or an equivalent CSS aspect-ratio) so the browser reserves space before the image loads.", "why": "Missing intrinsic dimensions are the single largest cause of Cumulative Layout Shift (CLS): the page reflows when each image arrives. CLS is a Core Web Vitals ranking signal and must stay below 0.1.", "fix": "Use <Image /> / <Picture /> from astro:assets \u2014 width/height are inferred automatically for local images imported from src/assets/. For remote images, pass explicit width and height props or enable inferSize (Astro 4.4+; requires domain authorization in image.remotePatterns/domains as of 5.17.3+). In Markdown body content, use MDX so you can use the <Image /> component instead of bare ![]() or <img>. Never set CSS width:100% without a matching height or aspect-ratio.", "how_to_check": "HTML audit: parse every <img> and assert both width and height attributes are present and numeric (curl -sL <URL> | grep -oP '<img[^>]+>' | grep -v 'width=' should return zero rows). Confirm the Lighthouse 'Image elements do not have explicit width and height' audit passes and CLS < 0.1.", "common_mistakes": "Raw <img> in layouts with no dimensions; CSS width:100% with no aspect-ratio/height; remote images without inferSize and no manual dimensions.", "platform_notes": "No platform difference.", "sources": ["https://docs.astro.build/en/guides/images/", "https://web.dev/articles/optimize-cls"], "fix_plain": "Give every `<img>` its real `width` and `height` attributes, or an `aspect-ratio` in CSS, so the page does not jump when images load. Keep `height: auto` in CSS so the image still scales. Your framework's image component (next/image, for example) sets them for you." }, { "id": "images-descriptive-alt-text", "section": "images", "title": 'Informative images have descriptive alt text; decorative images use alt=""', "severity": "high", "stage": "build", "automatable": true, "check_type": "html_element", "what": 'Every informative image must have a meaningful, non-empty alt attribute that describes its content/function. Purely decorative images must use alt="" (empty, but present) so assistive tech and crawlers skip them.', "why": 'Alt text is the primary signal Google uses to understand image content for Google Images ranking and accessibility (WCAG). Missing alt hurts a11y and image SEO; alt="" on informative images discards a ranking signal; verbose/keyword-stuffed alt is treated as spam.', "fix": '<Image> from astro:assets requires the alt prop and will error at build if omitted \u2014 pass alt={...} with a concise human description, or alt="" explicitly for decorative imagery. Source alt from CMS/frontmatter fields rather than hardcoding when content-driven.', "how_to_check": "HTML audit: assert every <img> has an alt attribute (present, including empty), and that informative images (hero/product/inline content) have non-empty alt. Lighthouse 'Image elements have [alt] attributes' audit must pass.", "common_mistakes": "alt='' on informational images; missing alt on bare <img> in Markdown; filename-as-alt or keyword stuffing.", "platform_notes": "No platform difference.", "sources": ["https://docs.astro.build/en/guides/images/", "https://developers.google.com/search/docs/appearance/google-images"], "fix_plain": 'Give every <img> an alt attribute: a short description for content images, and alt="" for decorative ones.' }, { "id": "images-lazy-load-below-fold", "section": "images", "title": "Below-the-fold images are lazy-loaded with async decoding", "severity": "high", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "Every image not in the initial viewport must have loading='lazy' (defer the network fetch) and decoding='async' (avoid blocking the main thread during decode).", "why": "Lazy-loading offscreen images stops the browser from fetching dozens of images at load, reducing initial page weight and freeing bandwidth for the LCP image.", "fix": "Astro's <Image>/<Picture> already apply loading='lazy' and decoding='async' by default \u2014 for blog card grids and offscreen content, keep the defaults (do not override to eager). Only the single LCP hero should be overridden to eager.", "how_to_check": "Lighthouse 'Defer offscreen images' must pass. HTML check: every <img> except the LCP hero has loading='lazy'.", "common_mistakes": "Setting loading='eager' globally to fix a hero issue and never resetting offscreen images; bare <img> in Markdown body with no loading attribute.", "platform_notes": "No platform difference.", "sources": ["https://docs.astro.build/en/guides/images/", "https://web.dev/articles/optimize-lcp"], "fix_plain": 'Mark images below the first screen `loading="lazy"` (and `decoding="async"`); keep only the hero eager. In card grids and long lists, this saves most of the first load. Check that a framework setting or plugin does not force every image to load eagerly.' }, { "id": "images-lcp-eager-priority", "section": "images", "title": "LCP/hero image is eager-loaded with high fetch priority", "severity": "high", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "The largest above-the-fold image (hero/featured) must NOT be lazy-loaded; it should be eager with high fetch priority so the browser discovers and fetches it immediately. Exactly one image per page should get this treatment \u2014 the LCP element.", "why": "Lazy-loading or de-prioritizing the LCP image delays its discovery and significantly worsens LCP, a Core Web Vitals ranking factor (target < 2.5s).", "fix": "Use the stable priority prop (Astro 5.10+): <Image src={hero} alt='...' priority /> \u2014 it sets loading='eager', decoding='sync', and fetchpriority='high' together. Apply it to only the one LCP image. Pre-5.10: manually set loading='eager' fetchpriority='high'. Avoid a shared wrapper that forces loading='lazy' on all images without an override for the hero.", "how_to_check": "Run Lighthouse/DevTools Performance, identify the LCP element, and assert it is NOT lazy-loaded and carries fetchpriority='high'; LCP must be < 2.5s. HTML check: the hero <img> has loading != 'lazy' and fetchpriority='high'.", "common_mistakes": "Blanket loading='lazy' via a shared component with no hero override; applying priority to multiple images per page.", "platform_notes": "fetchpriority is a browser hint and behaves identically on Cloudflare Pages and Vercel.", "sources": ["https://docs.astro.build/en/guides/images/", "https://astro.build/blog/astro-5100/", "https://web.dev/articles/optimize-lcp"] }, { "id": "images-modern-formats-avif-webp", "section": "images", "title": "Serve content images as AVIF/WebP with a JPEG/PNG fallback", "severity": "high", "stage": "build", "automatable": true, "check_type": "http_header", "what": "Content images (especially hero/large images) must be delivered as AVIF (preferred) or WebP rather than raw JPEG/PNG. Use <Picture> listing formats in priority order ['avif','webp'] with a JPEG/PNG fallback for the bare <img>.", "why": "AVIF is ~50% smaller than JPEG at equal quality and WebP ~25-35% smaller, directly cutting LCP resource-load time and bandwidth. AVIF browser support is ~93-95% as of early 2026 (Chrome 85+, Firefox 93+, Safari 16+); the JPEG/PNG fallback covers pre-iOS-16 devices.", "fix": "<Picture src={img} formats={['avif','webp']} fallbackFormat='jpg' alt='...' /> \u2014 Astro's Sharp service generates each format at build time and emits them as <source> elements in order (browser picks the first it supports, so AVIF must be listed first). <Image> alone defaults to WebP single-format. Always import from src/assets/, never serve from public/.", "how_to_check": "Crawl all img src/srcset and <source> URLs, send HEAD requests, and assert the Content-Type response header is image/avif or image/webp for large content images. Confirm a <source type='image/avif'> appears first in <picture>. Lighthouse 'Serve images in next-gen formats' must pass.", "common_mistakes": "Listing JPEG before AVIF/WebP in the formats array (browser then always picks JPEG); serving from public/ (no conversion); using <Image> single-format when an AVIF+WebP fallback chain is wanted.", "platform_notes": "Cloudflare Pages static and Vercel static serve build output as-is, so AVIF/WebP must be generated at build time. With the Vercel adapter (SSR), /_vercel/image negotiates AVIF/WebP via the Accept header on demand.", "sources": ["https://docs.astro.build/en/guides/images/", "https://caniuse.com/avif", "https://developers.google.com/search/docs/appearance/google-images"] }, { "id": "images-responsive-srcset-sizes", "section": "images", "title": "Variable-width images use responsive srcset and accurate sizes", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_element", "what": "Images that render at different widths across viewports (heroes, blog thumbnails, cards) must ship a srcset with 2-3+ width variants plus a sizes attribute that accurately describes the CSS layout width at each breakpoint, so the browser fetches the smallest adequate image.", "why": "Serving a 1600px image to a 375px mobile viewport wastes 4-8x bandwidth and directly inflates LCP, where failures are most common. Lighthouse / PageSpeed flag this as 'Properly size images'.", "fix": "Option A (idiomatic, stable since 5.10.0): set a layout attr \u2014 <Image layout='constrained' width={800} src={img} alt='...' /> \u2014 and enable image.responsiveStyles: true in astro.config.mjs (or set image.layout globally) so Astro auto-generates srcset/sizes and matching CSS. Option B (manual): <Image src={img} widths={[400,800,1200,1600]} sizes='(max-width:768px) 100vw, 800px' alt='...' />. The same widths/sizes props work on <Picture>.", "how_to_check": "Parse HTML: assert content images have a srcset with at least 2 width descriptors (e.g. '400w, 800w') and a sizes attribute that is not a blanket '100vw' for non-full-width images. Throttle DevTools to a 375px viewport and confirm the narrowest covering variant is fetched. Lighthouse 'Properly size images' must pass.", "common_mistakes": "widths without an accurate sizes value (over-fetches); sizes='100vw' on a sidebar/card image that only occupies a fraction of the viewport; forgetting that responsiveStyles needs the layout attr to activate.", "platform_notes": "Static (Cloudflare/Vercel): srcset entries are hashed build-time assets. Vercel SSR: srcset may use on-demand /_vercel/image?url=...&w=... URLs \u2014 ensure the Vercel adapter is installed.", "sources": ["https://docs.astro.build/en/guides/images/", "https://docs.astro.build/en/reference/modules/astro-assets/", "https://astro.build/blog/astro-5100/"] }, { "id": "images-use-astro-assets-component", "section": "images", "title": "Significant images use <Image>/<Picture> from astro:assets, not bare <img>", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_element", "what": "Local and remote content images should be rendered through the Astro <Image> or <Picture> component rather than bare <img> tags. This is the foundation that enables dimension inference, format conversion, responsive srcset, and required alt enforcement.", "why": "<Image>/<Picture> auto-infer width/height (prevents CLS), generate WebP/AVIF variants and responsive srcset (improves LCP), and enforce an alt attribute. Bare <img> tags and images served from public/ bypass the optimization pipeline entirely and ship the original, unoptimized file.", "fix": "import { Image, Picture } from 'astro:assets' and import local images from src/assets/ (not public/). For remote/CDN images, configure image.domains or image.remotePatterns in astro.config. Use <Image src={img} alt='...' /> for single-format output, <Picture> when you need a multi-format source set.", "how_to_check": "Build/HTML audit: for content images, assert the rendered src points to an optimized /_astro/ path (static) or the platform optimizer endpoint (e.g. /_vercel/image) rather than a raw /public path, and flag any bare <img> with an original .jpg/.png src in .astro templates.", "common_mistakes": "Using <img src='/photo.jpg'> from public/ which skips Sharp; forgetting to configure remotePatterns for CDN images; using bare <img> in Markdown instead of MDX + <Image>.", "platform_notes": "Cloudflare Pages SSR: Sharp is incompatible with the workerd runtime \u2014 set the adapter imageService to 'cloudflare-binding' (default on recent adapters) or 'compile'. Vercel adapter auto-configures its image optimization endpoint.", "sources": ["https://docs.astro.build/en/guides/images/", "https://docs.astro.build/en/reference/modules/astro-assets/"], "astro_only": true }, { "id": "images-descriptive-filenames", "section": "images", "title": "Image filenames are descriptive and kebab-cased", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "Image source files must use short, meaningful, hyphen-separated names (e.g. golden-retriever-puppy.webp), not IMG00023.jpg, image1.jpg, or photo_FINAL_v3.jpeg.", "why": "Google explicitly uses the filename to understand an image's subject for Google Images ranking. Generic names provide no signal; descriptive names reinforce page topic.", "fix": "Rename files in src/assets/ before import. Astro appends a content hash at build (golden-retriever-puppy.Bx9KLmQp.webp) but preserves the descriptive stem, which is what Google reads. For remote/CMS images, ensure descriptive stored filenames or rewrite the URL path; the descriptive name must survive in the ?url= param of any optimizer endpoint.", "how_to_check": "Crawl all img src / source srcset URLs, extract the filename stem (before the hash), and assert it matches /^[a-z][a-z0-9-]{2,}\\.(avif|webp|jpg|jpeg|png|svg)$/i and is not a generic token (image, photo, img, banner, hero, pic, untitled, IMG\\d+).", "common_mistakes": "Stock-download names (shutterstock_12345.jpg); spaces (become %20); CamelCase; trusting UUID-based CDN slugs.", "platform_notes": "Cloudflare Images and Vercel Image Optimization expose the original URL in the ?url= parameter \u2014 that filename is what Google indexes, so it must be descriptive.", "sources": ["https://developers.google.com/search/docs/appearance/google-images"] }, { "id": "images-quality-tuning", "section": "images", "title": "Tune WebP/AVIF quality (\u224875-85), never quality 100", "severity": "medium", "stage": "build", "automatable": true, "check_type": "lighthouse", "what": "Set explicit encoder quality for output: WebP ~80 and AVIF ~60-75. Do not ship quality 100, and do not rely on the Sharp AVIF default of 50 for content images (it can show artifacts on text). Quality ~80 is the perceptual sweet spot.", "why": "Image weight is a top LCP contributor: a 600KB image where 80KB looks identical wastes bandwidth and degrades Core Web Vitals. Lighthouse/PageSpeed flags this as 'Efficiently encode images'.", "fix": "Set codec defaults in astro.config.mjs: image: { service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { quality: 80 }, avif: { quality: 65 } } } }. Override per image with the quality prop: <Image src={img} quality={85} alt='...' />. Do NOT reference squooshImageService() \u2014 Squoosh was deprecated in Astro 4.14 and removed in Astro 5.0 and will break the build; use the default Sharp service.", "how_to_check": "Lighthouse 'Efficiently encode images' must report 0 violations (estimated savings < ~100KB). Spot-check built files: ls -la dist/_astro/*.webp dist/_astro/*.avif \u2014 a ~1200px WebP hero should land roughly in 50-150KB and content images stay under ~200KB.", "common_mistakes": "Leaving Sharp's AVIF default of 50 for content/text images; setting quality=100 for 'max quality'; using the removed squooshImageService().", "platform_notes": "Vercel Image Optimization defaults to q=75 in /_vercel/image URLs; Cloudflare Polish applies its own quality reduction. Astro Sharp defaults: WebP 80, AVIF 50.", "sources": ["https://docs.astro.build/en/reference/modules/astro-assets/", "https://sharp.pixelplumbing.com/api-output/", "https://github.com/withastro/astro/pull/11780"] }, { "id": "images-sitemap-entries", "section": "images", "title": "Image sitemap entries for key content images", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "The XML sitemap includes <image:image> child elements (via the xmlns:image extension) for pages with indexable, SEO-significant images (hero, product, gallery), each with at least <image:loc> and ideally <image:title>.", "why": "Google Image Search is a meaningful secondary traffic source. Image sitemap entries help Googlebot discover images it may miss during crawl (e.g. lazily/JS-loaded) and improve image indexing eligibility.", "fix": "@astrojs/sitemap does not emit <image:image> automatically. Add a custom endpoint at src/pages/sitemap-images.xml.ts: iterate getCollection('blog'), read each entry's heroImage, and emit an <image:image><image:loc>...</image:loc><image:title>...</image:title></image:image> nested in the parent <url>. Declare xmlns:image='http://www.google.com/schemas/sitemap-image/1.1' and return Content-Type: application/xml. Submit it in Search Console.", "how_to_check": "GET /sitemap-images.xml, parse as XML, and assert: the xmlns:image namespace is declared; at least one <image:image> per content page; every <image:loc> is an absolute HTTPS URL; <image:title> is non-empty. Confirm no parse errors in GSC Sitemaps.", "common_mistakes": "Omitting the xmlns:image declaration (invalid sitemap); listing images blocked by robots.txt; including cross-domain images without a Sitemap declaration on that domain; including decorative images.", "platform_notes": "No platform-specific caveats; submit the image sitemap URL separately in Google Search Console.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps", "https://docs.astro.build/en/guides/integrations-guide/sitemap/"] }, { "id": "images-file-size-reasonable", "section": "images", "title": "No oversized image files on the page (each under about 200 KiB)", "severity": "medium", "stage": "build", "automatable": true, "check_type": "http_header", "what": "The image files a page loads should each be under about 200 KiB. A hero image can be the exception, but not by much; nothing should be near 1 MB.", "why": 'The largest image is usually the LCP element, and its download time is most of the LCP on a phone. Lighthouse reports the waste as "Improve image delivery".', "fix": "Resize each image to the largest size it is shown at, export it as WebP or AVIF at quality 60 to 80, and give <img> a `srcset` with smaller widths so phones download a smaller file. In Astro use <Image>/<Picture> from astro:assets with `widths` and `sizes`.", "how_to_check": "HEAD up to 8 image URLs from the homepage -> read Content-Length -> warn over 200 KiB, fail when one is over 1 MiB. This measures the file in `src`; a `srcset` can serve a smaller file to small screens.", "common_mistakes": "A 1600px or 2400px file as the default `src`; PNG photos; quality 100; one huge image reused for the hero and for thumbnails.", "sources": ["https://developer.chrome.com/docs/performance/insights/image-delivery", "https://web.dev/articles/optimize-lcp"], "fix_plain": "Resize each image to the largest size it is shown at, export it as WebP or AVIF at quality 60 to 80, and give <img> a `srcset` with smaller widths so phones download a smaller file." }, { "id": "urls-canonical-not-blocked-by-robots", "section": "urls", "title": "Canonical pages are not blocked in robots.txt", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "No URL declared as a canonical (via rel=canonical or sitemap <loc>) is matched by a robots.txt Disallow rule.", "why": "If a canonical URL is blocked in robots.txt, Googlebot cannot fetch the page to read its canonical tag and the page is dropped from the index. This is one of the most damaging and hard-to-diagnose misconfigurations.", "fix": "Verify public/robots.txt (copied verbatim into the build) contains no Disallow that covers indexable canonical pages. The classic failure is a leftover `Disallow: /` from staging/development reaching production.", "how_to_check": "GET /robots.txt, parse Disallow rules, and for each canonical URL in the sitemap assert it is NOT matched by any Disallow rule (use a parser such as the `robots-parser` npm package). Flag any `Disallow: /`.", "common_mistakes": "Deploying a staging `Disallow: /`; adding `Disallow: /blog/` to hide drafts but blocking published posts too.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/robots/intro", "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"] }, { "id": "urls-hreflang-annotations", "section": "urls", "title": "Multilingual pages carry complete, reciprocal hreflang annotations with x-default", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": `Every localized page includes <link rel="alternate" hreflang="xx"> for all language variants (including a self-referencing one) plus one hreflang="x-default"; all hrefs are absolute HTTPS URLs that return 200 (no redirects), annotations are bidirectional, and the page's canonical is self-referencing (per-locale), not pointing at the default-locale page.`, "why": "Without complete hreflang Google may serve the wrong language or collapse variants as duplicates. Missing reciprocity, relative/protocol-relative hrefs, hrefs that 301, or a canonical pointing to a different locale all cause Google to ignore the annotations entirely.", "fix": "Set `site` in astro.config.mjs, then in the shared layout loop over i18n.locales using `getAbsoluteLocaleUrl(locale, Astro.url.pathname)` from astro:i18n to emit every alternate plus x-default (`getAbsoluteLocaleUrl(i18n.defaultLocale, path)`); the shared-layout loop guarantees reciprocity. Keep canonical self-referencing via `new URL(Astro.url.pathname, Astro.site).href`. Note getAbsoluteLocaleUrl returns a relative URL if `site` is unset.", "how_to_check": "GET each localized page: assert hreflang tags exist for every configured locale + x-default, all hrefs are absolute https://, each href GETs to 200 (not 3xx), and the canonical equals the page's own locale URL. For each referenced URL, fetch it and assert a reciprocal hreflang back to the original.", "common_mistakes": "hreflang only on the default locale; missing self/x-default; using getRelativeLocaleUrl or protocol-relative (//example.com/fr); hreflang href that 301-redirects; a layout that strips the locale from the canonical so all pages canonicalize to the default locale.", "sources": ["https://developers.google.com/search/docs/specialty/international/localized-versions", "https://docs.astro.build/en/guides/internationalization/", "https://docs.astro.build/en/reference/modules/astro-i18n/"] }, { "id": "urls-http-to-https-redirect", "section": "urls", "title": "All HTTP traffic redirects to HTTPS with a 301/308", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Every HTTP (port 80) request is permanently redirected to its HTTPS equivalent.", "why": "HTTP and HTTPS versions are distinct URLs; without enforcement, link equity and crawl signals split across them. HTTPS is also a (minor) confirmed ranking signal.", "fix": "Handled at the hosting layer. Both Cloudflare Pages and Vercel enforce HTTPS redirects automatically for custom domains. Verify a custom _redirects rule or upstream reverse proxy is not bypassing it.", "how_to_check": "GET http://example.com/ over plain HTTP -> assert status 301/308 with Location `https://example.com/`.", "common_mistakes": "A reverse proxy/load balancer that terminates TLS and serves HTTP without redirecting; a misconfigured _redirects rule overriding the platform default.", "platform_notes": "Automatic on both Cloudflare Pages and Vercel for custom domains; if a custom proxy sits in front, configure HTTPS enforcement there.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"], "fix_plain": 'Turn on "always use HTTPS" at your host or CDN so that every http:// URL redirects to https:// with a 301 or 308.' }, { "id": "urls-no-redirect-loops", "section": "urls", "title": "No redirect loops", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "No URL redirects to itself or forms a cycle (A -> B -> A).", "why": "Redirect loops return ERR_TOO_MANY_REDIRECTS to users and crawlers, making pages completely inaccessible.", "fix": "Avoid stacking conflicting redirect layers. The classic cause is Cloudflare 'Always Use HTTPS' plus a redundant HTTP->HTTPS rule in _redirects, or a www<->apex rule duplicated across dashboard Redirect Rules and _redirects, or a Cloudflare proxy in front of Vercel with both enforcing HTTPS. Consolidate to a single redirect layer.", "how_to_check": "curl -L --max-redirs 20 -o /dev/null -w '%{http_code}' https://example.com/ -> if curl aborts with 'Too many redirects', a loop exists. Repeat starting from http:// and from the www host.", "common_mistakes": "Double HTTPS enforcement (Cloudflare 'Always Use HTTPS' + a Vercel/Cloudflare proxy redirect); trailing-slash rules layered on top of platform defaults.", "platform_notes": "Most common on Cloudflare Pages combining multiple redirect mechanisms, and on a Cloudflare-proxy-in-front-of-Vercel setup.", "sources": ["https://vercel.com/kb/guide/resolve-err-too-many-redirects-when-using-cloudflare-proxy-with-vercel"] }, { "id": "urls-redirects-are-http-not-meta-refresh", "section": "urls", "title": "Redirects are real HTTP 301/308, never HTML meta-refresh", "severity": "critical", "stage": "build", "automatable": true, "check_type": "redirect", "what": 'All permanent redirects are served as HTTP 301 (or 308 for non-GET) responses, not HTML <meta http-equiv="refresh"> stubs. Critically, Astro\'s `redirects` config produces server-side 301s ONLY when an SSR/platform adapter is active; in static output without an adapter it generates meta-refresh HTML files.', "why": "Meta-refresh transfers far less link equity than an HTTP 301, can be treated as a soft 404, and delays users. This is the single most common Astro redirect foot-gun.", "fix": "SSR with @astrojs/cloudflare or @astrojs/vercel: astro.config.mjs `redirects: { '/old': '/new' }` is translated to real HTTP 301/308. Static output without an adapter: do NOT rely on astro.config redirects for SEO-critical moves; instead use public/_redirects (Cloudflare, append `301`) or vercel.json `redirects` (Vercel). Optionally set `build: { redirects: false }` to stop Astro emitting meta-refresh stubs that duplicate your platform rules.", "how_to_check": 'For every defined redirect: `curl -sI https://example.com/old` -> assert status 301/308 with correct Location and NO HTML body. If a 200 with a body is returned, grep the body for `<meta http-equiv="refresh"` indicating a static meta-refresh stub.', "common_mistakes": "Assuming astro.config.mjs redirects always emit 301s (they do not without an adapter); on Cloudflare Pages SSR, _redirects is bypassed for routes served by Pages Functions so redirects must be handled in middleware/Worker code.", "platform_notes": "Cloudflare Pages: _redirects applies to static assets only and is bypassed under SSR. Vercel: @astrojs/vercel adapter translates config redirects to HTTP redirects in SSR; static mode needs explicit vercel.json.", "sources": ["https://docs.astro.build/en/guides/routing/", "https://developers.cloudflare.com/pages/configuration/redirects/", "https://vercel.com/docs/routing/redirects"] }, { "id": "urls-self-referencing-canonical", "section": "urls", "title": "Self-referencing canonical tag on every page", "severity": "critical", "stage": "build", "automatable": true, "check_type": "html_head", "what": `Every HTML page includes exactly one <link rel="canonical"> in <head> whose href is an absolute HTTPS URL pointing to that page's own preferred URL (correct scheme, host, and trailing-slash form), with query strings stripped.`, "why": "Canonicals are the baseline defense against duplicate content from trailing-slash, www/non-www, http/https, and parameter variants. Without one, Google picks a canonical from internal links and sitemaps and may choose a URL you do not want, splitting link equity.", "fix": 'In your base layout (e.g. src/layouts/BaseHead.astro) add `<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site).href} />`. Using `.pathname` (not `Astro.url.href`) keeps the URL absolute via Astro.site and automatically drops query parameters. Set `site` in astro.config.mjs to the production domain. For dynamic routes with a different preferred URL, pass an explicit canonical prop. Paginated pages should self-canonicalize (page 2 -> page 2), not all point to page 1.', "how_to_check": 'GET each sampled page, parse <head>: assert exactly one <link rel="canonical"> exists, its href matches `^https://`, contains no `?`, and equals the page\'s own served URL byte-for-byte (including trailing-slash form). `curl -s https://example.com/about/ | grep \'rel="canonical"\'` should return the exact self URL.', "common_mistakes": "Using Astro.url.href or Astro.request.url (includes query/UTM params in SSR); relative hrefs; setting canonical via client-side JS so it is absent in pre-rendered HTML; canonical left pointing at a *.pages.dev / *.vercel.app preview or staging domain; pointing all paginated pages to page 1.", "platform_notes": "Ensure Astro `site` uses the production custom domain, not the *.pages.dev (Cloudflare) or *.vercel.app (Vercel) preview URL.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", "https://docs.astro.build/en/reference/configuration-reference/", "https://joost.blog/astro-seo-complete-guide/"], "fix_plain": 'Each indexable page needs `<link rel="canonical">` in its HTML that points to its own absolute https URL, in the same form (www or not, trailing slash or not) that the page is served on.' }, { "id": "urls-trailing-slash-consistency", "section": "urls", "title": "Trailing-slash policy is consistent across Astro config, platform, canonicals, and links", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "A page is reachable at only one trailing-slash form: the other 301/308-redirects to it. Astro `trailingSlash` and `build.format` align with the host's serving behavior, and canonicals, sitemap <loc>, and internal links all use that same form.", "why": "Dual-URL access (/about and /about/) is duplicate content. Misalignment causes 308 redirect loops on Cloudflare or silent dual-200 serving on Vercel, and a build.format/trailingSlash mismatch makes canonicals point to a different URL than the one served, splitting equity.", "fix": "Cloudflare Pages no-slash sites: `build: { format: 'file' }` + `trailingSlash: 'never'` (serves /about.html as /about with no redirect; the default 'directory' format 308-redirects /about -> /about/). Vercel: set `trailingSlash` explicitly (true or false, never undefined) in vercel.json AND a matching Astro `trailingSlash` \u2014 leaving vercel.json undefined serves both forms at 200. Note: with format 'file', Astro.url.pathname includes `.html`, which must be stripped when building canonicals.", "how_to_check": "GET /about AND GET /about/ -> exactly one returns 200, the other 301/308 to the canonical form; both must never be 200. Then confirm the canonical href, sitemap <loc>, and internal hrefs all match that form.", "common_mistakes": "Leaving trailingSlash undefined in vercel.json (dual 200s); `trailingSlash:'never'` with default `build.format:'directory'` on Cloudflare (extra 308 hop); hardcoded internal links without the trailing slash while canonicals have it. Astro v5 has documented edge cases (GitHub issue #12833) between trailingSlash/build.format/Astro.url \u2014 verify against actual dist output, not config alone.", "platform_notes": "Cloudflare Pages: 'directory' format always 308-redirects to trailing-slash; 'file' serves clean no-slash URLs. Vercel default (undefined trailingSlash) serves both forms without redirect.", "sources": ["https://realmorrisliu.com/thoughts/fixing-astro-seo-cloudflare-trailing-slash/", "https://mirzapandzo.com/astro-vercel-trailingslash-and-redirects", "https://vercel.com/docs/project-configuration/vercel-json"], "title_plain": "Trailing-slash form is the same in canonicals, links, the sitemap and redirects" }, { "id": "urls-www-nonwww-single-domain", "section": "urls", "title": "www and non-www redirect to a single canonical domain", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Exactly one of https://example.com or https://www.example.com serves content (200); the other 301/308-redirects to it for all paths, and Astro `site` matches the chosen form.", "why": "Googlebot treats www and non-www as separate hosts. Serving identical content on both is site-wide duplicate content that splits PageRank across two domains.", "fix": "This is a platform/DNS concern, not Astro config. Cloudflare Pages: `public/_redirects` is path-only and cannot match by hostname, so configure a dashboard Redirect Rule (or Bulk Redirect) for the www->apex (or apex->www) redirect. Vercel: add both domains in Project Settings > Domains and mark one primary; Vercel issues the redirect (308) automatically. Ensure Astro `site` uses the canonical form.", "how_to_check": "curl -I against the non-preferred host -> assert 301/308 with a Location header pointing to the canonical host. GET the preferred host -> assert 200. Verify a subpath redirects too, not just the homepage.", "common_mistakes": "Both variants serving 200 with no redirect; redirecting only the homepage; using 302 instead of 301/308; trying to do www->apex in Cloudflare _redirects (host matching is unsupported there).", "platform_notes": "Cloudflare Pages: use dashboard Redirect Rules (not _redirects) for host-based www<->apex. Vercel: handled in Settings > Domains primary-domain selection.", "sources": ["https://developers.cloudflare.com/pages/configuration/redirects/", "https://vercel.com/docs/routing/redirects", "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"], "fix_plain": "Choose one host (www or no www). In your host or DNS settings, redirect the other one to it with a 301 or 308." }, { "id": "urls-canonical-no-chain", "section": "urls", "title": "Canonical tags do not chain (A -> B -> C)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "If page A canonicalizes to B, page B must canonicalize to itself, not to a third URL. No canonical chains.", "why": "Google may not fully resolve canonical chains, leaving ranking signals diluted or the wrong page indexed. Chains typically emerge when a CMS slug changes but the old canonical is not updated.", "fix": "Audit at build time: crawl all pages, map each page's URL to its declared canonical, then verify the canonical target's own canonical points to itself. Update stale CMS canonicals and remove canonicals imported from an originating domain.", "how_to_check": "For each page, read its canonical URL, GET that URL, read its canonical, and assert the second canonical equals itself (no second hop).", "common_mistakes": "Renaming a slug without updating its canonical; importing content with pre-set canonicals pointing to the original domain.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"] }, { "id": "urls-canonical-sitemap-link-consistency", "section": "urls", "title": "Canonical, sitemap <loc>, and internal links use one identical URL form", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "For each page, the rel=canonical href, the sitemap <loc>, and every internal <a href> pointing to it are byte-for-byte identical (same scheme, host, case, and trailing-slash form).", "why": "Inconsistent signals act as votes against your intended canonical and can invalidate the sitemap submission. @astrojs/sitemap derives URLs from Astro.site, build.format, and trailingSlash, so these must match the canonical and link conventions used in layouts.", "fix": "Use a single site-wide href helper (e.g. built from `new URL(path, Astro.site)`) with one trailing-slash convention matching `trailingSlash` in astro.config.mjs, and let @astrojs/sitemap use the same Astro.site/build.format settings.", "how_to_check": "For a sample of pages, fetch /sitemap-0.xml (or sitemap-index), the page's canonical, and the inbound internal link hrefs, and assert all three strings are identical.", "common_mistakes": "Trailing slashes in nav links but not in the sitemap; sitemap using http:// while canonical uses https://; inconsistent www prefix.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"] }, { "id": "urls-hreflang-language-codes", "section": "urls", "title": "hreflang language/region codes are valid BCP 47 (ISO 639-1 + ISO 3166-1 Alpha-2)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_attribute", "what": "Every hreflang value uses a valid ISO 639-1 language code, optionally combined with a valid ISO 3166-1 Alpha-2 region (e.g. en, en-US, en-GB, zh-CN), plus x-default. Non-standard codes are not used.", "why": "Google silently ignores invalid or non-BCP 47 codes; en-UK (correct: en-GB) and es-419 (unsupported by Google) are common mistakes that break the whole annotation set.", "fix": "Use correct locale codes in astro.config.mjs i18n.locales and as the @astrojs/sitemap i18n `locales` map values (e.g. `{ en: 'en-US', fr: 'fr-FR' }`), keeping the keys matched to Astro's i18n.locales.", "how_to_check": "Parse all hreflang attribute values across pages and validate each against BCP 47 / ISO 639-1 + ISO 3166-1; flag uk (use en-GB), cz (use cs), cn (use zh-CN), and es-419 (unsupported).", "common_mistakes": "en-UK instead of en-GB; bare pt/zh where pt-BR/pt-PT or zh-Hans/zh-Hant is meant; es-419.", "sources": ["https://developers.google.com/search/docs/specialty/international/localized-versions", "https://backlinko.com/hreflang-tag"] }, { "id": "urls-i18n-routing-and-root", "section": "urls", "title": "i18n prefixDefaultLocale and root-URL behavior are configured correctly", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "i18n.routing.prefixDefaultLocale matches the intended URL structure, and the root URL `/` either serves the default-locale homepage (200) or 301/302-redirects to a working default-locale URL.", "why": "A mismatched prefix generates default-locale pages at the wrong paths, breaking canonicals, hreflang hrefs, and navigation. A root `/` that 404s or is blank is a critical crawlability and usability failure.", "fix": "With prefixDefaultLocale:false (default), the default locale serves at /about and `/` works with no extra config. With prefixDefaultLocale:true, the default locale lives at /en/about and you must ALSO set redirectToDefaultLocale:true to make `/` redirect to /en/ \u2014 it defaults to false, so otherwise `/` just renders src/pages/index.astro. Add redirects if you change this structure after launch.", "how_to_check": "GET / -> assert 200 (content) or 301/302 to a locale prefix that returns 200. If prefixDefaultLocale:false, GET /en/about -> assert 404 or redirect to /about and GET /about -> 200.", "common_mistakes": "Expecting prefixDefaultLocale:true to auto-redirect `/` to /en/ without redirectToDefaultLocale:true; switching the prefix setting post-launch without adding old->new redirects.", "sources": ["https://docs.astro.build/en/guides/internationalization/"], "astro_only": true }, { "id": "urls-no-redirect-chains", "section": "urls", "title": "No redirect chains; every redirect resolves in one hop", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "No URL requires more than one redirect hop to reach its final destination; A -> B -> C chains are collapsed to A -> C.", "why": "Each hop adds latency (extra round-trip, hurting LCP/TTFB), dilutes link-equity transfer, and Googlebot stops after ~10 hops. Chains commonly arise when an old redirect's target is later moved again, or when HTTP->HTTPS and www->apex rules compound.", "fix": "When adding a redirect in astro.config redirects, _redirects, or vercel.json, point each source directly at the final URL and confirm the destination is not itself a redirect source. Neither platform flattens chains automatically.", "how_to_check": "For each redirect source: `curl -L --max-redirs 10 -w '%{num_redirects}' -o /dev/null https://example.com/old` -> assert num_redirects == 1 (a single 3xx then 200).", "common_mistakes": "Adding /old -> /interim when /interim already redirects to /final; HTTP->HTTPS plus www->apex compounding into two hops.", "platform_notes": "Cloudflare _redirects and Vercel vercel.json both process rules without collapsing chains.", "sources": ["https://www.rankability.com/ranking-factors/google/redirect-chains/", "https://vercel.com/docs/routing/redirects", "https://developers.cloudflare.com/pages/configuration/redirects/"], "fix_plain": "Point each redirect straight at the final URL, with the final protocol, host and slash form, and check that the target is not itself redirected. Host and CDN rules (http to https, www to the bare domain) often stack into two hops; one rule that sends each variant to the final URL fixes it. Some hosts always switch to https first; then the second hop must be the last." }, { "id": "urls-no-session-tokens", "section": "urls", "title": "Session tokens, user IDs, and auth tokens never appear in indexable URLs", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "No indexable URL contains session IDs (?PHPSESSID=, ?sid=), auth/preview tokens, or personal identifiers as query parameters.", "why": "Session-parameterized URLs create infinite crawl space, waste crawl budget, and leak security-sensitive identifiers into logs and referrer headers.", "fix": "Astro SSR pages should carry session state in cookies, not URL params. Verify no middleware injects session/preview parameters into page URLs, and keep CMS preview-token URLs out of production output.", "how_to_check": "Crawl the sitemap and internal links and assert no URL matches `sid=`, `session=`, `token=`, `auth=`, or `PHPSESSID=`.", "common_mistakes": "CMS preview tokens leaking into production URLs; OAuth callback URLs getting indexed.", "sources": ["https://devdreaming.com/blogs/seo-friendly-urls-developer-guide-2025"] }, { "id": "urls-old-urls-redirect-not-404", "section": "urls", "title": "Renamed or removed pages 301-redirect, not 404", "severity": "high", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "Any URL previously indexed or linked that has moved or been deleted 301-redirects to the most relevant current page rather than returning 404.", "why": "404s on previously indexed pages forfeit accumulated link equity and rankings. Google recommends keeping 301s in place for at least a year after a URL change.", "fix": "Maintain a redirect map (astro.config.mjs redirects with an adapter, public/_redirects on Cloudflare, or vercel.json on Vercel). Reconcile regularly against Google Search Console's Not Found (404) report. Remember static-without-adapter config redirects emit meta-refresh, not 301s.", "how_to_check": "Pull GSC Coverage > Not Found; for each 404 URL determine if it was previously in the sitemap or has inbound links, and flag any lacking a redirect. (Discovery of which old URLs mattered requires human/GSC judgment.)", "common_mistakes": "Relying on astro.config redirects in a static build without an adapter (meta-refresh, not 301); deleting content with no redirect plan.", "sources": ["https://victorious.com/blog/301-redirects/", "https://randomgeekery.org/post/2025/01/server-side-redirects-in-astro-ssg-mode/"] }, { "id": "urls-parameters-handled", "section": "urls", "title": "Tracking, filter, sort, and UI-state parameter URLs are not indexed as duplicates", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "Pages reachable via query parameters that duplicate content (?utm_*, ?gclid, ?fbclid, ?sort=, ?color=, ?print=true, ?modal=open, ?sessionid=) carry a canonical pointing to the param-clean base URL, and no parameterized URLs appear in the sitemap.", "why": "Parameter variants are treated as separate URLs; without a clean canonical, Googlebot crawls all variants, wastes crawl budget, splits ranking signals, and inflates indexed-page counts in Search Console.", "fix": "Build the canonical from `new URL(Astro.url.pathname, Astro.site).href`, which drops all query strings by design \u2014 never use Astro.url.href. Do not emit parameterized URLs in social/share <link>/<a> tags or in the sitemap. For pagination, give numbered pages their own real paths (/blog/2/) each self-canonicalizing (Google dropped rel=next/prev support in 2019).", "how_to_check": "GET a page with `?utm_source=test&sort=price` -> assert the canonical href has no `?`. Fetch the sitemap and assert no <loc> contains `utm_`, `gclid`, `fbclid`, `sid=`, or other params.", "common_mistakes": "Setting canonical from Astro.url.href (carries the incoming query string in SSR, e.g. when QA opens a UTM share link); sharing modal/print URLs via social meta tags.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/canonicalization", "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"], "fix_plain": "Keep a canonical tag on every page that points to the clean URL without tracking, sort or filter parameters. Do not put parameter URLs in the sitemap or in internal links." }, { "id": "urls-redirect-type-correct", "section": "urls", "title": "Redirect type matches intent: 301/308 for permanent, 302/307 for temporary", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Permanent URL changes return 301 (or 308 for non-GET); only genuinely temporary cases (A/B tests, maintenance, transient locale detection) return 302/307.", "why": "302/307 do not pass PageRank or update Googlebot's indexed URL, so a permanent move using 302 leaves the old URL indexed and equity untransferred. Both 301 and 308 are valid permanent redirects.", "fix": 'Cloudflare _redirects: append explicit `301`. Vercel vercel.json: `"permanent": true` produces 308 (NOT 301); use `"statusCode": 301` if you specifically need 301. Astro SSR redirects default GET redirects to 301.', "how_to_check": "For each redirect: assert status is in {301, 308} for permanent moves and only in {302, 307} for explicitly temporary ones.", "common_mistakes": "Using 302 for a permanent move; not realizing Vercel `permanent: true` = 308.", "platform_notes": "Vercel `permanent: true` = 308 (per current Vercel docs); both 301 and 308 pass link equity in Google.", "sources": ["https://www.hikeseo.co/learn/technical/301-vs-302-redirects", "https://vercel.com/docs/redirects/configuration-redirects"] }, { "id": "urls-sitemap-hreflang-consistent", "section": "urls", "title": "@astrojs/sitemap emits hreflang xhtml:link entries consistent with the HTML", "severity": "high", "stage": "build", "automatable": true, "check_type": "sitemap", "what": 'On multilingual sites the generated sitemap includes <xhtml:link rel="alternate" hreflang> entries grouping all language variants per page, and (if hreflang is also in HTML) the URLs and language codes in both implementations are identical.', "why": "The sitemap is an additional hreflang signal, important for large sites not fully crawled via internal links. Contradictory values between HTML and sitemap confuse Google's consolidation logic.", "fix": "Pass a matching i18n option to the sitemap integration: `sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en-US', fr: 'fr-FR' } } })`, with `locales` keys matching astro.config i18n.locales exactly. If also rendering hreflang in the layout, build both from getAbsoluteLocaleUrl on the same Astro.site base with the same locale codes.", "how_to_check": `GET /sitemap-0.xml; for a multilingual page assert child <xhtml:link rel="alternate" hreflang> elements cover all locales, then compare that set (URLs + lang codes) against the page's HTML hreflang set and assert equality.`, "common_mistakes": "Configuring Astro i18n but forgetting the i18n option inside the sitemap() call; mismatched locale key names; fr-CA in HTML vs fr in the sitemap.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://developers.google.com/search/docs/specialty/international/localized-versions"], "astro_only": true }, { "id": "urls-slug-hygiene", "section": "urls", "title": "URL slugs are lowercase, hyphen-separated, and free of special characters", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Path segments contain only [a-z0-9-/]: all lowercase, hyphens (not underscores) between words, no spaces, no special/non-ASCII characters, and no double slashes (//). Mixed-case URLs 301-redirect to their lowercase form.", "why": "Servers and Google treat /About and /about as different URLs (Vercel's CDN is explicitly case-sensitive), and Google reads underscores as part of a word but hyphens as word separators, affecting keyword tokenization. Special characters, %20-spaces, and // create unreliable, duplicate, or broken URLs.", "fix": "Name all files/folders in src/pages/ lowercase with hyphens. For CMS slugs normalize: `slug.toLowerCase().replace(/_/g,'-').replace(/[^a-z0-9-]/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')`; transliterate diacritics first (e.g. slugify). Build URLs with `new URL(path, Astro.site)` rather than string concatenation to avoid `https://example.com//slug`.", "how_to_check": "Crawl sitemap and build output and assert each path segment matches `^[a-z0-9-]+$` (no uppercase, underscore, space, special char, or //). Exclude Astro system paths such as `_astro/`, `_image`, `_actions/`. `find dist/ -name '*.html' | grep -E '[A-Z]'` should return nothing.", "common_mistakes": "snake_case or mixed-case slugs from a headless CMS used unnormalized; component-style filenames like BlogPost.astro producing /BlogPost; concatenating Astro.site (which ends in /) with a leading-slash path producing //.", "platform_notes": "Vercel CDN is case-sensitive (no auto-lowercasing) but auto-normalizes consecutive slashes with a 308; Cloudflare Pages does neither \u2014 so // risk is a real duplicate on Cloudflare and a redirect-overhead cost on Vercel.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/url-structure", "https://vercel.com/docs/redirects", "https://devdreaming.com/blogs/seo-friendly-urls-developer-guide-2025"] }, { "id": "urls-no-duplicate-url-versions", "section": "urls", "title": "Every other address of the site leads to one main URL (http, www, /index.html, parameters, slash form)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "The same page must not be reachable as an indexable copy under another address: the http:// version, the www or non-www twin, /index.html, a URL with a tracking parameter, or the other trailing-slash form. Each of these must redirect to the main URL with a 301/308, or (for parameters and /index.html) name the main URL in its canonical tag.", "why": "Each address that answers 200 with its own content is a second copy of the site. Search engines then split links and ranking signals between the copies and choose a version to show on their own. A canonical tag is a hint; a redirect is a rule. Chains of two or more redirects waste crawl requests and slow the first visit.", "fix": "Choose one main form: https, one host (www or not), one slash form. At the host or CDN, redirect every other host and protocol straight to it with a 301 or 308, in one hop. Keep a self-referencing canonical on every page so that /index.html and parameter URLs point to the clean URL.", "how_to_check": "Request each variant with redirects not followed and walk the chain: http://host/, https://other-host/, http://other-host/, /index.html, /?utm_source=test, and one inner page in the other trailing-slash form -> each must end on the main URL after one redirect, or answer 200 with a canonical that equals the main URL. A variant that answers 200 with no canonical, or with a canonical to itself, is a duplicate.", "common_mistakes": "http://www redirects to https://www and then to the apex (two hops); the www host serves the site with no redirect; both /page and /page/ answer 200; a platform default domain (*.vercel.app, *.pages.dev) serves a full copy.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", "https://developers.google.com/search/docs/crawling-indexing/301-redirects"], "fix_plain": "Choose one main form: https, one host (www or not), one slash form. At the host or CDN, redirect every other host and protocol straight to it with a 301 or 308, in one hop. Keep a self-referencing canonical on every page so that /index.html and parameter URLs point to the clean URL." }, { "id": "urls-internal-links-no-redirect", "section": "urls", "title": "Internal links point directly to final canonical URLs (no internal redirects)", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "Every internal <a href> resolves with a 200 directly, never through a 301/302 hop.", "why": "Linking through redirects wastes link equity, adds navigation latency, and signals a stale internal link graph to crawlers.", "fix": "After any slug rename, find-replace all internal hrefs in .astro and markdown/content files to the new URL. For i18n links use Astro's getRelativeLocaleUrl / getAbsoluteLocaleUrl rather than hardcoding paths.", "how_to_check": "Crawl internal links recursively from the homepage; issue a HEAD request for each href and assert status 200 (not 3xx). Report every internal link that redirects.", "common_mistakes": "Renaming a slug in getStaticPaths without updating the links that point to it.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"] }, { "id": "urls-content-language-header-ssr", "section": "urls", "title": "Localized SSR pages set a Content-Language response header", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "For SSR (output: 'server') Astro sites, localized pages return a Content-Language HTTP header matching the page locale (e.g. Content-Language: fr).", "why": "A very weak signal with no evidence of direct ranking impact; useful for proxy/CDN caching decisions and HTTP client clarity. Far less important than hreflang and not achievable for static output.", "fix": "In Astro SSR middleware or a route handler: `return new Response(html, { headers: { 'Content-Language': Astro.currentLocale ?? 'en' } })`. Only applies with a server adapter.", "how_to_check": "For SSR deployments only: GET /fr/about -> assert response header `Content-Language: fr`.", "common_mistakes": "Treating this as a meaningful ranking factor; attempting it on a static build where it does not apply.", "platform_notes": "Set in middleware/Edge function on both Cloudflare Pages SSR and Vercel SSR adapters.", "sources": ["https://docs.astro.build/en/guides/internationalization/"] }, { "id": "urls-descriptive-readable-slugs", "section": "urls", "title": "URLs are short, descriptive, keyword-relevant, and shallow", "severity": "low", "stage": "build", "automatable": false, "check_type": "manual", "what": "Slugs describe the content in human-readable, keyword-relevant terms (no bare DB IDs or UUIDs), stay roughly under 75 characters (under 100 for SERP display), and sit no more than ~4 path segments deep from root.", "why": "Descriptive, concise URLs improve click-through and shareability and are a minor relevance signal; deep URLs reduce crawl discovery and priority. URL length itself is not a confirmed ranking factor (per John Mueller) \u2014 long URLs are just truncated in SERPs.", "fix": "In content collections, define an intentional `slug` field (not the auto-incremented ID) and keep it to the 3-5 most meaningful words. Avoid nesting categories beyond 3-4 levels (prefer /blog/category/slug over /blog/year/month/day/slug).", "how_to_check": "Crawl the sitemap: programmatically flag URLs over 75/100 chars, URLs with more than 4 path segments, and `?id=\\d+` or UUID-only segments; then human-review a sample of 10-20 (title, slug) pairs for keyword relevance.", "common_mistakes": "Using numeric CMS IDs as the route param; mirroring the full verbose title (with stop words) as the slug; deep date-based blog nesting.", "sources": ["https://www.octaria.com/blog/seo-friendly-url-structure-best-practices-2025", "https://www.collaborada.com/blog/does-url-length-affect-seo-google-says-no"] }, { "id": "accessibility-html-lang-valid", "section": "accessibility", "title": "Set a valid lang attribute on the root html element", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": `The root <html> element must carry a valid BCP 47 language tag (e.g. lang="en" or lang="en-US"), matching the page's actual content language.`, "why": "Missing or wrong lang is a WCAG 3.1.1 (Level A) failure flagged as critical by axe and Lighthouse (html-has-lang, valid-lang). Screen readers pick their pronunciation engine from lang, and search engines use it for geo/language targeting.", "fix": `Set lang on <html> in your base layout: <html lang="en">. For multilingual sites, inject the locale with a fallback because Astro.currentLocale can return undefined on SSG index routes (issue #14228): <html lang={Astro.currentLocale ?? 'en'}>. Build the site and check the emitted HTML, not just the dev server.`, "how_to_check": `GET each page's HTML, parse <html lang="...">, assert the attribute exists and matches /^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/. axe-core rules html-has-lang and valid-lang automate this. Spot-check multiple locale routes in the built output.`, "common_mistakes": 'Empty lang="", a non-BCP-47 value, hard-coding "en" on non-English pages, or relying on Astro.currentLocale with no fallback on SSG index routes.', "sources": ["https://dequeuniversity.com/rules/axe/4.7/html-has-lang", "https://docs.astro.build/en/guides/internationalization/", "https://github.com/withastro/astro/issues/14228"] }, { "id": "accessibility-image-alt-text", "section": "accessibility", "title": "Every image has alt text (descriptive for content, empty for decorative)", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_attribute", "what": 'Every <img> must have an alt attribute. Content images need concise, descriptive text (roughly 5-125 chars) describing what the image shows in context. Purely decorative images must use alt="" (explicit empty string, never a missing attribute or a space).', "why": "WCAG 1.1.1 Non-text Content (Level A); Lighthouse image-alt is weight 10. Google uses alt text as a primary image-understanding signal for Google Images. WebAIM consistently finds missing alt as the most common failure.", "fix": `Astro's <Image /> and <Picture /> from astro:assets require alt at build time (ImageMissingAlt error if omitted). Content: <Image src={hero} alt="Aerial view of downtown Reykjavik at dusk" />. Decorative: <Image src={divider} alt="" />. Raw <img> in .astro/.mdx is NOT enforced, so add alt manually. For CSS background-image, put aria-label on the wrapping element if it conveys meaning.`, "how_to_check": "Parse rendered HTML; assert every <img> has an alt attribute present (document.querySelectorAll('img:not([alt])').length === 0). For non-decorative images, assert alt is non-empty and reasonable length. Run axe-core / Lighthouse image-alt (no violations); manually review that alt is meaningful, not the filename or keyword-stuffed.", "common_mistakes": 'alt="image"/alt="photo"/filename; keyword-stuffing; alt=" " (space) for decorative; omitting alt on raw <img> assuming Astro enforces it; marking informational images as decorative to skip writing alt.', "sources": ["https://docs.astro.build/en/reference/errors/image-missing-alt/", "https://developers.google.com/search/docs/appearance/google-images", "https://docs.astro.build/en/guides/images/"], "fix_plain": 'Give every <img> an alt attribute: a short description for content images, and alt="" for decorative ones.' }, { "id": "accessibility-skip-to-content-link", "section": "accessibility", "title": "Provide a skip-to-content link as the first focusable element", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": `A visually hidden 'Skip to main content' link must be the very first focusable element in <body>, become visible on focus, and target a <main> that carries id and tabindex="-1".`, "why": "WCAG 2.4.1 Bypass Blocks (Level A). Without it, keyboard and switch-access users must tab through the full header and nav on every page.", "fix": 'Immediately after <body> in the base layout: <a href="#main-content" class="skip-link">Skip to main content</a>, and <main id="main-content" tabindex="-1">. CSS: .skip-link{position:absolute;left:-9999px} .skip-link:focus{left:0}. Do not hide it with display:none (that makes it unfocusable).', "how_to_check": "Parse HTML and assert the first focusable element is an <a> whose href starts with '#' and whose text contains 'skip', and that the target id exists. Full verification needs a Playwright/Puppeteer Tab-press to confirm it becomes visible and that focus lands on <main>.", "common_mistakes": "Target has no tabindex so focus does not land on it; link hidden with display:none; an injected script (cookie banner, Zaraz, analytics) inserts a focusable element before the skip link.", "platform_notes": "On Cloudflare Pages (Zaraz) or Vercel Analytics, verify injected scripts do not place a focusable element before the skip link.", "sources": ["https://www.w3.org/WAI/test-evaluate/easy-checks/skip-link/", "https://www.accessibilitychecker.org/wcag-guides/ensure-all-skip-links-have-a-focusable-target/"], "fix_plain": 'Make the first focusable element of every page a link to the main content: `<a href="#main" class="skip-link">Skip to content</a>`, and give `<main>` the id `main`. Keep it off-screen until it has focus (`.skip-link{position:absolute;left:-9999px}` `.skip-link:focus{left:1rem}`). Do not use display:none: a hidden link cannot get focus.' }, { "id": "accessibility-viewport-allows-zoom", "section": "accessibility", "title": "Viewport meta tag must not disable user zoom", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": 'The <meta name="viewport"> tag must set width=device-width, initial-scale=1 and must NOT include user-scalable=no or a maximum-scale below 2.', "why": "Disabling zoom is a WCAG 1.4.4 Resize Text (Level AA) failure that locks out low-vision users who rely on browser zoom. Lighthouse weights the meta-viewport audit heavily (weight 10).", "fix": 'In the base layout <head> use exactly: <meta name="viewport" content="width=device-width, initial-scale=1" />. This is the Astro starter default; do not add user-scalable=no or maximum-scale=1, and check that no UI framework component injects them.', "how_to_check": 'GET the page HTML, extract the content of <meta name="viewport">, assert it does not contain user-scalable=no or maximum-scale < 2. Lighthouse meta-viewport audit automates this.', "common_mistakes": "Pasting outdated boilerplate with user-scalable=no, or a component library that injects a zoom-locking viewport tag.", "sources": ["https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/", "https://developer.chrome.com/docs/lighthouse/accessibility/scoring"] }, { "id": "accessibility-aria-valid-and-minimal", "section": "accessibility", "title": "Use valid, role-appropriate ARIA only when native HTML is insufficient", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_attribute", "what": "ARIA attributes must be spelled correctly, have valid values, match the element's role, and never duplicate semantics that native HTML already provides. First rule of ARIA: prefer a native element over an ARIA role.", "why": "Invalid ARIA is worse than none and misleads assistive tech. Lighthouse flags several high-weight ARIA checks (aria-allowed-attr, aria-required-attr, aria-roles, aria-valid-attr, aria-valid-attr-value); WCAG 4.1.2 (Level A) requires correct name/role/value.", "fix": 'Prefer <button> over <div role="button">, <nav> over <div role="navigation">, <details>/<summary> for disclosures. When using component libraries (Radix, Headless UI) in islands, verify the rendered HTML produces correct ARIA. Avoid pasting unvetted ARIA snippets.', "how_to_check": "Run axe-core against the live page: aria-allowed-attr, aria-required-attr, aria-required-children, aria-required-parent, aria-roles, aria-valid-attr, aria-valid-attr-value, aria-hidden-body. Lighthouse maps to these. Manually review custom widgets (accordions, tabs, modals, carousels) in axe DevTools 'Needs Review'.", "common_mistakes": 'aria-hidden="true" on <body>; role="button" on a <div> without tabindex and key handlers; aria-labelledby pointing to a missing id; aria-expanded on a static element.', "sources": ["https://developer.chrome.com/docs/lighthouse/accessibility/scoring", "https://cerovac.com/a11y/2024/03/common-aria-problems-found-in-accessibility-audits/", "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/"] }, { "id": "accessibility-buttons-links-accessible-names", "section": "accessibility", "title": "Buttons and links have descriptive accessible names", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": "Every <button>/<input type=button|submit|reset> must have a discernible name (visible text, aria-label, or aria-labelledby); icon-only buttons use aria-label. Link text (or aria-label) must describe the destination in isolation; generic 'click here', 'read more', 'learn more', 'here' fail WCAG 2.4.4.", "why": "WCAG 4.1.2 (buttons) and 2.4.4 Link Purpose (links), both Level A; Lighthouse button-name is weight 10. Screen reader users scan link/button lists out of context, so generic names are useless; descriptive link text also strengthens anchor-text SEO.", "fix": 'Icon button: <button aria-label="Open navigation menu"><svg aria-hidden="true">...</svg></button>. For \'read more\' cards, add hidden context: Read more <span class="sr-only">about {post.title}</span>, or aria-label={`Read more about ${post.title}`}. Add a .sr-only utility in global CSS.', "how_to_check": "Parse HTML; for each button assert non-empty text OR aria-label OR aria-labelledby. For links, flag text matching a blocklist ['click here','read more','learn more','more','here','this','link'] (case-insensitive) and flag empty links. Lighthouse/axe button-name and link-name automate the core checks.", "common_mistakes": `Font icon <i class="icon-close"> with no aria-label; button text just '>' or 'X'; using title instead of aria-label; every blog card ending in a bare 'Read more'; pagination links labelled only '<' and '>'.`, "sources": ["https://developer.chrome.com/docs/lighthouse/accessibility/scoring", "https://www.section508.gov/blog/accessibility-bytes/descriptive-links-and-hypertext/"] }, { "id": "accessibility-color-contrast", "section": "accessibility", "title": "Meet WCAG AA contrast for text (4.5:1) and UI components (3:1)", "severity": "high", "stage": "pre-launch", "automatable": false, "check_type": "lighthouse", "what": "Normal text needs at least 4.5:1 contrast against its background (3:1 for large text >=24px/19px-bold) per WCAG 1.4.3. Non-text UI parts (input borders, custom checkboxes, icon-only buttons, focus rings) need at least 3:1 against adjacent colors per WCAG 1.4.11. Both are Level AA.", "why": "Low contrast makes content unreadable for low-vision users and in bright light, and is a basis for ADA/EAA claims. Lighthouse/axe color-contrast catch only ~30% of cases; non-text contrast (1.4.11) is only partially automatable, so manual review is required.", "fix": "Enforce contrast in Tailwind tokens / CSS design tokens; avoid light-grey text on white and thin light-grey (#ccc) input borders. Verify in both light and dark themes and for hover/focus/active states. Test scoped-style output in the rendered page since scoping does not change ratios.", "how_to_check": "Run Lighthouse/axe color-contrast against the live URL for text. For UI components, inspect computed border/background/icon colors in DevTools and run them through the WebAIM Contrast Checker. Manually check gradient/image backgrounds and dynamic color combinations.", "common_mistakes": "Light-grey text on white; text over hero images that passes only in dark areas; untested hover/focus states; custom inputs with thin light-grey borders (e.g. ~1.6:1); low-contrast SVG icons next to white.", "sources": ["https://webaim.org/articles/contrast/", "https://dequeuniversity.com/rules/axe/4.8/color-contrast", "https://www.makethingsaccessible.com/guides/contrast-requirements-for-wcag-2-2-level-aa/"] }, { "id": "accessibility-form-inputs-labeled", "section": "accessibility", "title": "All form controls have programmatically associated labels", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": 'Every <input> (except hidden), <select>, and <textarea> must have an accessible name via an explicit <label for="id">, aria-label, or aria-labelledby referencing visible text. Placeholder alone is never a label.', "why": "WCAG 1.3.1 and 4.1.2 (both Level A); Lighthouse label is weight 10. Unlabeled inputs leave screen-reader users unsure what to enter, and placeholders vanish on input, hurting cognitive-disability users.", "fix": 'Use <label for="email">Email address</label><input id="email" type="email" />. For label-less search: <input type="search" aria-label="Search the site" />. For errors: <input aria-describedby="email-error" aria-invalid="true" />. Never rely on placeholder alone.', "how_to_check": "Parse HTML; for each non-hidden input/select/textarea assert one of: aria-label, aria-labelledby pointing to an existing id, or a <label for> matching the control's id. Lighthouse label and axe label automate this.", "common_mistakes": "Placeholder as the only label; aria-label text that omits the visible label (violates WCAG 2.5.3); input missing an id when using <label for>; nav search box with no accessible name.", "sources": ["https://cerovac.com/a11y/2024/03/common-aria-problems-found-in-accessibility-audits/", "https://developer.chrome.com/docs/lighthouse/accessibility/scoring"] }, { "id": "accessibility-heading-structure", "section": "accessibility", "title": "Exactly one H1 per page with sequential, non-skipping headings", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": "Each page has exactly one <h1> describing the main topic (closely matching the <title>), and subsequent heading levels descend without skipping ranks (H1 then H2, never H1 then H3). Headings reflect content hierarchy, not visual styling.", "why": "Screen reader users navigate by heading; duplicate/absent H1 and skipped levels break the document outline (WCAG 2.4.6, Level AA; Lighthouse heading-order). A single descriptive H1 is also a clear content signal.", "fix": "Put the H1 in the page-level template, not the layout: <h1>{title}</h1>. Map content-collection `title` to the H1. In MDX/Markdown, do not also emit an H1 in the prose body (avoid leading #). Use CSS classes for visual size; use heading tags only for semantic rank.", "how_to_check": "Parse HTML; assert exactly one <h1>; extract all headings in DOM order and assert no rank jump greater than 1. Optionally diff H1 text vs <title>. axe-core heading-order automates the sequence check.", "common_mistakes": "Layout adds a site-name H1 while the template also has an article H1; MDX uses # producing a second H1; jumping to H4 for accordion/FAQ headers because they 'look right'.", "sources": ["https://www.w3.org/WAI/tutorials/page-structure/headings/", "https://developer.chrome.com/docs/lighthouse/accessibility/scoring"], "fix_plain": "Use exactly one <h1> per page for the main heading, then <h2> and <h3> in order." }, { "id": "accessibility-keyboard-operable", "section": "accessibility", "title": "All functionality is keyboard-operable with no keyboard traps", "severity": "high", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "Every interactive element must be reachable and operable with the keyboard alone, in a logical tab order following visual reading order, with no permanent focus trap (WCAG 2.1.2 No Keyboard Trap, Level A). Modals/menus must close with Escape and return focus to their trigger.", "why": "Keyboard access is required for motor-disability and screen-reader users. Traps prevent leaving modals, date pickers, or menus with Tab/Shift+Tab/Escape/Arrows. axe-core cannot detect keyboard traps algorithmically, so manual testing is mandatory.", "fix": "For React/Preact/Svelte islands (modals, dropdowns, drawers), return focus to the trigger on close and support Escape. Avoid positive tabindex values that disrupt natural order. With Astro's ClientRouter, view transitions restore focus on navigation, but verify any custom transitions do too.", "how_to_check": "Manually navigate the whole page using only Tab, Shift+Tab, Enter, Space, Escape, and Arrows; confirm nothing traps focus and every modal/dropdown closes with Escape and restores focus. Playwright can partially assert no permanent trap and Escape behavior.", "common_mistakes": "Cookie dialogs that trap focus; dropdowns that respond only to mouse; carousels without arrow-key support; custom view transitions that fail to restore focus.", "sources": ["https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html", "https://docs.astro.build/en/guides/view-transitions/"] }, { "id": "accessibility-legible-font-size", "section": "accessibility", "title": "Legible body text and 16px form inputs to avoid iOS zoom", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "lighthouse", "what": "Body copy should be at least 16px on mobile and text inputs must be at least 16px to prevent iOS Safari auto-zoom. Secondary text should not drop below 12px (Lighthouse legible-font-sizes flags pages where 40%+ of text is under 12px).", "why": "iOS Safari auto-zooms when a focused input has font-size < 16px, breaking layout. Lighthouse 'legible font sizes' (SEO category) checks the 12px/60% coverage threshold. (Do not use GSC's old 'text too small' report; Google removed it in Dec 2023.)", "fix": "Set base size in global CSS: html{font-size:16px} or Tailwind text-base as the body default; input{font-size:1rem} (never below 16px). Prefer rem/em units for scaling.", "how_to_check": "Playwright at 390px: read getComputedStyle(el).fontSize per text element and assert >=12px overall and >=16px for <p> body text and <input>. Lighthouse 'legible font sizes' (SEO) automates the 12px/60% coverage check.", "common_mistakes": "px sizes that look fine on desktop but render tiny on mobile; a component library default input font-size of 14px triggering iOS auto-zoom.", "sources": ["https://developer.chrome.com/docs/lighthouse/seo/font-size", "https://searchengineland.com/google-officially-drops-mobile-usability-report-mobile-friendly-test-tool-and-mobile-friendly-test-api-435377"] }, { "id": "accessibility-mobile-responsive-no-overflow", "section": "accessibility", "title": "Layout is responsive with no horizontal scroll on mobile", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "lighthouse", "what": "Page content must fit the viewport at common mobile widths (360, 390, 414px) with no horizontal scrolling and no element overflowing wider than the viewport.", "why": "Google uses mobile-first indexing, so the mobile rendering is what gets crawled and indexed. Horizontal overflow is poor UX and a negative page-experience signal; mobile-friendliness remains a ranking factor even after GSC retired the Mobile Usability report.", "fix": "Use Tailwind responsive prefixes (sm:/md:/lg:) and avoid fixed pixel widths on containers. In global CSS add box-sizing:border-box on *, *::before, *::after and img,video{max-width:100%}. Test with astro dev plus Chrome DevTools device simulator.", "how_to_check": "Playwright at 390x844: assert document.documentElement.scrollWidth <= clientWidth (no horizontal overflow), repeat at 360px. Run Lighthouse mobile audit and check 'content properly sized for viewport'.", "common_mistakes": "Fixed-width tables, long unbroken URLs/code blocks, fixed-width third-party embeds, absolute-positioned elements running off-canvas.", "platform_notes": "Neither platform transforms HTML, but confirm Cloudflare Rocket Loader / Auto Minify do not break responsive CSS.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing"] }, { "id": "accessibility-no-intrusive-interstitials", "section": "accessibility", "title": "No intrusive interstitials blocking content on mobile load", "severity": "high", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "On mobile, pages must not show full-screen popups, newsletter modals, or app-install prompts that cover the main content immediately on load. Legally required dialogs (cookie consent, age gates) and small persistent banners are exempt; Google advises overlays cover no more than 15-25% of the mobile viewport.", "why": "Google's intrusive-interstitial policy (since Jan 2017) penalizes overlays that block content access (the violatesMobileInterstitialPolicy signal feeds page experience ranking), and analyses of the Dec 2025 / Feb 2026 Core Updates point to increased weight on page-experience signals.", "fix": "Make any Astro modal/overlay delayed (not on first arrival from search), dismissible, and never full-screen on mobile. Configure cookie consent as a banner, not a blocking overlay. Never gate newsletter signups behind a full-page interstitial.", "how_to_check": "Playwright cold visit (no cookies) at mobile viewport, wait ~3s, flag any fixed/absolute element with z-index>100 covering >25% of the viewport; back up with a screenshot. Human judgment needed for edge cases (no fully reliable automated check exists).", "common_mistakes": "Newsletter modal firing after ~0.5s; full-screen cookie banner on mobile; service-worker app-install prompt on first visit.", "platform_notes": "Cloudflare Zaraz can inject scripts that fire popups; Vercel Edge Middleware can set a cookie to suppress first-visit modals. Neither platform blocks intrusive overlays automatically.", "sources": ["https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials", "https://www.tba-berlin.de/en/seo-topics/intrusive-overlays-and-google-rankings/"] }, { "id": "accessibility-page-title-unique", "section": "accessibility", "title": "Every page has a unique, descriptive title element", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_head", "what": "Each page must have a non-empty, unique <title> in <head> that describes the page (WCAG 2.4.2 Page Titled, Level A). Convention: 'Page Topic | Site Name'. Titles must not be identical across pages or left as the starter default.", "why": "Screen readers announce the title first on load; duplicate or missing titles disorient AT users. The title is also Google's primary SERP link-text signal. Lighthouse document-title flags missing titles.", "fix": "Use a Layout that accepts a title prop: <title>{title} | My Site</title>. Map content-collection frontmatter `title` to the prop and ensure each template passes a unique value. An astro-seo or custom <SEO> component helps keep head meta consistent.", "how_to_check": "Parse <title>; assert non-empty and not a placeholder ('Astro', 'My Site'). For a full crawl, fetch all titles and assert uniqueness across pages. Lighthouse document-title automates the single-page check.", "common_mistakes": "Same title on every page; leftover Astro starter 'Astro' title; title containing only the site name with no page-specific text.", "sources": ["https://developer.chrome.com/docs/lighthouse/accessibility/scoring", "https://www.w3.org/WAI/tutorials/page-structure/headings/"] }, { "id": "accessibility-semantic-landmarks", "section": "accessibility", "title": "Use semantic landmarks with one main and uniquely labelled navs", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": "Each page uses semantic landmark elements: a <header>, <nav>, exactly one <main>, and a <footer>. When more than one <nav> exists (main, breadcrumb, footer), each must carry a unique, non-empty aria-label.", "why": "Landmarks let screen reader users jump between regions and expose correct ARIA roles automatically. Multiple unlabelled navs collapse into indistinguishable 'navigation' entries (axe region, landmark-one-main, landmark-unique). Good structure is a quality signal.", "fix": 'Base layout: <header>...</header><main><slot /></main><footer>...</footer>. Label multiple navs: <nav aria-label="Main">, <nav aria-label="Breadcrumb">, <nav aria-label="Footer">. Do not add redundant role="banner"/role="main" on semantic elements; their implicit roles suffice.', "how_to_check": "Parse HTML; assert presence of header/nav/main/footer (or equivalent roles), exactly one <main>, and that every <nav> beyond the first has a unique aria-label. axe-core landmark-one-main, region, and landmark-unique partially cover this; confirm with a screen reader landmark list.", "common_mistakes": `<div class="header"> instead of <header>; no <main>; multiple unlabelled <nav>; mobile hamburger nav duplicating the desktop nav's label; <main> nested inside <header>.`, "sources": ["https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/", "https://a11y-guidelines.orange.com/en/articles/landmarks/"], "fix_plain": "Wrap each part of the page in its HTML element: `<header>`, a `<nav>` for each menu (with `aria-label` when there is more than one), one `<main>`, and `<footer>`. A menu built from `<div>` elements is not a landmark, so screen-reader users cannot jump to it." }, { "id": "accessibility-tap-target-size", "section": "accessibility", "title": "Tap targets are large enough and adequately spaced", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "lighthouse", "what": "Tappable elements must be at least 24x24 CSS px (WCAG 2.5.8 Target Size (Minimum), Level AA, WCAG 2.2) with at least 24px clearance from adjacent targets. Best practice and Lighthouse's threshold is larger: 44x44 (Apple HIG) / 48x48 with ~48px spacing (Lighthouse SEO tap-targets audit).", "why": "Small targets cause mis-taps for motor-impaired and mobile users. WCAG 2.5.8 is Level AA; Lighthouse tap-targets (in the SEO category) flags elements below 48x48px with insufficient spacing.", "fix": "Give <a>/<button> enough padding to hit the target size. Tailwind: p-3 (a 0px element becomes ~24px) or, for icon buttons, p-2 min-h-[44px] min-w-[44px]. Never rely on the icon's visual size for the tap area.", "how_to_check": "Run Lighthouse with --form-factor=mobile and read the SEO tap-targets audit (flags <48x48px with <48px spacing). For the WCAG 2.5.8 minimum, use Puppeteer to read each interactive element's bounding rect and assert width>=24 and height>=24.", "common_mistakes": "16x16px social icon links; inline links in dense nav; tiny modal close (X) buttons; footer links with zero padding.", "sources": ["https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", "https://developer.chrome.com/docs/lighthouse/seo/tap-targets"] }, { "id": "accessibility-visible-focus-indicators", "section": "accessibility", "title": "All interactive elements have visible keyboard focus indicators", "severity": "high", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "Every focusable element must show a clearly visible focus indicator on keyboard focus. Never apply outline:none/outline:0 without a replacement. WCAG 2.4.7 Focus Visible (AA) requires a visible indicator; WCAG 2.4.13 Focus Appearance (AA, new in 2.2) adds minimum area and 3:1 contrast for the indicator.", "why": "WebAIM finds ~78% of sites have focus-indicator issues. Without visible focus, keyboard-only users cannot tell where they are. :focus-visible shows rings for keyboard nav while suppressing them for mouse clicks.", "fix": "Remove any global *:focus{outline:none} reset. Add :focus-visible styles, e.g. .interactive:focus-visible{outline:3px solid #005fcc;outline-offset:2px} or Tailwind focus-visible:ring-2 focus-visible:ring-blue-600. Confirm no CSS framework strips outlines globally.", "how_to_check": "Manually Tab through the live page in Chrome and Firefox (and dark mode), confirming each element shows a clear ring. Partially automatable: grep CSS for outline:0/outline:none not paired with a :focus-visible replacement; Playwright can focus each element and screenshot to assert a non-default appearance.", "common_mistakes": "Global *:focus{outline:none} with no :focus-visible replacement; focus ring color below 3:1 contrast; styles applied only with :focus (not :focus-visible) so mouse users also see rings.", "sources": ["https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html", "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible"] }, { "id": "accessibility-data-tables-headers", "section": "accessibility", "title": "Data tables use th headers with scope; no layout tables", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": 'Any <table> of tabular data must use <th> elements with scope="col"/scope="row" (or be inside <thead>); complex multi-level headers need id/headers. Tables must not be used for layout.', "why": "Screen readers use headers to give each cell context; without them a table is an unnavigable stream of values (WCAG 1.3.1, Level A). Lighthouse td-has-header is weight 10.", "fix": 'Author tables with <thead><tr><th scope="col">Name</th></tr></thead>. Avoid CMS-generated tables that omit thead. Markdown via remark-gfm correctly emits <thead> and <th>. Use CSS Grid/Flexbox for layout, never tables.', "how_to_check": 'Parse HTML; for each <table> assert at least one <th>, and that column <th> use scope="col" or sit inside <thead>. Lighthouse td-has-header and axe td-headers-attr automate this; confirm cell announcements with a screen reader.', "common_mistakes": "CMS/markdown tables with all <td> and no <th>; tables used for page layout; missing scope on row-header cells.", "sources": ["https://developer.chrome.com/docs/lighthouse/accessibility/scoring", "https://www.w3.org/WAI/tutorials/tables/"] }, { "id": "accessibility-reduced-motion", "section": "accessibility", "title": "Respect prefers-reduced-motion for animations", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "Non-essential animations and transitions must be reduced or disabled when the OS 'Reduce Motion' preference is set via prefers-reduced-motion. (WCAG 2.3.3 is Level AAA, but honoring this preference is a widely expected baseline.)", "why": "Animations can trigger nausea, vertigo, or seizures for users with vestibular disorders. The media query is supported in all modern browsers and is often contractually required in government/healthcare contexts.", "fix": "Global CSS: @media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}. Astro's ClientRouter already disables view-transition animations under reduced motion automatically (no config needed). Gate scroll-driven animations with @media (prefers-reduced-motion: no-preference).", "how_to_check": "Static scan of built CSS: assert @keyframes/transition declarations are inside @media (prefers-reduced-motion: no-preference) or paired with a reduce override. Playwright: emulate prefers-reduced-motion and confirm animations are paused/absent. Or DevTools Rendering > Emulate prefers-reduced-motion: reduce.", "common_mistakes": "Adding an Animate-On-Scroll library with no reduced-motion override; autoplaying hero video not paused under reduced motion; assuming you must hand-write CSS to stop Astro view-transition animations (the ClientRouter already handles them).", "sources": ["https://web.dev/learn/accessibility/motion", "https://docs.astro.build/en/guides/view-transitions/", "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html"] }, { "id": "accessibility-svg-accessible", "section": "accessibility", "title": "Name content SVGs and hide decorative SVGs", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": 'Content-bearing inline SVGs need an accessible name via aria-label or a <title> child referenced by aria-labelledby. Decorative SVGs must have aria-hidden="true" and focusable="false" so AT ignores them.', "why": "Inline SVGs are common for icons and illustrations; without names, screen readers announce raw path data or nothing. WCAG 1.1.1 applies to SVGs like <img>.", "fix": 'Decorative: <svg aria-hidden="true" focusable="false"><use href="#icon-menu" /></svg>. Content: <svg aria-labelledby="chart-title"><title id="chart-title">Monthly visitor growth, Jan-Jun 2026</title>...</svg>. The astro-icon package applies aria-hidden automatically.', "how_to_check": 'Parse HTML; for each <svg>, pass if aria-hidden="true"; otherwise assert aria-label OR aria-labelledby pointing to a <title> with text. axe-core svg-img-alt partially covers this; confirm with a screen reader.', "common_mistakes": 'Logo SVG with no name; icon SVG inside an aria-labelled button but not itself aria-hidden (double announcement); omitting focusable="false" so some browsers make the SVG focusable.', "sources": ["https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label", "https://shinagawa-web.com/en/blogs/accessibility-support"] }, { "id": "accessibility-video-captions", "section": "accessibility", "title": "Prerecorded videos have synchronized captions", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "html_element", "what": 'All prerecorded video with audio must have synchronized captions (WCAG 1.2.2, Level A). Native <video> needs a <track kind="captions"> (or subtitles); unreviewed auto-generated captions are generally insufficient.', "why": "Deaf and hard-of-hearing users need captions to access video. Lighthouse video-caption (weight 10) flags <video> without a caption/subtitle track.", "fix": 'Native: <video><source src="..." /><track kind="captions" src="/captions-en.vtt" srclang="en" label="English" default /></video>. YouTube embeds: add cc_load_policy=1 to the iframe URL; Vimeo: enable captions in settings.', "how_to_check": 'Parse HTML; assert each <video> has a child <track kind="captions|subtitles">. Lighthouse video-caption automates the native check. YouTube/Vimeo iframes need manual review (play and confirm captions, checking accuracy on domain terms).', "common_mistakes": "Providing only a transcript but no synchronized captions; no default track; shipping uncorrected auto-captions.", "sources": ["https://developer.chrome.com/docs/lighthouse/accessibility/scoring", "https://www.w3.org/TR/WCAG21/#captions-prerecorded"] }, { "id": "platform-adapter-correct-selection", "section": "platform", "title": "Install the correct Astro adapter (or none) for the deployment target", "severity": "critical", "stage": "build", "automatable": true, "check_type": "manual", "what": "Use @astrojs/cloudflare for Cloudflare Pages/Workers SSR and @astrojs/vercel for Vercel SSR. A fully static site (output:'static') needs no adapter on either platform; adding one unnecessarily wraps every page in a Worker/serverless function, adding latency and cost.", "why": "A wrong or spurious adapter causes mis-routed requests, broken SSR, failed deployments, and slower/more expensive static delivery. Matching the adapter to the target is the foundation everything else depends on.", "fix": "Static: keep output:'static' (default) and remove any adapter. Cloudflare SSR: `npx astro add cloudflare`, set output:'server', adapter: cloudflare(). Vercel SSR: `npx astro add vercel`, adapter: vercel() (single top-level import; the /serverless and /edge sub-paths were removed in @astrojs/vercel v8+).", "how_to_check": "Inspect astro.config.mjs: if output:'static', assert no adapter; if output:'server', assert exactly one adapter matching the platform. In build output assert dist/_worker.js exists for Cloudflare SSR or .vercel/output/ exists for Vercel SSR. Live: confirm cf-ray (Cloudflare) or x-vercel-id (Vercel) response header.", "common_mistakes": "Using @astrojs/cloudflare on a Vercel project (or vice versa); adding an adapter to a purely static site; forgetting to swap adapter when migrating platforms; using the removed @astrojs/vercel/serverless sub-path import.", "platform_notes": "Cloudflare: an adapter is only needed for SSR or for bindings (KV, D1, R2); static sites deploy as direct uploads. Vercel: @astrojs/vercel is the single standard import for all modes.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/cloudflare/", "https://docs.astro.build/en/guides/integrations-guide/vercel/", "https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/"], "astro_only": true }, { "id": "platform-cloudflare-ssl-mode-full-strict", "section": "platform", "title": "Cloudflare: set SSL/TLS encryption mode to Full (Strict), never Flexible", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "The Cloudflare zone SSL/TLS encryption mode must be Full (Strict) (or at minimum Full). Flexible mode combined with 'Always Use HTTPS' produces an infinite redirect loop (ERR_TOO_MANY_REDIRECTS) because Cloudflare Pages always redirects HTTP to HTTPS at the origin.", "why": "Flexible mode encrypts only browser-to-Cloudflare, leaving Cloudflare-to-origin on HTTP; with Pages this causes redirect loops that take the whole site offline, and Full (Strict) additionally validates the origin certificate.", "fix": "Cloudflare dashboard > SSL/TLS > Overview: set Full (Strict). Pages projects use Full (Strict) for the pages.dev origin by default; ensure the zone-level setting matches. Not an Astro config concern.", "how_to_check": "`curl -sIL https://www.example.com` should produce only 1-2 HTTP status lines (no redirect loop); 3+ indicates a loop. Verify dashboard SSL/TLS > Overview shows Full or Full (Strict).", "common_mistakes": "Leaving Flexible mode from a prior host after migrating to Pages; enabling 'Always Use HTTPS' while still on Flexible.", "platform_notes": "Cloudflare-specific. Vercel has no SSL-mode concept (always full mutual TLS).", "sources": ["https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/", "https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/", "https://developers.cloudflare.com/pages/configuration/custom-domains/"] }, { "id": "platform-custom-domain-configured", "section": "platform", "title": "Attach the production custom domain and match it to astro.config site", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "The site must be reachable at the production custom domain (e.g., www.example.com), not only the platform default (*.pages.dev / *.vercel.app), with DNS pointing to the platform and `site` in astro.config.mjs matching the attached hostname.", "why": "Without a custom domain, all SEO signals (backlinks, GSC property, canonical URLs, sitemap absolute URLs) accumulate on the wrong hostname.", "fix": "Configure in the Cloudflare Pages dashboard (Settings > Custom domains) or Vercel dashboard (Project Settings > Domains). Set site:'https://www.example.com' in astro.config.mjs to the canonical attached domain so generated absolute URLs and the sitemap are correct.", "how_to_check": "`dig www.example.com +short` returns a Cloudflare/Vercel CNAME or IP; `GET https://www.example.com` returns 200 with cf-ray (Cloudflare) or x-vercel-id (Vercel) header.", "common_mistakes": "Attaching the domain to a preview branch instead of production; adding only www or only apex; `site` config not matching the live domain.", "platform_notes": "Cloudflare: production *.pages.dev does NOT auto-noindex (see default-domain rule). Vercel: *.vercel.app system URLs DO auto-noindex.", "sources": ["https://developers.cloudflare.com/pages/configuration/custom-domains/", "https://vercel.com/docs/domains/set-up-custom-domain"], "title_plain": "The production custom domain is attached and is the canonical host" }, { "id": "platform-https-enforced-no-mixed-content", "section": "platform", "title": "Enforce HTTPS site-wide (HTTP 301/308 to HTTPS) with zero mixed content", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "All HTTP (port 80) requests must permanently redirect (301/308) to the HTTPS equivalent before any content is served, and every sub-resource (images, scripts, styles, fonts, iframes) on an HTTPS page must also load over HTTPS \u2014 no http:// URLs in rendered HTML or CSS.", "why": "HTTPS is a confirmed Google ranking signal and a prerequisite for HTTPS canonicalization. Mixed content triggers browser security warnings, blocks active resources (breaking rendering), and undermines E-E-A-T trust.", "fix": "Set site:'https://...' in astro.config.mjs. Cloudflare: enable SSL/TLS > Edge Certificates > Always Use HTTPS. Vercel: HTTPS is enforced automatically on custom domains. Add CSP `upgrade-insecure-requests` as belt-and-suspenders, and fix any hard-coded http:// in CMS/image/embed URLs at the source.", "how_to_check": "`curl -I http://example.com/` and `http://www.example.com/` must return 301/308 with a Location starting https://. Then crawl rendered HTML (and CSS url() values) and assert no src/href/action/data-src/url() value starts with http://.", "common_mistakes": "Hard-coded http:// in CMS image URLs or in the Astro `site` config; HTTP iframe embeds (YouTube/maps); using 302 instead of 301/308; relying on Cloudflare Automatic HTTPS Rewrites instead of fixing the source.", "platform_notes": "Cloudflare: must NOT use Flexible SSL mode (see SSL-mode rule). Vercel: HTTP-to-HTTPS redirect is automatic and cannot be disabled on custom domains.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests", "https://vercel.com/docs/domains/working-with-domains"] }, { "id": "platform-cloudflare-headers-in-middleware-for-ssr", "section": "platform", "title": "Cloudflare SSR: set security/cache headers in middleware, not only _headers", "severity": "high", "stage": "build", "automatable": true, "check_type": "http_header", "what": "On Cloudflare Pages with @astrojs/cloudflare SSR, the _headers file does NOT apply to responses generated by Pages Functions (the Worker). Security and cache headers for dynamic/SSR routes must be set programmatically in Astro middleware (src/middleware.ts). In hybrid setups, _headers covers prerendered static pages while middleware covers SSR pages.", "why": "Per Cloudflare docs, custom headers in _headers are not applied to Pages Functions responses; an SSR site relying on _headers silently serves dynamic routes with no security headers. This also avoids the 100-rule _headers limit.", "fix": "Create src/middleware.ts with `export const onRequest = defineMiddleware(async (context, next) => { const response = await next(); response.headers.set('X-Content-Type-Options','nosniff'); response.headers.set('Referrer-Policy','strict-origin-when-cross-origin'); /* all required headers */ return response; });`", "how_to_check": "`curl -sI https://www.example.com/<dynamic-ssr-page> | grep -i x-content-type-options` must show nosniff, and a static asset (e.g., /_astro/main.js) must also carry security headers via its own mechanism.", "common_mistakes": "Placing all headers in _headers and assuming site-wide coverage; on hybrid builds, forgetting that SSR pages need middleware while static pages use _headers.", "platform_notes": "Cloudflare-specific. Does NOT apply to Vercel, where vercel.json headers apply to both static and serverless responses.", "sources": ["https://developers.cloudflare.com/pages/configuration/headers/"], "astro_only": true }, { "id": "platform-cloudflare-ssr-404-not-prerendered", "section": "platform", "title": "Cloudflare SSR: serve 404 via the Worker, not a prerendered 404 page", "severity": "high", "stage": "build", "automatable": true, "check_type": "http_status", "what": "On Cloudflare Pages SSR (output:'server' + @astrojs/cloudflare), the 404.astro page must NOT be prerendered (no `export const prerender = true`); the Worker should produce the 404 with status set explicitly. A prerendered 404 in SSR mode triggers Cloudflare error 1042/522 instead of the custom page (GitHub astro#13932).", "why": "Returning 5xx (or 200) instead of a proper 404 corrupts Google's understanding of missing pages and harms crawl/index quality; the cross-Worker fetch from a prerendered 404 is blocked by Cloudflare.", "fix": "Create src/pages/404.astro without prerender, set `Astro.response.status = 404` in frontmatter; or use a catch-all [...slug].astro that returns 404 when a path does not exist.", "how_to_check": "`curl -sI https://[project].pages.dev/nonexistent-page-xyz | grep HTTP` must return 404 (not 200 or 5xx); re-test on the custom domain.", "common_mistakes": "Adding `export const prerender = true` to 404.astro on Pages SSR (triggers error 1042); forgetting to set Astro.response.status = 404 in SSR mode.", "platform_notes": "Cloudflare Pages SSR-specific. On Vercel SSR, set the 404 status explicitly but the prerender restriction does not apply.", "sources": ["https://github.com/withastro/astro/issues/13932", "https://developers.cloudflare.com/pages/configuration/serving-pages/"], "astro_only": true }, { "id": "platform-default-domain-noindex", "section": "platform", "title": "Block the platform default domain (*.pages.dev / *.vercel.app) from indexing", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "The production platform default hostname must not be indexable alongside the custom domain. Vercel auto-noindexes *.vercel.app; Cloudflare Pages does NOT auto-noindex the production *.pages.dev URL, so it requires manual action.", "why": "Production builds are served on both the default host and the custom domain simultaneously; without noindex or a redirect on the default host, Google can index both, creating duplicate content. Cloudflare is the bigger risk.", "fix": "Cloudflare SSR: in src/middleware.ts redirect when hostname.endsWith('.pages.dev') to the canonical domain (301). Cloudflare static (no adapter): use a Cloudflare WAF/Redirect Rule targeting the *.pages.dev hostname \u2014 _headers/_redirects cannot match on hostname. Vercel: automatic, no action needed.", "how_to_check": "`curl -sI https://mysite.pages.dev | grep -i 'x-robots-tag\\|location'` must show noindex or a 301 to the custom domain; `curl -sI https://mysite.vercel.app | grep -i x-robots-tag` shows noindex (automatic).", "common_mistakes": "Assuming Cloudflare auto-noindexes production *.pages.dev (it does not); trying to match the *.pages.dev hostname in _headers/_redirects (path-based only, no hostname matching).", "platform_notes": "Cloudflare-specific manual gap; static sites need the WAF rule since there is no server layer. Vercel handles it automatically.", "sources": ["https://vercel.com/kb/guide/avoiding-duplicate-content-with-vercel-app-urls", "https://developers.cloudflare.com/pages/configuration/preview-deployments/"], "fix_plain": "Send `X-Robots-Tag: noindex` on preview and default platform domains (*.vercel.app, *.pages.dev, *.netlify.app), or redirect them to the production domain." }, { "id": "platform-jsonld-no-xss-injection", "section": "platform", "title": "Inject JSON-LD only via JSON.stringify, never template literals", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Every dynamic value placed into a JSON-LD <script type='application/ld+json'> block must be serialized with JSON.stringify() (which escapes </script> and quotes), never via raw string concatenation or template literals.", "why": "A title like `</script><script>alert(1)</script>` interpolated via template literal into JSON-LD executes arbitrary JS; neither Cloudflare Pages nor Vercel sanitizes user data embedded in script tags. A real Astro XSS (SNYK-JS-ASTRO-7547139) underscores the risk.", "fix": 'Always pass an object: `<script type="application/ld+json" set:html={JSON.stringify(schemaObj)} />`, or use the astro-seo-schema package. Never `set:html={`{"headline":"${post.data.title}"}`}`. Enforce with an ESLint rule in CI.', "how_to_check": "Static analysis: grep Astro source for set:html on script[type='application/ld+json'] and assert every occurrence wraps a JSON.stringify(...) object, not a template literal.", "common_mistakes": "Using string interpolation for 'simple' schemas; copying older tutorial code that uses template literals.", "platform_notes": "No platform difference; neither host server-side-sanitizes embedded user data.", "sources": ["https://stephen-lunt.dev/blog/astro-structured-data/", "https://docs.astro.build/en/reference/directives-reference/", "https://security.snyk.io/vuln/SNYK-JS-ASTRO-7547139"] }, { "id": "platform-output-hybrid-removed", "section": "platform", "title": "Remove output:'hybrid' (removed in Astro v5) and use per-page prerender opt-in", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Astro v5 removed output:'hybrid' entirely (breaking change). output:'static' now prerenders all pages by default with per-page on-demand SSR via `export const prerender = false`; output:'server' SSRs all pages with `export const prerender = true` to opt pages into static.", "why": "Leaving output:'hybrid' in a v5 project causes a build error or invalid configuration; the migration is trivial but mandatory after upgrading.", "fix": "Delete output:'hybrid' (or set output:'static') in astro.config.mjs \u2014 behavior matches the old hybrid. Add `export const prerender = false` to any page needing on-demand SSR; audit prerender directives after migrating.", "how_to_check": "Grep astro.config.mjs for output:'hybrid' and assert absent; run `npx astro build` and assert no output-mode errors/deprecation warnings.", "common_mistakes": "Carrying output:'hybrid' from a v4 project after upgrading; not re-auditing which pages have prerender directives post-migration.", "platform_notes": "Applies equally to Cloudflare Pages and Vercel.", "sources": ["https://docs.astro.build/en/guides/upgrade-to/v5/", "https://astro.build/blog/astro-5/"], "astro_only": true }, { "id": "platform-preview-deployments-noindex", "section": "platform", "title": "Ensure preview/staging deployments return X-Robots-Tag: noindex", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Every preview/staging deployment must serve X-Robots-Tag: noindex, including the gap where a custom domain is attached to a non-production branch (Vercel does NOT auto-noindex custom domains, only *.vercel.app system URLs).", "why": "Preview deployments are exact replicas of production; if indexed they create large-scale duplicate content and may leak unreleased pages.", "fix": "Rely on platform defaults for *.vercel.app and *.pages.dev preview hashes. For custom staging domains, add X-Robots-Tag: noindex in Astro middleware (src/middleware.ts) gated on VERCEL_ENV !== 'production' or CF_PAGES_BRANCH !== production branch. Use the HTTP header rather than robots.txt Disallow (immediate, no redeploy to flip).", "how_to_check": "`curl -sI https://<preview-hash>.vercel.app` and `https://<preview-hash>.pages.dev` (and any staging custom domain) | grep -i x-robots-tag must contain noindex; confirm the production custom domain does NOT carry it.", "common_mistakes": "Assuming Vercel auto-noindexes custom domains on non-production branches (it does not); serving a crawlable sitemap from a preview URL before launch.", "platform_notes": "Cloudflare: all preview branch hashes auto-noindex regardless of custom domain. Vercel: only *.vercel.app system URLs auto-noindex; custom domains on non-prod branches need manual config (GitHub discussion #5714).", "sources": ["https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines", "https://developers.cloudflare.com/pages/configuration/preview-deployments/"] }, { "id": "platform-remote-image-allowlist-and-service", "section": "platform", "title": "Allowlist remote image domains and configure the right SSR image service", "severity": "high", "stage": "build", "automatable": true, "check_type": "http_status", "what": "Remote images used by astro:assets <Image/>/getImage() must have their hostname in image.domains[] or image.remotePatterns[]. For Cloudflare SSR, configure the @astrojs/cloudflare imageService option (Sharp does not run in workerd); the current default is 'cloudflare-binding'.", "why": "Unallowlisted remote images bypass optimization and can cause SSR runtime errors / SSRF exposure. On Cloudflare SSR, Sharp needs Node native binaries unavailable in the V8 isolate runtime, so astro:assets throws or serves unoptimized images without the correct service.", "fix": "astro.config.mjs: `image: { domains: ['cdn.example.com'], remotePatterns: [{ protocol:'https', hostname:'**.cloudinary.com' }] }` (use remotePatterns for wildcard subdomains; domains[] has no wildcards). Cloudflare SSR: `adapter: cloudflare({ imageService: 'cloudflare-binding' })` (or 'cloudflare' for /cdn-cgi/image/, 'compile' for prerendered-only). Never imageService:'custom' with Sharp on Cloudflare.", "how_to_check": "Assert image.domains/remotePatterns is non-empty if any remote <img src> uses astro:assets, and each remote hostname appears in the allowlist. Vercel: /_vercel/image?url= 400s indicate unlisted domains. Cloudflare SSR: confirm <Image/> src is a Cloudflare Images or /cdn-cgi/image/ URL and image endpoints return no 5xx.", "common_mistakes": "Bare domain string where a wildcard is needed; overly broad hostname:'*'; not updating allowlist after switching CDN; deploying Cloudflare SSR with imageService:'custom'+Sharp (runtime crash) or stale 'compile' silently serving unoptimized SSR images.", "platform_notes": "Vercel optimizes via /_vercel/image automatically (only allowlisted domains). Cloudflare SSR needs the adapter imageService option; static Cloudflare output runs Sharp at build time and is unaffected.", "sources": ["https://docs.astro.build/en/guides/images/", "https://docs.astro.build/en/guides/integrations-guide/cloudflare/", "https://vercel.com/docs/image-optimization"], "astro_only": true }, { "id": "platform-security-headers-baseline", "section": "platform", "title": "Set the baseline security headers (HSTS, nosniff, frame-ancestors, Referrer-Policy, Permissions-Policy)", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Every HTTPS response should carry the baseline security header set: Strict-Transport-Security (max-age >= 31536000, includeSubDomains, preload), X-Content-Type-Options: nosniff, clickjacking protection via Content-Security-Policy: frame-ancestors 'none' (with X-Frame-Options: DENY legacy fallback), Referrer-Policy: strict-origin-when-cross-origin, and a Permissions-Policy disabling unused features (camera, microphone, geolocation, payment, usb).", "why": "These headers are baseline controls expected by security scanners and protect against SSL-stripping, MIME-sniffing execution, clickjacking, referrer leakage, and silent device/API access. (Note: HSTS itself is not a ranking signal \u2014 HTTPS is \u2014 but it is core security/trust.)", "fix": "Cloudflare static: add a /* block in public/_headers with all five headers. Cloudflare SSR: set them in Astro middleware (_headers does not cover Worker responses). Vercel: add them under vercel.json `headers` for source '/(.*)'. Use the parenthesis Permissions-Policy syntax (not deprecated Feature-Policy); frame-ancestors must be an HTTP header (meta CSP does not support it).", "how_to_check": "`curl -sI https://www.example.com` and assert: strict-transport-security max-age>=31536000+includeSubDomains; x-content-type-options: nosniff; content-security-policy contains frame-ancestors 'none'/'self'; referrer-policy: strict-origin-when-cross-origin; permissions-policy present with camera=(), microphone=(), geolocation=(). Cross-check securityheaders.com.", "common_mistakes": "HSTS max-age < 31536000 (blocks preload); enabling preload before all subdomains are HTTPS; setting frame-ancestors via meta tag; using deprecated Feature-Policy syntax; using Referrer-Policy: no-referrer (breaks analytics); on Cloudflare SSR relying on _headers.", "platform_notes": "Cloudflare also has an HSTS toggle in SSL/TLS > Edge Certificates \u2014 use either the toggle OR _headers, not both (they can conflict). On Cloudflare SSR, set all of these in middleware.", "sources": ["https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security", "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html", "https://developers.cloudflare.com/pages/configuration/headers/"], "fix_plain": "Set these response headers at your host or CDN: Strict-Transport-Security, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, and frame protection (X-Frame-Options or CSP frame-ancestors)." }, { "id": "platform-trailingslash-consistent", "section": "platform", "title": "Keep trailingSlash config consistent with build.format and platform routing", "severity": "high", "stage": "build", "automatable": true, "check_type": "redirect", "what": "astro.config.mjs trailingSlash must match build.format and the host's routing so each URL has exactly one canonical form. Lock it before launch instead of leaving the default 'ignore', which lets both /page and /page/ be indexed.", "why": "Trailing-slash inconsistency makes Google treat /page and /page/ as separate pages, splitting link equity, and can cause redirect loops or 404s depending on adapter/host behavior.", "fix": "Clean URLs: trailingSlash:'never' + build.format:'file'. Trailing slash: trailingSlash:'always' + build.format:'directory'. Verify vercel.json has no conflicting trailingSlash. (Note: output:'hybrid' is removed in v5 \u2014 use output:'static' with per-page prerender opt-in.)", "how_to_check": "In dist/ confirm files match the chosen format (/about.html vs /about/index.html). Live: GET /about and /about/ \u2014 exactly one returns 200, the other 301/308 to the canonical form.", "common_mistakes": "Leaving trailingSlash:'ignore' in production; mixing 'always' with build.format:'file'; conflicting trailingSlash in vercel.json (GitHub astro#13900).", "platform_notes": "Cloudflare Pages serves /page/index.html at both /page and /page/ unless normalized; Vercel filesystem routing can differ from Cloudflare for the same build output.", "sources": ["https://docs.astro.build/en/reference/configuration-reference/", "https://github.com/withastro/astro/issues/13900"], "title_plain": "Trailing-slash behaviour matches the platform routing" }, { "id": "platform-www-apex-canonical-redirect", "section": "platform", "title": "Pick one canonical host (www or apex) and 301/308 redirect the other", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "redirect", "what": "Both www and apex must resolve, but exactly one is canonical and the other issues a permanent (301/308) redirect to it. Never serve identical 200 content on both hostnames.", "why": "Serving the same site on www.example.com and example.com is classic duplicate content; Google's consolidation is imperfect and may pick the wrong variant, splitting link equity.", "fix": "Vercel: add BOTH www and apex in Project Settings > Domains and set the non-canonical one to redirect to the primary. Cloudflare Pages: domain-level (www\u2194apex) redirects are NOT supported in _redirects \u2014 use Cloudflare Bulk Redirects / Redirect Rules in the dashboard.", "how_to_check": "`curl -sI https://<non-canonical>` returns 301/308 with Location to the canonical host; `curl -sI https://<canonical>` returns 200. Assert status is 301/308, not 302.", "common_mistakes": "Using 302 instead of 301/308; configuring the redirect in Cloudflare _redirects (no hostname matching); adding only one variant on Vercel (the other returns an error page); leaving both at 200.", "platform_notes": "Cloudflare: use Bulk Redirects (Rules > Redirect Rules), not _redirects. Vercel: both variants must be added to the project with an explicit redirect direction.", "sources": ["https://developers.cloudflare.com/pages/how-to/www-redirect/", "https://vercel.com/docs/domains/set-up-custom-domain"], "fix_plain": "Choose one host (www or no www). In your host or DNS settings, redirect the other one to it with a 301 or 308." }, { "id": "platform-cloudflare-redirects-and-headers-limits", "section": "platform", "title": "Cloudflare: stay within _redirects (2000/100) and _headers (100) rule limits", "severity": "medium", "stage": "build", "automatable": true, "check_type": "redirect", "what": "Cloudflare Pages silently ignores rules beyond its limits: _redirects supports 2,000 static + 100 dynamic redirects (1,000-char per line); _headers supports 100 rules (2,000-char per value). Silently dropped rules mean old URLs 404 or security/cache headers go missing.", "why": "Dropped redirect rules cause 404s on old URLs (lost ranking signals); dropped header rules create hard-to-detect security gaps \u2014 both fail silently with no build error.", "fix": "Count lines before deploy (`wc -l public/_redirects`, `grep -c '^/' public/_headers`); put static redirects before dynamic ones; use wildcard /* header blocks instead of per-path rules. Beyond the limits use Cloudflare Bulk Redirects (dashboard) or move logic into Astro middleware.", "how_to_check": "Assert `wc -l public/_redirects` < 2100 (wildcard rules count toward the 100 dynamic cap) and `grep -c '^/' public/_headers` < 100; after deploy, test a rule near the bottom of each file to confirm it is honored.", "common_mistakes": "Per-page header rules exhausting the 100-rule cap; dynamic rules placed before static; exceeding the 1,000-char per-redirect limit; not realizing wildcards count as dynamic.", "platform_notes": "Cloudflare Pages-specific. Vercel allows ~2,048 routes in vercel.json and a bulkRedirectsPath for large sets; for very large redirect sets an edge/middleware solution scales better on either platform.", "sources": ["https://developers.cloudflare.com/pages/configuration/redirects/", "https://developers.cloudflare.com/pages/platform/limits/"] }, { "id": "platform-cloudflare-worker-memory-limit", "section": "platform", "title": "Cloudflare SSR: keep the Worker within the 128 MB isolate memory limit", "severity": "medium", "stage": "build", "automatable": false, "check_type": "manual", "what": "Cloudflare Workers / Pages Functions have a 128 MB per-isolate memory limit. Heavy Node dependencies bundled into SSR pages cause runtime crashes (Error 1102) that serve 5xx to users and Googlebot.", "why": "Repeated 5xx errors from memory exhaustion lead Googlebot to deindex affected pages and degrade crawl health.", "fix": "Test in the workerd runtime with `wrangler pages dev` and watch `wrangler tail`. Avoid bundling heavy libs (image processing, large parsers) into SSR pages; move heavy pages to build time with `export const prerender = true`; offload heavy work to external APIs or Workers AI.", "how_to_check": "Load-test the most complex SSR pages on staging and monitor Cloudflare Analytics > Workers for Error 1102 spikes; run `wrangler tail` during load to catch memory-limit errors.", "common_mistakes": "Importing large server-side libraries directly in Cloudflare SSR page components; not testing with workerd before deploying (Node behavior differs).", "platform_notes": "Cloudflare-specific (128 MB per isolate, current 2025-2026). Vercel functions default to 1 GB (configurable up to 3 GB on Pro), so this is not a Vercel concern.", "sources": ["https://developers.cloudflare.com/workers/platform/limits/", "https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/"] }, { "id": "platform-content-security-policy", "section": "platform", "title": "Ship a Content-Security-Policy (use Astro's CSP to drop unsafe-inline)", "severity": "medium", "stage": "build", "automatable": true, "check_type": "http_header", "what": "HTML responses should carry a Content-Security-Policy. A minimal baseline for a content site: `default-src 'self'; img-src 'self' data: https:; frame-ancestors 'none'; upgrade-insecure-requests`. Prefer Astro's CSP support (v5.9+ `security: { csp: true }`) to auto-hash inline island scripts and eliminate unsafe-inline.", "why": "A well-configured CSP is the primary XSS defense; absence is flagged by Lighthouse and scanners. Astro auto-generates SHA hashes for hydration scripts that a hand-written CSP cannot cover without unsafe-inline.", "fix": "Enable `export default defineConfig({ security: { csp: true } })` (adds a `<meta http-equiv=content-security-policy>` with hashes). Supplement with an HTTP CSP header for directives meta cannot set (frame-ancestors) via _headers (CF static) / vercel.json / middleware (CF SSR). Avoid global unsafe-inline. Astro CSP does not support ClientRouter, Shiki, or dev mode \u2014 test with `astro build && astro preview`.", "how_to_check": "`curl -sI https://www.example.com | grep -i content-security-policy` shows at least default-src and frame-ancestors; or in built HTML <head> assert a CSP meta with sha256-/sha384- hashes and no unsafe-inline. Confirm zero CSP violations in DevTools console; optionally run csp-evaluator.withgoogle.com.", "common_mistakes": "Using only a meta tag (no frame-ancestors/form-action support); global unsafe-inline nullifying protection; enabling Astro CSP with ClientRouter/Shiki without manual hashing; testing only in `astro dev` (CSP off there); on Cloudflare SSR relying on _headers.", "platform_notes": "Astro CSP uses meta delivery so works on both CF and Vercel static. Cloudflare SSR: HTTP CSP must be set in middleware, not _headers.", "sources": ["https://docs.astro.build/en/reference/experimental-flags/csp/", "https://csp-evaluator.withgoogle.com", "https://developers.cloudflare.com/pages/configuration/headers/"], "title_plain": "Ship a Content-Security-Policy header", "fix_plain": "Send a Content-Security-Policy header from your host or server. Start with the part that cannot break scripts: `frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`. Add `script-src` only after you list every script source (analytics and tag managers included), first as `Content-Security-Policy-Report-Only`." }, { "id": "platform-vercel-headers-no-conflict", "section": "platform", "title": "Vercel: avoid duplicate/conflicting headers between vercel.json and adapter output", "severity": "medium", "stage": "build", "automatable": true, "check_type": "http_header", "what": "@astrojs/vercel can write headers/routes to .vercel/output/config.json during build (e.g., via the staticHeaders option). A hand-maintained root vercel.json with overlapping patterns can produce duplicate or comma-joined conflicting headers (e.g., two Cache-Control or two CSP values).", "why": "Comma-joined or conflicting header values can be misinterpreted by browsers, and conflicting redirect rules cause unexpected behavior.", "fix": "After `astro build`, review .vercel/output/config.json against root vercel.json and keep source patterns non-overlapping. Prefer setting SSR-specific headers in Astro middleware OR vercel.json \u2014 not both for the same directive. (staticHeaders replaced experimentalStaticHeaders; a bug existed in v5.10.0 \u2014 verify on your version.)", "how_to_check": "Inspect .vercel/output/config.json headers/routes vs root vercel.json. Live: `curl -sI https://www.example.com | grep -i cache-control` must return a single value, not a comma-joined pair; no header should appear twice.", "common_mistakes": "Maintaining root vercel.json and adapter-generated config with overlapping routes; setting CSP in both vercel.json and middleware (producing an invalid joined CSP).", "platform_notes": "Vercel-specific; not applicable to Cloudflare Pages.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/vercel/", "https://vercel.com/docs/project-configuration/vercel-json", "https://github.com/withastro/astro/issues/13996"], "astro_only": true }, { "id": "platform-security-txt-present", "section": "platform", "title": "Serve an RFC 9116 security.txt at /.well-known/security.txt", "severity": "low", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "Serve a security.txt (RFC 9116) at https://example.com/.well-known/security.txt over HTTPS as text/plain with at least Contact and a future-dated Expires field.", "why": "Standardizes vulnerability disclosure; not a ranking factor but a trust signal, and only ~1.25% of the top 1M domains implement it correctly \u2014 easy differentiation.", "fix": "Create public/.well-known/security.txt with `Contact: mailto:security@example.com`, `Expires: 2027-01-01T00:00:00Z`, `Canonical: https://example.com/.well-known/security.txt`, `Preferred-Languages: en`. The public/ dir maps to the build root; update Expires annually.", "how_to_check": "`curl -s https://example.com/.well-known/security.txt | grep -E '^(Contact|Expires):'`; assert 200, Content-Type text/plain, and an Expires date in the future.", "common_mistakes": "Past-dated (stale/invalid) Expires; serving as text/html; missing the Expires field.", "platform_notes": "No special config on either Cloudflare Pages or Vercel.", "sources": ["https://securitytxt.org/", "https://datatracker.ietf.org/doc/rfc9116/", "https://www.uriports.com/blog/security-txt-in-2025/"] }, { "id": "trust-analytics-installed-firing", "section": "trust", "title": "Analytics installed sitewide and firing pageviews (including on View Transitions)", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "A web analytics solution (GA4, Plausible, Cloudflare/Vercel Web Analytics, Fathom) is present in a shared layout on every page and confirmed to send pageview events. If ClientRouter (<ViewTransitions />) is enabled, pageviews must also re-fire on client-side navigation.", "why": "Without working analytics there is no traffic, conversion, or SEO baseline data \u2014 and it can never be recovered retroactively. With ClientRouter, scripts that only fire on initial load miss 80-95% of navigations, so multi-page sessions collapse to single-page sessions and bounce rate is massively overstated.", "fix": "Add the analytics snippet to a shared BaseLayout.astro <head>. For GA4/GTM inline scripts use is:inline; for external-src scripts (Plausible) do NOT use is:inline (it applies only to inline bodies). For ClientRouter, re-fire pageviews on the astro:page-load event (NOT astro:after-swap, which fires before the page is visible): document.addEventListener('astro:page-load', () => gtag('event','page_view',{page_path:location.pathname})). If GA4 sends its own pageview, set { send_page_view: false } to avoid double counting. Plausible and Cloudflare/Vercel beacons hook history.pushState automatically and need no extra wiring.", "how_to_check": "Fetch page HTML and assert an analytics script tag in <head>. Then run a headless browser: load the page and assert a request to www.google-analytics.com/g/collect, plausible.io/api/event, or cloudflareinsights.com/cdn-cgi/rum fires within 5s. With ClientRouter, navigate A\u2192B without a full reload and assert two distinct pageview events with different paths.", "common_mistakes": "Using astro:after-swap instead of astro:page-load; double-counting by leaving GA4 auto pageview on while also firing manually; adding is:inline to an external-src script; installing analytics only on the homepage layout; CF Web Analytics auto-inject silently failing when a Cache-Control: no-transform header is present.", "platform_notes": "Cloudflare Web Analytics auto-inject fails silently with Cache-Control: no-transform \u2014 use the manual beacon snippet as fallback. Vercel Analytics is opt-in via @vercel/analytics: add the <Analytics /> component to the layout.", "sources": ["https://docs.astro.build/en/guides/view-transitions/", "https://developers.cloudflare.com/web-analytics/get-started/", "https://webreaper.dev/posts/astro-google-tag-manager-ga4/"], "title_plain": "Analytics installed sitewide and firing pageviews (also on client-side navigation)", "fix_plain": "Add your analytics snippet (GA4, or a privacy-friendly tool such as Plausible or Fathom) to the shared head of every page, and check it in the tool's real-time view. In a single-page app, send a page view on each client-side route change, not only on the first load. In the EU and EEA, ask for consent before analytics cookies are set." }, { "id": "trust-cookie-consent-gdpr", "section": "trust", "title": "Cookie consent banner gating non-essential scripts (GDPR / ePrivacy)", "severity": "critical", "stage": "pre-launch", "automatable": false, "check_type": "manual", "what": "If the site sets cookies or persistent identifiers for analytics/ads/tracking (GA4 without Consent Mode v2, Meta Pixel, Hotjar), an opt-in consent banner must be shown to EU visitors and those scripts must not load before consent is granted.", "why": "The EU/UK ePrivacy Directive requires prior informed opt-in for non-essential cookies; GDPR fines reach \u20AC20M or 4% of global turnover (CNIL fined Google \u20AC325M in Sept 2025 for banner dark patterns). GA4 without Consent Mode v2 must not load before consent.", "fix": "Prefer cookieless analytics (Plausible, Cloudflare/Vercel Web Analytics) to avoid a banner entirely. If using GA4, deploy a CMP (CookieYes, Usercentrics) with Consent Mode v2 where all four signals (ad_storage, ad_user_data, ad_personalization, analytics_storage) default to 'denied' for EU users, and gate script injection behind CMP callbacks. Defaulting to 'granted' is the single most common violation.", "how_to_check": "Load the site from an EU locale (Accept-Language: de) in a private window and intercept all network requests for the first 5s: assert no analytics/tracking requests fire before interacting with the consent dialog. Confirm no _ga cookie exists pre-consent (DevTools \u2192 Application \u2192 Cookies) and that no consent checkbox is pre-checked.", "common_mistakes": "Pre-checking analytics in the banner; setting Consent Mode v2 default to 'granted'; not gating Hotjar/Meta Pixel behind consent; assuming Cloudflare/Vercel Web Analytics never needs any legal basis (no cookie is set, but US data transfer may still need a Schrems II assessment).", "platform_notes": "Cloudflare and Vercel Web Analytics are cookieless and generally need no banner for the beacon itself, but both process data on US infrastructure \u2014 verify adequacy/Schrems II coverage for your jurisdiction.", "sources": ["https://plausible.io/blog/legal-assessment-gdpr-eprivacy", "https://www.bounteous.com/insights/2025/07/30/top-7-google-consent-mode-mistakes-and-how-fix-them-2025/", "https://www.goodwinlaw.com/en/insights/publications/2025/09/insights-practices-dpc-cnil-imposes-record-325-million-fine"] }, { "id": "trust-gsc-domain-property-dns-verified", "section": "trust", "title": "Google Search Console Domain property verified via DNS TXT (not only HTML tag)", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "robots", "what": "A GSC Domain property (covers all protocols and subdomains) is created and verified using a DNS TXT record. The HTML meta-tag method must not be the sole verification method.", "why": "Without verification you cannot submit sitemaps, inspect URLs, see crawl errors, or read CWV field data. Only the Domain property type covers https/http and www/non-www under one property. HTML-tag verification is fragile \u2014 any layout/BaseHead refactor that drops the tag revokes access; DNS TXT survives full rebuilds, a known cause of post-launch SEO monitoring outages.", "fix": "No Astro code needed. Add a TXT record on the apex (@): google-site-verification=<token> at your registrar or Cloudflare DNS panel, wait for propagation, then verify the Domain property in GSC. Keep the meta tag only as a secondary method. Persist the TXT record indefinitely \u2014 GSC re-checks ownership and will unverify if it is removed.", "how_to_check": "Run dig TXT example.com and assert a google-site-verification= record is present. Confirm in GSC \u2192 Settings \u2192 Ownership verification that the Domain property shows 'Verified' via the DNS method. Optionally remove the HTML meta tag on a test branch, redeploy, and confirm GSC still shows verified.", "common_mistakes": "Using a URL-prefix property (misses http:// and www variants); relying only on the HTML meta tag and losing access after a BaseHead refactor; adding the TXT record on www instead of the apex; removing the TXT record after first verification.", "platform_notes": "Cloudflare Pages: add the TXT record in the Cloudflare DNS dashboard (domain already proxied through CF). Vercel with a custom domain: add via the registrar's DNS panel or Vercel's DNS tab.", "sources": ["https://support.google.com/webmasters/answer/9008080?hl=en", "https://www.incremys.com/en/resources/blog/google-search-console-validation"] }, { "id": "trust-gsc-sitemap-submitted", "section": "trust", "title": "Sitemap submitted to Google Search Console with zero errors", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "sitemap", "what": "The sitemap-index.xml produced by @astrojs/sitemap is submitted in GSC (Sitemaps \u2192 Add a new sitemap) and reports Success with 0 errors, with submitted URL count matching the page count.", "why": "Submitting accelerates initial crawl and surfaces submitted-vs-indexed counts, warnings, and errors. Without it, Googlebot discovers pages only via links, which can take days to weeks for a new domain.", "fix": "Install @astrojs/sitemap and set site in astro.config.mjs: defineConfig({ site:'https://example.com', integrations:[sitemap()] }). The build emits /sitemap-index.xml and /sitemap-0.xml. Add 'Sitemap: https://example.com/sitemap-index.xml' to public/robots.txt. Submit the index (not sitemap-0.xml) in GSC.", "how_to_check": "GET https://example.com/sitemap-index.xml \u2192 200, Content-Type application/xml, valid XML with at least one <sitemap> child. In GSC \u2192 Sitemaps assert Status = Success and a plausible discovered-URL count.", "common_mistakes": "Omitting site in astro.config.mjs (sitemap URLs become relative/invalid); over-aggressive filter excluding key pages; submitting sitemap-0.xml instead of the index.", "platform_notes": "Both Cloudflare Pages and Vercel serve the sitemap as a static file in static output mode; no adapter changes needed.", "sources": ["https://docs.astro.build/en/guides/integrations-guide/sitemap/", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"] }, { "id": "trust-about-contact-pages-present", "section": "trust", "title": "About and Contact pages present with real info and a working contact method", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "An About page (real people/organization, credentials, history) and a Contact page (working email, contact form, or physical address) both exist, are publicly accessible, and are linked from nav and/or footer.", "why": "Google's Quality Rater Guidelines evaluate 'who is responsible for this site' and the ease of contacting the owner as primary trust factors; their absence lowers quality ratings. GDPR also requires a contact method for data subject requests.", "fix": "Create src/pages/about.astro with named individuals, photos (Astro <Image /> with alt text), roles, and Person schema; create src/pages/contact.astro with a mailto: fallback plus a form wired to a serverless/third-party handler (Astro static output cannot process forms). Link both from header nav and/or footer.", "how_to_check": "GET the homepage and assert nav/footer <a> links to /about and /contact. GET /about \u2192 200 with >200 words (non-placeholder heuristic). GET /contact \u2192 200 with a mailto: link or a <form> with an action/endpoint.", "common_mistakes": "Boilerplate About text with only the name swapped; no named individuals for people-oriented businesses; a contact form with no working backend; an email shown as an image (not crawlable/accessible).", "platform_notes": "Form handling: Cloudflare Workers (CF Pages) or Vercel Functions; both also support Formspree/Web3Forms for static forms.", "sources": ["https://magcloudsolutions.com/2026/01/15/e-e-a-t-explained-how-to-build-trust-and-authority-for-seo-2026-guide/", "https://hyfweb.com/e-e-a-t-seo-in-2026-to-build-trust-signals-that-rank/"], "fix_plain": "Have an About page that names the people behind the site and what they know, and a way to reach them: a Contact page with an email address or form, or the address in the footer. Link both from the menu or the footer on every page." }, { "id": "trust-author-bio-pages-present", "section": "trust", "title": "Author bio pages exist for every author referenced in Article schema", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "json_ld", "what": "Every author named in Article/BlogPosting JSON-LD has a live bio page at the schema's author.url, containing name, photo, credentials, experience, and professional profile links.", "why": "Author bios paired with author schema are core E-E-A-T components in 2026, especially for YMYL content where Google weighs author credentials. An orphaned author.url that 404s is worse than no schema.", "fix": "Use an Astro content collection (src/content/authors/*.md) and generate pages with getStaticPaths() over getCollection('authors'). In Astro v5, route by entry id, NOT slug (a v5 breaking change). Link each article to its author bio page.", "how_to_check": "Extract every author.url from Article JSON-LD across the site and GET each one; assert all return 200 with body word count > 100.", "common_mistakes": "author.url that 404s; a generic 'Editorial Team' author on all posts; not linking articles to bio pages; using slug instead of id in v5 content-collection routing.", "platform_notes": "No platform differences.", "sources": ["https://hyfweb.com/e-e-a-t-seo-in-2026-to-build-trust-signals-that-rank/", "https://docs.astro.build/en/guides/upgrade-to/v5/"] }, { "id": "trust-bing-webmaster-verified-sitemap", "section": "trust", "title": "Bing Webmaster Tools verified and sitemap submitted", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "external_tool", "what": "A Bing Webmaster Tools property is verified (CNAME DNS record, meta tag, or XML file) and the sitemap URL is submitted in its Sitemaps section.", "why": "Bing/DuckDuckGo/Yahoo together hold roughly 15-25% of US/UK desktop search, and Bing-native IndexNow signals feed multiple engines. Without BWT you have no visibility into Bing crawl, indexation, or security alerts.", "fix": "Prefer the DNS CNAME method (no code changes). Otherwise add <meta name='msvalidate.01' content='<VALUE>' /> to the <head> of BaseLayout.astro. Submit https://example.com/sitemap-index.xml in the BWT UI.", "how_to_check": "Query the Bing Webmaster API /sites endpoint and assert the site is verified, or GET the homepage and parse for <meta name='msvalidate.01'> (meta method), or confirm the CNAME via dig. In BWT confirm Verified = Yes and the sitemap is listed.", "common_mistakes": "Relying on the one-time GSC auto-import (later GSC changes don't sync); not re-submitting the sitemap after a major URL-structure change.", "platform_notes": "No platform-specific sitemap differences; CNAME availability may vary by registrar.", "sources": ["https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search"] }, { "id": "trust-cwv-rum-and-gsc-monitoring", "section": "trust", "title": "Core Web Vitals monitored via RUM and the GSC CWV report", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "Real-user CWV (LCP, INP, CLS) are collected immediately via RUM (web-vitals library or a RUM tool), and after ~28 days of traffic the GSC Core Web Vitals report is reviewed with remediation underway for any 'Poor' URLs (LCP >4s, INP >500ms, CLS >0.25).", "why": "Lighthouse lab runs cannot measure INP and CrUX lags 28 days, so RUM is the only immediate field signal; GSC then provides ongoing field data. CWV are confirmed page-experience ranking signals (FID was retired and replaced by INP on March 12, 2024).", "fix": "npm install web-vitals and report from a deferred/idle inline script in Layout.astro: onLCP(send); onINP(send); onCLS(send) (load with client:idle, not client:load, to avoid TBT). Lean on Astro strengths: <Image /> for intrinsic width/height (no CLS) and AVIF/WebP; client:visible/client:idle over client:load for INP; loading='eager' + fetchpriority='high' on the LCP hero image.", "how_to_check": "Confirm web-vitals (or a verified RUM integration) in package.json and built HTML. For field data use the PageSpeed Insights API (strategy=mobile) and assert loadingExperience LCP category 'FAST' and INTERACTION_TO_NEXT_PAINT category not 'SLOW'; add Lighthouse CI gates (LCP <2500ms, CLS <0.1). In GSC \u2192 Core Web Vitals, confirm zero 'Poor' URLs or an active remediation plan.", "common_mistakes": "Relying solely on desktop Lighthouse (CrUX is mobile-weighted, no INP); reporting metrics nowhere; loading web-vitals with client:load; still referencing FID; ignoring CLS from web fonts shifting layout.", "platform_notes": "Cloudflare and Vercel edge caching improve TTFB but do not fix the in-browser LCP/INP/CLS metrics. Cloudflare Web Analytics and Vercel Analytics can both report CWV as a zero/low-JS RUM option.", "sources": ["https://github.com/GoogleChrome/web-vitals", "https://developers.google.com/search/docs/appearance/core-web-vitals", "https://web.dev/blog/inp-cwv-march-12"] }, { "id": "trust-error-monitoring-configured", "section": "trust", "title": "JavaScript error/exception monitoring configured with source maps", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "A client-side (and, in SSR mode, server-side) error monitor captures JS exceptions, unhandled rejections, and network errors, with source maps uploaded and alerting on error-rate spikes.", "why": "Undetected JS errors cause invisible UX failures (broken forms, search, navigation) that hurt conversions and dwell time; post-launch JS regressions are common and invisible without monitoring.", "fix": "npm install @sentry/astro and add to astro.config.mjs: sentry({ dsn: import.meta.env.SENTRY_DSN, sourceMapsUploadOptions: { project:'my-project', authToken: import.meta.env.SENTRY_AUTH_TOKEN } }). SSR mode auto-adds middleware for server capture (Astro >= 3.5.2); static output captures client-side errors only. Guard against init in dev only.", "how_to_check": "From the live site console run Sentry.captureException(new Error('test')) and confirm it appears in the Sentry dashboard within ~60s with a readable (source-mapped) stack trace. Alternatively assert the Sentry init script is present in page HTML.", "common_mistakes": "Init gated to development only (excluded in prod via NODE_ENV); missing sourceMapsUploadOptions (minified traces); expecting server-side capture in static output (client-only there).", "platform_notes": "Cloudflare Pages: @sentry/astro for client errors, @sentry/cloudflare for Workers/SSR; OTLP log export to Sentry available (GA Sept 2025). Vercel: use the Sentry log drain integration for build and runtime logs.", "sources": ["https://docs.sentry.io/platforms/javascript/guides/astro/", "https://sentry.io/changelog/log-drains-for-cloudflare-vercel-heroku-and-supabase/"] }, { "id": "trust-gsc-indexation-no-staging-noindex", "section": "trust", "title": "Post-launch GSC indexing review; no staging noindex/robots leak in production", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "html_element", "what": "Within 1-4 weeks of launch the GSC Page Indexing report is reviewed so indexed pages roughly match sitemap count, and significant Excluded/Error categories (5xx, redirect error, blocked by robots.txt, noindex) are investigated. Production must carry no leftover staging noindex tag or Disallow.", "why": "Newly launched sites frequently ship accidental noindex tags or a staging Disallow: / that block indexation of key pages. The GSC indexing report is the only reliable confirmation Googlebot successfully processed pages.", "fix": "Audit before deploy: grep -r 'noindex' src/layouts/ and check public/robots.txt. Gate any staging-only noindex behind a production env flag (e.g. PUBLIC_SITE_ENV) so the layout never emits it in production. Verify live with curl -A 'Googlebot' https://example.com/robots.txt.", "how_to_check": "GET each key URL and assert no X-Robots-Tag: noindex header and no <meta name='robots' content='noindex'> in HTML. Use the GSC URL Inspection API (urlInspectionResult.indexingState) and review Indexing \u2192 Pages for unexpected exclusions.", "common_mistakes": "Shipping production with the staging noindex meta still in the layout; copying a Disallow: / robots.txt from staging; expecting instant indexation (new sites may take 4-14 days for first crawl).", "platform_notes": "On both Cloudflare Pages and Vercel, set a production-specific env variable so the layout conditionally omits staging-only noindex tags.", "sources": ["https://support.google.com/webmasters/answer/7451001?hl=en", "https://www.paperstreet.com/blog/checklist-for-google-indexing-of-new-websites/"] }, { "id": "trust-per-page-head-meta-complete", "section": "trust", "title": "Every page emits its own complete <head> meta set (no transition persistence assumptions)", "severity": "high", "stage": "build", "automatable": true, "check_type": "html_head", "what": "Each page declares its full meta set (title, description, og:title, og:image, canonical) in its layout rather than assuming tags persist from a previously visited page under ClientRouter.", "why": "ClientRouter diffs and replaces <head> on navigation. A page that omits og:image expecting it to carry over will have it missing when shared or crawled directly. transition:persist is not supported for meta tags (it targets DOM elements like video/UI islands).", "fix": "Ensure Layout.astro (or a Head component) always outputs the complete meta set from frontmatter/props on every route. Do not put transition:persist on meta tags.", "how_to_check": "For each sampled page, fetch raw HTML with curl (no JS) and assert <title>, <meta name='description'>, <meta property='og:title'>, <meta property='og:image'>, and <link rel='canonical'> all exist and are non-empty. Cross-check a non-homepage URL in opengraph.xyz.", "common_mistakes": "Putting transition:persist on a shared header believing meta tags persist across transitions; omitting tags on individual non-homepage routes.", "platform_notes": "Rendering concern; identical on Cloudflare Pages and Vercel.", "sources": ["https://docs.astro.build/en/guides/view-transitions/"], "title_plain": "Every page emits its own complete <head> meta set", "fix_plain": "Every page must send its own title, description and canonical in its HTML. Do not rely on tags that were set by the previous page during client-side navigation." }, { "id": "trust-privacy-policy-present-linked", "section": "trust", "title": "Privacy policy page present, footer-linked, and accurate", "severity": "high", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "A privacy policy at a stable URL (e.g. /privacy-policy) is publicly accessible, linked in the footer on all pages, and covers data collected, cookies, third-party services, user rights (GDPR/CCPA), and contact details.", "why": "Required by Google Analytics ToS, GDPR, CCPA, and ad platforms, and listed as a trust/YMYL signal in Google's Quality Rater Guidelines. Its absence is flagged as a trust deficiency.", "fix": "Create src/pages/privacy-policy.astro (or .md) and link it from Footer.astro: <a href='/privacy-policy'>Privacy Policy</a>. Name the actual analytics tools in use, and update it whenever new third-party scripts are added.", "how_to_check": "GET the homepage and assert the footer contains an <a> with href matching /privacy or /privacy-policy; GET that href \u2192 200 with non-empty, non-placeholder body. Run a link checker (lychee) to confirm reachability.", "common_mistakes": "Linking a CMP's externally hosted policy (off-domain, bad for E-E-A-T); a generic template that omits the actual tools used; not updating after adding scripts.", "platform_notes": "No platform differences.", "sources": ["https://seolust.com/blog/the-hidden-seo-benefits-of-having-a-privacy-policy-and-terms-page", "https://gdpr.eu/cookies/"] }, { "id": "trust-uptime-monitoring-alerting", "section": "trust", "title": "Uptime monitoring with alerting on key URLs", "severity": "high", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "An uptime service checks the homepage and 2-3 critical pages at 1-5 minute intervals and alerts (email/Slack/PagerDuty) on non-200 status or response time over a threshold (e.g. >3s).", "why": "Undetected downtime serves Googlebot 5xx errors, which can reduce crawl rate or trigger de-indexation, and harms users. Monitoring with alerting is the baseline operational requirement for a launched site.", "fix": "Not an Astro concern. Use Uptime Kuma (self-hosted), Better Stack, or Upptime (GitHub Actions). Monitor https://example.com/, /sitemap-index.xml, and the most critical landing page, each with an alert contact configured.", "how_to_check": "Query the monitoring service API to confirm active monitors with alert contacts, or as a basic auditor check GET the homepage \u2192 200, Content-Type text/html, response time < 3000ms.", "common_mistakes": "Monitoring only the homepage; alert thresholds set too high (30+ min); monitors with no alert contacts (monitoring without alerting is pointless).", "platform_notes": "Cloudflare Health Checks are Enterprise-only (or use a free Workers cron). Vercel exposes deployment status webhooks; pair with an external uptime monitor for continuous checks between deploys.", "sources": ["https://uptimekuma.org/", "https://betterstack.com/community/comparisons/open-source-website-monitoring/"] }, { "id": "trust-broken-link-check", "section": "trust", "title": "Broken-link check pre-launch and scheduled post-launch", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "http_status", "what": "All internal links return 200 (no 404s or redirect chains) before launch, with the check re-run automatically after each deploy or weekly.", "why": "Internal 404s and redirect chains harm UX, waste crawl budget, and dilute PageRank; they are especially common after URL restructuring, migration, or content deletion.", "fix": "At build time run lychee against the output: npx lychee './dist/**/*.html' --base https://example.com. Post-launch schedule lychee https://example.com --recursive via a GitHub Actions cron or post-deploy CI job.", "how_to_check": "Run lychee against ./dist/ or the live URL and assert exit code 0; the report lists URL, source page, and HTTP status for any failures.", "common_mistakes": "Checking internal links only and missing broken external links; not excluding external URLs that legitimately return non-200; not re-running after content changes.", "platform_notes": "Run as a post-deploy step; both Cloudflare Pages and Vercel support post-deploy webhook triggers for CI.", "sources": ["https://github.com/lycheeverse/lychee"] }, { "id": "trust-cookieless-analytics-considered", "section": "trust", "title": "Cookieless, consent-free analytics evaluated before defaulting to GA4", "severity": "medium", "stage": "pre-launch", "automatable": true, "check_type": "body_regex", "what": "Before defaulting to GA4, evaluate whether a cookieless option (Plausible, Cloudflare/Vercel Web Analytics, Fathom, Simple Analytics) meets reporting needs, and avoid running two analytics tools without a clear reason.", "why": "GA4 needs an EU consent banner and loses data to consent rejection (a Plausible study reported GA4 captured ~55.6% of traffic vs Plausible on the same site \u2014 vendor research, disclosed as such). Cookieless tools eliminate that gap; Plausible is GDPR-compliant without a banner per an independent legal assessment.", "fix": "Plausible: <script defer data-domain='example.com' src='https://plausible.io/js/script.js'></script> in BaseLayout.astro head (no is:inline \u2014 external src). Cloudflare Web Analytics: enable in the CF Pages dashboard (manual snippet if a no-transform header is set). Keep GA4 only where Google Ads conversion data is required, with Consent Mode v2.", "how_to_check": "GET page HTML and check <head> for exactly one analytics loader (plausible.io, cloudflareinsights.com, fathom.com, or googletagmanager.com/gtag/js) unless dual-running is intentional. Confirm requests fire in the network tab / the tool's real-time dashboard.", "common_mistakes": "Running GA4 and Plausible together with no purpose (double script weight and compliance overhead); assuming Cloudflare/Vercel Web Analytics is always GDPR-safe without a Schrems II data-transfer check; treating cookieless tools as full event-level conversion analytics.", "platform_notes": "Cloudflare Web Analytics is free and integrated for CF Pages; Vercel Analytics is cookieless (free tier + paid). Both are supplemental when event-level conversion tracking is needed, and both involve US data transfer.", "sources": ["https://plausible.io/cookieless-web-analytics", "https://plausible.io/blog/legal-assessment-gdpr-eprivacy", "https://ethicaldatahub.com/cloudflare-analytics-cookie-banner/"] }, { "id": "trust-ga4-conversion-events", "section": "trust", "title": "GA4 key conversion events configured and verified (if GA4 is used)", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "external_tool", "what": "If GA4 is the analytics platform, at least one conversion event (e.g. generate_lead, form_submit, purchase) is configured, marked as a conversion, and verified firing in DebugView; staging/preview traffic is excluded.", "why": "Pageview data alone is near-useless for business decisions; a GA4 install with no configured conversions has largely wasted the install.", "fix": "Fire the event in the form success handler: gtag('event','generate_lead',{ method:'contact_form' }), then mark it as a conversion in GA4 Admin \u2192 Events. With ClientRouter, re-attach form handlers on each astro:page-load (handlers bound at initial load are lost after client navigation). Gate firing by checking window.location.hostname so staging doesn't pollute data.", "how_to_check": "In GA4 DebugView, submit the form on the live site and assert the conversion event appears within ~30s. Automated: a headless test that submits the form, intercepts the GA4 collect endpoint, and asserts the event name in the payload.", "common_mistakes": "Marking page_view as a conversion; not testing in DebugView; firing conversions in dev/staging; attaching success handlers only at DOMContentLoaded so they're lost after View Transitions.", "platform_notes": "For Cloudflare Pages/Vercel preview deployments, gate firing: if (window.location.hostname === 'example.com') gtag(...).", "sources": ["https://astroseoblog.com/blog/astro-google-analytics-integration-guide", "https://docs.astro.build/en/guides/view-transitions/"] }, { "id": "trust-indexnow-configured", "section": "trust", "title": "IndexNow configured to push changed URLs to Bing and partner engines", "severity": "medium", "stage": "build", "automatable": true, "check_type": "http_status", "what": "An IndexNow API key file is hosted at the site root and changed-page URLs are submitted to the IndexNow endpoint after each build.", "why": "IndexNow removes multi-day crawl delays for Bing, DuckDuckGo, and Yandex by proactively pushing changed URLs; Bing's 2025 guidance positions it as complementary to sitemaps for near-real-time AI-search freshness. Google does not support IndexNow as of 2026.", "fix": "Add the astro-indexnow integration (manual config required \u2014 astro add does not inject values): integrations:[indexnow({ key: process.env.INDEXNOW_KEY })] with site set; place <key>.txt in public/. The plugin walks final HTML at build and submits only changed URLs via hash diffing.", "how_to_check": "GET https://example.com/<key>.txt \u2192 200 with body equal to the key string. After a build, confirm an IndexNow submission in the CI logs, or POST a urlList to https://api.indexnow.org/indexnow and expect 200/202.", "common_mistakes": "Hosting the key only in dev so it's excluded from public/ build output; submitting every build including unchanged pages (use hash diffing).", "platform_notes": "Both platforms run the Astro build before deploy so the hook fires at build time. Set INDEXNOW_KEY in the CF Pages dashboard or Vercel Project Settings \u2192 Environment Variables.", "sources": ["https://github.com/velohost/astro-indexnow", "https://blog.cloudflare.com/cloudflare-now-supports-indexnow/"] }, { "id": "antipatterns-no-cloaking", "section": "antipatterns", "title": "Do not cloak or show different content to crawlers than to users", "severity": "critical", "stage": "build", "automatable": true, "check_type": "manual", "what": "Never serve materially different content, markup, or redirects to Googlebot/Bingbot (detected by user-agent or IP) than you serve to real users. This includes server-rendering keyword-rich HTML only for bots while showing users something else.", "why": "Cloaking is an explicit violation of Google's spam policies and can trigger manual actions or full deindexing. With Astro SSR/edge functions it is easy to accidentally (or deliberately) branch on user-agent; the safe rule is parity for everyone.", "fix": "In Astro, render the same HTML regardless of user-agent. Do not branch SSR output, redirects, or `Astro.request.headers.get('user-agent')` logic to give bots special content. If you need bot-specific behavior (e.g. prerendering for JS-heavy widgets), ensure the visible content is identical to what users get. Geo/locale redirects must apply equally to bots and users and should be reversible.", "how_to_check": 'Fetch a page twice with a normal browser UA and with `Googlebot` UA and diff the rendered HTML/main content and final URL; any meaningful difference in body content or redirect target is cloaking. Use Google Search Console URL Inspection ("View crawled page") and compare to the live page a user sees.', "common_mistakes": "User-agent sniffing to swap content; redirecting bots to a different page than users; injecting hidden keyword blocks only into the SSR response. Note: serving WebP/AVIF or compression by Accept header is NOT cloaking.", "platform_notes": "Both Vercel Functions and Cloudflare Pages Functions expose the request UA easily; resist the temptation to branch content on it.", "sources": ["https://developers.google.com/search/docs/essentials/spam-policies#cloaking", "https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering"] }, { "id": "antipatterns-no-indexable-staging-preview", "section": "antipatterns", "title": "Never let staging or preview deployments get indexed", "severity": "critical", "stage": "pre-launch", "automatable": true, "check_type": "http_header", "what": "Preview and staging URLs (Cloudflare Pages *.pages.dev preview aliases, Vercel *.vercel.app preview deployments, branch deploys) must not be crawlable or indexable, and they must not compete with the production domain.", "why": "Indexed staging/preview domains create exact-duplicate content that splits ranking signals, can outrank or replace the canonical production domain in results, and may leak unfinished or confidential content. This is one of the most common and most damaging launch mistakes.", "fix": 'Gate non-production environments with HTTP Basic Auth or platform access protection so crawlers never reach them, and emit `X-Robots-Tag: noindex, nofollow` plus a `robots.txt` `Disallow: /` on those hosts only. In Astro, branch on the deploy context: read `import.meta.env.PROD`/a custom `PUBLIC_ENV` var (or `CF_PAGES_BRANCH` / `VERCEL_ENV`) and conditionally render `<meta name="robots" content="noindex">` and serve a blocking robots.txt for any host that is not the production domain. Never hardcode noindex into shared layout where it can leak to production.', "how_to_check": "Request a preview URL (e.g. a *.vercel.app or *.pages.dev preview) and assert it returns `X-Robots-Tag: noindex` (or 401 behind auth) and a `robots.txt` with `Disallow: /`; then assert the production domain does NOT carry those. Also `site:*.vercel.app yourbrand` / `site:*.pages.dev` in Google to confirm nothing leaked.", "common_mistakes": "Hardcoding noindex globally and forgetting to strip it for production; protecting the canonical production preview alias but leaving per-branch preview aliases open; relying only on robots.txt (which blocks crawl but not indexing of already-known URLs).", "platform_notes": "Vercel: set Deployment Protection (Vercel Authentication) on Preview/branch deployments; use `VERCEL_ENV` (production|preview|development) to branch. Cloudflare Pages: enable Access policy on preview deployments and branch on `CF_PAGES_BRANCH`; the production alias is the only one that should be public.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/block-indexing", "https://vercel.com/docs/security/deployment-protection", "https://developers.cloudflare.com/pages/configuration/preview-deployments/"] }, { "id": "antipatterns-no-buying-or-spammy-links", "section": "antipatterns", "title": "Don't buy links or build spammy link schemes", "severity": "high", "stage": "post-launch", "automatable": false, "check_type": "manual", "what": "Do not participate in link schemes: paid links that pass PageRank, large-scale guest-post/article spam for links, link exchanges, PBNs, or sitewide footer/widget links with keyword-rich anchors.", "why": "Link schemes are a Google spam policy violation that can trigger manual actions and algorithmic suppression. For a freshly launched site this is a common growth-hack temptation that risks the whole domain.", "fix": 'Earn links via genuinely useful content and outreach. Any paid or sponsored/affiliate link you control must be marked `rel="sponsored"` or `rel="nofollow"`; user-generated links should use `rel="ugc"`. Set these attributes on the relevant `<a>` tags in your Astro components/MDX.', "how_to_check": 'Manual link-profile review (Search Console Links report / a backlink tool) for unnatural anchor patterns and known link-farm sources; audit outbound paid/affiliate links for missing `rel="sponsored"`/`nofollow`.', "common_mistakes": "Buying a backlink package on launch; mass guest posting with exact-match anchors; forgetting rel=sponsored on affiliate links.", "sources": ["https://developers.google.com/search/docs/essentials/spam-policies#link-spam", "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"] }, { "id": "antipatterns-no-doorway-pages", "section": "antipatterns", "title": "Avoid doorway pages and mass-generated thin location/keyword pages", "severity": "high", "stage": "build", "automatable": false, "check_type": "manual", "what": 'Do not generate large sets of near-identical, low-value pages that exist only to rank for permutations of keywords or locations (e.g. "[service] in [city]" templated pages with swapped tokens and no unique substance) that all funnel users to the same destination.', "why": "Doorway pages are a named Google spam policy violation. Astro's content collections and `getStaticPaths` make it trivially easy to programmatically spin up thousands of templated pages, which is exactly the pattern Google penalizes when the pages lack unique value.", "fix": "When using `getStaticPaths` to fan out pages, ensure each generated page has substantively unique, useful content (unique copy, data, media) and a distinct intent. Consolidate thin permutations into fewer richer pages. If pages must exist for navigation but add no search value, mark them `noindex`.", "how_to_check": 'Sample a set of programmatically generated routes and compute body-text similarity; high cross-page similarity with only token substitution flags doorway/thin patterns. Manually review whether each templated page would stand alone as useful. Watch Search Console for "Thin content" / manual actions.', "common_mistakes": "Generating a page per city/keyword from a spreadsheet with identical boilerplate; auto-generating tag/filter pages with near-zero unique content and leaving them indexable.", "sources": ["https://developers.google.com/search/docs/essentials/spam-policies#doorways", "https://developers.google.com/search/docs/essentials/spam-policies#scaled-content-abuse"] }, { "id": "antipatterns-no-hidden-text-keyword-stuffing", "section": "antipatterns", "title": "No hidden text, sneaky links, or keyword stuffing", "severity": "high", "stage": "build", "automatable": true, "check_type": "body_regex", "what": "Do not hide text or links from users to manipulate rankings (white-on-white text, `display:none`/`visibility:hidden`/off-screen positioning used to stash keywords, 1px fonts, alt-text stuffed with keywords) and do not stuff unnatural repeated keyword lists into copy, headings, or meta.", "why": "Hidden text and keyword stuffing are direct spam-policy violations that risk manual actions, and they hurt real UX and accessibility. Modern Google ranks on semantic relevance, so stuffing provides no upside and real downside.", "fix": "Write natural prose for humans. Use CSS hiding only for genuine UX patterns (accessible toggles, screen-reader-only labels with real meaning), not to conceal keyword text. Keep `alt` attributes descriptive of the image, not keyword lists. Remove any visually-hidden blocks whose only purpose is keywords.", "how_to_check": "Scan rendered HTML/CSS for text nodes with near-invisible styling (color matching background, font-size <= 1px, large negative text-indent, off-screen absolute positioning containing body keywords). Compute keyword density on main content and flag unnatural repetition; check for stuffed alt attributes.", "common_mistakes": "Stashing a keyword paragraph in a `display:none` div; repeating the target phrase dozens of times; stuffing meta description or alt text with comma-separated keywords.", "sources": ["https://developers.google.com/search/docs/essentials/spam-policies#hidden-text-and-links", "https://developers.google.com/search/docs/essentials/spam-policies#keyword-stuffing"] }, { "id": "antipatterns-no-blocking-css-js-in-robots", "section": "antipatterns", "title": "Don't block CSS, JS, or asset directories in robots.txt", "severity": "medium", "stage": "build", "automatable": true, "check_type": "robots", "what": "Do not `Disallow` your CSS, JavaScript, image, or `_astro`/build asset directories in robots.txt. Google needs to fetch these to render and evaluate the page.", "why": "Blocking render-critical resources prevents Googlebot from seeing the page as users do, which can cause broken rendering evaluation, missed content, and mobile-usability issues. It's a legacy practice from when crawlers didn't render JS.", "fix": "Keep robots.txt minimal: allow asset paths (including Astro's `/_astro/` hashed bundle directory and `/images/`). Only disallow truly non-public or infinite-crawl-space paths (e.g. faceted-search query URLs). Generate robots.txt via an Astro endpoint or a vetted integration rather than hand-copying an old one.", "how_to_check": 'Fetch `/robots.txt` and assert it does not `Disallow` `/_astro/`, `*.css`, `*.js`, or image directories; cross-check with Search Console URL Inspection "Page resources" for blocked render resources.', "common_mistakes": "Pasting a CMS-era robots.txt that blocks `/assets/` or `/js/`; disallowing the whole site (`Disallow: /`) on production by accident.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/robots/intro", "https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt"] }, { "id": "antipatterns-no-fake-or-misused-structured-data", "section": "antipatterns", "title": "Don't add fake, invisible, or irrelevant structured data", "severity": "medium", "stage": "build", "automatable": true, "check_type": "json_ld", "what": "Do not mark up content that isn't visible on the page, fabricate reviews/ratings, apply schema types that don't match the page (e.g. Product/Recipe schema on a page that is neither), or self-serve aggregate review markup. This is structured-data spam.", "why": "Misleading or invisible structured data violates Google's structured-data guidelines and can cause a manual action that strips ALL rich results from the site, not just the bad page.", "fix": 'Only emit JSON-LD that describes content actually present and visible on the page. Build your `<script type="application/ld+json">` from the same data you render (e.g. content collection frontmatter), keep types accurate (Article, BreadcrumbList, Organization, etc.), and don\'t inject self-authored review/rating markup.', "how_to_check": "Validate every page's JSON-LD with the Rich Results Test / Schema.org validator; assert each declared entity's key fields correspond to on-page visible content, and flag review/rating, Product, or FAQ markup that has no matching visible content.", "common_mistakes": "Copy-pasting a Product schema block onto blog pages; fabricating aggregateRating; marking up FAQ content that isn't shown to users.", "sources": ["https://developers.google.com/search/docs/appearance/structured-data/sd-policies", "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"] }, { "id": "antipatterns-no-fid-era-cwv-advice", "section": "antipatterns", "title": "Optimize INP, not the retired FID metric", "severity": "medium", "stage": "post-launch", "automatable": true, "check_type": "lighthouse", "what": "Do not target First Input Delay (FID) \u2014 it was retired as a Core Web Vital in March 2024 and replaced by Interaction to Next Paint (INP). Advice and tooling that still optimize for FID are out of date.", "why": "FID only measured input delay of the first interaction and was easy to pass while the page still felt sluggish. INP measures responsiveness across all interactions and is the current ranking-relevant CWV, so optimizing for the old metric misses real UX problems.", "fix": "Measure and optimize INP (target <= 200ms, plus LCP <= 2.5s and CLS <= 0.1). In Astro, leverage its zero/low-JS default: ship HTML-first, use Islands with the lightest viable `client:*` directive (`client:visible`/`client:idle` over `client:load`), avoid hydrating large interactive trees, and break up long tasks. Use the field-data INP from CrUX/Search Console, not just lab FID.", "how_to_check": "Run Lighthouse / PageSpeed Insights and CrUX field data and assert INP is reported and within budget; flag any config, third-party script, or doc still referencing FID as the responsiveness target.", "common_mistakes": "Reporting a passing FID and declaring CWV done; following 2022-era guides that never mention INP; over-hydrating Astro islands with `client:load` everywhere.", "sources": ["https://web.dev/blog/inp-cwv-march-12", "https://web.dev/articles/inp", "https://docs.astro.build/en/reference/directives-reference/#client-directives"] }, { "id": "antipatterns-no-noindex-plus-disallow-conflict", "section": "antipatterns", "title": "Never combine noindex with a robots.txt Disallow on the same URL", "severity": "medium", "stage": "build", "automatable": true, "check_type": "robots", "what": "Do not try to deindex a page by both `noindex`-ing it and `Disallow`-ing it in robots.txt. If the URL is blocked from crawling, Google can't see the noindex directive, so the page can still get indexed (URL-only) and won't drop out.", "why": "This is a self-defeating, extremely common pattern. The robots block prevents Google from reading the very tag that would remove the page, so the page lingers in the index as a thin URL-only entry.", "fix": 'To remove a page from the index: allow it to be crawled and serve `<meta name="robots" content="noindex">` (or `X-Robots-Tag: noindex` header). Only after it has dropped out should you consider disallowing it. To merely save crawl budget on never-index junk, disallow is fine \u2014 but don\'t expect existing indexed URLs to disappear from a disallow alone.', "how_to_check": "Cross-reference: for each URL carrying noindex, assert it is NOT also Disallowed in robots.txt. Flag any URL that is both noindex and robots-blocked.", "common_mistakes": "Adding both 'just to be safe'; using robots.txt to remove an already-indexed page instead of noindex; disallowing a path then wondering why it's still in search results.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/block-indexing", "https://developers.google.com/search/docs/crawling-indexing/robots/intro"] }, { "id": "antipatterns-no-exact-match-domain-spam", "section": "antipatterns", "title": "Don't rely on exact-match domains or keyword-stuffed URLs", "severity": "low", "stage": "build", "automatable": false, "check_type": "manual", "what": "Do not assume a keyword-stuffed exact-match domain (e.g. best-cheap-running-shoes-online.com) or hyphen-laden keyword URLs will rank. Google's EMD update (2012) removed the boost low-quality exact-match domains used to get.", "why": "Choosing a brand strategy around keyword domains is a persistent myth; it produces a spammy, low-trust brand and no ranking advantage. Worse, over-optimized hyphenated keyword URLs read as spam to users.", "fix": "Pick a short, memorable, brandable domain. Keep URL slugs clean and descriptive but human (`/running-shoes`, not `/best-cheap-running-shoes-online-2026`). In Astro, derive slugs from content collection IDs/titles and avoid jamming keywords into the path.", "how_to_check": "Manual review of domain and slug strategy: flag domains/slugs that are long strings of hyphenated target keywords rather than a brand + concise topic.", "common_mistakes": "Buying an EMD expecting a ranking head start; generating slugs that concatenate every keyword; stuffing dates/keywords into permalinks.", "sources": ["https://developers.google.com/search/docs/crawling-indexing/url-structure", "https://www.searchenginejournal.com/google-emd-update/"] }, { "id": "antipatterns-no-keywords-meta-tag", "section": "antipatterns", "title": "Drop the keywords meta tag (and other dead meta SEO tags)", "severity": "low", "stage": "build", "automatable": true, "check_type": "html_head", "what": 'Do not add `<meta name="keywords">`; it has been ignored by Google for ranking since 2009. Also skip other defunct ranking meta tags (e.g. `<meta name="revisit-after">`, `<meta name="author">` as an SEO signal, generic `<meta name="distribution">`).', "why": "These tags provide zero ranking benefit, clutter the head, and a populated keywords tag visibly exposes your target keyword list to competitors. Including them signals outdated SEO advice.", "fix": 'Remove any `<meta name="keywords">` from your Astro layout/head. Keep only meta tags that do something: `<title>`, `<meta name="description">`, robots, canonical, viewport, charset, and Open Graph/Twitter tags. Centralize head tags in a single `<BaseHead>` component so dead tags don\'t creep back in.', "how_to_check": 'Parse the HTML `<head>` and assert `<meta name="keywords">` (and other deprecated SEO meta tags) are absent across pages.', "common_mistakes": "Copying a 2010-era head template; an SEO plugin or CMS field that re-injects a keywords tag.", "sources": ["https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag", "https://developers.google.com/search/docs/crawling-indexing/special-tags"], "fix_plain": 'Remove `<meta name="keywords">`. Keep only head tags that do something: `<title>`, the description, robots, canonical, viewport, charset, and Open Graph / Twitter tags. Build them in one shared head template so dead tags do not come back.' }, { "id": "antipatterns-no-rel-next-prev-for-google", "section": "antipatterns", "title": "Don't rely on rel=next/prev as a Google SEO tactic", "severity": "low", "stage": "build", "automatable": true, "check_type": "html_head", "what": 'Do not add `<link rel="next">`/`<link rel="prev">` expecting Google to use them for pagination \u2014 Google dropped support in 2019 and does not crawl URLs discovered only via these hints. They are not an SEO requirement.', "why": "Treating rel=next/prev as a Google ranking/indexing mechanism is a myth that wastes effort and can hide pagination behind links Google ignores. (They remain harmless and may still help Bing and assistive tech, so this is a low-severity 'don't depend on it' rather than 'never use it'.)", "fix": "For paginated Astro routes built with `paginate()`/`getStaticPaths`, give each page a self-referencing canonical and ensure every paginated URL is reachable via crawlable in-page `<a href>` links (and listed in the sitemap) so Google can discover them independently of rel=next/prev. Keep rel=next/prev only if you specifically care about Bing or accessibility.", "how_to_check": "Parse the head: if rel=next/prev are present, verify paginated pages are ALSO linked via real anchors and present in the sitemap (so discovery doesn't depend on the hints). Confirm each paginated page has a self-canonical to itself, not to page 1.", "common_mistakes": "Canonicalizing every paginated page to page 1 (drops deep pages from the index); using rel=next/prev as the only link between pages so Google never crawls them.", "sources": ["https://developers.google.com/search/blog/2019/03/two-pages-in-one-or-pagination", "https://ahrefs.com/blog/rel-prev-next-pagination/"] }] };

// audit/lib/runner.mjs
async function loadRules() {
  return rules_data_default;
}
var SEV_WEIGHT = { critical: 5, high: 3, medium: 2, low: 1 };
var SEV_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };
var BLOCKERS = [
  "crawlability-no-disallow-all-production",
  "crawlability-bots-not-blocked-by-firewall",
  "crawlability-content-in-initial-html",
  "crawlability-no-accidental-noindex",
  "crawlability-ai-crawler-policy-intentional",
  "crawlability-404-real-status",
  "crawlability-sitemap-present-and-served",
  "crawlability-sitemap-only-indexable-canonical-urls",
  "foundations-robots-txt-200-text-plain"
];
function fixFor(rule, framework) {
  if (framework.id === "astro") return rule.fix;
  const hint = frameworkHint(rule.id, framework.id);
  const plain = rule.fix_plain;
  if (hint && plain) return `${plain}

${hint}`;
  if (hint || plain) return hint || plain;
  return rule.fix ? `Astro example (adapt it to your stack): ${rule.fix}` : rule.fix;
}
async function runAudit(target, opts = {}) {
  try {
    return await audit(target, opts);
  } finally {
    setUserAgent(null);
  }
}
async function audit(target, opts) {
  const rules = await loadRules();
  const ctx = await buildContext(target, opts);
  const framework = ctx.framework;
  const notAstro = framework.id !== "astro";
  if (opts.pageSpeedApiKey) {
    const psi = await runPsi(ctx.homepage.url, opts.pageSpeedApiKey, "mobile");
    ctx.psi = psi.ok ? psi : null;
    ctx.psiError = psi.ok ? null : psi.error;
  }
  const bySection = /* @__PURE__ */ new Map();
  const totals = { pass: 0, fail: 0, warn: 0, manual: 0, skip: 0, total: 0 };
  let earned = 0, possible = 0;
  for (const rule of rules.rules) {
    let res;
    const fn = CHECKS[rule.id];
    if (rule.astro_only && notAstro) {
      res = { status: "skip", detail: `Astro-only rule. This site runs on ${framework.name}.` };
    } else if (fn) {
      try {
        res = await fn(ctx);
      } catch (e) {
        res = { status: "warn", detail: "Auto-check error: " + (e?.message || e) };
      }
    } else if (rule.check_type === "lighthouse") {
      res = { status: "manual", detail: (ctx.psi ? "" : "Needs Lighthouse/PSI (add PAGESPEED_API_KEY). ") + rule.how_to_check };
    } else {
      res = { status: "manual", detail: rule.how_to_check };
    }
    const entry = {
      id: rule.id,
      title: notAstro && rule.title_plain || rule.title,
      severity: rule.severity,
      stage: rule.stage,
      automatable: rule.automatable,
      check_type: rule.check_type,
      status: res.status,
      detail: res.detail || "",
      evidence: res.evidence || void 0,
      fix: fixFor(rule, framework),
      docs: rule.sources && rule.sources[0] || void 0
    };
    totals[res.status] = (totals[res.status] || 0) + 1;
    totals.total++;
    if (res.status === "pass" || res.status === "fail" || res.status === "warn") {
      const w = SEV_WEIGHT[rule.severity] || 1;
      possible += w;
      earned += res.status === "pass" ? w : res.status === "warn" ? w * 0.5 : 0;
    }
    if (!bySection.has(rule.section)) bySection.set(rule.section, []);
    bySection.get(rule.section).push(entry);
  }
  const sections = rules.sections.filter((s) => bySection.has(s.key)).map((s) => ({ key: s.key, name: s.name, description: s.description, results: bySection.get(s.key) }));
  const score = possible ? Math.round(earned / possible * 100) : 100;
  const seen = /* @__PURE__ */ new Set();
  const rank = (r) => {
    const b = BLOCKERS.indexOf(r.id);
    if (b >= 0) return b;
    return BLOCKERS.length + (r.status === "fail" ? 0 : 10) + SEV_ORDER[r.severity];
  };
  const topIssues = sections.flatMap((s) => s.results).filter((r) => r.status === "fail" && SEV_ORDER[r.severity] <= 1 || r.status === "warn" && (r.severity === "critical" || BLOCKERS.includes(r.id))).sort((a, b) => rank(a) - rank(b)).filter((r) => {
    if (seen.has(r.detail)) return false;
    seen.add(r.detail);
    return true;
  }).map((r) => ({ id: r.id, title: r.title, severity: r.severity, status: r.status, detail: r.detail }));
  return {
    target: ctx.homepage.url,
    input: target,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    score,
    totals,
    topIssues,
    pagesAudited: ctx.pages.map((p) => p.url),
    meta: {
      rulesVersion: rules.rulesVersion,
      automatedChecks: Object.keys(CHECKS).length,
      totalRules: rules.rules.length,
      framework,
      render: ctx.render,
      sampleSource: ctx.sampleSource,
      sitemapUrls: ctx.sitemap.urls.length,
      sitemapUrlsChecked: ctx.sitemapCrawl.checked || 0,
      userAgent: ctx.userAgent,
      userAgentBlocked: ctx.uaFallback ? ctx.uaFallback.blockedStatus : null,
      canonicalSwitch: ctx.canonicalSwitch || null,
      psi: ctx.psi ? ctx.psi.strategy : null,
      psiError: ctx.psiError || null
    },
    sections
  };
}

// audit/lib/report-html.mjs
var ICON = { pass: "&#10003;", fail: "&#10007;", warn: "!", manual: "&#9680;", skip: "&#8211;" };
var esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function renderHtml(report) {
  const col = report.score >= 90 ? "#2fbf71" : report.score >= 70 ? "#e9a93c" : "#ef5d5d";
  const t = report.totals;
  const pill = (k, n, label) => `<span class="pill"><i class="dot ${k}"></i>${n || 0} ${label}</span>`;
  const sections = report.sections.map((sec) => {
    const rows = sec.results.map((x) => `
      <div class="row">
        <div class="st ${x.status}">${ICON[x.status] || "?"}</div>
        <div>
          <div class="ti">${esc(x.title)}</div>
          <div class="mt"><span class="bd sev-${x.severity}">${x.severity}</span><span class="bd">${esc(x.id)}</span><span class="bd">${esc(x.stage)}</span></div>
          ${x.detail ? `<div class="de">${esc(x.detail)}</div>` : ""}
          ${x.evidence ? `<pre class="ev">${esc(x.evidence)}</pre>` : ""}
          ${(x.status === "fail" || x.status === "warn" || x.status === "manual") && x.fix ? `<details class="fx"><summary>How to fix</summary><pre>${esc(x.fix)}</pre>${x.docs ? `<a href="${esc(x.docs)}" target="_blank" rel="noopener">Docs &#8599;</a>` : ""}</details>` : ""}
        </div>
      </div>`).join("");
    const failN = sec.results.filter((r) => r.status === "fail").length;
    return `<section><h2>${esc(sec.name)} <span class="ct">${sec.results.length} checks${failN ? " \xB7 " + failN + " failed" : ""}</span></h2><div class="panel">${rows}</div></section>`;
  }).join("");
  const m2 = report.meta || {};
  const coverage = m2.framework ? [
    `Stack: ${m2.framework.name}${m2.framework.id === "astro" ? "" : " (Astro-only rules skipped)"}`,
    `${report.pagesAudited.length} page(s) audited in depth`,
    `${m2.sitemapUrlsChecked} of ${m2.sitemapUrls} sitemap URLs checked`,
    m2.render?.pages ? `${m2.render.pages} page(s) compared with their JavaScript-rendered version` : "JavaScript rendering off"
  ].join(" \xB7 ") : "";
  const top = (report.topIssues || []).length ? `<section><h2>Fix these first <span class="ct">${report.topIssues.length}</span></h2><div class="panel">${report.topIssues.map((x) => `
      <div class="row"><div class="st ${x.status}">${ICON[x.status]}</div><div><div class="ti">${esc(x.title)}</div><div class="mt"><span class="bd sev-${x.severity}">${x.severity}</span></div><div class="de">${esc(x.detail)}</div></div></div>`).join("")}</div></section>` : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>SEO Audit \xB7 ${esc(report.target)}</title><style>
:root{--bg:#0b0f17;--panel:#121826;--panel2:#161d2e;--border:#232c40;--text:#e6ebf4;--muted:#8a96ad;--pass:#2fbf71;--warn:#e9a93c;--fail:#ef5d5d;--manual:#5aa9e6;--skip:#5b6678}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.wrap{max-width:1000px;margin:0 auto;padding:32px 20px 80px}h1{font-size:20px;margin:0 0 4px}.sub{color:var(--muted);font-size:13px;margin-bottom:24px}
.panel{background:var(--panel);border:1px solid var(--border);border-radius:12px;overflow:hidden}
.summary{display:flex;gap:24px;align-items:center;padding:24px;margin-bottom:16px}
.ring{width:128px;height:128px;border-radius:50%;background:conic-gradient(${col} ${report.score}%,#1d2536 0);display:grid;place-items:center;position:relative;flex:none}
.ring::before{content:"";position:absolute;inset:12px;border-radius:50%;background:var(--panel)}.ring b{position:relative;font-size:34px}.ring small{position:relative;color:var(--muted);display:block;text-align:center;margin-top:-6px}
.totals{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.pill{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid var(--border);border-radius:999px;background:var(--panel2);font-size:13px;font-weight:600}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block}.dot.pass{background:var(--pass)}.dot.fail{background:var(--fail)}.dot.warn{background:var(--warn)}.dot.manual{background:var(--manual)}.dot.skip{background:var(--skip)}
section{margin-top:22px}h2{font-size:15px;margin:0 0 10px}.ct{color:var(--muted);font-weight:500;font-size:12px}
.row{display:grid;grid-template-columns:26px 1fr;gap:12px;padding:14px 16px;border-top:1px solid var(--border)}.row:first-child{border-top:none}
.st{width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-weight:800;color:#06101a}.st.pass{background:var(--pass)}.st.fail{background:var(--fail);color:#fff}.st.warn{background:var(--warn)}.st.manual{background:var(--manual)}.st.skip{background:var(--skip);color:#cfd6e4}
.ti{font-weight:600}.mt{display:flex;gap:8px;margin-top:3px;flex-wrap:wrap}.bd{font-size:11px;padding:2px 8px;border:1px solid var(--border);border-radius:999px;color:var(--muted)}.bd.sev-critical{color:#ffd0d0;background:#2a1717;border-color:#5a2a2a}.bd.sev-high{color:#ffe6c2;background:#261d11;border-color:#5a4326}
.de{color:var(--muted);font-size:13.5px;margin-top:6px}.ev,.fx pre{background:#0e1422;border:1px solid var(--border);border-radius:8px;padding:10px;margin-top:8px;overflow-x:auto;font:12.5px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap}
.fx{margin-top:8px}.fx summary{cursor:pointer;color:#6d8bff}a{color:#6d8bff}
</style></head><body><div class="wrap">
<h1>SEO Launch Audit</h1><div class="sub">${esc(report.target)} \xB7 ${esc(new Date(report.generatedAt).toLocaleString())} \xB7 ${report.pagesAudited.length} page(s) \xB7 rules ${esc(report.meta.rulesVersion)}</div>
<div class="panel summary"><div class="ring"><div><b>${report.score}</b><small>/ 100</small></div></div>
<div><div style="font-weight:700;font-size:16px;margin-bottom:8px">${esc(report.target)}</div>
<div class="totals">${pill("pass", t.pass, "Passed")}${pill("fail", t.fail, "Failed")}${pill("warn", t.warn, "Warnings")}${pill("manual", t.manual, "Manual")}${pill("skip", t.skip, "Skipped")}</div>
${coverage ? `<div class="de">${esc(coverage)}</div>` : ""}</div></div>
${top}
${sections}
<div class="sub" style="margin-top:30px">Generated by SEO Launch Kit \xB7 ${report.totals.total} checks \xB7 ${report.meta.automatedChecks} automated</div>
</div></body></html>`;
}

// audit/lib/card.mjs
var esc2 = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
var ROWS = [
  ["crawlability-content-in-initial-html", "Content is in the HTML, not JavaScript-only", "Content only appears after JavaScript runs", "Part of the content needs JavaScript"],
  ["crawlability-no-disallow-all-production", "robots.txt lets Google and Bing in", "robots.txt blocks search engines", "robots.txt is missing or blocks some pages"],
  ["crawlability-bots-not-blocked-by-firewall", "No firewall block for search or AI crawlers", "A firewall refuses crawlers", "A firewall refuses some crawlers"],
  ["crawlability-ai-crawler-policy-intentional", "ChatGPT, Claude and Perplexity are allowed", "robots.txt blocks AI search crawlers", "robots.txt blocks AI search crawlers"],
  ["crawlability-no-accidental-noindex", "No page is set to noindex", "Pages are set to noindex", "Pages are set to noindex"],
  ["crawlability-sitemap-only-indexable-canonical-urls", "Every sitemap URL can be indexed", "The sitemap lists URLs that cannot be indexed", "The sitemap has URLs to check"],
  ["crawlability-404-real-status", "Missing pages return a real 404", "Missing pages return 200 (soft 404)", "Missing pages return an odd status"],
  ["urls-no-duplicate-url-versions", "One address per page (www, http, slash)", "Other addresses serve a copy of the site", "Other addresses are joined in a weak way"]
];
function rowsFor(report) {
  const byId = Object.fromEntries(report.sections.flatMap((s) => s.results).map((r) => [r.id, r]));
  const m2 = report.meta || {};
  const note = {
    "crawlability-content-in-initial-html": m2.render?.pages ? `${m2.render.pages} pages rendered` : "raw HTML",
    "crawlability-bots-not-blocked-by-firewall": "8 crawlers tested",
    "crawlability-no-accidental-noindex": `${m2.sitemapUrlsChecked || report.pagesAudited.length} pages`,
    "crawlability-sitemap-only-indexable-canonical-urls": m2.sitemapUrls ? `${m2.sitemapUrlsChecked} of ${m2.sitemapUrls} URLs` : ""
  };
  return ROWS.map(([id, ok, bad, weak]) => {
    let r = byId[id];
    if (id === "crawlability-sitemap-only-indexable-canonical-urls" && r?.status === "skip") {
      return { status: "fail", text: "No XML sitemap found", note: "" };
    }
    const status = r?.status || "manual";
    let text = status === "pass" ? ok : status === "fail" ? bad : status === "warn" ? weak : `${ok}: not tested`;
    let side = status === "manual" || status === "skip" ? "" : note[id] || "";
    if (id === "urls-no-duplicate-url-versions" && (status === "warn" || status === "fail")) {
      const mark = status === "fail" ? "FAIL" : "warn";
      const which = String(r.evidence || "").split("\n").filter((l) => l.startsWith(mark)).map((l) => l.slice(4).trim().split(/\s{2,}|\s+https?:/)[0].trim());
      if (which.length && status === "warn") text = `${which.length} other address${which.length > 1 ? "es" : ""} could redirect better`;
      side = which.slice(0, 2).join(", ");
    }
    return { status, text, note: side };
  });
}
function renderCard(report) {
  const rows = rowsFor(report);
  const t = report.totals;
  const host = (() => {
    try {
      return new URL(report.target).hostname.replace(/^www\./, "");
    } catch {
      return report.target;
    }
  })();
  const blockers = rows.filter((r) => r.status === "fail").length;
  const weak = rows.filter((r) => r.status === "warn").length;
  const verdict = blockers ? `${blockers} of 8 crawl and indexing checks fail.` : weak ? `No blocker found. ${weak} thing${weak > 1 ? "s" : ""} to tighten.` : "Yes. No crawl or indexing blocker found.";
  const tone = blockers ? "fail" : weak ? "warn" : "pass";
  const scored = (t.pass || 0) + (t.warn || 0) + (t.fail || 0) || 1;
  const pct = (n) => `${(n || 0) / scored * 100}%`;
  const date = new Date(report.generatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const icon = { pass: "\u2713", fail: "\u2715", warn: "!", manual: "\u2013", skip: "\u2013" };
  const size = host.length > 22 ? 34 : host.length > 15 ? 44 : 56;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1200"><meta name="robots" content="noindex">
<title>SEO audit card \xB7 ${esc2(host)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#0E1116;--panel:#151A22;--line:#232A35;--text:#EEF1F5;--muted:#8B93A1;--brand:#FF6A1F;--pass:#3DDC84;--warn:#F5B83D;--fail:#FF5A52;--skip:#5B6472}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:675px;background:var(--bg);color:var(--text);font-family:Geist,Inter,-apple-system,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
.mono{font-family:"Geist Mono","SF Mono",ui-monospace,Menlo,monospace}
.card{position:relative;width:1200px;height:675px;display:grid;grid-template-columns:392px 1fr;grid-template-rows:1fr 64px}
.left{padding:44px 40px 0 48px;border-right:1px solid var(--line);display:flex;flex-direction:column}
.kicker{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500}
.host{font-size:${size}px;font-weight:800;letter-spacing:-.03em;line-height:1.02;margin-top:12px;overflow-wrap:anywhere}
.stack{margin-top:14px;font-size:16px;color:var(--muted)}
.score{margin-top:auto;display:flex;align-items:baseline;gap:10px}
.score b{font-size:168px;font-weight:800;letter-spacing:-.06em;line-height:.86;color:var(--${tone === "fail" ? "fail" : report.score >= 90 ? "pass" : report.score >= 70 ? "warn" : "fail"})}
.score span{font-size:30px;color:var(--muted);font-weight:500}
.track{display:flex;height:10px;border-radius:99px;overflow:hidden;background:var(--line);margin-top:26px;gap:3px}
.track i{display:block;height:100%}.track .p{background:var(--pass)}.track .w{background:var(--warn)}.track .f{background:var(--fail)}
.totals{display:flex;gap:22px;margin:16px 0 34px;font-size:15px;color:var(--muted)}
.totals b{color:var(--text);font-weight:600}
.right{padding:44px 48px 0 44px;display:flex;flex-direction:column}
h1{font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.15}
.verdict{margin-top:8px;font-size:19px;font-weight:500;color:var(--${tone})}
.rows{margin-top:22px;display:flex;flex-direction:column}
.row{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:12px;padding:11.5px 0;border-top:1px solid var(--line);font-size:19px}
.dot{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:800;color:#0B0E12}
.dot.pass{background:var(--pass)}.dot.warn{background:var(--warn)}.dot.fail{background:var(--fail);color:#fff}.dot.manual,.dot.skip{background:var(--skip);color:#fff}
.row .n{font-size:14px;color:var(--muted)}
.row.fail .t{color:var(--fail);font-weight:600}.row.warn .t{color:var(--warn)}.row.manual .t,.row.skip .t{color:var(--muted)}
.foot{grid-column:1 / -1;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 48px;font-size:15px;color:var(--muted)}
.foot b{color:var(--text);font-weight:600}.foot .mk{color:var(--brand);font-weight:700}
.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--brand);margin-right:10px;box-shadow:0 0 0 4px rgba(255,106,31,.18)}
</style></head><body><div class="card">
  <div class="left">
    <div class="kicker">Technical SEO audit</div>
    <div class="host">${esc2(host)}</div>
    <div class="stack">${esc2([report.meta?.framework?.id && report.meta.framework.id !== "unknown" && report.meta.framework.id !== "spa" ? report.meta.framework.name : "", report.meta?.sitemapUrls ? `${report.meta.sitemapUrls} URLs in the sitemap` : ""].filter(Boolean).join(" \xB7 "))}</div>
    <div class="score"><b class="mono">${report.score}</b><span class="mono">/100</span></div>
    <div class="track"><i class="p" style="width:${pct(t.pass)}"></i><i class="w" style="width:${pct(t.warn)}"></i><i class="f" style="width:${pct(t.fail)}"></i></div>
    <div class="totals mono"><span><b>${t.pass || 0}</b> pass</span><span><b>${t.warn || 0}</b> warn</span><span><b>${t.fail || 0}</b> fail</span></div>
  </div>
  <div class="right">
    <h1>Can Google and AI assistants read this site?</h1>
    <div class="verdict">${esc2(verdict)}</div>
    <div class="rows">${rows.map((r) => `
      <div class="row ${r.status}"><div class="dot ${r.status}">${icon[r.status] || "\u2013"}</div><div class="t">${esc2(r.text)}</div><div class="n mono">${esc2(r.note)}</div></div>`).join("")}
    </div>
  </div>
  <div class="foot"><div><span class="live"></span><b>SEO Launch Kit</b> &nbsp;\xB7&nbsp; free and open source &nbsp;\xB7&nbsp; by <span class="mk">Maark</span></div><div class="mono">${scored} automated checks \xB7 ${esc2(m(report))} \xB7 ${esc2(date)}</div></div>
</div></body></html>`;
}
function m(report) {
  const meta = report.meta || {};
  return meta.sitemapUrls ? `${meta.sitemapUrlsChecked} of ${meta.sitemapUrls} URLs crawled` : `${report.pagesAudited.length} pages crawled`;
}

// audit/lib/serve.mjs
import http from "node:http";
import { readFile as readFile2 } from "node:fs/promises";

// audit/lib/session.mjs
import { appendFile, readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
function sessionPath() {
  return process.env.SEO_SESSION_FILE || join(tmpdir(), "seo-launch-session.jsonl");
}
async function appendEvent(evt) {
  const p = sessionPath();
  await mkdir(dirname(p), { recursive: true });
  const line = JSON.stringify({ ts: (/* @__PURE__ */ new Date()).toISOString(), ...evt }) + "\n";
  await appendFile(p, line, "utf8");
  return p;
}
async function resetSession() {
  const p = sessionPath();
  await mkdir(dirname(p), { recursive: true });
  await writeFile(p, "", "utf8");
  return p;
}
async function readEvents() {
  const p = sessionPath();
  if (!existsSync(p)) return [];
  const txt2 = await readFile(p, "utf8");
  return txt2.split("\n").filter(Boolean).map((l, i) => {
    try {
      return { i, ...JSON.parse(l) };
    } catch {
      return null;
    }
  }).filter(Boolean);
}
function summarize(events) {
  const audits = events.filter((e) => e.type === "audit");
  const start = audits[0];
  const latest = audits[audits.length - 1];
  const fixed = new Set(events.filter((e) => e.type === "fixed" && e.rule).map((e) => e.rule));
  return {
    target: latest?.target || start?.target || events.find((e) => e.target)?.target || null,
    startScore: start ? start.score : null,
    currentScore: latest ? latest.score : null,
    baselineFails: start && typeof start.failCount === "number" ? start.failCount : null,
    currentFails: latest && typeof latest.failCount === "number" ? latest.failCount : null,
    fixedCount: fixed.size,
    auditCount: audits.length,
    done: events.some((e) => e.type === "done"),
    startedAt: events[0]?.ts || null,
    lastAt: events[events.length - 1]?.ts || null
  };
}

// audit/lib/serve.mjs
var PAGE = new URL("./live.html", import.meta.url);
async function startServer({ port = 4330, host = "127.0.0.1" } = {}) {
  let html = "<h1>live.html missing</h1>";
  try {
    html = await readFile2(PAGE, "utf8");
  } catch {
  }
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    try {
      if (url.pathname === "/api/session") {
        const since = Number(url.searchParams.get("since") ?? -1);
        const events = await readEvents();
        const fresh = events.filter((e) => e.i > since);
        res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
        res.end(JSON.stringify({ events: fresh, total: events.length, summary: summarize(events) }));
        return;
      }
      if (url.pathname === "/" || url.pathname === "/index.html") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(html);
        return;
      }
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("Not found");
    } catch (e) {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("Error: " + (e?.message || e));
    }
  });
  await new Promise((resolve) => server.listen(port, host, resolve));
  return { server, port, host, sessionFile: sessionPath() };
}

// audit/cli.mjs
var VALUE_FLAGS = /* @__PURE__ */ new Set([
  "type",
  "title",
  "detail",
  "rule",
  "severity",
  "message",
  "diff",
  "target",
  "score",
  "files",
  "out",
  "max",
  "max-urls",
  "psi-key",
  "fail-on",
  "only",
  "port"
]);
function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      if (eq >= 0) {
        args[a.slice(2, eq)] = a.slice(eq + 1);
      } else {
        const key = a.slice(2);
        const next = argv[i + 1];
        if (VALUE_FLAGS.has(key) && next !== void 0 && !next.startsWith("--")) {
          args[key] = next;
          i++;
        } else {
          args[key] = true;
        }
      }
    } else args._.push(a);
  }
  return args;
}
var STATUS = {
  pass: { c: import_picocolors.default.green, s: "\u2713" },
  fail: { c: import_picocolors.default.red, s: "\u2717" },
  warn: { c: import_picocolors.default.yellow, s: "!" },
  manual: { c: import_picocolors.default.cyan, s: "\u25D0" },
  skip: { c: import_picocolors.default.gray, s: "\u2013" }
};
var sevColor = (s) => ({ critical: import_picocolors.default.red, high: (x) => import_picocolors.default.yellow(import_picocolors.default.bold(x)), medium: import_picocolors.default.yellow, low: import_picocolors.default.gray })[s] || import_picocolors.default.white;
function slug(host) {
  return host.replace(/[^a-z0-9.-]/gi, "_");
}
async function main() {
  const args = parseArgs(process.argv.slice(2));
  const cmd = args._[0];
  if (cmd === "serve") return cmdServe(args);
  if (cmd === "rule") return cmdRule(args);
  if (cmd === "report") return cmdReport(args);
  if (args.help || args.h || !args._.length) {
    console.log(`
${import_picocolors.default.bold("SEO Launch Kit")} \u2014 automated pre-flight SEO audit

  ${import_picocolors.default.cyan("seo-launch-audit")} <url> [options]      audit a live site
  ${import_picocolors.default.cyan("seo-launch-audit")} serve [--port=N]     start the live fix dashboard
  ${import_picocolors.default.cyan("seo-launch-audit")} report --type ...    log a session event (for the dashboard)
  ${import_picocolors.default.cyan("seo-launch-audit")} rule <id>            print one rule in full (what, why, fix, how to check)

Audit options:
  --json[=file]      Write a JSON report (default: reports/<host>-seo.json)
  --html[=file]      Write a self-contained HTML report
  --card[=file]      Write a share card (1200x675): an HTML file and, when a
                       Chrome-family browser is installed, a PNG next to it
  --out=dir          Output directory for reports (default: ./reports)
  --max=N            Pages to audit in depth (default: 6)
  --max-urls=N       Sitemap URLs to check for status, noindex and canonical
                       (default: 200; 0 turns the sitemap crawl off)
  --no-render        Do not open pages in a browser. By default the audit uses
                       Chrome, Chromium, Edge or Brave (if one is installed) to
                       compare each page's HTML with the page after JavaScript.
                       Set CHROME_PATH to choose the browser.
  --no-bot-test      Do not request the homepage as Googlebot, GPTBot, ClaudeBot\u2026
  --psi-key=KEY      Google PageSpeed Insights key (or set PAGESPEED_API_KEY) for CWV
  --fail-on=LEVEL    Exit non-zero if a check at/above LEVEL fails:
                       critical (default) | high | warn | none
  --session          Record the audit into the live-dashboard session log
  --only=section     Print only one section (e.g. crawlability)
  --quiet            Print the summary line only

report options:
  --type=T           start | finding | fixing | fixed | note | done
  --title="..."      headline shown in the feed
  --detail="..."     supporting text
  --rule=ID          the rule id this relates to
  --severity=S       critical | high | medium | low
  --files="a,b"      files touched by a fix
  --diff="..."       a snippet/diff to show under a fix
  --reset            clear the session before logging (use once at the start)

Examples:
  seo-launch-audit https://example.com --html --json
  seo-launch-audit serve            # open http://localhost:4330 to watch a fix session
  seo-launch-audit report --reset --type start --title "Fixing example.com"
  seo-launch-audit report --type fixed --rule crawlability-sitemap-present-and-served --title "Sitemap added"
`);
    process.exit(args._.length ? 0 : 1);
  }
  const target = args._[0];
  const psiKey = args["psi-key"] || process.env.PAGESPEED_API_KEY;
  console.error(import_picocolors.default.dim(`
Auditing ${target}${psiKey ? " (with PageSpeed Insights)" : ""}\u2026
`));
  let report;
  try {
    report = await runAudit(target, {
      maxPages: args.max ? Number(args.max) : void 0,
      maxUrls: args["max-urls"] !== void 0 ? Number(args["max-urls"]) : void 0,
      render: !args["no-render"],
      probeBots: !args["no-bot-test"],
      pageSpeedApiKey: psiKey
    });
  } catch (e) {
    console.error(import_picocolors.default.red(`Audit failed: ${e.message}`));
    process.exit(2);
  }
  const t = report.totals;
  const scoreC = report.score >= 90 ? import_picocolors.default.green : report.score >= 70 ? import_picocolors.default.yellow : import_picocolors.default.red;
  if (!args.quiet) {
    for (const sec of report.sections) {
      if (args.only && sec.key !== args.only) continue;
      const shown = sec.results.filter((r) => r.status !== "pass" || !args["fails-only"]);
      console.log(import_picocolors.default.bold(import_picocolors.default.underline(`
${sec.name}`)) + import_picocolors.default.dim(`  (${sec.results.length} checks)`));
      for (const r of shown) {
        const st = STATUS[r.status] || STATUS.skip;
        const head = `  ${st.c(st.s)} ${sevColor(r.severity)(r.severity.padEnd(8))} ${r.title}`;
        console.log(head);
        if ((r.status === "fail" || r.status === "warn") && r.detail) console.log(import_picocolors.default.dim(`      ${r.detail}`));
      }
    }
  }
  const m2 = report.meta;
  console.log("\n" + import_picocolors.default.bold("Coverage"));
  console.log(import_picocolors.default.dim(`  Stack: ${m2.framework.name}${m2.framework.id === "astro" ? "" : " (Astro-only rules are skipped)"}`));
  console.log(import_picocolors.default.dim(`  Pages audited in depth: ${report.pagesAudited.length} (from ${m2.sampleSource})`));
  console.log(import_picocolors.default.dim(`  Sitemap URLs checked: ${m2.sitemapUrlsChecked} of ${m2.sitemapUrls}`));
  console.log(import_picocolors.default.dim(`  JavaScript rendering: ${m2.render.pages ? `${m2.render.pages} page(s) compared in a browser` : !m2.render.requested ? "off (--no-render)" : m2.render.available ? "the browser returned no page" : "off (no Chrome, Chromium, Edge or Brave found)"}`));
  if (m2.canonicalSwitch) {
    const h = (x) => {
      try {
        return new URL(x).hostname;
      } catch {
        return x;
      }
    };
    console.log(import_picocolors.default.yellow(`  You gave ${h(m2.canonicalSwitch.from)}. Its canonical tag names ${h(m2.canonicalSwitch.to)} as the main address, so the audit ran there. ${h(m2.canonicalSwitch.from)} still serves a copy (see the duplicate-versions check).`));
  }
  if (m2.userAgentBlocked) console.log(import_picocolors.default.yellow(`  The site answered this tool's own user agent with HTTP ${m2.userAgentBlocked}, so the audit ran as a browser.`));
  if (report.topIssues.length && !args.quiet) {
    console.log("\n" + import_picocolors.default.bold(import_picocolors.default.red(`Fix these first (${report.topIssues.length})`)));
    report.topIssues.slice(0, 12).forEach((r, i) => {
      const st = STATUS[r.status];
      console.log(`  ${i + 1}. ${st.c(st.s)} ${sevColor(r.severity)(r.severity)}  ${r.title}`);
      console.log(import_picocolors.default.dim(`      ${r.detail}`));
    });
    if (report.topIssues.length > 12) console.log(import_picocolors.default.dim(`  \u2026 and ${report.topIssues.length - 12} more in the report.`));
  }
  console.log("\n" + import_picocolors.default.bold("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"));
  console.log(
    `  ${import_picocolors.default.bold(scoreC(report.score + "/100"))}   ${import_picocolors.default.green(t.pass + " pass")}  ${import_picocolors.default.red(t.fail + " fail")}  ${import_picocolors.default.yellow(t.warn + " warn")}  ${import_picocolors.default.cyan(t.manual + " manual")}  ${import_picocolors.default.gray(t.skip + " skip")}   ${import_picocolors.default.dim("(" + t.total + " checks)")}`
  );
  if (report.meta.psiError) console.log(import_picocolors.default.dim(`  PageSpeed: ${report.meta.psiError}`));
  if (!psiKey) console.log(import_picocolors.default.dim("  Tip: pass --psi-key for real Core Web Vitals (LCP/INP/CLS)."));
  console.log(import_picocolors.default.bold("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"));
  const outDir = args.out || "reports";
  const base = slug(new URL(report.target).hostname);
  if (args.json) {
    const file = typeof args.json === "string" ? args.json : join2(outDir, `${base}-seo.json`);
    await mkdir2(dirname2(file), { recursive: true });
    await writeFile2(file, JSON.stringify(report, null, 2));
    console.log(import_picocolors.default.dim(`  JSON  \u2192 ${file}`));
  }
  if (args.html) {
    const file = typeof args.html === "string" ? args.html : join2(outDir, `${base}-seo.html`);
    await mkdir2(dirname2(file), { recursive: true });
    await writeFile2(file, renderHtml(report));
    console.log(import_picocolors.default.dim(`  HTML  \u2192 ${file}`));
  }
  if (args.card) {
    const file = typeof args.card === "string" ? args.card : join2(outDir, `${base}-seo-card.html`);
    await mkdir2(dirname2(file), { recursive: true });
    await writeFile2(file, renderCard(report));
    console.log(import_picocolors.default.dim(`  Card  \u2192 ${file}`));
    const png = file.replace(/\.html?$/i, "") + ".png";
    if (await screenshotFile(file, png)) console.log(import_picocolors.default.dim(`  Card  \u2192 ${png}`));
    else console.log(import_picocolors.default.dim("  Card  : no Chrome-family browser found for the PNG; open the HTML file and take a screenshot."));
  }
  if (args.session) {
    const fails = report.sections.flatMap((s) => s.results).filter((r) => r.status === "fail").map((r) => ({ rule: r.id, title: r.title, severity: r.severity })).slice(0, 60);
    await appendEvent({ type: "audit", target: report.target, score: report.score, failCount: report.totals.fail, fails });
    console.log(import_picocolors.default.dim(`  Session: recorded audit \u2192 ${sessionPath()}`));
  }
  const failOn = (args["fail-on"] || "critical").toLowerCase();
  const order = { critical: ["critical"], high: ["critical", "high"], warn: "warn", none: null };
  let bad = false;
  if (failOn === "warn") bad = t.fail > 0 || t.warn > 0;
  else if (failOn !== "none") {
    const sevs = order[failOn] || order.critical;
    bad = report.sections.some((s) => s.results.some((r) => r.status === "fail" && sevs.includes(r.severity)));
  }
  process.exit(bad ? 1 : 0);
}
async function cmdServe(args) {
  const port = args.port ? Number(args.port) : Number(process.env.PORT) || 4330;
  const { sessionFile } = await startServer({ port });
  console.log(`
${import_picocolors.default.bold("\u{1F680} SEO live fix dashboard")}`);
  console.log(`   ${import_picocolors.default.cyan(`http://localhost:${port}`)}`);
  console.log(import_picocolors.default.dim(`   reading session: ${sessionFile}`));
  console.log(import_picocolors.default.dim("   leave this running; press Ctrl-C to stop.\n"));
}
async function cmdRule(args) {
  const id = args._[1];
  const { rules } = await loadRules();
  const rule = rules.find((r) => r.id === id);
  if (!rule) {
    const near = id ? rules.filter((r) => r.id.includes(id)).map((r) => r.id).slice(0, 12) : [];
    console.error(import_picocolors.default.red(id ? `No rule with the id "${id}".` : "rule: pass a rule id.") + (near.length ? `
Did you mean:
  ${near.join("\n  ")}` : ""));
    process.exit(1);
  }
  if (args.json) {
    console.log(JSON.stringify(rule, null, 2));
    process.exit(0);
  }
  const line = (label, text) => text ? `
${import_picocolors.default.bold(label)}
${text}
` : "";
  console.log(`${import_picocolors.default.bold(rule.title)}
${import_picocolors.default.dim(`${rule.id} \xB7 ${rule.severity} \xB7 ${rule.stage}${rule.astro_only ? " \xB7 Astro-only" : ""}`)}` + line("What", rule.what) + line("Why it matters", rule.why) + line("Fix (any stack)", rule.fix_plain) + line(rule.fix_plain ? "Fix (Astro)" : "Fix", rule.fix) + line("How to check", rule.how_to_check) + line("Common mistakes", rule.common_mistakes) + line("Sources", (rule.sources || []).join("\n")));
  process.exit(0);
}
async function cmdReport(args) {
  if (args.reset) await resetSession();
  const type = typeof args.type === "string" ? args.type : null;
  if (!type) {
    if (args.reset) console.log(import_picocolors.default.dim("Session cleared."));
    else console.error(import_picocolors.default.red("report: pass --type (start|finding|fixing|fixed|note|done)"));
    process.exit(args.reset ? 0 : 1);
  }
  const evt = { type };
  for (const k of ["title", "detail", "rule", "severity", "message", "diff", "target"]) {
    if (typeof args[k] === "string") evt[k] = args[k];
  }
  if (typeof args.score === "string") evt.score = Number(args.score);
  if (typeof args.files === "string") evt.files = args.files.split(",").map((s) => s.trim()).filter(Boolean);
  await appendEvent(evt);
  console.log(import_picocolors.default.dim(`logged ${type}${evt.title ? ": " + evt.title : ""}`));
  process.exit(0);
}
main();
/*! Bundled license information:

he/he.js:
  (*! https://mths.be/he v1.2.0 by @mathias | MIT license *)
*/
