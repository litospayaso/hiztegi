"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x2) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x2, {
    get: (a3, b3) => (typeof require !== "undefined" ? require : a3)[b3]
  }) : x2)(function(x2) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x2 + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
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
  var __decorateClass = (decorators, target, key, kind) => {
    var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
    for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
      if (decorator = decorators[i5])
        result = (kind ? decorator(target, key, result) : decorator(result)) || result;
    if (kind && result) __defProp(target, key, result);
    return result;
  };

  // node_modules/jszip/dist/jszip.min.js
  var require_jszip_min = __commonJS({
    "node_modules/jszip/dist/jszip.min.js"(exports, module) {
      !(function(e5) {
        if ("object" == typeof exports && "undefined" != typeof module) module.exports = e5();
        else if ("function" == typeof define && define.amd) define([], e5);
        else {
          ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : this).JSZip = e5();
        }
      })(function() {
        return (function s4(a3, o6, h3) {
          function u3(r6, e6) {
            if (!o6[r6]) {
              if (!a3[r6]) {
                var t3 = "function" == typeof __require && __require;
                if (!e6 && t3) return t3(r6, true);
                if (l3) return l3(r6, true);
                var n5 = new Error("Cannot find module '" + r6 + "'");
                throw n5.code = "MODULE_NOT_FOUND", n5;
              }
              var i5 = o6[r6] = { exports: {} };
              a3[r6][0].call(i5.exports, function(e7) {
                var t4 = a3[r6][1][e7];
                return u3(t4 || e7);
              }, i5, i5.exports, s4, a3, o6, h3);
            }
            return o6[r6].exports;
          }
          for (var l3 = "function" == typeof __require && __require, e5 = 0; e5 < h3.length; e5++) u3(h3[e5]);
          return u3;
        })({ 1: [function(e5, t3, r6) {
          "use strict";
          var d3 = e5("./utils"), c4 = e5("./support"), p3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          r6.encode = function(e6) {
            for (var t4, r7, n5, i5, s4, a3, o6, h3 = [], u3 = 0, l3 = e6.length, f3 = l3, c5 = "string" !== d3.getTypeOf(e6); u3 < e6.length; ) f3 = l3 - u3, n5 = c5 ? (t4 = e6[u3++], r7 = u3 < l3 ? e6[u3++] : 0, u3 < l3 ? e6[u3++] : 0) : (t4 = e6.charCodeAt(u3++), r7 = u3 < l3 ? e6.charCodeAt(u3++) : 0, u3 < l3 ? e6.charCodeAt(u3++) : 0), i5 = t4 >> 2, s4 = (3 & t4) << 4 | r7 >> 4, a3 = 1 < f3 ? (15 & r7) << 2 | n5 >> 6 : 64, o6 = 2 < f3 ? 63 & n5 : 64, h3.push(p3.charAt(i5) + p3.charAt(s4) + p3.charAt(a3) + p3.charAt(o6));
            return h3.join("");
          }, r6.decode = function(e6) {
            var t4, r7, n5, i5, s4, a3, o6 = 0, h3 = 0, u3 = "data:";
            if (e6.substr(0, u3.length) === u3) throw new Error("Invalid base64 input, it looks like a data url.");
            var l3, f3 = 3 * (e6 = e6.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
            if (e6.charAt(e6.length - 1) === p3.charAt(64) && f3--, e6.charAt(e6.length - 2) === p3.charAt(64) && f3--, f3 % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
            for (l3 = c4.uint8array ? new Uint8Array(0 | f3) : new Array(0 | f3); o6 < e6.length; ) t4 = p3.indexOf(e6.charAt(o6++)) << 2 | (i5 = p3.indexOf(e6.charAt(o6++))) >> 4, r7 = (15 & i5) << 4 | (s4 = p3.indexOf(e6.charAt(o6++))) >> 2, n5 = (3 & s4) << 6 | (a3 = p3.indexOf(e6.charAt(o6++))), l3[h3++] = t4, 64 !== s4 && (l3[h3++] = r7), 64 !== a3 && (l3[h3++] = n5);
            return l3;
          };
        }, { "./support": 30, "./utils": 32 }], 2: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./external"), i5 = e5("./stream/DataWorker"), s4 = e5("./stream/Crc32Probe"), a3 = e5("./stream/DataLengthProbe");
          function o6(e6, t4, r7, n6, i6) {
            this.compressedSize = e6, this.uncompressedSize = t4, this.crc32 = r7, this.compression = n6, this.compressedContent = i6;
          }
          o6.prototype = { getContentWorker: function() {
            var e6 = new i5(n5.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a3("data_length")), t4 = this;
            return e6.on("end", function() {
              if (this.streamInfo.data_length !== t4.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), e6;
          }, getCompressedWorker: function() {
            return new i5(n5.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          } }, o6.createWorkerFrom = function(e6, t4, r7) {
            return e6.pipe(new s4()).pipe(new a3("uncompressedSize")).pipe(t4.compressWorker(r7)).pipe(new a3("compressedSize")).withStreamInfo("compression", t4);
          }, t3.exports = o6;
        }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./stream/GenericWorker");
          r6.STORE = { magic: "\0\0", compressWorker: function() {
            return new n5("STORE compression");
          }, uncompressWorker: function() {
            return new n5("STORE decompression");
          } }, r6.DEFLATE = e5("./flate");
        }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./utils");
          var o6 = (function() {
            for (var e6, t4 = [], r7 = 0; r7 < 256; r7++) {
              e6 = r7;
              for (var n6 = 0; n6 < 8; n6++) e6 = 1 & e6 ? 3988292384 ^ e6 >>> 1 : e6 >>> 1;
              t4[r7] = e6;
            }
            return t4;
          })();
          t3.exports = function(e6, t4) {
            return void 0 !== e6 && e6.length ? "string" !== n5.getTypeOf(e6) ? (function(e7, t5, r7, n6) {
              var i5 = o6, s4 = n6 + r7;
              e7 ^= -1;
              for (var a3 = n6; a3 < s4; a3++) e7 = e7 >>> 8 ^ i5[255 & (e7 ^ t5[a3])];
              return -1 ^ e7;
            })(0 | t4, e6, e6.length, 0) : (function(e7, t5, r7, n6) {
              var i5 = o6, s4 = n6 + r7;
              e7 ^= -1;
              for (var a3 = n6; a3 < s4; a3++) e7 = e7 >>> 8 ^ i5[255 & (e7 ^ t5.charCodeAt(a3))];
              return -1 ^ e7;
            })(0 | t4, e6, e6.length, 0) : 0;
          };
        }, { "./utils": 32 }], 5: [function(e5, t3, r6) {
          "use strict";
          r6.base64 = false, r6.binary = false, r6.dir = false, r6.createFolders = true, r6.date = null, r6.compression = null, r6.compressionOptions = null, r6.comment = null, r6.unixPermissions = null, r6.dosPermissions = null;
        }, {}], 6: [function(e5, t3, r6) {
          "use strict";
          var n5 = null;
          n5 = "undefined" != typeof Promise ? Promise : e5("lie"), t3.exports = { Promise: n5 };
        }, { lie: 37 }], 7: [function(e5, t3, r6) {
          "use strict";
          var n5 = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array, i5 = e5("pako"), s4 = e5("./utils"), a3 = e5("./stream/GenericWorker"), o6 = n5 ? "uint8array" : "array";
          function h3(e6, t4) {
            a3.call(this, "FlateWorker/" + e6), this._pako = null, this._pakoAction = e6, this._pakoOptions = t4, this.meta = {};
          }
          r6.magic = "\b\0", s4.inherits(h3, a3), h3.prototype.processChunk = function(e6) {
            this.meta = e6.meta, null === this._pako && this._createPako(), this._pako.push(s4.transformTo(o6, e6.data), false);
          }, h3.prototype.flush = function() {
            a3.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], true);
          }, h3.prototype.cleanUp = function() {
            a3.prototype.cleanUp.call(this), this._pako = null;
          }, h3.prototype._createPako = function() {
            this._pako = new i5[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
            var t4 = this;
            this._pako.onData = function(e6) {
              t4.push({ data: e6, meta: t4.meta });
            };
          }, r6.compressWorker = function(e6) {
            return new h3("Deflate", e6);
          }, r6.uncompressWorker = function() {
            return new h3("Inflate", {});
          };
        }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(e5, t3, r6) {
          "use strict";
          function A2(e6, t4) {
            var r7, n6 = "";
            for (r7 = 0; r7 < t4; r7++) n6 += String.fromCharCode(255 & e6), e6 >>>= 8;
            return n6;
          }
          function n5(e6, t4, r7, n6, i6, s5) {
            var a3, o6, h3 = e6.file, u3 = e6.compression, l3 = s5 !== O.utf8encode, f3 = I2.transformTo("string", s5(h3.name)), c4 = I2.transformTo("string", O.utf8encode(h3.name)), d3 = h3.comment, p3 = I2.transformTo("string", s5(d3)), m2 = I2.transformTo("string", O.utf8encode(d3)), _2 = c4.length !== h3.name.length, g2 = m2.length !== d3.length, b3 = "", v2 = "", y3 = "", w2 = h3.dir, k2 = h3.date, x2 = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
            t4 && !r7 || (x2.crc32 = e6.crc32, x2.compressedSize = e6.compressedSize, x2.uncompressedSize = e6.uncompressedSize);
            var S3 = 0;
            t4 && (S3 |= 8), l3 || !_2 && !g2 || (S3 |= 2048);
            var z2 = 0, C2 = 0;
            w2 && (z2 |= 16), "UNIX" === i6 ? (C2 = 798, z2 |= (function(e7, t5) {
              var r8 = e7;
              return e7 || (r8 = t5 ? 16893 : 33204), (65535 & r8) << 16;
            })(h3.unixPermissions, w2)) : (C2 = 20, z2 |= (function(e7) {
              return 63 & (e7 || 0);
            })(h3.dosPermissions)), a3 = k2.getUTCHours(), a3 <<= 6, a3 |= k2.getUTCMinutes(), a3 <<= 5, a3 |= k2.getUTCSeconds() / 2, o6 = k2.getUTCFullYear() - 1980, o6 <<= 4, o6 |= k2.getUTCMonth() + 1, o6 <<= 5, o6 |= k2.getUTCDate(), _2 && (v2 = A2(1, 1) + A2(B2(f3), 4) + c4, b3 += "up" + A2(v2.length, 2) + v2), g2 && (y3 = A2(1, 1) + A2(B2(p3), 4) + m2, b3 += "uc" + A2(y3.length, 2) + y3);
            var E2 = "";
            return E2 += "\n\0", E2 += A2(S3, 2), E2 += u3.magic, E2 += A2(a3, 2), E2 += A2(o6, 2), E2 += A2(x2.crc32, 4), E2 += A2(x2.compressedSize, 4), E2 += A2(x2.uncompressedSize, 4), E2 += A2(f3.length, 2), E2 += A2(b3.length, 2), { fileRecord: R2.LOCAL_FILE_HEADER + E2 + f3 + b3, dirRecord: R2.CENTRAL_FILE_HEADER + A2(C2, 2) + E2 + A2(p3.length, 2) + "\0\0\0\0" + A2(z2, 4) + A2(n6, 4) + f3 + b3 + p3 };
          }
          var I2 = e5("../utils"), i5 = e5("../stream/GenericWorker"), O = e5("../utf8"), B2 = e5("../crc32"), R2 = e5("../signature");
          function s4(e6, t4, r7, n6) {
            i5.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t4, this.zipPlatform = r7, this.encodeFileName = n6, this.streamFiles = e6, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
          }
          I2.inherits(s4, i5), s4.prototype.push = function(e6) {
            var t4 = e6.meta.percent || 0, r7 = this.entriesCount, n6 = this._sources.length;
            this.accumulate ? this.contentBuffer.push(e6) : (this.bytesWritten += e6.data.length, i5.prototype.push.call(this, { data: e6.data, meta: { currentFile: this.currentFile, percent: r7 ? (t4 + 100 * (r7 - n6 - 1)) / r7 : 100 } }));
          }, s4.prototype.openedSource = function(e6) {
            this.currentSourceOffset = this.bytesWritten, this.currentFile = e6.file.name;
            var t4 = this.streamFiles && !e6.file.dir;
            if (t4) {
              var r7 = n5(e6, t4, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
              this.push({ data: r7.fileRecord, meta: { percent: 0 } });
            } else this.accumulate = true;
          }, s4.prototype.closedSource = function(e6) {
            this.accumulate = false;
            var t4 = this.streamFiles && !e6.file.dir, r7 = n5(e6, t4, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            if (this.dirRecords.push(r7.dirRecord), t4) this.push({ data: (function(e7) {
              return R2.DATA_DESCRIPTOR + A2(e7.crc32, 4) + A2(e7.compressedSize, 4) + A2(e7.uncompressedSize, 4);
            })(e6), meta: { percent: 100 } });
            else for (this.push({ data: r7.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
            this.currentFile = null;
          }, s4.prototype.flush = function() {
            for (var e6 = this.bytesWritten, t4 = 0; t4 < this.dirRecords.length; t4++) this.push({ data: this.dirRecords[t4], meta: { percent: 100 } });
            var r7 = this.bytesWritten - e6, n6 = (function(e7, t5, r8, n7, i6) {
              var s5 = I2.transformTo("string", i6(n7));
              return R2.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A2(e7, 2) + A2(e7, 2) + A2(t5, 4) + A2(r8, 4) + A2(s5.length, 2) + s5;
            })(this.dirRecords.length, r7, e6, this.zipComment, this.encodeFileName);
            this.push({ data: n6, meta: { percent: 100 } });
          }, s4.prototype.prepareNextSource = function() {
            this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
          }, s4.prototype.registerPrevious = function(e6) {
            this._sources.push(e6);
            var t4 = this;
            return e6.on("data", function(e7) {
              t4.processChunk(e7);
            }), e6.on("end", function() {
              t4.closedSource(t4.previous.streamInfo), t4._sources.length ? t4.prepareNextSource() : t4.end();
            }), e6.on("error", function(e7) {
              t4.error(e7);
            }), this;
          }, s4.prototype.resume = function() {
            return !!i5.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
          }, s4.prototype.error = function(e6) {
            var t4 = this._sources;
            if (!i5.prototype.error.call(this, e6)) return false;
            for (var r7 = 0; r7 < t4.length; r7++) try {
              t4[r7].error(e6);
            } catch (e7) {
            }
            return true;
          }, s4.prototype.lock = function() {
            i5.prototype.lock.call(this);
            for (var e6 = this._sources, t4 = 0; t4 < e6.length; t4++) e6[t4].lock();
          }, t3.exports = s4;
        }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(e5, t3, r6) {
          "use strict";
          var u3 = e5("../compressions"), n5 = e5("./ZipFileWorker");
          r6.generateWorker = function(e6, a3, t4) {
            var o6 = new n5(a3.streamFiles, t4, a3.platform, a3.encodeFileName), h3 = 0;
            try {
              e6.forEach(function(e7, t5) {
                h3++;
                var r7 = (function(e8, t6) {
                  var r8 = e8 || t6, n7 = u3[r8];
                  if (!n7) throw new Error(r8 + " is not a valid compression method !");
                  return n7;
                })(t5.options.compression, a3.compression), n6 = t5.options.compressionOptions || a3.compressionOptions || {}, i5 = t5.dir, s4 = t5.date;
                t5._compressWorker(r7, n6).withStreamInfo("file", { name: e7, dir: i5, date: s4, comment: t5.comment || "", unixPermissions: t5.unixPermissions, dosPermissions: t5.dosPermissions }).pipe(o6);
              }), o6.entriesCount = h3;
            } catch (e7) {
              o6.error(e7);
            }
            return o6;
          };
        }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(e5, t3, r6) {
          "use strict";
          function n5() {
            if (!(this instanceof n5)) return new n5();
            if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
            this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
              var e6 = new n5();
              for (var t4 in this) "function" != typeof this[t4] && (e6[t4] = this[t4]);
              return e6;
            };
          }
          (n5.prototype = e5("./object")).loadAsync = e5("./load"), n5.support = e5("./support"), n5.defaults = e5("./defaults"), n5.version = "3.10.1", n5.loadAsync = function(e6, t4) {
            return new n5().loadAsync(e6, t4);
          }, n5.external = e5("./external"), t3.exports = n5;
        }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(e5, t3, r6) {
          "use strict";
          var u3 = e5("./utils"), i5 = e5("./external"), n5 = e5("./utf8"), s4 = e5("./zipEntries"), a3 = e5("./stream/Crc32Probe"), l3 = e5("./nodejsUtils");
          function f3(n6) {
            return new i5.Promise(function(e6, t4) {
              var r7 = n6.decompressed.getContentWorker().pipe(new a3());
              r7.on("error", function(e7) {
                t4(e7);
              }).on("end", function() {
                r7.streamInfo.crc32 !== n6.decompressed.crc32 ? t4(new Error("Corrupted zip : CRC32 mismatch")) : e6();
              }).resume();
            });
          }
          t3.exports = function(e6, o6) {
            var h3 = this;
            return o6 = u3.extend(o6 || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: n5.utf8decode }), l3.isNode && l3.isStream(e6) ? i5.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u3.prepareContent("the loaded zip file", e6, true, o6.optimizedBinaryString, o6.base64).then(function(e7) {
              var t4 = new s4(o6);
              return t4.load(e7), t4;
            }).then(function(e7) {
              var t4 = [i5.Promise.resolve(e7)], r7 = e7.files;
              if (o6.checkCRC32) for (var n6 = 0; n6 < r7.length; n6++) t4.push(f3(r7[n6]));
              return i5.Promise.all(t4);
            }).then(function(e7) {
              for (var t4 = e7.shift(), r7 = t4.files, n6 = 0; n6 < r7.length; n6++) {
                var i6 = r7[n6], s5 = i6.fileNameStr, a4 = u3.resolve(i6.fileNameStr);
                h3.file(a4, i6.decompressed, { binary: true, optimizedBinaryString: true, date: i6.date, dir: i6.dir, comment: i6.fileCommentStr.length ? i6.fileCommentStr : null, unixPermissions: i6.unixPermissions, dosPermissions: i6.dosPermissions, createFolders: o6.createFolders }), i6.dir || (h3.file(a4).unsafeOriginalName = s5);
              }
              return t4.zipComment.length && (h3.comment = t4.zipComment), h3;
            });
          };
        }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("../utils"), i5 = e5("../stream/GenericWorker");
          function s4(e6, t4) {
            i5.call(this, "Nodejs stream input adapter for " + e6), this._upstreamEnded = false, this._bindStream(t4);
          }
          n5.inherits(s4, i5), s4.prototype._bindStream = function(e6) {
            var t4 = this;
            (this._stream = e6).pause(), e6.on("data", function(e7) {
              t4.push({ data: e7, meta: { percent: 0 } });
            }).on("error", function(e7) {
              t4.isPaused ? this.generatedError = e7 : t4.error(e7);
            }).on("end", function() {
              t4.isPaused ? t4._upstreamEnded = true : t4.end();
            });
          }, s4.prototype.pause = function() {
            return !!i5.prototype.pause.call(this) && (this._stream.pause(), true);
          }, s4.prototype.resume = function() {
            return !!i5.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
          }, t3.exports = s4;
        }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(e5, t3, r6) {
          "use strict";
          var i5 = e5("readable-stream").Readable;
          function n5(e6, t4, r7) {
            i5.call(this, t4), this._helper = e6;
            var n6 = this;
            e6.on("data", function(e7, t5) {
              n6.push(e7) || n6._helper.pause(), r7 && r7(t5);
            }).on("error", function(e7) {
              n6.emit("error", e7);
            }).on("end", function() {
              n6.push(null);
            });
          }
          e5("../utils").inherits(n5, i5), n5.prototype._read = function() {
            this._helper.resume();
          }, t3.exports = n5;
        }, { "../utils": 32, "readable-stream": 16 }], 14: [function(e5, t3, r6) {
          "use strict";
          t3.exports = { isNode: "undefined" != typeof Buffer, newBufferFrom: function(e6, t4) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e6, t4);
            if ("number" == typeof e6) throw new Error('The "data" argument must not be a number');
            return new Buffer(e6, t4);
          }, allocBuffer: function(e6) {
            if (Buffer.alloc) return Buffer.alloc(e6);
            var t4 = new Buffer(e6);
            return t4.fill(0), t4;
          }, isBuffer: function(e6) {
            return Buffer.isBuffer(e6);
          }, isStream: function(e6) {
            return e6 && "function" == typeof e6.on && "function" == typeof e6.pause && "function" == typeof e6.resume;
          } };
        }, {}], 15: [function(e5, t3, r6) {
          "use strict";
          function s4(e6, t4, r7) {
            var n6, i6 = u3.getTypeOf(t4), s5 = u3.extend(r7 || {}, f3);
            s5.date = s5.date || /* @__PURE__ */ new Date(), null !== s5.compression && (s5.compression = s5.compression.toUpperCase()), "string" == typeof s5.unixPermissions && (s5.unixPermissions = parseInt(s5.unixPermissions, 8)), s5.unixPermissions && 16384 & s5.unixPermissions && (s5.dir = true), s5.dosPermissions && 16 & s5.dosPermissions && (s5.dir = true), s5.dir && (e6 = g2(e6)), s5.createFolders && (n6 = _2(e6)) && b3.call(this, n6, true);
            var a4 = "string" === i6 && false === s5.binary && false === s5.base64;
            r7 && void 0 !== r7.binary || (s5.binary = !a4), (t4 instanceof c4 && 0 === t4.uncompressedSize || s5.dir || !t4 || 0 === t4.length) && (s5.base64 = false, s5.binary = true, t4 = "", s5.compression = "STORE", i6 = "string");
            var o7 = null;
            o7 = t4 instanceof c4 || t4 instanceof l3 ? t4 : p3.isNode && p3.isStream(t4) ? new m2(e6, t4) : u3.prepareContent(e6, t4, s5.binary, s5.optimizedBinaryString, s5.base64);
            var h4 = new d3(e6, o7, s5);
            this.files[e6] = h4;
          }
          var i5 = e5("./utf8"), u3 = e5("./utils"), l3 = e5("./stream/GenericWorker"), a3 = e5("./stream/StreamHelper"), f3 = e5("./defaults"), c4 = e5("./compressedObject"), d3 = e5("./zipObject"), o6 = e5("./generate"), p3 = e5("./nodejsUtils"), m2 = e5("./nodejs/NodejsStreamInputAdapter"), _2 = function(e6) {
            "/" === e6.slice(-1) && (e6 = e6.substring(0, e6.length - 1));
            var t4 = e6.lastIndexOf("/");
            return 0 < t4 ? e6.substring(0, t4) : "";
          }, g2 = function(e6) {
            return "/" !== e6.slice(-1) && (e6 += "/"), e6;
          }, b3 = function(e6, t4) {
            return t4 = void 0 !== t4 ? t4 : f3.createFolders, e6 = g2(e6), this.files[e6] || s4.call(this, e6, null, { dir: true, createFolders: t4 }), this.files[e6];
          };
          function h3(e6) {
            return "[object RegExp]" === Object.prototype.toString.call(e6);
          }
          var n5 = { load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, forEach: function(e6) {
            var t4, r7, n6;
            for (t4 in this.files) n6 = this.files[t4], (r7 = t4.slice(this.root.length, t4.length)) && t4.slice(0, this.root.length) === this.root && e6(r7, n6);
          }, filter: function(r7) {
            var n6 = [];
            return this.forEach(function(e6, t4) {
              r7(e6, t4) && n6.push(t4);
            }), n6;
          }, file: function(e6, t4, r7) {
            if (1 !== arguments.length) return e6 = this.root + e6, s4.call(this, e6, t4, r7), this;
            if (h3(e6)) {
              var n6 = e6;
              return this.filter(function(e7, t5) {
                return !t5.dir && n6.test(e7);
              });
            }
            var i6 = this.files[this.root + e6];
            return i6 && !i6.dir ? i6 : null;
          }, folder: function(r7) {
            if (!r7) return this;
            if (h3(r7)) return this.filter(function(e7, t5) {
              return t5.dir && r7.test(e7);
            });
            var e6 = this.root + r7, t4 = b3.call(this, e6), n6 = this.clone();
            return n6.root = t4.name, n6;
          }, remove: function(r7) {
            r7 = this.root + r7;
            var e6 = this.files[r7];
            if (e6 || ("/" !== r7.slice(-1) && (r7 += "/"), e6 = this.files[r7]), e6 && !e6.dir) delete this.files[r7];
            else for (var t4 = this.filter(function(e7, t5) {
              return t5.name.slice(0, r7.length) === r7;
            }), n6 = 0; n6 < t4.length; n6++) delete this.files[t4[n6].name];
            return this;
          }, generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, generateInternalStream: function(e6) {
            var t4, r7 = {};
            try {
              if ((r7 = u3.extend(e6 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: i5.utf8encode })).type = r7.type.toLowerCase(), r7.compression = r7.compression.toUpperCase(), "binarystring" === r7.type && (r7.type = "string"), !r7.type) throw new Error("No output type specified.");
              u3.checkSupport(r7.type), "darwin" !== r7.platform && "freebsd" !== r7.platform && "linux" !== r7.platform && "sunos" !== r7.platform || (r7.platform = "UNIX"), "win32" === r7.platform && (r7.platform = "DOS");
              var n6 = r7.comment || this.comment || "";
              t4 = o6.generateWorker(this, r7, n6);
            } catch (e7) {
              (t4 = new l3("error")).error(e7);
            }
            return new a3(t4, r7.type || "string", r7.mimeType);
          }, generateAsync: function(e6, t4) {
            return this.generateInternalStream(e6).accumulate(t4);
          }, generateNodeStream: function(e6, t4) {
            return (e6 = e6 || {}).type || (e6.type = "nodebuffer"), this.generateInternalStream(e6).toNodejsStream(t4);
          } };
          t3.exports = n5;
        }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(e5, t3, r6) {
          "use strict";
          t3.exports = e5("stream");
        }, { stream: void 0 }], 17: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./DataReader");
          function i5(e6) {
            n5.call(this, e6);
            for (var t4 = 0; t4 < this.data.length; t4++) e6[t4] = 255 & e6[t4];
          }
          e5("../utils").inherits(i5, n5), i5.prototype.byteAt = function(e6) {
            return this.data[this.zero + e6];
          }, i5.prototype.lastIndexOfSignature = function(e6) {
            for (var t4 = e6.charCodeAt(0), r7 = e6.charCodeAt(1), n6 = e6.charCodeAt(2), i6 = e6.charCodeAt(3), s4 = this.length - 4; 0 <= s4; --s4) if (this.data[s4] === t4 && this.data[s4 + 1] === r7 && this.data[s4 + 2] === n6 && this.data[s4 + 3] === i6) return s4 - this.zero;
            return -1;
          }, i5.prototype.readAndCheckSignature = function(e6) {
            var t4 = e6.charCodeAt(0), r7 = e6.charCodeAt(1), n6 = e6.charCodeAt(2), i6 = e6.charCodeAt(3), s4 = this.readData(4);
            return t4 === s4[0] && r7 === s4[1] && n6 === s4[2] && i6 === s4[3];
          }, i5.prototype.readData = function(e6) {
            if (this.checkOffset(e6), 0 === e6) return [];
            var t4 = this.data.slice(this.zero + this.index, this.zero + this.index + e6);
            return this.index += e6, t4;
          }, t3.exports = i5;
        }, { "../utils": 32, "./DataReader": 18 }], 18: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("../utils");
          function i5(e6) {
            this.data = e6, this.length = e6.length, this.index = 0, this.zero = 0;
          }
          i5.prototype = { checkOffset: function(e6) {
            this.checkIndex(this.index + e6);
          }, checkIndex: function(e6) {
            if (this.length < this.zero + e6 || e6 < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e6 + "). Corrupted zip ?");
          }, setIndex: function(e6) {
            this.checkIndex(e6), this.index = e6;
          }, skip: function(e6) {
            this.setIndex(this.index + e6);
          }, byteAt: function() {
          }, readInt: function(e6) {
            var t4, r7 = 0;
            for (this.checkOffset(e6), t4 = this.index + e6 - 1; t4 >= this.index; t4--) r7 = (r7 << 8) + this.byteAt(t4);
            return this.index += e6, r7;
          }, readString: function(e6) {
            return n5.transformTo("string", this.readData(e6));
          }, readData: function() {
          }, lastIndexOfSignature: function() {
          }, readAndCheckSignature: function() {
          }, readDate: function() {
            var e6 = this.readInt(4);
            return new Date(Date.UTC(1980 + (e6 >> 25 & 127), (e6 >> 21 & 15) - 1, e6 >> 16 & 31, e6 >> 11 & 31, e6 >> 5 & 63, (31 & e6) << 1));
          } }, t3.exports = i5;
        }, { "../utils": 32 }], 19: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./Uint8ArrayReader");
          function i5(e6) {
            n5.call(this, e6);
          }
          e5("../utils").inherits(i5, n5), i5.prototype.readData = function(e6) {
            this.checkOffset(e6);
            var t4 = this.data.slice(this.zero + this.index, this.zero + this.index + e6);
            return this.index += e6, t4;
          }, t3.exports = i5;
        }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./DataReader");
          function i5(e6) {
            n5.call(this, e6);
          }
          e5("../utils").inherits(i5, n5), i5.prototype.byteAt = function(e6) {
            return this.data.charCodeAt(this.zero + e6);
          }, i5.prototype.lastIndexOfSignature = function(e6) {
            return this.data.lastIndexOf(e6) - this.zero;
          }, i5.prototype.readAndCheckSignature = function(e6) {
            return e6 === this.readData(4);
          }, i5.prototype.readData = function(e6) {
            this.checkOffset(e6);
            var t4 = this.data.slice(this.zero + this.index, this.zero + this.index + e6);
            return this.index += e6, t4;
          }, t3.exports = i5;
        }, { "../utils": 32, "./DataReader": 18 }], 21: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./ArrayReader");
          function i5(e6) {
            n5.call(this, e6);
          }
          e5("../utils").inherits(i5, n5), i5.prototype.readData = function(e6) {
            if (this.checkOffset(e6), 0 === e6) return new Uint8Array(0);
            var t4 = this.data.subarray(this.zero + this.index, this.zero + this.index + e6);
            return this.index += e6, t4;
          }, t3.exports = i5;
        }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("../utils"), i5 = e5("../support"), s4 = e5("./ArrayReader"), a3 = e5("./StringReader"), o6 = e5("./NodeBufferReader"), h3 = e5("./Uint8ArrayReader");
          t3.exports = function(e6) {
            var t4 = n5.getTypeOf(e6);
            return n5.checkSupport(t4), "string" !== t4 || i5.uint8array ? "nodebuffer" === t4 ? new o6(e6) : i5.uint8array ? new h3(n5.transformTo("uint8array", e6)) : new s4(n5.transformTo("array", e6)) : new a3(e6);
          };
        }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(e5, t3, r6) {
          "use strict";
          r6.LOCAL_FILE_HEADER = "PK", r6.CENTRAL_FILE_HEADER = "PK", r6.CENTRAL_DIRECTORY_END = "PK", r6.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r6.ZIP64_CENTRAL_DIRECTORY_END = "PK", r6.DATA_DESCRIPTOR = "PK\x07\b";
        }, {}], 24: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./GenericWorker"), i5 = e5("../utils");
          function s4(e6) {
            n5.call(this, "ConvertWorker to " + e6), this.destType = e6;
          }
          i5.inherits(s4, n5), s4.prototype.processChunk = function(e6) {
            this.push({ data: i5.transformTo(this.destType, e6.data), meta: e6.meta });
          }, t3.exports = s4;
        }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./GenericWorker"), i5 = e5("../crc32");
          function s4() {
            n5.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
          }
          e5("../utils").inherits(s4, n5), s4.prototype.processChunk = function(e6) {
            this.streamInfo.crc32 = i5(e6.data, this.streamInfo.crc32 || 0), this.push(e6);
          }, t3.exports = s4;
        }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("../utils"), i5 = e5("./GenericWorker");
          function s4(e6) {
            i5.call(this, "DataLengthProbe for " + e6), this.propName = e6, this.withStreamInfo(e6, 0);
          }
          n5.inherits(s4, i5), s4.prototype.processChunk = function(e6) {
            if (e6) {
              var t4 = this.streamInfo[this.propName] || 0;
              this.streamInfo[this.propName] = t4 + e6.data.length;
            }
            i5.prototype.processChunk.call(this, e6);
          }, t3.exports = s4;
        }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("../utils"), i5 = e5("./GenericWorker");
          function s4(e6) {
            i5.call(this, "DataWorker");
            var t4 = this;
            this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, e6.then(function(e7) {
              t4.dataIsReady = true, t4.data = e7, t4.max = e7 && e7.length || 0, t4.type = n5.getTypeOf(e7), t4.isPaused || t4._tickAndRepeat();
            }, function(e7) {
              t4.error(e7);
            });
          }
          n5.inherits(s4, i5), s4.prototype.cleanUp = function() {
            i5.prototype.cleanUp.call(this), this.data = null;
          }, s4.prototype.resume = function() {
            return !!i5.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, n5.delay(this._tickAndRepeat, [], this)), true);
          }, s4.prototype._tickAndRepeat = function() {
            this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n5.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
          }, s4.prototype._tick = function() {
            if (this.isPaused || this.isFinished) return false;
            var e6 = null, t4 = Math.min(this.max, this.index + 16384);
            if (this.index >= this.max) return this.end();
            switch (this.type) {
              case "string":
                e6 = this.data.substring(this.index, t4);
                break;
              case "uint8array":
                e6 = this.data.subarray(this.index, t4);
                break;
              case "array":
              case "nodebuffer":
                e6 = this.data.slice(this.index, t4);
            }
            return this.index = t4, this.push({ data: e6, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
          }, t3.exports = s4;
        }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(e5, t3, r6) {
          "use strict";
          function n5(e6) {
            this.name = e6 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
          }
          n5.prototype = { push: function(e6) {
            this.emit("data", e6);
          }, end: function() {
            if (this.isFinished) return false;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = true;
            } catch (e6) {
              this.emit("error", e6);
            }
            return true;
          }, error: function(e6) {
            return !this.isFinished && (this.isPaused ? this.generatedError = e6 : (this.isFinished = true, this.emit("error", e6), this.previous && this.previous.error(e6), this.cleanUp()), true);
          }, on: function(e6, t4) {
            return this._listeners[e6].push(t4), this;
          }, cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          }, emit: function(e6, t4) {
            if (this._listeners[e6]) for (var r7 = 0; r7 < this._listeners[e6].length; r7++) this._listeners[e6][r7].call(this, t4);
          }, pipe: function(e6) {
            return e6.registerPrevious(this);
          }, registerPrevious: function(e6) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = e6.streamInfo, this.mergeStreamInfo(), this.previous = e6;
            var t4 = this;
            return e6.on("data", function(e7) {
              t4.processChunk(e7);
            }), e6.on("end", function() {
              t4.end();
            }), e6.on("error", function(e7) {
              t4.error(e7);
            }), this;
          }, pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
          }, resume: function() {
            if (!this.isPaused || this.isFinished) return false;
            var e6 = this.isPaused = false;
            return this.generatedError && (this.error(this.generatedError), e6 = true), this.previous && this.previous.resume(), !e6;
          }, flush: function() {
          }, processChunk: function(e6) {
            this.push(e6);
          }, withStreamInfo: function(e6, t4) {
            return this.extraStreamInfo[e6] = t4, this.mergeStreamInfo(), this;
          }, mergeStreamInfo: function() {
            for (var e6 in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e6) && (this.streamInfo[e6] = this.extraStreamInfo[e6]);
          }, lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = true, this.previous && this.previous.lock();
          }, toString: function() {
            var e6 = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + e6 : e6;
          } }, t3.exports = n5;
        }, {}], 29: [function(e5, t3, r6) {
          "use strict";
          var h3 = e5("../utils"), i5 = e5("./ConvertWorker"), s4 = e5("./GenericWorker"), u3 = e5("../base64"), n5 = e5("../support"), a3 = e5("../external"), o6 = null;
          if (n5.nodestream) try {
            o6 = e5("../nodejs/NodejsStreamOutputAdapter");
          } catch (e6) {
          }
          function l3(e6, o7) {
            return new a3.Promise(function(t4, r7) {
              var n6 = [], i6 = e6._internalType, s5 = e6._outputType, a4 = e6._mimeType;
              e6.on("data", function(e7, t5) {
                n6.push(e7), o7 && o7(t5);
              }).on("error", function(e7) {
                n6 = [], r7(e7);
              }).on("end", function() {
                try {
                  var e7 = (function(e8, t5, r8) {
                    switch (e8) {
                      case "blob":
                        return h3.newBlob(h3.transformTo("arraybuffer", t5), r8);
                      case "base64":
                        return u3.encode(t5);
                      default:
                        return h3.transformTo(e8, t5);
                    }
                  })(s5, (function(e8, t5) {
                    var r8, n7 = 0, i7 = null, s6 = 0;
                    for (r8 = 0; r8 < t5.length; r8++) s6 += t5[r8].length;
                    switch (e8) {
                      case "string":
                        return t5.join("");
                      case "array":
                        return Array.prototype.concat.apply([], t5);
                      case "uint8array":
                        for (i7 = new Uint8Array(s6), r8 = 0; r8 < t5.length; r8++) i7.set(t5[r8], n7), n7 += t5[r8].length;
                        return i7;
                      case "nodebuffer":
                        return Buffer.concat(t5);
                      default:
                        throw new Error("concat : unsupported type '" + e8 + "'");
                    }
                  })(i6, n6), a4);
                  t4(e7);
                } catch (e8) {
                  r7(e8);
                }
                n6 = [];
              }).resume();
            });
          }
          function f3(e6, t4, r7) {
            var n6 = t4;
            switch (t4) {
              case "blob":
              case "arraybuffer":
                n6 = "uint8array";
                break;
              case "base64":
                n6 = "string";
            }
            try {
              this._internalType = n6, this._outputType = t4, this._mimeType = r7, h3.checkSupport(n6), this._worker = e6.pipe(new i5(n6)), e6.lock();
            } catch (e7) {
              this._worker = new s4("error"), this._worker.error(e7);
            }
          }
          f3.prototype = { accumulate: function(e6) {
            return l3(this, e6);
          }, on: function(e6, t4) {
            var r7 = this;
            return "data" === e6 ? this._worker.on(e6, function(e7) {
              t4.call(r7, e7.data, e7.meta);
            }) : this._worker.on(e6, function() {
              h3.delay(t4, arguments, r7);
            }), this;
          }, resume: function() {
            return h3.delay(this._worker.resume, [], this._worker), this;
          }, pause: function() {
            return this._worker.pause(), this;
          }, toNodejsStream: function(e6) {
            if (h3.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
            return new o6(this, { objectMode: "nodebuffer" !== this._outputType }, e6);
          } }, t3.exports = f3;
        }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(e5, t3, r6) {
          "use strict";
          if (r6.base64 = true, r6.array = true, r6.string = true, r6.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r6.nodebuffer = "undefined" != typeof Buffer, r6.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r6.blob = false;
          else {
            var n5 = new ArrayBuffer(0);
            try {
              r6.blob = 0 === new Blob([n5], { type: "application/zip" }).size;
            } catch (e6) {
              try {
                var i5 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                i5.append(n5), r6.blob = 0 === i5.getBlob("application/zip").size;
              } catch (e7) {
                r6.blob = false;
              }
            }
          }
          try {
            r6.nodestream = !!e5("readable-stream").Readable;
          } catch (e6) {
            r6.nodestream = false;
          }
        }, { "readable-stream": 16 }], 31: [function(e5, t3, s4) {
          "use strict";
          for (var o6 = e5("./utils"), h3 = e5("./support"), r6 = e5("./nodejsUtils"), n5 = e5("./stream/GenericWorker"), u3 = new Array(256), i5 = 0; i5 < 256; i5++) u3[i5] = 252 <= i5 ? 6 : 248 <= i5 ? 5 : 240 <= i5 ? 4 : 224 <= i5 ? 3 : 192 <= i5 ? 2 : 1;
          u3[254] = u3[254] = 1;
          function a3() {
            n5.call(this, "utf-8 decode"), this.leftOver = null;
          }
          function l3() {
            n5.call(this, "utf-8 encode");
          }
          s4.utf8encode = function(e6) {
            return h3.nodebuffer ? r6.newBufferFrom(e6, "utf-8") : (function(e7) {
              var t4, r7, n6, i6, s5, a4 = e7.length, o7 = 0;
              for (i6 = 0; i6 < a4; i6++) 55296 == (64512 & (r7 = e7.charCodeAt(i6))) && i6 + 1 < a4 && 56320 == (64512 & (n6 = e7.charCodeAt(i6 + 1))) && (r7 = 65536 + (r7 - 55296 << 10) + (n6 - 56320), i6++), o7 += r7 < 128 ? 1 : r7 < 2048 ? 2 : r7 < 65536 ? 3 : 4;
              for (t4 = h3.uint8array ? new Uint8Array(o7) : new Array(o7), i6 = s5 = 0; s5 < o7; i6++) 55296 == (64512 & (r7 = e7.charCodeAt(i6))) && i6 + 1 < a4 && 56320 == (64512 & (n6 = e7.charCodeAt(i6 + 1))) && (r7 = 65536 + (r7 - 55296 << 10) + (n6 - 56320), i6++), r7 < 128 ? t4[s5++] = r7 : (r7 < 2048 ? t4[s5++] = 192 | r7 >>> 6 : (r7 < 65536 ? t4[s5++] = 224 | r7 >>> 12 : (t4[s5++] = 240 | r7 >>> 18, t4[s5++] = 128 | r7 >>> 12 & 63), t4[s5++] = 128 | r7 >>> 6 & 63), t4[s5++] = 128 | 63 & r7);
              return t4;
            })(e6);
          }, s4.utf8decode = function(e6) {
            return h3.nodebuffer ? o6.transformTo("nodebuffer", e6).toString("utf-8") : (function(e7) {
              var t4, r7, n6, i6, s5 = e7.length, a4 = new Array(2 * s5);
              for (t4 = r7 = 0; t4 < s5; ) if ((n6 = e7[t4++]) < 128) a4[r7++] = n6;
              else if (4 < (i6 = u3[n6])) a4[r7++] = 65533, t4 += i6 - 1;
              else {
                for (n6 &= 2 === i6 ? 31 : 3 === i6 ? 15 : 7; 1 < i6 && t4 < s5; ) n6 = n6 << 6 | 63 & e7[t4++], i6--;
                1 < i6 ? a4[r7++] = 65533 : n6 < 65536 ? a4[r7++] = n6 : (n6 -= 65536, a4[r7++] = 55296 | n6 >> 10 & 1023, a4[r7++] = 56320 | 1023 & n6);
              }
              return a4.length !== r7 && (a4.subarray ? a4 = a4.subarray(0, r7) : a4.length = r7), o6.applyFromCharCode(a4);
            })(e6 = o6.transformTo(h3.uint8array ? "uint8array" : "array", e6));
          }, o6.inherits(a3, n5), a3.prototype.processChunk = function(e6) {
            var t4 = o6.transformTo(h3.uint8array ? "uint8array" : "array", e6.data);
            if (this.leftOver && this.leftOver.length) {
              if (h3.uint8array) {
                var r7 = t4;
                (t4 = new Uint8Array(r7.length + this.leftOver.length)).set(this.leftOver, 0), t4.set(r7, this.leftOver.length);
              } else t4 = this.leftOver.concat(t4);
              this.leftOver = null;
            }
            var n6 = (function(e7, t5) {
              var r8;
              for ((t5 = t5 || e7.length) > e7.length && (t5 = e7.length), r8 = t5 - 1; 0 <= r8 && 128 == (192 & e7[r8]); ) r8--;
              return r8 < 0 ? t5 : 0 === r8 ? t5 : r8 + u3[e7[r8]] > t5 ? r8 : t5;
            })(t4), i6 = t4;
            n6 !== t4.length && (h3.uint8array ? (i6 = t4.subarray(0, n6), this.leftOver = t4.subarray(n6, t4.length)) : (i6 = t4.slice(0, n6), this.leftOver = t4.slice(n6, t4.length))), this.push({ data: s4.utf8decode(i6), meta: e6.meta });
          }, a3.prototype.flush = function() {
            this.leftOver && this.leftOver.length && (this.push({ data: s4.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
          }, s4.Utf8DecodeWorker = a3, o6.inherits(l3, n5), l3.prototype.processChunk = function(e6) {
            this.push({ data: s4.utf8encode(e6.data), meta: e6.meta });
          }, s4.Utf8EncodeWorker = l3;
        }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(e5, t3, a3) {
          "use strict";
          var o6 = e5("./support"), h3 = e5("./base64"), r6 = e5("./nodejsUtils"), u3 = e5("./external");
          function n5(e6) {
            return e6;
          }
          function l3(e6, t4) {
            for (var r7 = 0; r7 < e6.length; ++r7) t4[r7] = 255 & e6.charCodeAt(r7);
            return t4;
          }
          e5("setimmediate"), a3.newBlob = function(t4, r7) {
            a3.checkSupport("blob");
            try {
              return new Blob([t4], { type: r7 });
            } catch (e6) {
              try {
                var n6 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                return n6.append(t4), n6.getBlob(r7);
              } catch (e7) {
                throw new Error("Bug : can't construct the Blob.");
              }
            }
          };
          var i5 = { stringifyByChunk: function(e6, t4, r7) {
            var n6 = [], i6 = 0, s5 = e6.length;
            if (s5 <= r7) return String.fromCharCode.apply(null, e6);
            for (; i6 < s5; ) "array" === t4 || "nodebuffer" === t4 ? n6.push(String.fromCharCode.apply(null, e6.slice(i6, Math.min(i6 + r7, s5)))) : n6.push(String.fromCharCode.apply(null, e6.subarray(i6, Math.min(i6 + r7, s5)))), i6 += r7;
            return n6.join("");
          }, stringifyByChar: function(e6) {
            for (var t4 = "", r7 = 0; r7 < e6.length; r7++) t4 += String.fromCharCode(e6[r7]);
            return t4;
          }, applyCanBeUsed: { uint8array: (function() {
            try {
              return o6.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
            } catch (e6) {
              return false;
            }
          })(), nodebuffer: (function() {
            try {
              return o6.nodebuffer && 1 === String.fromCharCode.apply(null, r6.allocBuffer(1)).length;
            } catch (e6) {
              return false;
            }
          })() } };
          function s4(e6) {
            var t4 = 65536, r7 = a3.getTypeOf(e6), n6 = true;
            if ("uint8array" === r7 ? n6 = i5.applyCanBeUsed.uint8array : "nodebuffer" === r7 && (n6 = i5.applyCanBeUsed.nodebuffer), n6) for (; 1 < t4; ) try {
              return i5.stringifyByChunk(e6, r7, t4);
            } catch (e7) {
              t4 = Math.floor(t4 / 2);
            }
            return i5.stringifyByChar(e6);
          }
          function f3(e6, t4) {
            for (var r7 = 0; r7 < e6.length; r7++) t4[r7] = e6[r7];
            return t4;
          }
          a3.applyFromCharCode = s4;
          var c4 = {};
          c4.string = { string: n5, array: function(e6) {
            return l3(e6, new Array(e6.length));
          }, arraybuffer: function(e6) {
            return c4.string.uint8array(e6).buffer;
          }, uint8array: function(e6) {
            return l3(e6, new Uint8Array(e6.length));
          }, nodebuffer: function(e6) {
            return l3(e6, r6.allocBuffer(e6.length));
          } }, c4.array = { string: s4, array: n5, arraybuffer: function(e6) {
            return new Uint8Array(e6).buffer;
          }, uint8array: function(e6) {
            return new Uint8Array(e6);
          }, nodebuffer: function(e6) {
            return r6.newBufferFrom(e6);
          } }, c4.arraybuffer = { string: function(e6) {
            return s4(new Uint8Array(e6));
          }, array: function(e6) {
            return f3(new Uint8Array(e6), new Array(e6.byteLength));
          }, arraybuffer: n5, uint8array: function(e6) {
            return new Uint8Array(e6);
          }, nodebuffer: function(e6) {
            return r6.newBufferFrom(new Uint8Array(e6));
          } }, c4.uint8array = { string: s4, array: function(e6) {
            return f3(e6, new Array(e6.length));
          }, arraybuffer: function(e6) {
            return e6.buffer;
          }, uint8array: n5, nodebuffer: function(e6) {
            return r6.newBufferFrom(e6);
          } }, c4.nodebuffer = { string: s4, array: function(e6) {
            return f3(e6, new Array(e6.length));
          }, arraybuffer: function(e6) {
            return c4.nodebuffer.uint8array(e6).buffer;
          }, uint8array: function(e6) {
            return f3(e6, new Uint8Array(e6.length));
          }, nodebuffer: n5 }, a3.transformTo = function(e6, t4) {
            if (t4 = t4 || "", !e6) return t4;
            a3.checkSupport(e6);
            var r7 = a3.getTypeOf(t4);
            return c4[r7][e6](t4);
          }, a3.resolve = function(e6) {
            for (var t4 = e6.split("/"), r7 = [], n6 = 0; n6 < t4.length; n6++) {
              var i6 = t4[n6];
              "." === i6 || "" === i6 && 0 !== n6 && n6 !== t4.length - 1 || (".." === i6 ? r7.pop() : r7.push(i6));
            }
            return r7.join("/");
          }, a3.getTypeOf = function(e6) {
            return "string" == typeof e6 ? "string" : "[object Array]" === Object.prototype.toString.call(e6) ? "array" : o6.nodebuffer && r6.isBuffer(e6) ? "nodebuffer" : o6.uint8array && e6 instanceof Uint8Array ? "uint8array" : o6.arraybuffer && e6 instanceof ArrayBuffer ? "arraybuffer" : void 0;
          }, a3.checkSupport = function(e6) {
            if (!o6[e6.toLowerCase()]) throw new Error(e6 + " is not supported by this platform");
          }, a3.MAX_VALUE_16BITS = 65535, a3.MAX_VALUE_32BITS = -1, a3.pretty = function(e6) {
            var t4, r7, n6 = "";
            for (r7 = 0; r7 < (e6 || "").length; r7++) n6 += "\\x" + ((t4 = e6.charCodeAt(r7)) < 16 ? "0" : "") + t4.toString(16).toUpperCase();
            return n6;
          }, a3.delay = function(e6, t4, r7) {
            setImmediate(function() {
              e6.apply(r7 || null, t4 || []);
            });
          }, a3.inherits = function(e6, t4) {
            function r7() {
            }
            r7.prototype = t4.prototype, e6.prototype = new r7();
          }, a3.extend = function() {
            var e6, t4, r7 = {};
            for (e6 = 0; e6 < arguments.length; e6++) for (t4 in arguments[e6]) Object.prototype.hasOwnProperty.call(arguments[e6], t4) && void 0 === r7[t4] && (r7[t4] = arguments[e6][t4]);
            return r7;
          }, a3.prepareContent = function(r7, e6, n6, i6, s5) {
            return u3.Promise.resolve(e6).then(function(n7) {
              return o6.blob && (n7 instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(n7))) && "undefined" != typeof FileReader ? new u3.Promise(function(t4, r8) {
                var e7 = new FileReader();
                e7.onload = function(e8) {
                  t4(e8.target.result);
                }, e7.onerror = function(e8) {
                  r8(e8.target.error);
                }, e7.readAsArrayBuffer(n7);
              }) : n7;
            }).then(function(e7) {
              var t4 = a3.getTypeOf(e7);
              return t4 ? ("arraybuffer" === t4 ? e7 = a3.transformTo("uint8array", e7) : "string" === t4 && (s5 ? e7 = h3.decode(e7) : n6 && true !== i6 && (e7 = (function(e8) {
                return l3(e8, o6.uint8array ? new Uint8Array(e8.length) : new Array(e8.length));
              })(e7))), e7) : u3.Promise.reject(new Error("Can't read the data of '" + r7 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
            });
          };
        }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./reader/readerFor"), i5 = e5("./utils"), s4 = e5("./signature"), a3 = e5("./zipEntry"), o6 = e5("./support");
          function h3(e6) {
            this.files = [], this.loadOptions = e6;
          }
          h3.prototype = { checkSignature: function(e6) {
            if (!this.reader.readAndCheckSignature(e6)) {
              this.reader.index -= 4;
              var t4 = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + i5.pretty(t4) + ", expected " + i5.pretty(e6) + ")");
            }
          }, isSignature: function(e6, t4) {
            var r7 = this.reader.index;
            this.reader.setIndex(e6);
            var n6 = this.reader.readString(4) === t4;
            return this.reader.setIndex(r7), n6;
          }, readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var e6 = this.reader.readData(this.zipCommentLength), t4 = o6.uint8array ? "uint8array" : "array", r7 = i5.transformTo(t4, e6);
            this.zipComment = this.loadOptions.decodeFileName(r7);
          }, readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var e6, t4, r7, n6 = this.zip64EndOfCentralSize - 44; 0 < n6; ) e6 = this.reader.readInt(2), t4 = this.reader.readInt(4), r7 = this.reader.readData(t4), this.zip64ExtensibleData[e6] = { id: e6, length: t4, value: r7 };
          }, readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          }, readLocalFiles: function() {
            var e6, t4;
            for (e6 = 0; e6 < this.files.length; e6++) t4 = this.files[e6], this.reader.setIndex(t4.localHeaderOffset), this.checkSignature(s4.LOCAL_FILE_HEADER), t4.readLocalPart(this.reader), t4.handleUTF8(), t4.processAttributes();
          }, readCentralDir: function() {
            var e6;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s4.CENTRAL_FILE_HEADER); ) (e6 = new a3({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e6);
            if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          }, readEndOfCentral: function() {
            var e6 = this.reader.lastIndexOfSignature(s4.CENTRAL_DIRECTORY_END);
            if (e6 < 0) throw !this.isSignature(0, s4.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
            this.reader.setIndex(e6);
            var t4 = e6;
            if (this.checkSignature(s4.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i5.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i5.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i5.MAX_VALUE_16BITS || this.centralDirRecords === i5.MAX_VALUE_16BITS || this.centralDirSize === i5.MAX_VALUE_32BITS || this.centralDirOffset === i5.MAX_VALUE_32BITS) {
              if (this.zip64 = true, (e6 = this.reader.lastIndexOfSignature(s4.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(e6), this.checkSignature(s4.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s4.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s4.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s4.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var r7 = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (r7 += 20, r7 += 12 + this.zip64EndOfCentralSize);
            var n6 = t4 - r7;
            if (0 < n6) this.isSignature(t4, s4.CENTRAL_FILE_HEADER) || (this.reader.zero = n6);
            else if (n6 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n6) + " bytes.");
          }, prepareReader: function(e6) {
            this.reader = n5(e6);
          }, load: function(e6) {
            this.prepareReader(e6), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          } }, t3.exports = h3;
        }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(e5, t3, r6) {
          "use strict";
          var n5 = e5("./reader/readerFor"), s4 = e5("./utils"), i5 = e5("./compressedObject"), a3 = e5("./crc32"), o6 = e5("./utf8"), h3 = e5("./compressions"), u3 = e5("./support");
          function l3(e6, t4) {
            this.options = e6, this.loadOptions = t4;
          }
          l3.prototype = { isEncrypted: function() {
            return 1 == (1 & this.bitFlag);
          }, useUTF8: function() {
            return 2048 == (2048 & this.bitFlag);
          }, readLocalPart: function(e6) {
            var t4, r7;
            if (e6.skip(22), this.fileNameLength = e6.readInt(2), r7 = e6.readInt(2), this.fileName = e6.readData(this.fileNameLength), e6.skip(r7), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if (null === (t4 = (function(e7) {
              for (var t5 in h3) if (Object.prototype.hasOwnProperty.call(h3, t5) && h3[t5].magic === e7) return h3[t5];
              return null;
            })(this.compressionMethod))) throw new Error("Corrupted zip : compression " + s4.pretty(this.compressionMethod) + " unknown (inner file : " + s4.transformTo("string", this.fileName) + ")");
            this.decompressed = new i5(this.compressedSize, this.uncompressedSize, this.crc32, t4, e6.readData(this.compressedSize));
          }, readCentralPart: function(e6) {
            this.versionMadeBy = e6.readInt(2), e6.skip(2), this.bitFlag = e6.readInt(2), this.compressionMethod = e6.readString(2), this.date = e6.readDate(), this.crc32 = e6.readInt(4), this.compressedSize = e6.readInt(4), this.uncompressedSize = e6.readInt(4);
            var t4 = e6.readInt(2);
            if (this.extraFieldsLength = e6.readInt(2), this.fileCommentLength = e6.readInt(2), this.diskNumberStart = e6.readInt(2), this.internalFileAttributes = e6.readInt(2), this.externalFileAttributes = e6.readInt(4), this.localHeaderOffset = e6.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            e6.skip(t4), this.readExtraFields(e6), this.parseZIP64ExtraField(e6), this.fileComment = e6.readData(this.fileCommentLength);
          }, processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var e6 = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), 0 == e6 && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e6 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true);
          }, parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var e6 = n5(this.extraFields[1].value);
              this.uncompressedSize === s4.MAX_VALUE_32BITS && (this.uncompressedSize = e6.readInt(8)), this.compressedSize === s4.MAX_VALUE_32BITS && (this.compressedSize = e6.readInt(8)), this.localHeaderOffset === s4.MAX_VALUE_32BITS && (this.localHeaderOffset = e6.readInt(8)), this.diskNumberStart === s4.MAX_VALUE_32BITS && (this.diskNumberStart = e6.readInt(4));
            }
          }, readExtraFields: function(e6) {
            var t4, r7, n6, i6 = e6.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); e6.index + 4 < i6; ) t4 = e6.readInt(2), r7 = e6.readInt(2), n6 = e6.readData(r7), this.extraFields[t4] = { id: t4, length: r7, value: n6 };
            e6.setIndex(i6);
          }, handleUTF8: function() {
            var e6 = u3.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = o6.utf8decode(this.fileName), this.fileCommentStr = o6.utf8decode(this.fileComment);
            else {
              var t4 = this.findExtraFieldUnicodePath();
              if (null !== t4) this.fileNameStr = t4;
              else {
                var r7 = s4.transformTo(e6, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(r7);
              }
              var n6 = this.findExtraFieldUnicodeComment();
              if (null !== n6) this.fileCommentStr = n6;
              else {
                var i6 = s4.transformTo(e6, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(i6);
              }
            }
          }, findExtraFieldUnicodePath: function() {
            var e6 = this.extraFields[28789];
            if (e6) {
              var t4 = n5(e6.value);
              return 1 !== t4.readInt(1) ? null : a3(this.fileName) !== t4.readInt(4) ? null : o6.utf8decode(t4.readData(e6.length - 5));
            }
            return null;
          }, findExtraFieldUnicodeComment: function() {
            var e6 = this.extraFields[25461];
            if (e6) {
              var t4 = n5(e6.value);
              return 1 !== t4.readInt(1) ? null : a3(this.fileComment) !== t4.readInt(4) ? null : o6.utf8decode(t4.readData(e6.length - 5));
            }
            return null;
          } }, t3.exports = l3;
        }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(e5, t3, r6) {
          "use strict";
          function n5(e6, t4, r7) {
            this.name = e6, this.dir = r7.dir, this.date = r7.date, this.comment = r7.comment, this.unixPermissions = r7.unixPermissions, this.dosPermissions = r7.dosPermissions, this._data = t4, this._dataBinary = r7.binary, this.options = { compression: r7.compression, compressionOptions: r7.compressionOptions };
          }
          var s4 = e5("./stream/StreamHelper"), i5 = e5("./stream/DataWorker"), a3 = e5("./utf8"), o6 = e5("./compressedObject"), h3 = e5("./stream/GenericWorker");
          n5.prototype = { internalStream: function(e6) {
            var t4 = null, r7 = "string";
            try {
              if (!e6) throw new Error("No output type specified.");
              var n6 = "string" === (r7 = e6.toLowerCase()) || "text" === r7;
              "binarystring" !== r7 && "text" !== r7 || (r7 = "string"), t4 = this._decompressWorker();
              var i6 = !this._dataBinary;
              i6 && !n6 && (t4 = t4.pipe(new a3.Utf8EncodeWorker())), !i6 && n6 && (t4 = t4.pipe(new a3.Utf8DecodeWorker()));
            } catch (e7) {
              (t4 = new h3("error")).error(e7);
            }
            return new s4(t4, r7, "");
          }, async: function(e6, t4) {
            return this.internalStream(e6).accumulate(t4);
          }, nodeStream: function(e6, t4) {
            return this.internalStream(e6 || "nodebuffer").toNodejsStream(t4);
          }, _compressWorker: function(e6, t4) {
            if (this._data instanceof o6 && this._data.compression.magic === e6.magic) return this._data.getCompressedWorker();
            var r7 = this._decompressWorker();
            return this._dataBinary || (r7 = r7.pipe(new a3.Utf8EncodeWorker())), o6.createWorkerFrom(r7, e6, t4);
          }, _decompressWorker: function() {
            return this._data instanceof o6 ? this._data.getContentWorker() : this._data instanceof h3 ? this._data : new i5(this._data);
          } };
          for (var u3 = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l3 = function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, f3 = 0; f3 < u3.length; f3++) n5.prototype[u3[f3]] = l3;
          t3.exports = n5;
        }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(e5, l3, t3) {
          (function(t4) {
            "use strict";
            var r6, n5, e6 = t4.MutationObserver || t4.WebKitMutationObserver;
            if (e6) {
              var i5 = 0, s4 = new e6(u3), a3 = t4.document.createTextNode("");
              s4.observe(a3, { characterData: true }), r6 = function() {
                a3.data = i5 = ++i5 % 2;
              };
            } else if (t4.setImmediate || void 0 === t4.MessageChannel) r6 = "document" in t4 && "onreadystatechange" in t4.document.createElement("script") ? function() {
              var e7 = t4.document.createElement("script");
              e7.onreadystatechange = function() {
                u3(), e7.onreadystatechange = null, e7.parentNode.removeChild(e7), e7 = null;
              }, t4.document.documentElement.appendChild(e7);
            } : function() {
              setTimeout(u3, 0);
            };
            else {
              var o6 = new t4.MessageChannel();
              o6.port1.onmessage = u3, r6 = function() {
                o6.port2.postMessage(0);
              };
            }
            var h3 = [];
            function u3() {
              var e7, t5;
              n5 = true;
              for (var r7 = h3.length; r7; ) {
                for (t5 = h3, h3 = [], e7 = -1; ++e7 < r7; ) t5[e7]();
                r7 = h3.length;
              }
              n5 = false;
            }
            l3.exports = function(e7) {
              1 !== h3.push(e7) || n5 || r6();
            };
          }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
        }, {}], 37: [function(e5, t3, r6) {
          "use strict";
          var i5 = e5("immediate");
          function u3() {
          }
          var l3 = {}, s4 = ["REJECTED"], a3 = ["FULFILLED"], n5 = ["PENDING"];
          function o6(e6) {
            if ("function" != typeof e6) throw new TypeError("resolver must be a function");
            this.state = n5, this.queue = [], this.outcome = void 0, e6 !== u3 && d3(this, e6);
          }
          function h3(e6, t4, r7) {
            this.promise = e6, "function" == typeof t4 && (this.onFulfilled = t4, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r7 && (this.onRejected = r7, this.callRejected = this.otherCallRejected);
          }
          function f3(t4, r7, n6) {
            i5(function() {
              var e6;
              try {
                e6 = r7(n6);
              } catch (e7) {
                return l3.reject(t4, e7);
              }
              e6 === t4 ? l3.reject(t4, new TypeError("Cannot resolve promise with itself")) : l3.resolve(t4, e6);
            });
          }
          function c4(e6) {
            var t4 = e6 && e6.then;
            if (e6 && ("object" == typeof e6 || "function" == typeof e6) && "function" == typeof t4) return function() {
              t4.apply(e6, arguments);
            };
          }
          function d3(t4, e6) {
            var r7 = false;
            function n6(e7) {
              r7 || (r7 = true, l3.reject(t4, e7));
            }
            function i6(e7) {
              r7 || (r7 = true, l3.resolve(t4, e7));
            }
            var s5 = p3(function() {
              e6(i6, n6);
            });
            "error" === s5.status && n6(s5.value);
          }
          function p3(e6, t4) {
            var r7 = {};
            try {
              r7.value = e6(t4), r7.status = "success";
            } catch (e7) {
              r7.status = "error", r7.value = e7;
            }
            return r7;
          }
          (t3.exports = o6).prototype.finally = function(t4) {
            if ("function" != typeof t4) return this;
            var r7 = this.constructor;
            return this.then(function(e6) {
              return r7.resolve(t4()).then(function() {
                return e6;
              });
            }, function(e6) {
              return r7.resolve(t4()).then(function() {
                throw e6;
              });
            });
          }, o6.prototype.catch = function(e6) {
            return this.then(null, e6);
          }, o6.prototype.then = function(e6, t4) {
            if ("function" != typeof e6 && this.state === a3 || "function" != typeof t4 && this.state === s4) return this;
            var r7 = new this.constructor(u3);
            this.state !== n5 ? f3(r7, this.state === a3 ? e6 : t4, this.outcome) : this.queue.push(new h3(r7, e6, t4));
            return r7;
          }, h3.prototype.callFulfilled = function(e6) {
            l3.resolve(this.promise, e6);
          }, h3.prototype.otherCallFulfilled = function(e6) {
            f3(this.promise, this.onFulfilled, e6);
          }, h3.prototype.callRejected = function(e6) {
            l3.reject(this.promise, e6);
          }, h3.prototype.otherCallRejected = function(e6) {
            f3(this.promise, this.onRejected, e6);
          }, l3.resolve = function(e6, t4) {
            var r7 = p3(c4, t4);
            if ("error" === r7.status) return l3.reject(e6, r7.value);
            var n6 = r7.value;
            if (n6) d3(e6, n6);
            else {
              e6.state = a3, e6.outcome = t4;
              for (var i6 = -1, s5 = e6.queue.length; ++i6 < s5; ) e6.queue[i6].callFulfilled(t4);
            }
            return e6;
          }, l3.reject = function(e6, t4) {
            e6.state = s4, e6.outcome = t4;
            for (var r7 = -1, n6 = e6.queue.length; ++r7 < n6; ) e6.queue[r7].callRejected(t4);
            return e6;
          }, o6.resolve = function(e6) {
            if (e6 instanceof this) return e6;
            return l3.resolve(new this(u3), e6);
          }, o6.reject = function(e6) {
            var t4 = new this(u3);
            return l3.reject(t4, e6);
          }, o6.all = function(e6) {
            var r7 = this;
            if ("[object Array]" !== Object.prototype.toString.call(e6)) return this.reject(new TypeError("must be an array"));
            var n6 = e6.length, i6 = false;
            if (!n6) return this.resolve([]);
            var s5 = new Array(n6), a4 = 0, t4 = -1, o7 = new this(u3);
            for (; ++t4 < n6; ) h4(e6[t4], t4);
            return o7;
            function h4(e7, t5) {
              r7.resolve(e7).then(function(e8) {
                s5[t5] = e8, ++a4 !== n6 || i6 || (i6 = true, l3.resolve(o7, s5));
              }, function(e8) {
                i6 || (i6 = true, l3.reject(o7, e8));
              });
            }
          }, o6.race = function(e6) {
            var t4 = this;
            if ("[object Array]" !== Object.prototype.toString.call(e6)) return this.reject(new TypeError("must be an array"));
            var r7 = e6.length, n6 = false;
            if (!r7) return this.resolve([]);
            var i6 = -1, s5 = new this(u3);
            for (; ++i6 < r7; ) a4 = e6[i6], t4.resolve(a4).then(function(e7) {
              n6 || (n6 = true, l3.resolve(s5, e7));
            }, function(e7) {
              n6 || (n6 = true, l3.reject(s5, e7));
            });
            var a4;
            return s5;
          };
        }, { immediate: 36 }], 38: [function(e5, t3, r6) {
          "use strict";
          var n5 = {};
          (0, e5("./lib/utils/common").assign)(n5, e5("./lib/deflate"), e5("./lib/inflate"), e5("./lib/zlib/constants")), t3.exports = n5;
        }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(e5, t3, r6) {
          "use strict";
          var a3 = e5("./zlib/deflate"), o6 = e5("./utils/common"), h3 = e5("./utils/strings"), i5 = e5("./zlib/messages"), s4 = e5("./zlib/zstream"), u3 = Object.prototype.toString, l3 = 0, f3 = -1, c4 = 0, d3 = 8;
          function p3(e6) {
            if (!(this instanceof p3)) return new p3(e6);
            this.options = o6.assign({ level: f3, method: d3, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c4, to: "" }, e6 || {});
            var t4 = this.options;
            t4.raw && 0 < t4.windowBits ? t4.windowBits = -t4.windowBits : t4.gzip && 0 < t4.windowBits && t4.windowBits < 16 && (t4.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s4(), this.strm.avail_out = 0;
            var r7 = a3.deflateInit2(this.strm, t4.level, t4.method, t4.windowBits, t4.memLevel, t4.strategy);
            if (r7 !== l3) throw new Error(i5[r7]);
            if (t4.header && a3.deflateSetHeader(this.strm, t4.header), t4.dictionary) {
              var n6;
              if (n6 = "string" == typeof t4.dictionary ? h3.string2buf(t4.dictionary) : "[object ArrayBuffer]" === u3.call(t4.dictionary) ? new Uint8Array(t4.dictionary) : t4.dictionary, (r7 = a3.deflateSetDictionary(this.strm, n6)) !== l3) throw new Error(i5[r7]);
              this._dict_set = true;
            }
          }
          function n5(e6, t4) {
            var r7 = new p3(t4);
            if (r7.push(e6, true), r7.err) throw r7.msg || i5[r7.err];
            return r7.result;
          }
          p3.prototype.push = function(e6, t4) {
            var r7, n6, i6 = this.strm, s5 = this.options.chunkSize;
            if (this.ended) return false;
            n6 = t4 === ~~t4 ? t4 : true === t4 ? 4 : 0, "string" == typeof e6 ? i6.input = h3.string2buf(e6) : "[object ArrayBuffer]" === u3.call(e6) ? i6.input = new Uint8Array(e6) : i6.input = e6, i6.next_in = 0, i6.avail_in = i6.input.length;
            do {
              if (0 === i6.avail_out && (i6.output = new o6.Buf8(s5), i6.next_out = 0, i6.avail_out = s5), 1 !== (r7 = a3.deflate(i6, n6)) && r7 !== l3) return this.onEnd(r7), !(this.ended = true);
              0 !== i6.avail_out && (0 !== i6.avail_in || 4 !== n6 && 2 !== n6) || ("string" === this.options.to ? this.onData(h3.buf2binstring(o6.shrinkBuf(i6.output, i6.next_out))) : this.onData(o6.shrinkBuf(i6.output, i6.next_out)));
            } while ((0 < i6.avail_in || 0 === i6.avail_out) && 1 !== r7);
            return 4 === n6 ? (r7 = a3.deflateEnd(this.strm), this.onEnd(r7), this.ended = true, r7 === l3) : 2 !== n6 || (this.onEnd(l3), !(i6.avail_out = 0));
          }, p3.prototype.onData = function(e6) {
            this.chunks.push(e6);
          }, p3.prototype.onEnd = function(e6) {
            e6 === l3 && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o6.flattenChunks(this.chunks)), this.chunks = [], this.err = e6, this.msg = this.strm.msg;
          }, r6.Deflate = p3, r6.deflate = n5, r6.deflateRaw = function(e6, t4) {
            return (t4 = t4 || {}).raw = true, n5(e6, t4);
          }, r6.gzip = function(e6, t4) {
            return (t4 = t4 || {}).gzip = true, n5(e6, t4);
          };
        }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(e5, t3, r6) {
          "use strict";
          var c4 = e5("./zlib/inflate"), d3 = e5("./utils/common"), p3 = e5("./utils/strings"), m2 = e5("./zlib/constants"), n5 = e5("./zlib/messages"), i5 = e5("./zlib/zstream"), s4 = e5("./zlib/gzheader"), _2 = Object.prototype.toString;
          function a3(e6) {
            if (!(this instanceof a3)) return new a3(e6);
            this.options = d3.assign({ chunkSize: 16384, windowBits: 0, to: "" }, e6 || {});
            var t4 = this.options;
            t4.raw && 0 <= t4.windowBits && t4.windowBits < 16 && (t4.windowBits = -t4.windowBits, 0 === t4.windowBits && (t4.windowBits = -15)), !(0 <= t4.windowBits && t4.windowBits < 16) || e6 && e6.windowBits || (t4.windowBits += 32), 15 < t4.windowBits && t4.windowBits < 48 && 0 == (15 & t4.windowBits) && (t4.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new i5(), this.strm.avail_out = 0;
            var r7 = c4.inflateInit2(this.strm, t4.windowBits);
            if (r7 !== m2.Z_OK) throw new Error(n5[r7]);
            this.header = new s4(), c4.inflateGetHeader(this.strm, this.header);
          }
          function o6(e6, t4) {
            var r7 = new a3(t4);
            if (r7.push(e6, true), r7.err) throw r7.msg || n5[r7.err];
            return r7.result;
          }
          a3.prototype.push = function(e6, t4) {
            var r7, n6, i6, s5, a4, o7, h3 = this.strm, u3 = this.options.chunkSize, l3 = this.options.dictionary, f3 = false;
            if (this.ended) return false;
            n6 = t4 === ~~t4 ? t4 : true === t4 ? m2.Z_FINISH : m2.Z_NO_FLUSH, "string" == typeof e6 ? h3.input = p3.binstring2buf(e6) : "[object ArrayBuffer]" === _2.call(e6) ? h3.input = new Uint8Array(e6) : h3.input = e6, h3.next_in = 0, h3.avail_in = h3.input.length;
            do {
              if (0 === h3.avail_out && (h3.output = new d3.Buf8(u3), h3.next_out = 0, h3.avail_out = u3), (r7 = c4.inflate(h3, m2.Z_NO_FLUSH)) === m2.Z_NEED_DICT && l3 && (o7 = "string" == typeof l3 ? p3.string2buf(l3) : "[object ArrayBuffer]" === _2.call(l3) ? new Uint8Array(l3) : l3, r7 = c4.inflateSetDictionary(this.strm, o7)), r7 === m2.Z_BUF_ERROR && true === f3 && (r7 = m2.Z_OK, f3 = false), r7 !== m2.Z_STREAM_END && r7 !== m2.Z_OK) return this.onEnd(r7), !(this.ended = true);
              h3.next_out && (0 !== h3.avail_out && r7 !== m2.Z_STREAM_END && (0 !== h3.avail_in || n6 !== m2.Z_FINISH && n6 !== m2.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i6 = p3.utf8border(h3.output, h3.next_out), s5 = h3.next_out - i6, a4 = p3.buf2string(h3.output, i6), h3.next_out = s5, h3.avail_out = u3 - s5, s5 && d3.arraySet(h3.output, h3.output, i6, s5, 0), this.onData(a4)) : this.onData(d3.shrinkBuf(h3.output, h3.next_out)))), 0 === h3.avail_in && 0 === h3.avail_out && (f3 = true);
            } while ((0 < h3.avail_in || 0 === h3.avail_out) && r7 !== m2.Z_STREAM_END);
            return r7 === m2.Z_STREAM_END && (n6 = m2.Z_FINISH), n6 === m2.Z_FINISH ? (r7 = c4.inflateEnd(this.strm), this.onEnd(r7), this.ended = true, r7 === m2.Z_OK) : n6 !== m2.Z_SYNC_FLUSH || (this.onEnd(m2.Z_OK), !(h3.avail_out = 0));
          }, a3.prototype.onData = function(e6) {
            this.chunks.push(e6);
          }, a3.prototype.onEnd = function(e6) {
            e6 === m2.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = d3.flattenChunks(this.chunks)), this.chunks = [], this.err = e6, this.msg = this.strm.msg;
          }, r6.Inflate = a3, r6.inflate = o6, r6.inflateRaw = function(e6, t4) {
            return (t4 = t4 || {}).raw = true, o6(e6, t4);
          }, r6.ungzip = o6;
        }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(e5, t3, r6) {
          "use strict";
          var n5 = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
          r6.assign = function(e6) {
            for (var t4 = Array.prototype.slice.call(arguments, 1); t4.length; ) {
              var r7 = t4.shift();
              if (r7) {
                if ("object" != typeof r7) throw new TypeError(r7 + "must be non-object");
                for (var n6 in r7) r7.hasOwnProperty(n6) && (e6[n6] = r7[n6]);
              }
            }
            return e6;
          }, r6.shrinkBuf = function(e6, t4) {
            return e6.length === t4 ? e6 : e6.subarray ? e6.subarray(0, t4) : (e6.length = t4, e6);
          };
          var i5 = { arraySet: function(e6, t4, r7, n6, i6) {
            if (t4.subarray && e6.subarray) e6.set(t4.subarray(r7, r7 + n6), i6);
            else for (var s5 = 0; s5 < n6; s5++) e6[i6 + s5] = t4[r7 + s5];
          }, flattenChunks: function(e6) {
            var t4, r7, n6, i6, s5, a3;
            for (t4 = n6 = 0, r7 = e6.length; t4 < r7; t4++) n6 += e6[t4].length;
            for (a3 = new Uint8Array(n6), t4 = i6 = 0, r7 = e6.length; t4 < r7; t4++) s5 = e6[t4], a3.set(s5, i6), i6 += s5.length;
            return a3;
          } }, s4 = { arraySet: function(e6, t4, r7, n6, i6) {
            for (var s5 = 0; s5 < n6; s5++) e6[i6 + s5] = t4[r7 + s5];
          }, flattenChunks: function(e6) {
            return [].concat.apply([], e6);
          } };
          r6.setTyped = function(e6) {
            e6 ? (r6.Buf8 = Uint8Array, r6.Buf16 = Uint16Array, r6.Buf32 = Int32Array, r6.assign(r6, i5)) : (r6.Buf8 = Array, r6.Buf16 = Array, r6.Buf32 = Array, r6.assign(r6, s4));
          }, r6.setTyped(n5);
        }, {}], 42: [function(e5, t3, r6) {
          "use strict";
          var h3 = e5("./common"), i5 = true, s4 = true;
          try {
            String.fromCharCode.apply(null, [0]);
          } catch (e6) {
            i5 = false;
          }
          try {
            String.fromCharCode.apply(null, new Uint8Array(1));
          } catch (e6) {
            s4 = false;
          }
          for (var u3 = new h3.Buf8(256), n5 = 0; n5 < 256; n5++) u3[n5] = 252 <= n5 ? 6 : 248 <= n5 ? 5 : 240 <= n5 ? 4 : 224 <= n5 ? 3 : 192 <= n5 ? 2 : 1;
          function l3(e6, t4) {
            if (t4 < 65537 && (e6.subarray && s4 || !e6.subarray && i5)) return String.fromCharCode.apply(null, h3.shrinkBuf(e6, t4));
            for (var r7 = "", n6 = 0; n6 < t4; n6++) r7 += String.fromCharCode(e6[n6]);
            return r7;
          }
          u3[254] = u3[254] = 1, r6.string2buf = function(e6) {
            var t4, r7, n6, i6, s5, a3 = e6.length, o6 = 0;
            for (i6 = 0; i6 < a3; i6++) 55296 == (64512 & (r7 = e6.charCodeAt(i6))) && i6 + 1 < a3 && 56320 == (64512 & (n6 = e6.charCodeAt(i6 + 1))) && (r7 = 65536 + (r7 - 55296 << 10) + (n6 - 56320), i6++), o6 += r7 < 128 ? 1 : r7 < 2048 ? 2 : r7 < 65536 ? 3 : 4;
            for (t4 = new h3.Buf8(o6), i6 = s5 = 0; s5 < o6; i6++) 55296 == (64512 & (r7 = e6.charCodeAt(i6))) && i6 + 1 < a3 && 56320 == (64512 & (n6 = e6.charCodeAt(i6 + 1))) && (r7 = 65536 + (r7 - 55296 << 10) + (n6 - 56320), i6++), r7 < 128 ? t4[s5++] = r7 : (r7 < 2048 ? t4[s5++] = 192 | r7 >>> 6 : (r7 < 65536 ? t4[s5++] = 224 | r7 >>> 12 : (t4[s5++] = 240 | r7 >>> 18, t4[s5++] = 128 | r7 >>> 12 & 63), t4[s5++] = 128 | r7 >>> 6 & 63), t4[s5++] = 128 | 63 & r7);
            return t4;
          }, r6.buf2binstring = function(e6) {
            return l3(e6, e6.length);
          }, r6.binstring2buf = function(e6) {
            for (var t4 = new h3.Buf8(e6.length), r7 = 0, n6 = t4.length; r7 < n6; r7++) t4[r7] = e6.charCodeAt(r7);
            return t4;
          }, r6.buf2string = function(e6, t4) {
            var r7, n6, i6, s5, a3 = t4 || e6.length, o6 = new Array(2 * a3);
            for (r7 = n6 = 0; r7 < a3; ) if ((i6 = e6[r7++]) < 128) o6[n6++] = i6;
            else if (4 < (s5 = u3[i6])) o6[n6++] = 65533, r7 += s5 - 1;
            else {
              for (i6 &= 2 === s5 ? 31 : 3 === s5 ? 15 : 7; 1 < s5 && r7 < a3; ) i6 = i6 << 6 | 63 & e6[r7++], s5--;
              1 < s5 ? o6[n6++] = 65533 : i6 < 65536 ? o6[n6++] = i6 : (i6 -= 65536, o6[n6++] = 55296 | i6 >> 10 & 1023, o6[n6++] = 56320 | 1023 & i6);
            }
            return l3(o6, n6);
          }, r6.utf8border = function(e6, t4) {
            var r7;
            for ((t4 = t4 || e6.length) > e6.length && (t4 = e6.length), r7 = t4 - 1; 0 <= r7 && 128 == (192 & e6[r7]); ) r7--;
            return r7 < 0 ? t4 : 0 === r7 ? t4 : r7 + u3[e6[r7]] > t4 ? r7 : t4;
          };
        }, { "./common": 41 }], 43: [function(e5, t3, r6) {
          "use strict";
          t3.exports = function(e6, t4, r7, n5) {
            for (var i5 = 65535 & e6 | 0, s4 = e6 >>> 16 & 65535 | 0, a3 = 0; 0 !== r7; ) {
              for (r7 -= a3 = 2e3 < r7 ? 2e3 : r7; s4 = s4 + (i5 = i5 + t4[n5++] | 0) | 0, --a3; ) ;
              i5 %= 65521, s4 %= 65521;
            }
            return i5 | s4 << 16 | 0;
          };
        }, {}], 44: [function(e5, t3, r6) {
          "use strict";
          t3.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
        }, {}], 45: [function(e5, t3, r6) {
          "use strict";
          var o6 = (function() {
            for (var e6, t4 = [], r7 = 0; r7 < 256; r7++) {
              e6 = r7;
              for (var n5 = 0; n5 < 8; n5++) e6 = 1 & e6 ? 3988292384 ^ e6 >>> 1 : e6 >>> 1;
              t4[r7] = e6;
            }
            return t4;
          })();
          t3.exports = function(e6, t4, r7, n5) {
            var i5 = o6, s4 = n5 + r7;
            e6 ^= -1;
            for (var a3 = n5; a3 < s4; a3++) e6 = e6 >>> 8 ^ i5[255 & (e6 ^ t4[a3])];
            return -1 ^ e6;
          };
        }, {}], 46: [function(e5, t3, r6) {
          "use strict";
          var h3, c4 = e5("../utils/common"), u3 = e5("./trees"), d3 = e5("./adler32"), p3 = e5("./crc32"), n5 = e5("./messages"), l3 = 0, f3 = 4, m2 = 0, _2 = -2, g2 = -1, b3 = 4, i5 = 2, v2 = 8, y3 = 9, s4 = 286, a3 = 30, o6 = 19, w2 = 2 * s4 + 1, k2 = 15, x2 = 3, S3 = 258, z2 = S3 + x2 + 1, C2 = 42, E2 = 113, A2 = 1, I2 = 2, O = 3, B2 = 4;
          function R2(e6, t4) {
            return e6.msg = n5[t4], t4;
          }
          function T2(e6) {
            return (e6 << 1) - (4 < e6 ? 9 : 0);
          }
          function D2(e6) {
            for (var t4 = e6.length; 0 <= --t4; ) e6[t4] = 0;
          }
          function F(e6) {
            var t4 = e6.state, r7 = t4.pending;
            r7 > e6.avail_out && (r7 = e6.avail_out), 0 !== r7 && (c4.arraySet(e6.output, t4.pending_buf, t4.pending_out, r7, e6.next_out), e6.next_out += r7, t4.pending_out += r7, e6.total_out += r7, e6.avail_out -= r7, t4.pending -= r7, 0 === t4.pending && (t4.pending_out = 0));
          }
          function N2(e6, t4) {
            u3._tr_flush_block(e6, 0 <= e6.block_start ? e6.block_start : -1, e6.strstart - e6.block_start, t4), e6.block_start = e6.strstart, F(e6.strm);
          }
          function U(e6, t4) {
            e6.pending_buf[e6.pending++] = t4;
          }
          function P2(e6, t4) {
            e6.pending_buf[e6.pending++] = t4 >>> 8 & 255, e6.pending_buf[e6.pending++] = 255 & t4;
          }
          function L2(e6, t4) {
            var r7, n6, i6 = e6.max_chain_length, s5 = e6.strstart, a4 = e6.prev_length, o7 = e6.nice_match, h4 = e6.strstart > e6.w_size - z2 ? e6.strstart - (e6.w_size - z2) : 0, u4 = e6.window, l4 = e6.w_mask, f4 = e6.prev, c5 = e6.strstart + S3, d4 = u4[s5 + a4 - 1], p4 = u4[s5 + a4];
            e6.prev_length >= e6.good_match && (i6 >>= 2), o7 > e6.lookahead && (o7 = e6.lookahead);
            do {
              if (u4[(r7 = t4) + a4] === p4 && u4[r7 + a4 - 1] === d4 && u4[r7] === u4[s5] && u4[++r7] === u4[s5 + 1]) {
                s5 += 2, r7++;
                do {
                } while (u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && u4[++s5] === u4[++r7] && s5 < c5);
                if (n6 = S3 - (c5 - s5), s5 = c5 - S3, a4 < n6) {
                  if (e6.match_start = t4, o7 <= (a4 = n6)) break;
                  d4 = u4[s5 + a4 - 1], p4 = u4[s5 + a4];
                }
              }
            } while ((t4 = f4[t4 & l4]) > h4 && 0 != --i6);
            return a4 <= e6.lookahead ? a4 : e6.lookahead;
          }
          function j(e6) {
            var t4, r7, n6, i6, s5, a4, o7, h4, u4, l4, f4 = e6.w_size;
            do {
              if (i6 = e6.window_size - e6.lookahead - e6.strstart, e6.strstart >= f4 + (f4 - z2)) {
                for (c4.arraySet(e6.window, e6.window, f4, f4, 0), e6.match_start -= f4, e6.strstart -= f4, e6.block_start -= f4, t4 = r7 = e6.hash_size; n6 = e6.head[--t4], e6.head[t4] = f4 <= n6 ? n6 - f4 : 0, --r7; ) ;
                for (t4 = r7 = f4; n6 = e6.prev[--t4], e6.prev[t4] = f4 <= n6 ? n6 - f4 : 0, --r7; ) ;
                i6 += f4;
              }
              if (0 === e6.strm.avail_in) break;
              if (a4 = e6.strm, o7 = e6.window, h4 = e6.strstart + e6.lookahead, u4 = i6, l4 = void 0, l4 = a4.avail_in, u4 < l4 && (l4 = u4), r7 = 0 === l4 ? 0 : (a4.avail_in -= l4, c4.arraySet(o7, a4.input, a4.next_in, l4, h4), 1 === a4.state.wrap ? a4.adler = d3(a4.adler, o7, l4, h4) : 2 === a4.state.wrap && (a4.adler = p3(a4.adler, o7, l4, h4)), a4.next_in += l4, a4.total_in += l4, l4), e6.lookahead += r7, e6.lookahead + e6.insert >= x2) for (s5 = e6.strstart - e6.insert, e6.ins_h = e6.window[s5], e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[s5 + 1]) & e6.hash_mask; e6.insert && (e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[s5 + x2 - 1]) & e6.hash_mask, e6.prev[s5 & e6.w_mask] = e6.head[e6.ins_h], e6.head[e6.ins_h] = s5, s5++, e6.insert--, !(e6.lookahead + e6.insert < x2)); ) ;
            } while (e6.lookahead < z2 && 0 !== e6.strm.avail_in);
          }
          function Z2(e6, t4) {
            for (var r7, n6; ; ) {
              if (e6.lookahead < z2) {
                if (j(e6), e6.lookahead < z2 && t4 === l3) return A2;
                if (0 === e6.lookahead) break;
              }
              if (r7 = 0, e6.lookahead >= x2 && (e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[e6.strstart + x2 - 1]) & e6.hash_mask, r7 = e6.prev[e6.strstart & e6.w_mask] = e6.head[e6.ins_h], e6.head[e6.ins_h] = e6.strstart), 0 !== r7 && e6.strstart - r7 <= e6.w_size - z2 && (e6.match_length = L2(e6, r7)), e6.match_length >= x2) if (n6 = u3._tr_tally(e6, e6.strstart - e6.match_start, e6.match_length - x2), e6.lookahead -= e6.match_length, e6.match_length <= e6.max_lazy_match && e6.lookahead >= x2) {
                for (e6.match_length--; e6.strstart++, e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[e6.strstart + x2 - 1]) & e6.hash_mask, r7 = e6.prev[e6.strstart & e6.w_mask] = e6.head[e6.ins_h], e6.head[e6.ins_h] = e6.strstart, 0 != --e6.match_length; ) ;
                e6.strstart++;
              } else e6.strstart += e6.match_length, e6.match_length = 0, e6.ins_h = e6.window[e6.strstart], e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[e6.strstart + 1]) & e6.hash_mask;
              else n6 = u3._tr_tally(e6, 0, e6.window[e6.strstart]), e6.lookahead--, e6.strstart++;
              if (n6 && (N2(e6, false), 0 === e6.strm.avail_out)) return A2;
            }
            return e6.insert = e6.strstart < x2 - 1 ? e6.strstart : x2 - 1, t4 === f3 ? (N2(e6, true), 0 === e6.strm.avail_out ? O : B2) : e6.last_lit && (N2(e6, false), 0 === e6.strm.avail_out) ? A2 : I2;
          }
          function W(e6, t4) {
            for (var r7, n6, i6; ; ) {
              if (e6.lookahead < z2) {
                if (j(e6), e6.lookahead < z2 && t4 === l3) return A2;
                if (0 === e6.lookahead) break;
              }
              if (r7 = 0, e6.lookahead >= x2 && (e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[e6.strstart + x2 - 1]) & e6.hash_mask, r7 = e6.prev[e6.strstart & e6.w_mask] = e6.head[e6.ins_h], e6.head[e6.ins_h] = e6.strstart), e6.prev_length = e6.match_length, e6.prev_match = e6.match_start, e6.match_length = x2 - 1, 0 !== r7 && e6.prev_length < e6.max_lazy_match && e6.strstart - r7 <= e6.w_size - z2 && (e6.match_length = L2(e6, r7), e6.match_length <= 5 && (1 === e6.strategy || e6.match_length === x2 && 4096 < e6.strstart - e6.match_start) && (e6.match_length = x2 - 1)), e6.prev_length >= x2 && e6.match_length <= e6.prev_length) {
                for (i6 = e6.strstart + e6.lookahead - x2, n6 = u3._tr_tally(e6, e6.strstart - 1 - e6.prev_match, e6.prev_length - x2), e6.lookahead -= e6.prev_length - 1, e6.prev_length -= 2; ++e6.strstart <= i6 && (e6.ins_h = (e6.ins_h << e6.hash_shift ^ e6.window[e6.strstart + x2 - 1]) & e6.hash_mask, r7 = e6.prev[e6.strstart & e6.w_mask] = e6.head[e6.ins_h], e6.head[e6.ins_h] = e6.strstart), 0 != --e6.prev_length; ) ;
                if (e6.match_available = 0, e6.match_length = x2 - 1, e6.strstart++, n6 && (N2(e6, false), 0 === e6.strm.avail_out)) return A2;
              } else if (e6.match_available) {
                if ((n6 = u3._tr_tally(e6, 0, e6.window[e6.strstart - 1])) && N2(e6, false), e6.strstart++, e6.lookahead--, 0 === e6.strm.avail_out) return A2;
              } else e6.match_available = 1, e6.strstart++, e6.lookahead--;
            }
            return e6.match_available && (n6 = u3._tr_tally(e6, 0, e6.window[e6.strstart - 1]), e6.match_available = 0), e6.insert = e6.strstart < x2 - 1 ? e6.strstart : x2 - 1, t4 === f3 ? (N2(e6, true), 0 === e6.strm.avail_out ? O : B2) : e6.last_lit && (N2(e6, false), 0 === e6.strm.avail_out) ? A2 : I2;
          }
          function M2(e6, t4, r7, n6, i6) {
            this.good_length = e6, this.max_lazy = t4, this.nice_length = r7, this.max_chain = n6, this.func = i6;
          }
          function H2() {
            this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v2, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new c4.Buf16(2 * w2), this.dyn_dtree = new c4.Buf16(2 * (2 * a3 + 1)), this.bl_tree = new c4.Buf16(2 * (2 * o6 + 1)), D2(this.dyn_ltree), D2(this.dyn_dtree), D2(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new c4.Buf16(k2 + 1), this.heap = new c4.Buf16(2 * s4 + 1), D2(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new c4.Buf16(2 * s4 + 1), D2(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
          }
          function G(e6) {
            var t4;
            return e6 && e6.state ? (e6.total_in = e6.total_out = 0, e6.data_type = i5, (t4 = e6.state).pending = 0, t4.pending_out = 0, t4.wrap < 0 && (t4.wrap = -t4.wrap), t4.status = t4.wrap ? C2 : E2, e6.adler = 2 === t4.wrap ? 0 : 1, t4.last_flush = l3, u3._tr_init(t4), m2) : R2(e6, _2);
          }
          function K(e6) {
            var t4 = G(e6);
            return t4 === m2 && (function(e7) {
              e7.window_size = 2 * e7.w_size, D2(e7.head), e7.max_lazy_match = h3[e7.level].max_lazy, e7.good_match = h3[e7.level].good_length, e7.nice_match = h3[e7.level].nice_length, e7.max_chain_length = h3[e7.level].max_chain, e7.strstart = 0, e7.block_start = 0, e7.lookahead = 0, e7.insert = 0, e7.match_length = e7.prev_length = x2 - 1, e7.match_available = 0, e7.ins_h = 0;
            })(e6.state), t4;
          }
          function Y(e6, t4, r7, n6, i6, s5) {
            if (!e6) return _2;
            var a4 = 1;
            if (t4 === g2 && (t4 = 6), n6 < 0 ? (a4 = 0, n6 = -n6) : 15 < n6 && (a4 = 2, n6 -= 16), i6 < 1 || y3 < i6 || r7 !== v2 || n6 < 8 || 15 < n6 || t4 < 0 || 9 < t4 || s5 < 0 || b3 < s5) return R2(e6, _2);
            8 === n6 && (n6 = 9);
            var o7 = new H2();
            return (e6.state = o7).strm = e6, o7.wrap = a4, o7.gzhead = null, o7.w_bits = n6, o7.w_size = 1 << o7.w_bits, o7.w_mask = o7.w_size - 1, o7.hash_bits = i6 + 7, o7.hash_size = 1 << o7.hash_bits, o7.hash_mask = o7.hash_size - 1, o7.hash_shift = ~~((o7.hash_bits + x2 - 1) / x2), o7.window = new c4.Buf8(2 * o7.w_size), o7.head = new c4.Buf16(o7.hash_size), o7.prev = new c4.Buf16(o7.w_size), o7.lit_bufsize = 1 << i6 + 6, o7.pending_buf_size = 4 * o7.lit_bufsize, o7.pending_buf = new c4.Buf8(o7.pending_buf_size), o7.d_buf = 1 * o7.lit_bufsize, o7.l_buf = 3 * o7.lit_bufsize, o7.level = t4, o7.strategy = s5, o7.method = r7, K(e6);
          }
          h3 = [new M2(0, 0, 0, 0, function(e6, t4) {
            var r7 = 65535;
            for (r7 > e6.pending_buf_size - 5 && (r7 = e6.pending_buf_size - 5); ; ) {
              if (e6.lookahead <= 1) {
                if (j(e6), 0 === e6.lookahead && t4 === l3) return A2;
                if (0 === e6.lookahead) break;
              }
              e6.strstart += e6.lookahead, e6.lookahead = 0;
              var n6 = e6.block_start + r7;
              if ((0 === e6.strstart || e6.strstart >= n6) && (e6.lookahead = e6.strstart - n6, e6.strstart = n6, N2(e6, false), 0 === e6.strm.avail_out)) return A2;
              if (e6.strstart - e6.block_start >= e6.w_size - z2 && (N2(e6, false), 0 === e6.strm.avail_out)) return A2;
            }
            return e6.insert = 0, t4 === f3 ? (N2(e6, true), 0 === e6.strm.avail_out ? O : B2) : (e6.strstart > e6.block_start && (N2(e6, false), e6.strm.avail_out), A2);
          }), new M2(4, 4, 8, 4, Z2), new M2(4, 5, 16, 8, Z2), new M2(4, 6, 32, 32, Z2), new M2(4, 4, 16, 16, W), new M2(8, 16, 32, 32, W), new M2(8, 16, 128, 128, W), new M2(8, 32, 128, 256, W), new M2(32, 128, 258, 1024, W), new M2(32, 258, 258, 4096, W)], r6.deflateInit = function(e6, t4) {
            return Y(e6, t4, v2, 15, 8, 0);
          }, r6.deflateInit2 = Y, r6.deflateReset = K, r6.deflateResetKeep = G, r6.deflateSetHeader = function(e6, t4) {
            return e6 && e6.state ? 2 !== e6.state.wrap ? _2 : (e6.state.gzhead = t4, m2) : _2;
          }, r6.deflate = function(e6, t4) {
            var r7, n6, i6, s5;
            if (!e6 || !e6.state || 5 < t4 || t4 < 0) return e6 ? R2(e6, _2) : _2;
            if (n6 = e6.state, !e6.output || !e6.input && 0 !== e6.avail_in || 666 === n6.status && t4 !== f3) return R2(e6, 0 === e6.avail_out ? -5 : _2);
            if (n6.strm = e6, r7 = n6.last_flush, n6.last_flush = t4, n6.status === C2) if (2 === n6.wrap) e6.adler = 0, U(n6, 31), U(n6, 139), U(n6, 8), n6.gzhead ? (U(n6, (n6.gzhead.text ? 1 : 0) + (n6.gzhead.hcrc ? 2 : 0) + (n6.gzhead.extra ? 4 : 0) + (n6.gzhead.name ? 8 : 0) + (n6.gzhead.comment ? 16 : 0)), U(n6, 255 & n6.gzhead.time), U(n6, n6.gzhead.time >> 8 & 255), U(n6, n6.gzhead.time >> 16 & 255), U(n6, n6.gzhead.time >> 24 & 255), U(n6, 9 === n6.level ? 2 : 2 <= n6.strategy || n6.level < 2 ? 4 : 0), U(n6, 255 & n6.gzhead.os), n6.gzhead.extra && n6.gzhead.extra.length && (U(n6, 255 & n6.gzhead.extra.length), U(n6, n6.gzhead.extra.length >> 8 & 255)), n6.gzhead.hcrc && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending, 0)), n6.gzindex = 0, n6.status = 69) : (U(n6, 0), U(n6, 0), U(n6, 0), U(n6, 0), U(n6, 0), U(n6, 9 === n6.level ? 2 : 2 <= n6.strategy || n6.level < 2 ? 4 : 0), U(n6, 3), n6.status = E2);
            else {
              var a4 = v2 + (n6.w_bits - 8 << 4) << 8;
              a4 |= (2 <= n6.strategy || n6.level < 2 ? 0 : n6.level < 6 ? 1 : 6 === n6.level ? 2 : 3) << 6, 0 !== n6.strstart && (a4 |= 32), a4 += 31 - a4 % 31, n6.status = E2, P2(n6, a4), 0 !== n6.strstart && (P2(n6, e6.adler >>> 16), P2(n6, 65535 & e6.adler)), e6.adler = 1;
            }
            if (69 === n6.status) if (n6.gzhead.extra) {
              for (i6 = n6.pending; n6.gzindex < (65535 & n6.gzhead.extra.length) && (n6.pending !== n6.pending_buf_size || (n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), F(e6), i6 = n6.pending, n6.pending !== n6.pending_buf_size)); ) U(n6, 255 & n6.gzhead.extra[n6.gzindex]), n6.gzindex++;
              n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), n6.gzindex === n6.gzhead.extra.length && (n6.gzindex = 0, n6.status = 73);
            } else n6.status = 73;
            if (73 === n6.status) if (n6.gzhead.name) {
              i6 = n6.pending;
              do {
                if (n6.pending === n6.pending_buf_size && (n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), F(e6), i6 = n6.pending, n6.pending === n6.pending_buf_size)) {
                  s5 = 1;
                  break;
                }
                s5 = n6.gzindex < n6.gzhead.name.length ? 255 & n6.gzhead.name.charCodeAt(n6.gzindex++) : 0, U(n6, s5);
              } while (0 !== s5);
              n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), 0 === s5 && (n6.gzindex = 0, n6.status = 91);
            } else n6.status = 91;
            if (91 === n6.status) if (n6.gzhead.comment) {
              i6 = n6.pending;
              do {
                if (n6.pending === n6.pending_buf_size && (n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), F(e6), i6 = n6.pending, n6.pending === n6.pending_buf_size)) {
                  s5 = 1;
                  break;
                }
                s5 = n6.gzindex < n6.gzhead.comment.length ? 255 & n6.gzhead.comment.charCodeAt(n6.gzindex++) : 0, U(n6, s5);
              } while (0 !== s5);
              n6.gzhead.hcrc && n6.pending > i6 && (e6.adler = p3(e6.adler, n6.pending_buf, n6.pending - i6, i6)), 0 === s5 && (n6.status = 103);
            } else n6.status = 103;
            if (103 === n6.status && (n6.gzhead.hcrc ? (n6.pending + 2 > n6.pending_buf_size && F(e6), n6.pending + 2 <= n6.pending_buf_size && (U(n6, 255 & e6.adler), U(n6, e6.adler >> 8 & 255), e6.adler = 0, n6.status = E2)) : n6.status = E2), 0 !== n6.pending) {
              if (F(e6), 0 === e6.avail_out) return n6.last_flush = -1, m2;
            } else if (0 === e6.avail_in && T2(t4) <= T2(r7) && t4 !== f3) return R2(e6, -5);
            if (666 === n6.status && 0 !== e6.avail_in) return R2(e6, -5);
            if (0 !== e6.avail_in || 0 !== n6.lookahead || t4 !== l3 && 666 !== n6.status) {
              var o7 = 2 === n6.strategy ? (function(e7, t5) {
                for (var r8; ; ) {
                  if (0 === e7.lookahead && (j(e7), 0 === e7.lookahead)) {
                    if (t5 === l3) return A2;
                    break;
                  }
                  if (e7.match_length = 0, r8 = u3._tr_tally(e7, 0, e7.window[e7.strstart]), e7.lookahead--, e7.strstart++, r8 && (N2(e7, false), 0 === e7.strm.avail_out)) return A2;
                }
                return e7.insert = 0, t5 === f3 ? (N2(e7, true), 0 === e7.strm.avail_out ? O : B2) : e7.last_lit && (N2(e7, false), 0 === e7.strm.avail_out) ? A2 : I2;
              })(n6, t4) : 3 === n6.strategy ? (function(e7, t5) {
                for (var r8, n7, i7, s6, a5 = e7.window; ; ) {
                  if (e7.lookahead <= S3) {
                    if (j(e7), e7.lookahead <= S3 && t5 === l3) return A2;
                    if (0 === e7.lookahead) break;
                  }
                  if (e7.match_length = 0, e7.lookahead >= x2 && 0 < e7.strstart && (n7 = a5[i7 = e7.strstart - 1]) === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7]) {
                    s6 = e7.strstart + S3;
                    do {
                    } while (n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && n7 === a5[++i7] && i7 < s6);
                    e7.match_length = S3 - (s6 - i7), e7.match_length > e7.lookahead && (e7.match_length = e7.lookahead);
                  }
                  if (e7.match_length >= x2 ? (r8 = u3._tr_tally(e7, 1, e7.match_length - x2), e7.lookahead -= e7.match_length, e7.strstart += e7.match_length, e7.match_length = 0) : (r8 = u3._tr_tally(e7, 0, e7.window[e7.strstart]), e7.lookahead--, e7.strstart++), r8 && (N2(e7, false), 0 === e7.strm.avail_out)) return A2;
                }
                return e7.insert = 0, t5 === f3 ? (N2(e7, true), 0 === e7.strm.avail_out ? O : B2) : e7.last_lit && (N2(e7, false), 0 === e7.strm.avail_out) ? A2 : I2;
              })(n6, t4) : h3[n6.level].func(n6, t4);
              if (o7 !== O && o7 !== B2 || (n6.status = 666), o7 === A2 || o7 === O) return 0 === e6.avail_out && (n6.last_flush = -1), m2;
              if (o7 === I2 && (1 === t4 ? u3._tr_align(n6) : 5 !== t4 && (u3._tr_stored_block(n6, 0, 0, false), 3 === t4 && (D2(n6.head), 0 === n6.lookahead && (n6.strstart = 0, n6.block_start = 0, n6.insert = 0))), F(e6), 0 === e6.avail_out)) return n6.last_flush = -1, m2;
            }
            return t4 !== f3 ? m2 : n6.wrap <= 0 ? 1 : (2 === n6.wrap ? (U(n6, 255 & e6.adler), U(n6, e6.adler >> 8 & 255), U(n6, e6.adler >> 16 & 255), U(n6, e6.adler >> 24 & 255), U(n6, 255 & e6.total_in), U(n6, e6.total_in >> 8 & 255), U(n6, e6.total_in >> 16 & 255), U(n6, e6.total_in >> 24 & 255)) : (P2(n6, e6.adler >>> 16), P2(n6, 65535 & e6.adler)), F(e6), 0 < n6.wrap && (n6.wrap = -n6.wrap), 0 !== n6.pending ? m2 : 1);
          }, r6.deflateEnd = function(e6) {
            var t4;
            return e6 && e6.state ? (t4 = e6.state.status) !== C2 && 69 !== t4 && 73 !== t4 && 91 !== t4 && 103 !== t4 && t4 !== E2 && 666 !== t4 ? R2(e6, _2) : (e6.state = null, t4 === E2 ? R2(e6, -3) : m2) : _2;
          }, r6.deflateSetDictionary = function(e6, t4) {
            var r7, n6, i6, s5, a4, o7, h4, u4, l4 = t4.length;
            if (!e6 || !e6.state) return _2;
            if (2 === (s5 = (r7 = e6.state).wrap) || 1 === s5 && r7.status !== C2 || r7.lookahead) return _2;
            for (1 === s5 && (e6.adler = d3(e6.adler, t4, l4, 0)), r7.wrap = 0, l4 >= r7.w_size && (0 === s5 && (D2(r7.head), r7.strstart = 0, r7.block_start = 0, r7.insert = 0), u4 = new c4.Buf8(r7.w_size), c4.arraySet(u4, t4, l4 - r7.w_size, r7.w_size, 0), t4 = u4, l4 = r7.w_size), a4 = e6.avail_in, o7 = e6.next_in, h4 = e6.input, e6.avail_in = l4, e6.next_in = 0, e6.input = t4, j(r7); r7.lookahead >= x2; ) {
              for (n6 = r7.strstart, i6 = r7.lookahead - (x2 - 1); r7.ins_h = (r7.ins_h << r7.hash_shift ^ r7.window[n6 + x2 - 1]) & r7.hash_mask, r7.prev[n6 & r7.w_mask] = r7.head[r7.ins_h], r7.head[r7.ins_h] = n6, n6++, --i6; ) ;
              r7.strstart = n6, r7.lookahead = x2 - 1, j(r7);
            }
            return r7.strstart += r7.lookahead, r7.block_start = r7.strstart, r7.insert = r7.lookahead, r7.lookahead = 0, r7.match_length = r7.prev_length = x2 - 1, r7.match_available = 0, e6.next_in = o7, e6.input = h4, e6.avail_in = a4, r7.wrap = s5, m2;
          }, r6.deflateInfo = "pako deflate (from Nodeca project)";
        }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(e5, t3, r6) {
          "use strict";
          t3.exports = function() {
            this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
          };
        }, {}], 48: [function(e5, t3, r6) {
          "use strict";
          t3.exports = function(e6, t4) {
            var r7, n5, i5, s4, a3, o6, h3, u3, l3, f3, c4, d3, p3, m2, _2, g2, b3, v2, y3, w2, k2, x2, S3, z2, C2;
            r7 = e6.state, n5 = e6.next_in, z2 = e6.input, i5 = n5 + (e6.avail_in - 5), s4 = e6.next_out, C2 = e6.output, a3 = s4 - (t4 - e6.avail_out), o6 = s4 + (e6.avail_out - 257), h3 = r7.dmax, u3 = r7.wsize, l3 = r7.whave, f3 = r7.wnext, c4 = r7.window, d3 = r7.hold, p3 = r7.bits, m2 = r7.lencode, _2 = r7.distcode, g2 = (1 << r7.lenbits) - 1, b3 = (1 << r7.distbits) - 1;
            e: do {
              p3 < 15 && (d3 += z2[n5++] << p3, p3 += 8, d3 += z2[n5++] << p3, p3 += 8), v2 = m2[d3 & g2];
              t: for (; ; ) {
                if (d3 >>>= y3 = v2 >>> 24, p3 -= y3, 0 === (y3 = v2 >>> 16 & 255)) C2[s4++] = 65535 & v2;
                else {
                  if (!(16 & y3)) {
                    if (0 == (64 & y3)) {
                      v2 = m2[(65535 & v2) + (d3 & (1 << y3) - 1)];
                      continue t;
                    }
                    if (32 & y3) {
                      r7.mode = 12;
                      break e;
                    }
                    e6.msg = "invalid literal/length code", r7.mode = 30;
                    break e;
                  }
                  w2 = 65535 & v2, (y3 &= 15) && (p3 < y3 && (d3 += z2[n5++] << p3, p3 += 8), w2 += d3 & (1 << y3) - 1, d3 >>>= y3, p3 -= y3), p3 < 15 && (d3 += z2[n5++] << p3, p3 += 8, d3 += z2[n5++] << p3, p3 += 8), v2 = _2[d3 & b3];
                  r: for (; ; ) {
                    if (d3 >>>= y3 = v2 >>> 24, p3 -= y3, !(16 & (y3 = v2 >>> 16 & 255))) {
                      if (0 == (64 & y3)) {
                        v2 = _2[(65535 & v2) + (d3 & (1 << y3) - 1)];
                        continue r;
                      }
                      e6.msg = "invalid distance code", r7.mode = 30;
                      break e;
                    }
                    if (k2 = 65535 & v2, p3 < (y3 &= 15) && (d3 += z2[n5++] << p3, (p3 += 8) < y3 && (d3 += z2[n5++] << p3, p3 += 8)), h3 < (k2 += d3 & (1 << y3) - 1)) {
                      e6.msg = "invalid distance too far back", r7.mode = 30;
                      break e;
                    }
                    if (d3 >>>= y3, p3 -= y3, (y3 = s4 - a3) < k2) {
                      if (l3 < (y3 = k2 - y3) && r7.sane) {
                        e6.msg = "invalid distance too far back", r7.mode = 30;
                        break e;
                      }
                      if (S3 = c4, (x2 = 0) === f3) {
                        if (x2 += u3 - y3, y3 < w2) {
                          for (w2 -= y3; C2[s4++] = c4[x2++], --y3; ) ;
                          x2 = s4 - k2, S3 = C2;
                        }
                      } else if (f3 < y3) {
                        if (x2 += u3 + f3 - y3, (y3 -= f3) < w2) {
                          for (w2 -= y3; C2[s4++] = c4[x2++], --y3; ) ;
                          if (x2 = 0, f3 < w2) {
                            for (w2 -= y3 = f3; C2[s4++] = c4[x2++], --y3; ) ;
                            x2 = s4 - k2, S3 = C2;
                          }
                        }
                      } else if (x2 += f3 - y3, y3 < w2) {
                        for (w2 -= y3; C2[s4++] = c4[x2++], --y3; ) ;
                        x2 = s4 - k2, S3 = C2;
                      }
                      for (; 2 < w2; ) C2[s4++] = S3[x2++], C2[s4++] = S3[x2++], C2[s4++] = S3[x2++], w2 -= 3;
                      w2 && (C2[s4++] = S3[x2++], 1 < w2 && (C2[s4++] = S3[x2++]));
                    } else {
                      for (x2 = s4 - k2; C2[s4++] = C2[x2++], C2[s4++] = C2[x2++], C2[s4++] = C2[x2++], 2 < (w2 -= 3); ) ;
                      w2 && (C2[s4++] = C2[x2++], 1 < w2 && (C2[s4++] = C2[x2++]));
                    }
                    break;
                  }
                }
                break;
              }
            } while (n5 < i5 && s4 < o6);
            n5 -= w2 = p3 >> 3, d3 &= (1 << (p3 -= w2 << 3)) - 1, e6.next_in = n5, e6.next_out = s4, e6.avail_in = n5 < i5 ? i5 - n5 + 5 : 5 - (n5 - i5), e6.avail_out = s4 < o6 ? o6 - s4 + 257 : 257 - (s4 - o6), r7.hold = d3, r7.bits = p3;
          };
        }, {}], 49: [function(e5, t3, r6) {
          "use strict";
          var I2 = e5("../utils/common"), O = e5("./adler32"), B2 = e5("./crc32"), R2 = e5("./inffast"), T2 = e5("./inftrees"), D2 = 1, F = 2, N2 = 0, U = -2, P2 = 1, n5 = 852, i5 = 592;
          function L2(e6) {
            return (e6 >>> 24 & 255) + (e6 >>> 8 & 65280) + ((65280 & e6) << 8) + ((255 & e6) << 24);
          }
          function s4() {
            this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I2.Buf16(320), this.work = new I2.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
          }
          function a3(e6) {
            var t4;
            return e6 && e6.state ? (t4 = e6.state, e6.total_in = e6.total_out = t4.total = 0, e6.msg = "", t4.wrap && (e6.adler = 1 & t4.wrap), t4.mode = P2, t4.last = 0, t4.havedict = 0, t4.dmax = 32768, t4.head = null, t4.hold = 0, t4.bits = 0, t4.lencode = t4.lendyn = new I2.Buf32(n5), t4.distcode = t4.distdyn = new I2.Buf32(i5), t4.sane = 1, t4.back = -1, N2) : U;
          }
          function o6(e6) {
            var t4;
            return e6 && e6.state ? ((t4 = e6.state).wsize = 0, t4.whave = 0, t4.wnext = 0, a3(e6)) : U;
          }
          function h3(e6, t4) {
            var r7, n6;
            return e6 && e6.state ? (n6 = e6.state, t4 < 0 ? (r7 = 0, t4 = -t4) : (r7 = 1 + (t4 >> 4), t4 < 48 && (t4 &= 15)), t4 && (t4 < 8 || 15 < t4) ? U : (null !== n6.window && n6.wbits !== t4 && (n6.window = null), n6.wrap = r7, n6.wbits = t4, o6(e6))) : U;
          }
          function u3(e6, t4) {
            var r7, n6;
            return e6 ? (n6 = new s4(), (e6.state = n6).window = null, (r7 = h3(e6, t4)) !== N2 && (e6.state = null), r7) : U;
          }
          var l3, f3, c4 = true;
          function j(e6) {
            if (c4) {
              var t4;
              for (l3 = new I2.Buf32(512), f3 = new I2.Buf32(32), t4 = 0; t4 < 144; ) e6.lens[t4++] = 8;
              for (; t4 < 256; ) e6.lens[t4++] = 9;
              for (; t4 < 280; ) e6.lens[t4++] = 7;
              for (; t4 < 288; ) e6.lens[t4++] = 8;
              for (T2(D2, e6.lens, 0, 288, l3, 0, e6.work, { bits: 9 }), t4 = 0; t4 < 32; ) e6.lens[t4++] = 5;
              T2(F, e6.lens, 0, 32, f3, 0, e6.work, { bits: 5 }), c4 = false;
            }
            e6.lencode = l3, e6.lenbits = 9, e6.distcode = f3, e6.distbits = 5;
          }
          function Z2(e6, t4, r7, n6) {
            var i6, s5 = e6.state;
            return null === s5.window && (s5.wsize = 1 << s5.wbits, s5.wnext = 0, s5.whave = 0, s5.window = new I2.Buf8(s5.wsize)), n6 >= s5.wsize ? (I2.arraySet(s5.window, t4, r7 - s5.wsize, s5.wsize, 0), s5.wnext = 0, s5.whave = s5.wsize) : (n6 < (i6 = s5.wsize - s5.wnext) && (i6 = n6), I2.arraySet(s5.window, t4, r7 - n6, i6, s5.wnext), (n6 -= i6) ? (I2.arraySet(s5.window, t4, r7 - n6, n6, 0), s5.wnext = n6, s5.whave = s5.wsize) : (s5.wnext += i6, s5.wnext === s5.wsize && (s5.wnext = 0), s5.whave < s5.wsize && (s5.whave += i6))), 0;
          }
          r6.inflateReset = o6, r6.inflateReset2 = h3, r6.inflateResetKeep = a3, r6.inflateInit = function(e6) {
            return u3(e6, 15);
          }, r6.inflateInit2 = u3, r6.inflate = function(e6, t4) {
            var r7, n6, i6, s5, a4, o7, h4, u4, l4, f4, c5, d3, p3, m2, _2, g2, b3, v2, y3, w2, k2, x2, S3, z2, C2 = 0, E2 = new I2.Buf8(4), A2 = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
            if (!e6 || !e6.state || !e6.output || !e6.input && 0 !== e6.avail_in) return U;
            12 === (r7 = e6.state).mode && (r7.mode = 13), a4 = e6.next_out, i6 = e6.output, h4 = e6.avail_out, s5 = e6.next_in, n6 = e6.input, o7 = e6.avail_in, u4 = r7.hold, l4 = r7.bits, f4 = o7, c5 = h4, x2 = N2;
            e: for (; ; ) switch (r7.mode) {
              case P2:
                if (0 === r7.wrap) {
                  r7.mode = 13;
                  break;
                }
                for (; l4 < 16; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if (2 & r7.wrap && 35615 === u4) {
                  E2[r7.check = 0] = 255 & u4, E2[1] = u4 >>> 8 & 255, r7.check = B2(r7.check, E2, 2, 0), l4 = u4 = 0, r7.mode = 2;
                  break;
                }
                if (r7.flags = 0, r7.head && (r7.head.done = false), !(1 & r7.wrap) || (((255 & u4) << 8) + (u4 >> 8)) % 31) {
                  e6.msg = "incorrect header check", r7.mode = 30;
                  break;
                }
                if (8 != (15 & u4)) {
                  e6.msg = "unknown compression method", r7.mode = 30;
                  break;
                }
                if (l4 -= 4, k2 = 8 + (15 & (u4 >>>= 4)), 0 === r7.wbits) r7.wbits = k2;
                else if (k2 > r7.wbits) {
                  e6.msg = "invalid window size", r7.mode = 30;
                  break;
                }
                r7.dmax = 1 << k2, e6.adler = r7.check = 1, r7.mode = 512 & u4 ? 10 : 12, l4 = u4 = 0;
                break;
              case 2:
                for (; l4 < 16; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if (r7.flags = u4, 8 != (255 & r7.flags)) {
                  e6.msg = "unknown compression method", r7.mode = 30;
                  break;
                }
                if (57344 & r7.flags) {
                  e6.msg = "unknown header flags set", r7.mode = 30;
                  break;
                }
                r7.head && (r7.head.text = u4 >> 8 & 1), 512 & r7.flags && (E2[0] = 255 & u4, E2[1] = u4 >>> 8 & 255, r7.check = B2(r7.check, E2, 2, 0)), l4 = u4 = 0, r7.mode = 3;
              case 3:
                for (; l4 < 32; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                r7.head && (r7.head.time = u4), 512 & r7.flags && (E2[0] = 255 & u4, E2[1] = u4 >>> 8 & 255, E2[2] = u4 >>> 16 & 255, E2[3] = u4 >>> 24 & 255, r7.check = B2(r7.check, E2, 4, 0)), l4 = u4 = 0, r7.mode = 4;
              case 4:
                for (; l4 < 16; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                r7.head && (r7.head.xflags = 255 & u4, r7.head.os = u4 >> 8), 512 & r7.flags && (E2[0] = 255 & u4, E2[1] = u4 >>> 8 & 255, r7.check = B2(r7.check, E2, 2, 0)), l4 = u4 = 0, r7.mode = 5;
              case 5:
                if (1024 & r7.flags) {
                  for (; l4 < 16; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  r7.length = u4, r7.head && (r7.head.extra_len = u4), 512 & r7.flags && (E2[0] = 255 & u4, E2[1] = u4 >>> 8 & 255, r7.check = B2(r7.check, E2, 2, 0)), l4 = u4 = 0;
                } else r7.head && (r7.head.extra = null);
                r7.mode = 6;
              case 6:
                if (1024 & r7.flags && (o7 < (d3 = r7.length) && (d3 = o7), d3 && (r7.head && (k2 = r7.head.extra_len - r7.length, r7.head.extra || (r7.head.extra = new Array(r7.head.extra_len)), I2.arraySet(r7.head.extra, n6, s5, d3, k2)), 512 & r7.flags && (r7.check = B2(r7.check, n6, d3, s5)), o7 -= d3, s5 += d3, r7.length -= d3), r7.length)) break e;
                r7.length = 0, r7.mode = 7;
              case 7:
                if (2048 & r7.flags) {
                  if (0 === o7) break e;
                  for (d3 = 0; k2 = n6[s5 + d3++], r7.head && k2 && r7.length < 65536 && (r7.head.name += String.fromCharCode(k2)), k2 && d3 < o7; ) ;
                  if (512 & r7.flags && (r7.check = B2(r7.check, n6, d3, s5)), o7 -= d3, s5 += d3, k2) break e;
                } else r7.head && (r7.head.name = null);
                r7.length = 0, r7.mode = 8;
              case 8:
                if (4096 & r7.flags) {
                  if (0 === o7) break e;
                  for (d3 = 0; k2 = n6[s5 + d3++], r7.head && k2 && r7.length < 65536 && (r7.head.comment += String.fromCharCode(k2)), k2 && d3 < o7; ) ;
                  if (512 & r7.flags && (r7.check = B2(r7.check, n6, d3, s5)), o7 -= d3, s5 += d3, k2) break e;
                } else r7.head && (r7.head.comment = null);
                r7.mode = 9;
              case 9:
                if (512 & r7.flags) {
                  for (; l4 < 16; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  if (u4 !== (65535 & r7.check)) {
                    e6.msg = "header crc mismatch", r7.mode = 30;
                    break;
                  }
                  l4 = u4 = 0;
                }
                r7.head && (r7.head.hcrc = r7.flags >> 9 & 1, r7.head.done = true), e6.adler = r7.check = 0, r7.mode = 12;
                break;
              case 10:
                for (; l4 < 32; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                e6.adler = r7.check = L2(u4), l4 = u4 = 0, r7.mode = 11;
              case 11:
                if (0 === r7.havedict) return e6.next_out = a4, e6.avail_out = h4, e6.next_in = s5, e6.avail_in = o7, r7.hold = u4, r7.bits = l4, 2;
                e6.adler = r7.check = 1, r7.mode = 12;
              case 12:
                if (5 === t4 || 6 === t4) break e;
              case 13:
                if (r7.last) {
                  u4 >>>= 7 & l4, l4 -= 7 & l4, r7.mode = 27;
                  break;
                }
                for (; l4 < 3; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                switch (r7.last = 1 & u4, l4 -= 1, 3 & (u4 >>>= 1)) {
                  case 0:
                    r7.mode = 14;
                    break;
                  case 1:
                    if (j(r7), r7.mode = 20, 6 !== t4) break;
                    u4 >>>= 2, l4 -= 2;
                    break e;
                  case 2:
                    r7.mode = 17;
                    break;
                  case 3:
                    e6.msg = "invalid block type", r7.mode = 30;
                }
                u4 >>>= 2, l4 -= 2;
                break;
              case 14:
                for (u4 >>>= 7 & l4, l4 -= 7 & l4; l4 < 32; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if ((65535 & u4) != (u4 >>> 16 ^ 65535)) {
                  e6.msg = "invalid stored block lengths", r7.mode = 30;
                  break;
                }
                if (r7.length = 65535 & u4, l4 = u4 = 0, r7.mode = 15, 6 === t4) break e;
              case 15:
                r7.mode = 16;
              case 16:
                if (d3 = r7.length) {
                  if (o7 < d3 && (d3 = o7), h4 < d3 && (d3 = h4), 0 === d3) break e;
                  I2.arraySet(i6, n6, s5, d3, a4), o7 -= d3, s5 += d3, h4 -= d3, a4 += d3, r7.length -= d3;
                  break;
                }
                r7.mode = 12;
                break;
              case 17:
                for (; l4 < 14; ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if (r7.nlen = 257 + (31 & u4), u4 >>>= 5, l4 -= 5, r7.ndist = 1 + (31 & u4), u4 >>>= 5, l4 -= 5, r7.ncode = 4 + (15 & u4), u4 >>>= 4, l4 -= 4, 286 < r7.nlen || 30 < r7.ndist) {
                  e6.msg = "too many length or distance symbols", r7.mode = 30;
                  break;
                }
                r7.have = 0, r7.mode = 18;
              case 18:
                for (; r7.have < r7.ncode; ) {
                  for (; l4 < 3; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  r7.lens[A2[r7.have++]] = 7 & u4, u4 >>>= 3, l4 -= 3;
                }
                for (; r7.have < 19; ) r7.lens[A2[r7.have++]] = 0;
                if (r7.lencode = r7.lendyn, r7.lenbits = 7, S3 = { bits: r7.lenbits }, x2 = T2(0, r7.lens, 0, 19, r7.lencode, 0, r7.work, S3), r7.lenbits = S3.bits, x2) {
                  e6.msg = "invalid code lengths set", r7.mode = 30;
                  break;
                }
                r7.have = 0, r7.mode = 19;
              case 19:
                for (; r7.have < r7.nlen + r7.ndist; ) {
                  for (; g2 = (C2 = r7.lencode[u4 & (1 << r7.lenbits) - 1]) >>> 16 & 255, b3 = 65535 & C2, !((_2 = C2 >>> 24) <= l4); ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  if (b3 < 16) u4 >>>= _2, l4 -= _2, r7.lens[r7.have++] = b3;
                  else {
                    if (16 === b3) {
                      for (z2 = _2 + 2; l4 < z2; ) {
                        if (0 === o7) break e;
                        o7--, u4 += n6[s5++] << l4, l4 += 8;
                      }
                      if (u4 >>>= _2, l4 -= _2, 0 === r7.have) {
                        e6.msg = "invalid bit length repeat", r7.mode = 30;
                        break;
                      }
                      k2 = r7.lens[r7.have - 1], d3 = 3 + (3 & u4), u4 >>>= 2, l4 -= 2;
                    } else if (17 === b3) {
                      for (z2 = _2 + 3; l4 < z2; ) {
                        if (0 === o7) break e;
                        o7--, u4 += n6[s5++] << l4, l4 += 8;
                      }
                      l4 -= _2, k2 = 0, d3 = 3 + (7 & (u4 >>>= _2)), u4 >>>= 3, l4 -= 3;
                    } else {
                      for (z2 = _2 + 7; l4 < z2; ) {
                        if (0 === o7) break e;
                        o7--, u4 += n6[s5++] << l4, l4 += 8;
                      }
                      l4 -= _2, k2 = 0, d3 = 11 + (127 & (u4 >>>= _2)), u4 >>>= 7, l4 -= 7;
                    }
                    if (r7.have + d3 > r7.nlen + r7.ndist) {
                      e6.msg = "invalid bit length repeat", r7.mode = 30;
                      break;
                    }
                    for (; d3--; ) r7.lens[r7.have++] = k2;
                  }
                }
                if (30 === r7.mode) break;
                if (0 === r7.lens[256]) {
                  e6.msg = "invalid code -- missing end-of-block", r7.mode = 30;
                  break;
                }
                if (r7.lenbits = 9, S3 = { bits: r7.lenbits }, x2 = T2(D2, r7.lens, 0, r7.nlen, r7.lencode, 0, r7.work, S3), r7.lenbits = S3.bits, x2) {
                  e6.msg = "invalid literal/lengths set", r7.mode = 30;
                  break;
                }
                if (r7.distbits = 6, r7.distcode = r7.distdyn, S3 = { bits: r7.distbits }, x2 = T2(F, r7.lens, r7.nlen, r7.ndist, r7.distcode, 0, r7.work, S3), r7.distbits = S3.bits, x2) {
                  e6.msg = "invalid distances set", r7.mode = 30;
                  break;
                }
                if (r7.mode = 20, 6 === t4) break e;
              case 20:
                r7.mode = 21;
              case 21:
                if (6 <= o7 && 258 <= h4) {
                  e6.next_out = a4, e6.avail_out = h4, e6.next_in = s5, e6.avail_in = o7, r7.hold = u4, r7.bits = l4, R2(e6, c5), a4 = e6.next_out, i6 = e6.output, h4 = e6.avail_out, s5 = e6.next_in, n6 = e6.input, o7 = e6.avail_in, u4 = r7.hold, l4 = r7.bits, 12 === r7.mode && (r7.back = -1);
                  break;
                }
                for (r7.back = 0; g2 = (C2 = r7.lencode[u4 & (1 << r7.lenbits) - 1]) >>> 16 & 255, b3 = 65535 & C2, !((_2 = C2 >>> 24) <= l4); ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if (g2 && 0 == (240 & g2)) {
                  for (v2 = _2, y3 = g2, w2 = b3; g2 = (C2 = r7.lencode[w2 + ((u4 & (1 << v2 + y3) - 1) >> v2)]) >>> 16 & 255, b3 = 65535 & C2, !(v2 + (_2 = C2 >>> 24) <= l4); ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  u4 >>>= v2, l4 -= v2, r7.back += v2;
                }
                if (u4 >>>= _2, l4 -= _2, r7.back += _2, r7.length = b3, 0 === g2) {
                  r7.mode = 26;
                  break;
                }
                if (32 & g2) {
                  r7.back = -1, r7.mode = 12;
                  break;
                }
                if (64 & g2) {
                  e6.msg = "invalid literal/length code", r7.mode = 30;
                  break;
                }
                r7.extra = 15 & g2, r7.mode = 22;
              case 22:
                if (r7.extra) {
                  for (z2 = r7.extra; l4 < z2; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  r7.length += u4 & (1 << r7.extra) - 1, u4 >>>= r7.extra, l4 -= r7.extra, r7.back += r7.extra;
                }
                r7.was = r7.length, r7.mode = 23;
              case 23:
                for (; g2 = (C2 = r7.distcode[u4 & (1 << r7.distbits) - 1]) >>> 16 & 255, b3 = 65535 & C2, !((_2 = C2 >>> 24) <= l4); ) {
                  if (0 === o7) break e;
                  o7--, u4 += n6[s5++] << l4, l4 += 8;
                }
                if (0 == (240 & g2)) {
                  for (v2 = _2, y3 = g2, w2 = b3; g2 = (C2 = r7.distcode[w2 + ((u4 & (1 << v2 + y3) - 1) >> v2)]) >>> 16 & 255, b3 = 65535 & C2, !(v2 + (_2 = C2 >>> 24) <= l4); ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  u4 >>>= v2, l4 -= v2, r7.back += v2;
                }
                if (u4 >>>= _2, l4 -= _2, r7.back += _2, 64 & g2) {
                  e6.msg = "invalid distance code", r7.mode = 30;
                  break;
                }
                r7.offset = b3, r7.extra = 15 & g2, r7.mode = 24;
              case 24:
                if (r7.extra) {
                  for (z2 = r7.extra; l4 < z2; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  r7.offset += u4 & (1 << r7.extra) - 1, u4 >>>= r7.extra, l4 -= r7.extra, r7.back += r7.extra;
                }
                if (r7.offset > r7.dmax) {
                  e6.msg = "invalid distance too far back", r7.mode = 30;
                  break;
                }
                r7.mode = 25;
              case 25:
                if (0 === h4) break e;
                if (d3 = c5 - h4, r7.offset > d3) {
                  if ((d3 = r7.offset - d3) > r7.whave && r7.sane) {
                    e6.msg = "invalid distance too far back", r7.mode = 30;
                    break;
                  }
                  p3 = d3 > r7.wnext ? (d3 -= r7.wnext, r7.wsize - d3) : r7.wnext - d3, d3 > r7.length && (d3 = r7.length), m2 = r7.window;
                } else m2 = i6, p3 = a4 - r7.offset, d3 = r7.length;
                for (h4 < d3 && (d3 = h4), h4 -= d3, r7.length -= d3; i6[a4++] = m2[p3++], --d3; ) ;
                0 === r7.length && (r7.mode = 21);
                break;
              case 26:
                if (0 === h4) break e;
                i6[a4++] = r7.length, h4--, r7.mode = 21;
                break;
              case 27:
                if (r7.wrap) {
                  for (; l4 < 32; ) {
                    if (0 === o7) break e;
                    o7--, u4 |= n6[s5++] << l4, l4 += 8;
                  }
                  if (c5 -= h4, e6.total_out += c5, r7.total += c5, c5 && (e6.adler = r7.check = r7.flags ? B2(r7.check, i6, c5, a4 - c5) : O(r7.check, i6, c5, a4 - c5)), c5 = h4, (r7.flags ? u4 : L2(u4)) !== r7.check) {
                    e6.msg = "incorrect data check", r7.mode = 30;
                    break;
                  }
                  l4 = u4 = 0;
                }
                r7.mode = 28;
              case 28:
                if (r7.wrap && r7.flags) {
                  for (; l4 < 32; ) {
                    if (0 === o7) break e;
                    o7--, u4 += n6[s5++] << l4, l4 += 8;
                  }
                  if (u4 !== (4294967295 & r7.total)) {
                    e6.msg = "incorrect length check", r7.mode = 30;
                    break;
                  }
                  l4 = u4 = 0;
                }
                r7.mode = 29;
              case 29:
                x2 = 1;
                break e;
              case 30:
                x2 = -3;
                break e;
              case 31:
                return -4;
              case 32:
              default:
                return U;
            }
            return e6.next_out = a4, e6.avail_out = h4, e6.next_in = s5, e6.avail_in = o7, r7.hold = u4, r7.bits = l4, (r7.wsize || c5 !== e6.avail_out && r7.mode < 30 && (r7.mode < 27 || 4 !== t4)) && Z2(e6, e6.output, e6.next_out, c5 - e6.avail_out) ? (r7.mode = 31, -4) : (f4 -= e6.avail_in, c5 -= e6.avail_out, e6.total_in += f4, e6.total_out += c5, r7.total += c5, r7.wrap && c5 && (e6.adler = r7.check = r7.flags ? B2(r7.check, i6, c5, e6.next_out - c5) : O(r7.check, i6, c5, e6.next_out - c5)), e6.data_type = r7.bits + (r7.last ? 64 : 0) + (12 === r7.mode ? 128 : 0) + (20 === r7.mode || 15 === r7.mode ? 256 : 0), (0 == f4 && 0 === c5 || 4 === t4) && x2 === N2 && (x2 = -5), x2);
          }, r6.inflateEnd = function(e6) {
            if (!e6 || !e6.state) return U;
            var t4 = e6.state;
            return t4.window && (t4.window = null), e6.state = null, N2;
          }, r6.inflateGetHeader = function(e6, t4) {
            var r7;
            return e6 && e6.state ? 0 == (2 & (r7 = e6.state).wrap) ? U : ((r7.head = t4).done = false, N2) : U;
          }, r6.inflateSetDictionary = function(e6, t4) {
            var r7, n6 = t4.length;
            return e6 && e6.state ? 0 !== (r7 = e6.state).wrap && 11 !== r7.mode ? U : 11 === r7.mode && O(1, t4, n6, 0) !== r7.check ? -3 : Z2(e6, t4, n6, n6) ? (r7.mode = 31, -4) : (r7.havedict = 1, N2) : U;
          }, r6.inflateInfo = "pako inflate (from Nodeca project)";
        }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(e5, t3, r6) {
          "use strict";
          var D2 = e5("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N2 = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P2 = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
          t3.exports = function(e6, t4, r7, n5, i5, s4, a3, o6) {
            var h3, u3, l3, f3, c4, d3, p3, m2, _2, g2 = o6.bits, b3 = 0, v2 = 0, y3 = 0, w2 = 0, k2 = 0, x2 = 0, S3 = 0, z2 = 0, C2 = 0, E2 = 0, A2 = null, I2 = 0, O = new D2.Buf16(16), B2 = new D2.Buf16(16), R2 = null, T2 = 0;
            for (b3 = 0; b3 <= 15; b3++) O[b3] = 0;
            for (v2 = 0; v2 < n5; v2++) O[t4[r7 + v2]]++;
            for (k2 = g2, w2 = 15; 1 <= w2 && 0 === O[w2]; w2--) ;
            if (w2 < k2 && (k2 = w2), 0 === w2) return i5[s4++] = 20971520, i5[s4++] = 20971520, o6.bits = 1, 0;
            for (y3 = 1; y3 < w2 && 0 === O[y3]; y3++) ;
            for (k2 < y3 && (k2 = y3), b3 = z2 = 1; b3 <= 15; b3++) if (z2 <<= 1, (z2 -= O[b3]) < 0) return -1;
            if (0 < z2 && (0 === e6 || 1 !== w2)) return -1;
            for (B2[1] = 0, b3 = 1; b3 < 15; b3++) B2[b3 + 1] = B2[b3] + O[b3];
            for (v2 = 0; v2 < n5; v2++) 0 !== t4[r7 + v2] && (a3[B2[t4[r7 + v2]]++] = v2);
            if (d3 = 0 === e6 ? (A2 = R2 = a3, 19) : 1 === e6 ? (A2 = F, I2 -= 257, R2 = N2, T2 -= 257, 256) : (A2 = U, R2 = P2, -1), b3 = y3, c4 = s4, S3 = v2 = E2 = 0, l3 = -1, f3 = (C2 = 1 << (x2 = k2)) - 1, 1 === e6 && 852 < C2 || 2 === e6 && 592 < C2) return 1;
            for (; ; ) {
              for (p3 = b3 - S3, _2 = a3[v2] < d3 ? (m2 = 0, a3[v2]) : a3[v2] > d3 ? (m2 = R2[T2 + a3[v2]], A2[I2 + a3[v2]]) : (m2 = 96, 0), h3 = 1 << b3 - S3, y3 = u3 = 1 << x2; i5[c4 + (E2 >> S3) + (u3 -= h3)] = p3 << 24 | m2 << 16 | _2 | 0, 0 !== u3; ) ;
              for (h3 = 1 << b3 - 1; E2 & h3; ) h3 >>= 1;
              if (0 !== h3 ? (E2 &= h3 - 1, E2 += h3) : E2 = 0, v2++, 0 == --O[b3]) {
                if (b3 === w2) break;
                b3 = t4[r7 + a3[v2]];
              }
              if (k2 < b3 && (E2 & f3) !== l3) {
                for (0 === S3 && (S3 = k2), c4 += y3, z2 = 1 << (x2 = b3 - S3); x2 + S3 < w2 && !((z2 -= O[x2 + S3]) <= 0); ) x2++, z2 <<= 1;
                if (C2 += 1 << x2, 1 === e6 && 852 < C2 || 2 === e6 && 592 < C2) return 1;
                i5[l3 = E2 & f3] = k2 << 24 | x2 << 16 | c4 - s4 | 0;
              }
            }
            return 0 !== E2 && (i5[c4 + E2] = b3 - S3 << 24 | 64 << 16 | 0), o6.bits = k2, 0;
          };
        }, { "../utils/common": 41 }], 51: [function(e5, t3, r6) {
          "use strict";
          t3.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
        }, {}], 52: [function(e5, t3, r6) {
          "use strict";
          var i5 = e5("../utils/common"), o6 = 0, h3 = 1;
          function n5(e6) {
            for (var t4 = e6.length; 0 <= --t4; ) e6[t4] = 0;
          }
          var s4 = 0, a3 = 29, u3 = 256, l3 = u3 + 1 + a3, f3 = 30, c4 = 19, _2 = 2 * l3 + 1, g2 = 15, d3 = 16, p3 = 7, m2 = 256, b3 = 16, v2 = 17, y3 = 18, w2 = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k2 = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S3 = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z2 = new Array(2 * (l3 + 2));
          n5(z2);
          var C2 = new Array(2 * f3);
          n5(C2);
          var E2 = new Array(512);
          n5(E2);
          var A2 = new Array(256);
          n5(A2);
          var I2 = new Array(a3);
          n5(I2);
          var O, B2, R2, T2 = new Array(f3);
          function D2(e6, t4, r7, n6, i6) {
            this.static_tree = e6, this.extra_bits = t4, this.extra_base = r7, this.elems = n6, this.max_length = i6, this.has_stree = e6 && e6.length;
          }
          function F(e6, t4) {
            this.dyn_tree = e6, this.max_code = 0, this.stat_desc = t4;
          }
          function N2(e6) {
            return e6 < 256 ? E2[e6] : E2[256 + (e6 >>> 7)];
          }
          function U(e6, t4) {
            e6.pending_buf[e6.pending++] = 255 & t4, e6.pending_buf[e6.pending++] = t4 >>> 8 & 255;
          }
          function P2(e6, t4, r7) {
            e6.bi_valid > d3 - r7 ? (e6.bi_buf |= t4 << e6.bi_valid & 65535, U(e6, e6.bi_buf), e6.bi_buf = t4 >> d3 - e6.bi_valid, e6.bi_valid += r7 - d3) : (e6.bi_buf |= t4 << e6.bi_valid & 65535, e6.bi_valid += r7);
          }
          function L2(e6, t4, r7) {
            P2(e6, r7[2 * t4], r7[2 * t4 + 1]);
          }
          function j(e6, t4) {
            for (var r7 = 0; r7 |= 1 & e6, e6 >>>= 1, r7 <<= 1, 0 < --t4; ) ;
            return r7 >>> 1;
          }
          function Z2(e6, t4, r7) {
            var n6, i6, s5 = new Array(g2 + 1), a4 = 0;
            for (n6 = 1; n6 <= g2; n6++) s5[n6] = a4 = a4 + r7[n6 - 1] << 1;
            for (i6 = 0; i6 <= t4; i6++) {
              var o7 = e6[2 * i6 + 1];
              0 !== o7 && (e6[2 * i6] = j(s5[o7]++, o7));
            }
          }
          function W(e6) {
            var t4;
            for (t4 = 0; t4 < l3; t4++) e6.dyn_ltree[2 * t4] = 0;
            for (t4 = 0; t4 < f3; t4++) e6.dyn_dtree[2 * t4] = 0;
            for (t4 = 0; t4 < c4; t4++) e6.bl_tree[2 * t4] = 0;
            e6.dyn_ltree[2 * m2] = 1, e6.opt_len = e6.static_len = 0, e6.last_lit = e6.matches = 0;
          }
          function M2(e6) {
            8 < e6.bi_valid ? U(e6, e6.bi_buf) : 0 < e6.bi_valid && (e6.pending_buf[e6.pending++] = e6.bi_buf), e6.bi_buf = 0, e6.bi_valid = 0;
          }
          function H2(e6, t4, r7, n6) {
            var i6 = 2 * t4, s5 = 2 * r7;
            return e6[i6] < e6[s5] || e6[i6] === e6[s5] && n6[t4] <= n6[r7];
          }
          function G(e6, t4, r7) {
            for (var n6 = e6.heap[r7], i6 = r7 << 1; i6 <= e6.heap_len && (i6 < e6.heap_len && H2(t4, e6.heap[i6 + 1], e6.heap[i6], e6.depth) && i6++, !H2(t4, n6, e6.heap[i6], e6.depth)); ) e6.heap[r7] = e6.heap[i6], r7 = i6, i6 <<= 1;
            e6.heap[r7] = n6;
          }
          function K(e6, t4, r7) {
            var n6, i6, s5, a4, o7 = 0;
            if (0 !== e6.last_lit) for (; n6 = e6.pending_buf[e6.d_buf + 2 * o7] << 8 | e6.pending_buf[e6.d_buf + 2 * o7 + 1], i6 = e6.pending_buf[e6.l_buf + o7], o7++, 0 === n6 ? L2(e6, i6, t4) : (L2(e6, (s5 = A2[i6]) + u3 + 1, t4), 0 !== (a4 = w2[s5]) && P2(e6, i6 -= I2[s5], a4), L2(e6, s5 = N2(--n6), r7), 0 !== (a4 = k2[s5]) && P2(e6, n6 -= T2[s5], a4)), o7 < e6.last_lit; ) ;
            L2(e6, m2, t4);
          }
          function Y(e6, t4) {
            var r7, n6, i6, s5 = t4.dyn_tree, a4 = t4.stat_desc.static_tree, o7 = t4.stat_desc.has_stree, h4 = t4.stat_desc.elems, u4 = -1;
            for (e6.heap_len = 0, e6.heap_max = _2, r7 = 0; r7 < h4; r7++) 0 !== s5[2 * r7] ? (e6.heap[++e6.heap_len] = u4 = r7, e6.depth[r7] = 0) : s5[2 * r7 + 1] = 0;
            for (; e6.heap_len < 2; ) s5[2 * (i6 = e6.heap[++e6.heap_len] = u4 < 2 ? ++u4 : 0)] = 1, e6.depth[i6] = 0, e6.opt_len--, o7 && (e6.static_len -= a4[2 * i6 + 1]);
            for (t4.max_code = u4, r7 = e6.heap_len >> 1; 1 <= r7; r7--) G(e6, s5, r7);
            for (i6 = h4; r7 = e6.heap[1], e6.heap[1] = e6.heap[e6.heap_len--], G(e6, s5, 1), n6 = e6.heap[1], e6.heap[--e6.heap_max] = r7, e6.heap[--e6.heap_max] = n6, s5[2 * i6] = s5[2 * r7] + s5[2 * n6], e6.depth[i6] = (e6.depth[r7] >= e6.depth[n6] ? e6.depth[r7] : e6.depth[n6]) + 1, s5[2 * r7 + 1] = s5[2 * n6 + 1] = i6, e6.heap[1] = i6++, G(e6, s5, 1), 2 <= e6.heap_len; ) ;
            e6.heap[--e6.heap_max] = e6.heap[1], (function(e7, t5) {
              var r8, n7, i7, s6, a5, o8, h5 = t5.dyn_tree, u5 = t5.max_code, l4 = t5.stat_desc.static_tree, f4 = t5.stat_desc.has_stree, c5 = t5.stat_desc.extra_bits, d4 = t5.stat_desc.extra_base, p4 = t5.stat_desc.max_length, m3 = 0;
              for (s6 = 0; s6 <= g2; s6++) e7.bl_count[s6] = 0;
              for (h5[2 * e7.heap[e7.heap_max] + 1] = 0, r8 = e7.heap_max + 1; r8 < _2; r8++) p4 < (s6 = h5[2 * h5[2 * (n7 = e7.heap[r8]) + 1] + 1] + 1) && (s6 = p4, m3++), h5[2 * n7 + 1] = s6, u5 < n7 || (e7.bl_count[s6]++, a5 = 0, d4 <= n7 && (a5 = c5[n7 - d4]), o8 = h5[2 * n7], e7.opt_len += o8 * (s6 + a5), f4 && (e7.static_len += o8 * (l4[2 * n7 + 1] + a5)));
              if (0 !== m3) {
                do {
                  for (s6 = p4 - 1; 0 === e7.bl_count[s6]; ) s6--;
                  e7.bl_count[s6]--, e7.bl_count[s6 + 1] += 2, e7.bl_count[p4]--, m3 -= 2;
                } while (0 < m3);
                for (s6 = p4; 0 !== s6; s6--) for (n7 = e7.bl_count[s6]; 0 !== n7; ) u5 < (i7 = e7.heap[--r8]) || (h5[2 * i7 + 1] !== s6 && (e7.opt_len += (s6 - h5[2 * i7 + 1]) * h5[2 * i7], h5[2 * i7 + 1] = s6), n7--);
              }
            })(e6, t4), Z2(s5, u4, e6.bl_count);
          }
          function X(e6, t4, r7) {
            var n6, i6, s5 = -1, a4 = t4[1], o7 = 0, h4 = 7, u4 = 4;
            for (0 === a4 && (h4 = 138, u4 = 3), t4[2 * (r7 + 1) + 1] = 65535, n6 = 0; n6 <= r7; n6++) i6 = a4, a4 = t4[2 * (n6 + 1) + 1], ++o7 < h4 && i6 === a4 || (o7 < u4 ? e6.bl_tree[2 * i6] += o7 : 0 !== i6 ? (i6 !== s5 && e6.bl_tree[2 * i6]++, e6.bl_tree[2 * b3]++) : o7 <= 10 ? e6.bl_tree[2 * v2]++ : e6.bl_tree[2 * y3]++, s5 = i6, u4 = (o7 = 0) === a4 ? (h4 = 138, 3) : i6 === a4 ? (h4 = 6, 3) : (h4 = 7, 4));
          }
          function V2(e6, t4, r7) {
            var n6, i6, s5 = -1, a4 = t4[1], o7 = 0, h4 = 7, u4 = 4;
            for (0 === a4 && (h4 = 138, u4 = 3), n6 = 0; n6 <= r7; n6++) if (i6 = a4, a4 = t4[2 * (n6 + 1) + 1], !(++o7 < h4 && i6 === a4)) {
              if (o7 < u4) for (; L2(e6, i6, e6.bl_tree), 0 != --o7; ) ;
              else 0 !== i6 ? (i6 !== s5 && (L2(e6, i6, e6.bl_tree), o7--), L2(e6, b3, e6.bl_tree), P2(e6, o7 - 3, 2)) : o7 <= 10 ? (L2(e6, v2, e6.bl_tree), P2(e6, o7 - 3, 3)) : (L2(e6, y3, e6.bl_tree), P2(e6, o7 - 11, 7));
              s5 = i6, u4 = (o7 = 0) === a4 ? (h4 = 138, 3) : i6 === a4 ? (h4 = 6, 3) : (h4 = 7, 4);
            }
          }
          n5(T2);
          var q = false;
          function J(e6, t4, r7, n6) {
            P2(e6, (s4 << 1) + (n6 ? 1 : 0), 3), (function(e7, t5, r8, n7) {
              M2(e7), n7 && (U(e7, r8), U(e7, ~r8)), i5.arraySet(e7.pending_buf, e7.window, t5, r8, e7.pending), e7.pending += r8;
            })(e6, t4, r7, true);
          }
          r6._tr_init = function(e6) {
            q || ((function() {
              var e7, t4, r7, n6, i6, s5 = new Array(g2 + 1);
              for (n6 = r7 = 0; n6 < a3 - 1; n6++) for (I2[n6] = r7, e7 = 0; e7 < 1 << w2[n6]; e7++) A2[r7++] = n6;
              for (A2[r7 - 1] = n6, n6 = i6 = 0; n6 < 16; n6++) for (T2[n6] = i6, e7 = 0; e7 < 1 << k2[n6]; e7++) E2[i6++] = n6;
              for (i6 >>= 7; n6 < f3; n6++) for (T2[n6] = i6 << 7, e7 = 0; e7 < 1 << k2[n6] - 7; e7++) E2[256 + i6++] = n6;
              for (t4 = 0; t4 <= g2; t4++) s5[t4] = 0;
              for (e7 = 0; e7 <= 143; ) z2[2 * e7 + 1] = 8, e7++, s5[8]++;
              for (; e7 <= 255; ) z2[2 * e7 + 1] = 9, e7++, s5[9]++;
              for (; e7 <= 279; ) z2[2 * e7 + 1] = 7, e7++, s5[7]++;
              for (; e7 <= 287; ) z2[2 * e7 + 1] = 8, e7++, s5[8]++;
              for (Z2(z2, l3 + 1, s5), e7 = 0; e7 < f3; e7++) C2[2 * e7 + 1] = 5, C2[2 * e7] = j(e7, 5);
              O = new D2(z2, w2, u3 + 1, l3, g2), B2 = new D2(C2, k2, 0, f3, g2), R2 = new D2(new Array(0), x2, 0, c4, p3);
            })(), q = true), e6.l_desc = new F(e6.dyn_ltree, O), e6.d_desc = new F(e6.dyn_dtree, B2), e6.bl_desc = new F(e6.bl_tree, R2), e6.bi_buf = 0, e6.bi_valid = 0, W(e6);
          }, r6._tr_stored_block = J, r6._tr_flush_block = function(e6, t4, r7, n6) {
            var i6, s5, a4 = 0;
            0 < e6.level ? (2 === e6.strm.data_type && (e6.strm.data_type = (function(e7) {
              var t5, r8 = 4093624447;
              for (t5 = 0; t5 <= 31; t5++, r8 >>>= 1) if (1 & r8 && 0 !== e7.dyn_ltree[2 * t5]) return o6;
              if (0 !== e7.dyn_ltree[18] || 0 !== e7.dyn_ltree[20] || 0 !== e7.dyn_ltree[26]) return h3;
              for (t5 = 32; t5 < u3; t5++) if (0 !== e7.dyn_ltree[2 * t5]) return h3;
              return o6;
            })(e6)), Y(e6, e6.l_desc), Y(e6, e6.d_desc), a4 = (function(e7) {
              var t5;
              for (X(e7, e7.dyn_ltree, e7.l_desc.max_code), X(e7, e7.dyn_dtree, e7.d_desc.max_code), Y(e7, e7.bl_desc), t5 = c4 - 1; 3 <= t5 && 0 === e7.bl_tree[2 * S3[t5] + 1]; t5--) ;
              return e7.opt_len += 3 * (t5 + 1) + 5 + 5 + 4, t5;
            })(e6), i6 = e6.opt_len + 3 + 7 >>> 3, (s5 = e6.static_len + 3 + 7 >>> 3) <= i6 && (i6 = s5)) : i6 = s5 = r7 + 5, r7 + 4 <= i6 && -1 !== t4 ? J(e6, t4, r7, n6) : 4 === e6.strategy || s5 === i6 ? (P2(e6, 2 + (n6 ? 1 : 0), 3), K(e6, z2, C2)) : (P2(e6, 4 + (n6 ? 1 : 0), 3), (function(e7, t5, r8, n7) {
              var i7;
              for (P2(e7, t5 - 257, 5), P2(e7, r8 - 1, 5), P2(e7, n7 - 4, 4), i7 = 0; i7 < n7; i7++) P2(e7, e7.bl_tree[2 * S3[i7] + 1], 3);
              V2(e7, e7.dyn_ltree, t5 - 1), V2(e7, e7.dyn_dtree, r8 - 1);
            })(e6, e6.l_desc.max_code + 1, e6.d_desc.max_code + 1, a4 + 1), K(e6, e6.dyn_ltree, e6.dyn_dtree)), W(e6), n6 && M2(e6);
          }, r6._tr_tally = function(e6, t4, r7) {
            return e6.pending_buf[e6.d_buf + 2 * e6.last_lit] = t4 >>> 8 & 255, e6.pending_buf[e6.d_buf + 2 * e6.last_lit + 1] = 255 & t4, e6.pending_buf[e6.l_buf + e6.last_lit] = 255 & r7, e6.last_lit++, 0 === t4 ? e6.dyn_ltree[2 * r7]++ : (e6.matches++, t4--, e6.dyn_ltree[2 * (A2[r7] + u3 + 1)]++, e6.dyn_dtree[2 * N2(t4)]++), e6.last_lit === e6.lit_bufsize - 1;
          }, r6._tr_align = function(e6) {
            P2(e6, 2, 3), L2(e6, m2, z2), (function(e7) {
              16 === e7.bi_valid ? (U(e7, e7.bi_buf), e7.bi_buf = 0, e7.bi_valid = 0) : 8 <= e7.bi_valid && (e7.pending_buf[e7.pending++] = 255 & e7.bi_buf, e7.bi_buf >>= 8, e7.bi_valid -= 8);
            })(e6);
          };
        }, { "../utils/common": 41 }], 53: [function(e5, t3, r6) {
          "use strict";
          t3.exports = function() {
            this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
          };
        }, {}], 54: [function(e5, t3, r6) {
          (function(e6) {
            !(function(r7, n5) {
              "use strict";
              if (!r7.setImmediate) {
                var i5, s4, t4, a3, o6 = 1, h3 = {}, u3 = false, l3 = r7.document, e7 = Object.getPrototypeOf && Object.getPrototypeOf(r7);
                e7 = e7 && e7.setTimeout ? e7 : r7, i5 = "[object process]" === {}.toString.call(r7.process) ? function(e8) {
                  process.nextTick(function() {
                    c4(e8);
                  });
                } : (function() {
                  if (r7.postMessage && !r7.importScripts) {
                    var e8 = true, t5 = r7.onmessage;
                    return r7.onmessage = function() {
                      e8 = false;
                    }, r7.postMessage("", "*"), r7.onmessage = t5, e8;
                  }
                })() ? (a3 = "setImmediate$" + Math.random() + "$", r7.addEventListener ? r7.addEventListener("message", d3, false) : r7.attachEvent("onmessage", d3), function(e8) {
                  r7.postMessage(a3 + e8, "*");
                }) : r7.MessageChannel ? ((t4 = new MessageChannel()).port1.onmessage = function(e8) {
                  c4(e8.data);
                }, function(e8) {
                  t4.port2.postMessage(e8);
                }) : l3 && "onreadystatechange" in l3.createElement("script") ? (s4 = l3.documentElement, function(e8) {
                  var t5 = l3.createElement("script");
                  t5.onreadystatechange = function() {
                    c4(e8), t5.onreadystatechange = null, s4.removeChild(t5), t5 = null;
                  }, s4.appendChild(t5);
                }) : function(e8) {
                  setTimeout(c4, 0, e8);
                }, e7.setImmediate = function(e8) {
                  "function" != typeof e8 && (e8 = new Function("" + e8));
                  for (var t5 = new Array(arguments.length - 1), r8 = 0; r8 < t5.length; r8++) t5[r8] = arguments[r8 + 1];
                  var n6 = { callback: e8, args: t5 };
                  return h3[o6] = n6, i5(o6), o6++;
                }, e7.clearImmediate = f3;
              }
              function f3(e8) {
                delete h3[e8];
              }
              function c4(e8) {
                if (u3) setTimeout(c4, 0, e8);
                else {
                  var t5 = h3[e8];
                  if (t5) {
                    u3 = true;
                    try {
                      !(function(e9) {
                        var t6 = e9.callback, r8 = e9.args;
                        switch (r8.length) {
                          case 0:
                            t6();
                            break;
                          case 1:
                            t6(r8[0]);
                            break;
                          case 2:
                            t6(r8[0], r8[1]);
                            break;
                          case 3:
                            t6(r8[0], r8[1], r8[2]);
                            break;
                          default:
                            t6.apply(n5, r8);
                        }
                      })(t5);
                    } finally {
                      f3(e8), u3 = false;
                    }
                  }
                }
              }
              function d3(e8) {
                e8.source === r7 && "string" == typeof e8.data && 0 === e8.data.indexOf(a3) && c4(+e8.data.slice(a3.length));
              }
            })("undefined" == typeof self ? void 0 === e6 ? this : e6 : self);
          }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
        }, {}] }, {}, [10])(10);
      });
    }
  });

  // node_modules/@lit/reactive-element/css-tag.js
  var t = globalThis;
  var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
  var s = /* @__PURE__ */ Symbol();
  var o = /* @__PURE__ */ new WeakMap();
  var n = class {
    constructor(t3, e5, o6) {
      if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t3, this.t = e5;
    }
    get styleSheet() {
      let t3 = this.o;
      const s4 = this.t;
      if (e && void 0 === t3) {
        const e5 = void 0 !== s4 && 1 === s4.length;
        e5 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t3));
      }
      return t3;
    }
    toString() {
      return this.cssText;
    }
  };
  var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
  var i = (t3, ...e5) => {
    const o6 = 1 === t3.length ? t3[0] : e5.reduce((e6, s4, o7) => e6 + ((t4) => {
      if (true === t4._$cssResult$) return t4.cssText;
      if ("number" == typeof t4) return t4;
      throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
    })(s4) + t3[o7 + 1], t3[0]);
    return new n(o6, t3, s);
  };
  var S = (s4, o6) => {
    if (e) s4.adoptedStyleSheets = o6.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
    else for (const e5 of o6) {
      const o7 = document.createElement("style"), n5 = t.litNonce;
      void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
    }
  };
  var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
    let e5 = "";
    for (const s4 of t4.cssRules) e5 += s4.cssText;
    return r(e5);
  })(t3) : t3;

  // node_modules/@lit/reactive-element/reactive-element.js
  var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
  var a = globalThis;
  var c2 = a.trustedTypes;
  var l = c2 ? c2.emptyScript : "";
  var p = a.reactiveElementPolyfillSupport;
  var d = (t3, s4) => t3;
  var u = { toAttribute(t3, s4) {
    switch (s4) {
      case Boolean:
        t3 = t3 ? l : null;
        break;
      case Object:
      case Array:
        t3 = null == t3 ? t3 : JSON.stringify(t3);
    }
    return t3;
  }, fromAttribute(t3, s4) {
    let i5 = t3;
    switch (s4) {
      case Boolean:
        i5 = null !== t3;
        break;
      case Number:
        i5 = null === t3 ? null : Number(t3);
        break;
      case Object:
      case Array:
        try {
          i5 = JSON.parse(t3);
        } catch (t4) {
          i5 = null;
        }
    }
    return i5;
  } };
  var f = (t3, s4) => !i2(t3, s4);
  var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
  Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
  var y = class extends HTMLElement {
    static addInitializer(t3) {
      this._$Ei(), (this.l ??= []).push(t3);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t3, s4 = b) {
      if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
        const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
        void 0 !== h3 && e2(this.prototype, t3, h3);
      }
    }
    static getPropertyDescriptor(t3, s4, i5) {
      const { get: e5, set: r6 } = h(this.prototype, t3) ?? { get() {
        return this[s4];
      }, set(t4) {
        this[s4] = t4;
      } };
      return { get: e5, set(s5) {
        const h3 = e5?.call(this);
        r6?.call(this, s5), this.requestUpdate(t3, h3, i5);
      }, configurable: true, enumerable: true };
    }
    static getPropertyOptions(t3) {
      return this.elementProperties.get(t3) ?? b;
    }
    static _$Ei() {
      if (this.hasOwnProperty(d("elementProperties"))) return;
      const t3 = n2(this);
      t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(d("finalized"))) return;
      if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
        const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
        for (const i5 of s4) this.createProperty(i5, t4[i5]);
      }
      const t3 = this[Symbol.metadata];
      if (null !== t3) {
        const s4 = litPropertyMetadata.get(t3);
        if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
      }
      this._$Eh = /* @__PURE__ */ new Map();
      for (const [t4, s4] of this.elementProperties) {
        const i5 = this._$Eu(t4, s4);
        void 0 !== i5 && this._$Eh.set(i5, t4);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(s4) {
      const i5 = [];
      if (Array.isArray(s4)) {
        const e5 = new Set(s4.flat(1 / 0).reverse());
        for (const s5 of e5) i5.unshift(c(s5));
      } else void 0 !== s4 && i5.push(c(s4));
      return i5;
    }
    static _$Eu(t3, s4) {
      const i5 = s4.attribute;
      return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
    }
    addController(t3) {
      (this._$EO ??= /* @__PURE__ */ new Set()).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
    }
    removeController(t3) {
      this._$EO?.delete(t3);
    }
    _$E_() {
      const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
      for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
      t3.size > 0 && (this._$Ep = t3);
    }
    createRenderRoot() {
      const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return S(t3, this.constructor.elementStyles), t3;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
    }
    enableUpdating(t3) {
    }
    disconnectedCallback() {
      this._$EO?.forEach((t3) => t3.hostDisconnected?.());
    }
    attributeChangedCallback(t3, s4, i5) {
      this._$AK(t3, i5);
    }
    _$ET(t3, s4) {
      const i5 = this.constructor.elementProperties.get(t3), e5 = this.constructor._$Eu(t3, i5);
      if (void 0 !== e5 && true === i5.reflect) {
        const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
        this._$Em = t3, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
      }
    }
    _$AK(t3, s4) {
      const i5 = this.constructor, e5 = i5._$Eh.get(t3);
      if (void 0 !== e5 && this._$Em !== e5) {
        const t4 = i5.getPropertyOptions(e5), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
        this._$Em = e5;
        const r6 = h3.fromAttribute(s4, t4.type);
        this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
      }
    }
    requestUpdate(t3, s4, i5, e5 = false, h3) {
      if (void 0 !== t3) {
        const r6 = this.constructor;
        if (false === e5 && (h3 = this[t3]), i5 ??= r6.getPropertyOptions(t3), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i5)))) return;
        this.C(t3, s4, i5);
      }
      false === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t3, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
      i5 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e5 && this._$Em !== t3 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t3));
    }
    async _$EP() {
      this.isUpdatePending = true;
      try {
        await this._$ES;
      } catch (t4) {
        Promise.reject(t4);
      }
      const t3 = this.scheduleUpdate();
      return null != t3 && await t3, !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [t5, s5] of this._$Ep) this[t5] = s5;
          this._$Ep = void 0;
        }
        const t4 = this.constructor.elementProperties;
        if (t4.size > 0) for (const [s5, i5] of t4) {
          const { wrapped: t5 } = i5, e5 = this[s5];
          true !== t5 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
        }
      }
      let t3 = false;
      const s4 = this._$AL;
      try {
        t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
      } catch (s5) {
        throw t3 = false, this._$EM(), s5;
      }
      t3 && this._$AE(s4);
    }
    willUpdate(t3) {
    }
    _$AE(t3) {
      this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
    }
    _$EM() {
      this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t3) {
      return true;
    }
    update(t3) {
      this._$Eq &&= this._$Eq.forEach((t4) => this._$ET(t4, this[t4])), this._$EM();
    }
    updated(t3) {
    }
    firstUpdated(t3) {
    }
  };
  y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");

  // node_modules/lit-html/lit-html.js
  var t2 = globalThis;
  var i3 = (t3) => t3;
  var s2 = t2.trustedTypes;
  var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
  var h2 = "$lit$";
  var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
  var n3 = "?" + o3;
  var r3 = `<${n3}>`;
  var l2 = document;
  var c3 = () => l2.createComment("");
  var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
  var u2 = Array.isArray;
  var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
  var f2 = "[ 	\n\f\r]";
  var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
  var _ = /-->/g;
  var m = />/g;
  var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
  var g = /'/g;
  var $ = /"/g;
  var y2 = /^(?:script|style|textarea|title)$/i;
  var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
  var b2 = x(1);
  var w = x(2);
  var T = x(3);
  var E = /* @__PURE__ */ Symbol.for("lit-noChange");
  var A = /* @__PURE__ */ Symbol.for("lit-nothing");
  var C = /* @__PURE__ */ new WeakMap();
  var P = l2.createTreeWalker(l2, 129);
  function V(t3, i5) {
    if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== e3 ? e3.createHTML(i5) : i5;
  }
  var N = (t3, i5) => {
    const s4 = t3.length - 1, e5 = [];
    let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
    for (let i6 = 0; i6 < s4; i6++) {
      const s5 = t3[i6];
      let a3, u3, d3 = -1, f3 = 0;
      for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
      const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
      l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
    }
    return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
  };
  var S2 = class _S {
    constructor({ strings: t3, _$litType$: i5 }, e5) {
      let r6;
      this.parts = [];
      let l3 = 0, a3 = 0;
      const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
      if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
        const t4 = this.el.content.firstChild;
        t4.replaceWith(...t4.childNodes);
      }
      for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
        if (1 === r6.nodeType) {
          if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
            const i6 = v2[a3++], s4 = r6.getAttribute(t4).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
            d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t4);
          } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t4));
          if (y2.test(r6.tagName)) {
            const t4 = r6.textContent.split(o3), i6 = t4.length - 1;
            if (i6 > 0) {
              r6.textContent = s2 ? s2.emptyScript : "";
              for (let s4 = 0; s4 < i6; s4++) r6.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
              r6.append(t4[i6], c3());
            }
          }
        } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
        else {
          let t4 = -1;
          for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
        }
        l3++;
      }
    }
    static createElement(t3, i5) {
      const s4 = l2.createElement("template");
      return s4.innerHTML = t3, s4;
    }
  };
  function M(t3, i5, s4 = t3, e5) {
    if (i5 === E) return i5;
    let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
    const o6 = a2(i5) ? void 0 : i5._$litDirective$;
    return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t3), h3._$AT(t3, s4, e5)), void 0 !== e5 ? (s4._$Co ??= [])[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e5)), i5;
  }
  var R = class {
    constructor(t3, i5) {
      this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t3) {
      const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t3?.creationScope ?? l2).importNode(i5, true);
      P.currentNode = e5;
      let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
      for (; void 0 !== r6; ) {
        if (o6 === r6.index) {
          let i6;
          2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t3) : 6 === r6.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r6 = s4[++n5];
        }
        o6 !== r6?.index && (h3 = P.nextNode(), o6++);
      }
      return P.currentNode = l2, e5;
    }
    p(t3) {
      let i5 = 0;
      for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
    }
  };
  var k = class _k {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t3, i5, s4, e5) {
      this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
    }
    get parentNode() {
      let t3 = this._$AA.parentNode;
      const i5 = this._$AM;
      return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t3, i5 = this) {
      t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
    }
    O(t3) {
      return this._$AA.parentNode.insertBefore(t3, this._$AB);
    }
    T(t3) {
      this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
    }
    _(t3) {
      this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
    }
    $(t3) {
      const { values: i5, _$litType$: s4 } = t3, e5 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
      if (this._$AH?._$AD === e5) this._$AH.p(i5);
      else {
        const t4 = new R(e5, this), s5 = t4.u(this.options);
        t4.p(i5), this.T(s5), this._$AH = t4;
      }
    }
    _$AC(t3) {
      let i5 = C.get(t3.strings);
      return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
    }
    k(t3) {
      u2(this._$AH) || (this._$AH = [], this._$AR());
      const i5 = this._$AH;
      let s4, e5 = 0;
      for (const h3 of t3) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
      e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
    }
    _$AR(t3 = this._$AA.nextSibling, s4) {
      for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
        const s5 = i3(t3).nextSibling;
        i3(t3).remove(), t3 = s5;
      }
    }
    setConnected(t3) {
      void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
    }
  };
  var H = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t3, i5, s4, e5, h3) {
      this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
    }
    _$AI(t3, i5 = this, s4, e5) {
      const h3 = this.strings;
      let o6 = false;
      if (void 0 === h3) t3 = M(this, t3, i5, 0), o6 = !a2(t3) || t3 !== this._$AH && t3 !== E, o6 && (this._$AH = t3);
      else {
        const e6 = t3;
        let n5, r6;
        for (t3 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 ||= !a2(r6) || r6 !== this._$AH[n5], r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
      }
      o6 && !e5 && this.j(t3);
    }
    j(t3) {
      t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
    }
  };
  var I = class extends H {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t3) {
      this.element[this.name] = t3 === A ? void 0 : t3;
    }
  };
  var L = class extends H {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t3) {
      this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
    }
  };
  var z = class extends H {
    constructor(t3, i5, s4, e5, h3) {
      super(t3, i5, s4, e5, h3), this.type = 5;
    }
    _$AI(t3, i5 = this) {
      if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
      const s4 = this._$AH, e5 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e5);
      e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
    }
    handleEvent(t3) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
    }
  };
  var Z = class {
    constructor(t3, i5, s4) {
      this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t3) {
      M(this, t3);
    }
  };
  var B = t2.litHtmlPolyfillSupport;
  B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.2");
  var D = (t3, i5, s4) => {
    const e5 = s4?.renderBefore ?? i5;
    let h3 = e5._$litPart$;
    if (void 0 === h3) {
      const t4 = s4?.renderBefore ?? null;
      e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
    }
    return h3._$AI(t3), h3;
  };

  // node_modules/lit-element/lit-element.js
  var s3 = globalThis;
  var i4 = class extends y {
    constructor() {
      super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t3 = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t3.firstChild, t3;
    }
    update(t3) {
      const r6 = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(true);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(false);
    }
    render() {
      return E;
    }
  };
  i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
  var o4 = s3.litElementPolyfillSupport;
  o4?.({ LitElement: i4 });
  (s3.litElementVersions ??= []).push("4.2.2");

  // src/shared/api.decorator.ts
  var api = function PluginDecorator(apis) {
    return (ctor) => {
      ctor.prototype.api = {};
      Object.entries(apis).forEach(([key, value]) => ctor.prototype.api[key] = value);
    };
  };

  // src/shared/styles.ts
  var designTokens = i`
  :host {
    /* Typography */
    --hzt-font-display: 'Anton', 'Arial Black', 'Noto Sans', system-ui, sans-serif;
    --hzt-font-body: var(--hzt-app-font-body, 'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif);
    --hzt-font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace;

    --hzt-size-display: var(--hzt-app-size-display, 28px);
    --hzt-size-title: var(--hzt-app-size-title, 22px);
    --hzt-size-stamp: 15px;
    --hzt-size-body: var(--hzt-app-size-body, 14px);
    --hzt-size-label: 12px;
    --hzt-size-mono: 12px;

    --hzt-line-display: 1;
    --hzt-line-title: 1.05;
    --hzt-line-stamp: 1;
    --hzt-line-body: 1.45;
    --hzt-line-label: 1.2;
    --hzt-line-mono: 1.4;

    --hzt-tracking-display: 0.02em;
    --hzt-tracking-title: 0.01em;
    --hzt-tracking-stamp: 0.06em;
    --hzt-tracking-label: 0.02em;

    /* Shapes (sharp corners, inked borders) */
    --hzt-corner: 0px;
    --hzt-corner-small: 0px;
    --hzt-border-panel: 3px;
    --hzt-border-button: 2.5px;
    --hzt-border-chip: 2px;
    --hzt-skew-stamp: -10deg;
    --hzt-badge-rotation: -8deg;

    /* Hard, zero-blur "printed ink" shadows */
    --hzt-shadow-card: 6px 6px 0 var(--hzt-shadow);
    --hzt-shadow-button: 4px 4px 0 var(--hzt-shadow);
    --hzt-shadow-modal: 14px 14px 0 var(--hzt-shadow);
    --hzt-press-translate: 4px;

    /* Motion */
    --hzt-motion-card: 240ms;
    --hzt-motion-press: 100ms;
    --hzt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`;
  var themeTokens = i`
  :host {
    /* Comic palette — driven by the --hzt-app-* document variables, Day fallback */
    --hzt-paper: var(--hzt-app-paper, #f1eadc);
    --hzt-panel: var(--hzt-app-panel, #faf5ea);
    --hzt-well: var(--hzt-app-well, #e7dec9);
    --hzt-ink: var(--hzt-app-ink, #1b150d);
    --hzt-muted: var(--hzt-app-muted, #695f50);
    --hzt-shadow: var(--hzt-app-shadow, #1b150d);
    --hzt-error: var(--hzt-app-error, #b3261e);
    --hzt-on-error: var(--hzt-app-on-error, #ffffff);
    --hzt-mark: var(--hzt-app-mark, #ffd60a);
    --hzt-on-mark: var(--hzt-app-on-mark, #1b150d);
    --hzt-mark-known: var(--hzt-app-mark-known, transparent);
    --hzt-on-mark-known: var(--hzt-app-on-mark-known, var(--hzt-app-ink, #1b150d));
    --hzt-opendata: var(--hzt-app-opendata, #f28c28);
    --hzt-on-opendata: var(--hzt-app-on-opendata, #1b150d);
    --hzt-verb: var(--hzt-app-verb, #1f6f66);
    --hzt-on-verb: var(--hzt-app-on-verb, #ffffff);
    --hzt-swatch-theme-mark: var(--hzt-app-theme-mark, #ffd60a);
    --hzt-swatch-theme-opendata: var(--hzt-app-theme-opendata, #f28c28);
    --hzt-grid-opacity: var(--hzt-app-grid-opacity, 0.05);
    --hzt-screentone-opacity: var(--hzt-app-screentone-opacity, 0.16);

    /* Highlight style drivers (overridable by settings) */
    --hzt-mark-shadow: var(--hzt-app-mark-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-mark-known-shadow: var(--hzt-app-mark-known-shadow, none);
    --hzt-opendata-shadow: var(--hzt-app-opendata-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-verb-shadow: var(--hzt-app-verb-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-known-weight: var(--hzt-app-known-weight, 700);
    --hzt-known-style: var(--hzt-app-known-style, normal);
    --hzt-unknown-weight: var(--hzt-app-unknown-weight, 400);
    --hzt-unknown-style: var(--hzt-app-unknown-style, normal);
    --hzt-opendata-weight: var(--hzt-app-opendata-weight, 400);
    --hzt-opendata-style: var(--hzt-app-opendata-style, normal);
    --hzt-verb-weight: var(--hzt-app-verb-weight, 400);
    --hzt-verb-style: var(--hzt-app-verb-style, normal);
    --hzt-known-decoration: var(--hzt-app-known-decoration, none);
    --hzt-unknown-decoration: var(--hzt-app-unknown-decoration, none);
    --hzt-opendata-decoration: var(--hzt-app-opendata-decoration, none);
    --hzt-verb-decoration: var(--hzt-app-verb-decoration, none);
  }

  :host([data-theme='day']) {
    color-scheme: light;
    --hzt-paper: #f1eadc;
    --hzt-panel: #faf5ea;
    --hzt-well: #e7dec9;
    --hzt-ink: #1b150d;
    --hzt-muted: #695f50;
    --hzt-shadow: #1b150d;
    --hzt-error: #b3261e;
    --hzt-on-error: #ffffff;
    --hzt-mark: #ffd60a;
    --hzt-on-mark: #1b150d;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #1b150d;
    --hzt-opendata: #f28c28;
    --hzt-on-opendata: #1b150d;
    --hzt-verb: #1f6f66;
    --hzt-on-verb: #ffffff;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }

  :host([data-theme='night']) {
    color-scheme: dark;
    --hzt-paper: #0c0a07;
    --hzt-panel: #16120c;
    --hzt-well: #211b12;
    --hzt-ink: #f0e9da;
    --hzt-muted: #968b77;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #1b150d;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #0c0a07;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f0e9da;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #0c0a07;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #0c0a07;
    --hzt-grid-opacity: 0.06;
    --hzt-screentone-opacity: 0.2;
  }

  :host([data-theme='amoled']) {
    color-scheme: dark;
    --hzt-paper: #000000;
    --hzt-panel: #0a0a0a;
    --hzt-well: #141414;
    --hzt-ink: #f2f2f2;
    --hzt-muted: #a0a0a0;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #000000;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #000000;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f2f2f2;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #000000;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #000000;
    --hzt-grid-opacity: 0.04;
    --hzt-screentone-opacity: 0.12;
  }

  :host([data-theme='nord']) {
    color-scheme: dark;
    --hzt-paper: #2e3440;
    --hzt-panel: #3b4252;
    --hzt-well: #434c5e;
    --hzt-ink: #eceff4;
    --hzt-muted: #9aa5bd;
    --hzt-shadow: #20242e;
    --hzt-error: #e5818a;
    --hzt-on-error: #20242e;
    --hzt-mark: #ebcb8b;
    --hzt-on-mark: #2e3440;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #eceff4;
    --hzt-opendata: #d08770;
    --hzt-on-opendata: #20242e;
    --hzt-verb: #8fbcbb;
    --hzt-on-verb: #2e3440;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }
`;
  var accentTokens = i`
  :host {
    --hzt-accent: var(--hzt-app-accent, #d8202a);
    --hzt-on-accent: var(--hzt-app-on-accent, #ffffff);
  }

  :host([data-accent='crimson']) {
    --hzt-accent: #d8202a;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='cobalt']) {
    --hzt-accent: #1f4ed8;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='sun']) {
    --hzt-accent: #f5a300;
    --hzt-on-accent: #1b150d;
  }

  :host([data-accent='frost']) {
    --hzt-accent: #88c0d0;
    --hzt-on-accent: #2e3440;
  }

  :host([data-accent='mono']) {
    --hzt-accent: var(--hzt-ink);
    --hzt-on-accent: var(--hzt-paper);
  }
`;
  var hostStyle = i`
  :host {
    display: block;
    font-family: var(--hzt-font-body);
    font-size: var(--hzt-size-body);
    line-height: var(--hzt-line-body);
    color: var(--hzt-ink);
  }
`;
  var headerStyle = i`
  h1,
  h2,
  h3,
  .hzt-title {
    margin: 0;
    font-family: var(--hzt-font-display);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: var(--hzt-tracking-display);
    line-height: var(--hzt-line-display);
    color: var(--hzt-ink);
  }

  h1 {
    font-size: var(--hzt-size-display);
  }

  h2 {
    font-size: var(--hzt-size-title);
  }

  h3 {
    font-size: var(--hzt-size-title);
    letter-spacing: var(--hzt-tracking-title);
  }
`;
  var cardStyle = i`
  .hzt-card {
    background: var(--hzt-panel);
    border: var(--hzt-border-panel) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    box-shadow: var(--hzt-shadow-card);
    color: var(--hzt-ink);
  }
`;
  var buttonStyle = i`
  .hzt-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.6rem 1.25rem;
    border: var(--hzt-border-button) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    background: var(--hzt-panel);
    color: var(--hzt-ink);
    font-family: var(--hzt-font-body);
    font-weight: 900;
    font-size: var(--hzt-size-label);
    line-height: var(--hzt-line-label);
    letter-spacing: var(--hzt-tracking-label);
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--hzt-shadow-button);
    transition:
      transform var(--hzt-motion-press) var(--hzt-ease),
      box-shadow var(--hzt-motion-press) var(--hzt-ease),
      background-color var(--hzt-motion-press) var(--hzt-ease);
  }

  .hzt-button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--hzt-shadow);
  }

  .hzt-button:active {
    transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
    box-shadow: 0 0 0 var(--hzt-shadow);
  }

  .hzt-button:focus-visible {
    outline: var(--hzt-border-chip) solid var(--hzt-accent);
    outline-offset: 3px;
  }

  .hzt-button[disabled] {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .hzt-button--primary {
    background: var(--hzt-accent);
    color: var(--hzt-on-accent);
  }

  .hzt-button--destructive {
    background: var(--hzt-error);
    color: var(--hzt-on-error);
  }

  .hzt-button--outline {
    background: transparent;
  }

  .hzt-button--text {
    background: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  .hzt-button--text:active {
    transform: translate(1px, 1px);
  }
`;
  var styles = {
    designTokens,
    themeTokens,
    accentTokens,
    hostStyle,
    headerStyle,
    cardStyle,
    buttonStyle
  };

  // src/shared/page.ts
  var Page = class extends i4 {
    constructor() {
      super();
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        i`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--hzt-paper);
        color: var(--hzt-ink);
      }
    `
      ];
    }
    /**
     * Full page load to another url (external links only, never internal nav).
     * If the string starts with / will concat string to the current url.
     * If it starts with http the whole location will be replaced.
     * Other case it will use the same origin to concat the url.
     * @param {string} url location to navigate
     */
    navigate(url) {
      if (url.startsWith("/")) {
        window.location.href = window.location.href.concat(url);
      } else if (url.startsWith("http")) {
        window.location.href = url;
      } else {
        window.location.href = `${window.location.origin}/${url}`;
      }
    }
    /**
     * Request a navigation to another page. Dispatches a `page-navigation`
     * CustomEvent with the given query params; the app entry
     * (`pageHiztegiApp`) listens for it and updates the URL.
     * @param queryParams object with key value pairs
     */
    triggerPageNavigation(queryParams) {
      this.dispatchEvent(new CustomEvent("page-navigation", {
        detail: { ...queryParams },
        bubbles: true,
        composed: true
      }));
    }
    /**
     * Navigate to another page replacing the current query params.
     * ONLY the app entry (`pageHiztegiApp`) is allowed to call this.
     * @param queryParams object with key value pairs
     */
    navigateToPage(queryParams) {
      const url = new URL(window.location.href);
      url.search = "";
      Object.entries(queryParams).forEach(([key, value]) => url.searchParams.set(key, value));
      window.history.replaceState({}, "", url.toString());
    }
    /**
     * Function to open a url in a new tab.
     * @param {string} url to open in a new tab
     */
    openNewTab(url) {
      window.open(url, "_blank");
    }
    /**
     * Function to get current url where the webcomponent is located
     * @returns window.location.href
     */
    getHref() {
      return window.location.href;
    }
    /**
     * Function to get the current query params as a plain object
     * (e.g. `?page=reading&bookId=b1` -> `{ page: 'reading', bookId: 'b1' }`).
     * Prefer `getQueryParamsURL()` when you need a typed `URLSearchParams`.
     * @returns query params of the current url
     */
    getHash() {
      const search = location.search.substring(1);
      if (search && search.length > 0)
        return JSON.parse('{"' + decodeURI(search).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"') + '"}');
      return {};
    }
    /**
     * Function to get hostname of current url
     * @returns window.location.hostname
     */
    getHostname() {
      return window.location.hostname;
    }
    /**
     * Function to get queryparams from current url
     * @returns url.searchParams: URLSearchParams
     */
    getQueryParamsURL() {
      const url = new URL(this.getHref());
      return url.searchParams;
    }
    connectedCallback() {
      super.connectedCallback();
      this.onPageInit();
    }
    /**
     * It will be called after the Page component is loaded.
     */
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    onPageInit() {
    }
  };

  // node_modules/@lit/reactive-element/decorators/property.js
  var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
  var r4 = (t3 = o5, e5, r6) => {
    const { kind: n5, metadata: i5 } = r6;
    let s4 = globalThis.litPropertyMetadata.get(i5);
    if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
      const { name: o6 } = r6;
      return { set(r7) {
        const n6 = e5.get.call(this);
        e5.set.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
      }, init(e6) {
        return void 0 !== e6 && this.C(o6, void 0, t3, e6), e6;
      } };
    }
    if ("setter" === n5) {
      const { name: o6 } = r6;
      return function(r7) {
        const n6 = this[o6];
        e5.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
      };
    }
    throw Error("Unsupported decorator location: " + n5);
  };
  function n4(t3) {
    return (e5, o6) => "object" == typeof o6 ? r4(t3, e5, o6) : ((t4, e6, o7) => {
      const r6 = e6.hasOwnProperty(o7);
      return e6.constructor.createProperty(o7, t4), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
    })(t3, e5, o6);
  }

  // node_modules/@lit/reactive-element/decorators/state.js
  function r5(r6) {
    return n4({ ...r6, state: true, attribute: false });
  }

  // src/components/pageHiztegiApp/pageHiztegiApp.ts
  var DEFAULT_PAGE = "library";
  var PageHiztegiApp = class extends Page {
    constructor() {
      super(...arguments);
      this.currentRoute = DEFAULT_PAGE;
      this.bookId = "";
    }
    get pageParam() {
      const page = this.getQueryParamsURL().get("page");
      return page === "reading" || page === "dictionary" || page === "options" ? page : DEFAULT_PAGE;
    }
    get routeBookId() {
      return this.getQueryParamsURL().get("bookId") ?? "";
    }
    onPageInit() {
      this.currentRoute = this.pageParam;
      this.bookId = this.routeBookId;
    }
    onPageNavigation({ detail }) {
      const page = detail.page;
      this.currentRoute = page === "reading" || page === "dictionary" || page === "options" ? page : DEFAULT_PAGE;
      this.bookId = detail.bookId ?? "";
      this.navigateToPage(detail);
    }
    _renderPageContent() {
      const page = this.currentRoute;
      switch (page) {
        case "reading":
          return b2`
          <page-reading
            .bookId=${this.bookId}
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-reading>`;
        case "dictionary":
          return b2`
          <page-dictionary
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-dictionary>`;
        case "options":
          return b2`
          <page-options
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-options>`;
        case "library":
        default:
          return b2`
          <page-library
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-library>`;
      }
    }
    render() {
      return b2`
      <div class="nav-wrap">
        <component-nav-bar
          active="${this.currentRoute}"
          @nav-bar-navigation="${this.onPageNavigation}"
        ></component-nav-bar>
      </div>
      <div id="page-container">
        ${this._renderPageContent()}
      </div>
    `;
    }
  };
  PageHiztegiApp.styles = [
    ...Page.styles,
    i`
      :host {
        min-height: 100vh;
        background: var(--hzt-paper);
      }

      .nav-wrap {
        position: sticky;
        top: 0;
        z-index: 10;
      }
    `
  ];
  __decorateClass([
    r5()
  ], PageHiztegiApp.prototype, "currentRoute", 2);
  __decorateClass([
    r5()
  ], PageHiztegiApp.prototype, "bookId", 2);
  PageHiztegiApp = __decorateClass([
    api({
      getApi: () => ({})
    })
  ], PageHiztegiApp);

  // src/shared/functions.ts
  var register = (tag, component) => {
    if (document.createElement(tag).constructor === HTMLElement) {
      const newComponent = component;
      const classVersion = () => class Version extends newComponent {
        constructor() {
          super();
        }
      };
      window.customElements.define(tag, classVersion());
    }
  };

  // src/components/componentNavBar/componentNavBar.ts
  var NAV_ITEMS = [
    { path: "library", label: "Inicio" },
    { path: "dictionary", label: "Diccionario" },
    { path: "options", label: "Opciones" }
  ];
  var ComponentNavBar = class extends i4 {
    constructor() {
      super(...arguments);
      this.active = "";
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        i`
      .nav-bar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        background: var(--hzt-panel);
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
      }

      .nav-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.4rem 1rem;
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-weight: 900;
        font-size: var(--hzt-size-label);
        line-height: var(--hzt-line-label);
        letter-spacing: var(--hzt-tracking-label);
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        box-shadow: var(--hzt-shadow-button);
        transition:
          transform var(--hzt-motion-press) var(--hzt-ease),
          box-shadow var(--hzt-motion-press) var(--hzt-ease),
          background-color var(--hzt-motion-press) var(--hzt-ease);
      }

      .nav-link:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0 var(--hzt-shadow);
      }

      .nav-link:active {
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }

      .nav-link:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .nav-link--active {
        background: var(--hzt-accent);
        color: var(--hzt-on-accent);
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }
    `
      ];
    }
    triggerNavigation(path) {
      this.dispatchEvent(new CustomEvent("nav-bar-navigation", {
        detail: { page: path },
        bubbles: true,
        composed: true
      }));
    }
    render() {
      const current = this.active || NAV_ITEMS[0].path;
      return b2`
      <nav class="nav-bar" aria-label="Navegación principal">
        ${NAV_ITEMS.map(
        (item) => b2`
            <button
              class="nav-link ${current === item.path ? "nav-link--active" : ""}"
              @click=${() => this.triggerNavigation(item.path)}
              aria-current=${current === item.path ? "page" : "false"}
              >${item.label}</button
            >
          `
      )}
      </nav>
    `;
    }
  };
  __decorateClass([
    n4({ type: String })
  ], ComponentNavBar.prototype, "active", 2);

  // src/components/componentNavBar/index.ts
  register("component-nav-bar", ComponentNavBar);

  // src/shared/storage.ts
  var DB_NAME = "hiztegi-db";
  var DB_VERSION = 2;
  var STORE_CONFIG = {
    books: { keyPath: "id" },
    chapters: { keyPath: "id" },
    progress: { keyPath: "bookId" },
    dictionary: { keyPath: "word" },
    assets: { keyPath: "id", index: { name: "bookId", keyPath: "bookId" } }
  };
  var dbPromise = null;
  var open = () => {
    if (!dbPromise) {
      dbPromise = new Promise((resolve2, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          Object.keys(STORE_CONFIG).forEach((store) => {
            if (!db.objectStoreNames.contains(store)) {
              const config = STORE_CONFIG[store];
              const objectStore = db.createObjectStore(store, { keyPath: config.keyPath });
              if (config.index) {
                objectStore.createIndex(config.index.name, config.index.keyPath);
              }
            }
          });
        };
        request.onsuccess = () => resolve2(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return dbPromise;
  };
  var requestResult = (request) => new Promise((resolve2, reject) => {
    request.onsuccess = () => resolve2(request.result);
    request.onerror = () => reject(request.error);
  });
  var transaction = (storeNames, mode, callback) => {
    return open().then(
      (db) => new Promise((resolve2, reject) => {
        const names = Array.isArray(storeNames) ? storeNames : [storeNames];
        const tx = db.transaction(names, mode);
        const stores = {};
        names.forEach((name) => {
          stores[name] = tx.objectStore(name);
        });
        try {
          callback(stores);
        } catch (err) {
          tx.abort();
          reject(err);
          return;
        }
        tx.oncomplete = () => resolve2();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      })
    );
  };
  var getAll = async (store) => {
    const db = await open();
    return requestResult(db.transaction(store, "readonly").objectStore(store).getAll());
  };
  var get = async (store, key) => {
    const db = await open();
    return requestResult(db.transaction(store, "readonly").objectStore(store).get(key));
  };
  var getAllByIndex = async (store, indexName, key) => {
    const db = await open();
    return requestResult(
      db.transaction(store, "readonly").objectStore(store).index(indexName).getAll(key)
    );
  };
  var put = async (store, value) => {
    const db = await open();
    return requestResult(db.transaction(store, "readwrite").objectStore(store).put(value));
  };
  var remove = async (store, key) => {
    const db = await open();
    return requestResult(db.transaction(store, "readwrite").objectStore(store).delete(key));
  };

  // src/shared/bookStore.ts
  var importBook = async (parsed, format) => {
    const id = crypto.randomUUID();
    const book = {
      id,
      title: parsed.title,
      format,
      addedAt: (/* @__PURE__ */ new Date()).toISOString(),
      chapterIds: []
    };
    const chapters = parsed.chapters.map((chapter, index) => ({
      id: crypto.randomUUID(),
      bookId: id,
      index,
      title: chapter.title,
      text: chapter.text,
      ...chapter.blocks ? { blocks: chapter.blocks } : {}
    }));
    const assets = (parsed.assets ?? []).map((asset) => ({ ...asset, bookId: id }));
    book.chapterIds = chapters.map((chapter) => chapter.id);
    await transaction(["books", "chapters", "assets"], "readwrite", (stores) => {
      stores.books.put(book);
      chapters.forEach((chapter) => stores.chapters.put(chapter));
      assets.forEach((asset) => stores.assets.put(asset));
    });
    return book;
  };
  var getBooks = async () => {
    return getAll("books");
  };
  var getBook = async (id) => {
    return get("books", id);
  };
  var getChapters = async (bookId) => {
    const chapters = await getAll("chapters");
    return chapters.filter((chapter) => chapter.bookId === bookId).sort((a3, b3) => a3.index - b3.index);
  };
  var getAssets = async (bookId) => {
    return getAllByIndex("assets", "bookId", bookId);
  };
  var deleteBook = async (id) => {
    const book = await getBook(id);
    if (!book) {
      return;
    }
    const assets = await getAssets(id);
    await transaction(["books", "chapters", "progress", "assets"], "readwrite", (stores) => {
      stores.books.delete(id);
      book.chapterIds.forEach((chapterId) => stores.chapters.delete(chapterId));
      stores.progress.delete(id);
      assets.forEach((asset) => stores.assets.delete(asset.id));
    });
  };
  var saveProgress = async (progress) => {
    await put("progress", progress);
  };
  var getProgress = async (bookId) => {
    return get("progress", bookId);
  };

  // src/shared/parsers/epub.ts
  var import_jszip = __toESM(require_jszip_min());

  // src/shared/parsers/assets.ts
  var MAX_ASSET_BYTES = 10 * 1024 * 1024;
  var MAX_DATA_URL_LENGTH = Math.ceil(MAX_ASSET_BYTES * 1.4);
  var DATA_IMAGE_RE = /^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,/i;
  var BASE_HOST = "base.local";
  var MIME_BY_EXT = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    bmp: "image/bmp",
    avif: "image/avif",
    ico: "image/x-icon"
  };
  var mimeFromPath = (path) => {
    const ext = path.split(".").pop()?.toLocaleLowerCase() ?? "";
    return MIME_BY_EXT[ext];
  };
  var normalizeImageHref = (rawHref, base = `https://${BASE_HOST}/`) => {
    const href = rawHref.trim().replace(/^<|>$/g, "");
    if (href === "") {
      return void 0;
    }
    if (DATA_IMAGE_RE.test(href)) {
      return href.length <= MAX_DATA_URL_LENGTH ? { kind: "data", value: href } : void 0;
    }
    let url;
    try {
      url = new URL(href, base);
    } catch {
      return void 0;
    }
    if (url.host === BASE_HOST) {
      let path;
      try {
        path = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      } catch {
        return void 0;
      }
      return path === "" ? void 0 : { kind: "local", value: path };
    }
    if (url.protocol === "http:" || url.protocol === "https:") {
      return { kind: "external", value: url.href };
    }
    return void 0;
  };
  var AssetCollector = class {
    constructor() {
      this.assets = [];
      this.byKey = /* @__PURE__ */ new Map();
    }
    get(key) {
      return this.byKey.get(key);
    }
    add(blob, key) {
      const cached = key ? this.byKey.get(key) : void 0;
      if (cached) {
        return cached;
      }
      if (blob.size === 0 || blob.size > MAX_ASSET_BYTES) {
        return void 0;
      }
      const mimeType = blob.type.startsWith("image/") ? blob.type : key ? mimeFromPath(key) : void 0;
      if (!mimeType) {
        return void 0;
      }
      const id = crypto.randomUUID();
      const normalizedBlob = blob.type === mimeType ? blob : new Blob([blob], { type: mimeType });
      this.assets.push({ id, mimeType, blob: normalizedBlob });
      if (key) {
        this.byKey.set(key, id);
      }
      return id;
    }
  };
  var resolveImageBlock = async (href, alt, options) => {
    const normalized = normalizeImageHref(href, options.base);
    if (!normalized) {
      return void 0;
    }
    if (normalized.kind !== "local") {
      return { type: "image", src: normalized.value, alt };
    }
    const existing = options.collector.get(normalized.value);
    if (existing) {
      return { type: "image", assetId: existing, alt };
    }
    const blob = await options.resolveLocal?.(normalized.value);
    if (!blob) {
      return void 0;
    }
    const assetId = options.collector.add(blob, normalized.value);
    return assetId ? { type: "image", assetId, alt } : void 0;
  };
  var createSiblingResolver = (files) => {
    const byPath = /* @__PURE__ */ new Map();
    for (const file of files) {
      const path = file.name.replace(/\\/g, "/").replace(/^\.\//, "");
      byPath.set(path, file);
      const baseName = path.split("/").pop();
      if (baseName && !byPath.has(baseName)) {
        byPath.set(baseName, file);
      }
    }
    return (path) => byPath.get(path) ?? byPath.get(path.split("/").pop() ?? "");
  };
  var textFromBlocks = (blocks) => blocks.filter((block) => block.type === "text").map((block) => block.text).filter((text) => text !== "").join("\n\n");

  // src/shared/parsers/epub.ts
  var CONTENT_MEDIA_TYPES = /* @__PURE__ */ new Set(["application/xhtml+xml", "text/html", "text/xml", "application/xml"]);
  var BLOCK_TAGS = /* @__PURE__ */ new Set([
    "P",
    "DIV",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "LI",
    "BLOCKQUOTE",
    "SECTION",
    "ARTICLE",
    "BR",
    "UL",
    "OL",
    "TABLE",
    "TR"
  ]);
  var IGNORED_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NAV"]);
  var resolveZipPath = (baseDir, href) => {
    const url = new URL(href, `https://base.local/${baseDir}/`);
    return decodeURIComponent(url.pathname).replace(/^\/+/, "");
  };
  var isContentDocument = (mediaType, href) => CONTENT_MEDIA_TYPES.has(mediaType) || /\.(x?html?|xml)$/i.test(href);
  var parseContentDocument = async (content, options) => {
    const doc = new DOMParser().parseFromString(content, "text/html");
    const body = doc.body;
    if (!body) {
      return { title: "", blocks: content.trim() ? [{ type: "text", text: content.trim() }] : [] };
    }
    const headingElement = body.querySelector("h1, h2, h3");
    const heading = headingElement?.textContent?.trim() ?? "";
    headingElement?.remove();
    const blocks = [];
    let buffer = [];
    const flush = () => {
      const text = buffer.join("").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
      if (text !== "") {
        blocks.push({ type: "text", text });
      }
      buffer = [];
    };
    const visit = async (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        buffer.push(node.textContent ?? "");
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return;
      }
      const element = node;
      const tag = element.tagName.toLocaleUpperCase();
      if (IGNORED_TAGS.has(tag)) {
        return;
      }
      if (tag === "IMG" || tag === "IMAGE") {
        flush();
        const href = element.getAttribute("src") ?? element.getAttribute("xlink:href") ?? element.getAttribute("href") ?? "";
        const block = await resolveImageBlock(href, element.getAttribute("alt") ?? "", options);
        if (block) {
          blocks.push(block);
        }
        return;
      }
      for (const child of Array.from(node.childNodes)) {
        await visit(child);
      }
      if (BLOCK_TAGS.has(tag)) {
        flush();
      }
    };
    await visit(body);
    flush();
    return { title: heading, blocks };
  };
  var parseEpub = async (file) => {
    const zip = await import_jszip.default.loadAsync(await file.arrayBuffer());
    const containerXml = await zip.file("META-INF/container.xml")?.async("string");
    if (!containerXml) {
      throw new Error("Invalid EPUB: missing META-INF/container.xml");
    }
    const containerDoc = new DOMParser().parseFromString(containerXml, "application/xml");
    const rootfilePath = Array.from(containerDoc.getElementsByTagName("rootfile")).map((rootfile) => rootfile.getAttribute("full-path")).find(Boolean);
    if (!rootfilePath) {
      throw new Error("Invalid EPUB: no rootfile found in container.xml");
    }
    const opfXml = await zip.file(rootfilePath)?.async("string");
    if (!opfXml) {
      throw new Error(`Invalid EPUB: missing OPF file "${rootfilePath}"`);
    }
    const opfDoc = new DOMParser().parseFromString(opfXml, "application/xml");
    const opfDir = rootfilePath.split("/").slice(0, -1).join("/");
    const title = opfDoc.getElementsByTagNameNS("http://purl.org/dc/elements/1.1/", "title")[0]?.textContent?.trim() || file.name.replace(/\.[^.]+$/, "").trim() || "Untitled";
    const manifest = /* @__PURE__ */ new Map();
    Array.from(opfDoc.getElementsByTagName("item")).forEach((item) => {
      const id = item.getAttribute("id");
      const href = item.getAttribute("href");
      const mediaType = item.getAttribute("media-type") ?? "";
      if (id && href) {
        manifest.set(id, { href, mediaType });
      }
    });
    const spine = [];
    Array.from(opfDoc.getElementsByTagName("itemref")).forEach((itemref) => {
      const idref = itemref.getAttribute("idref");
      const item = idref ? manifest.get(idref) : void 0;
      if (item) {
        spine.push(item);
      }
    });
    const collector = new AssetCollector();
    const chapters = [];
    for (const { href, mediaType } of spine) {
      if (!isContentDocument(mediaType, href)) {
        continue;
      }
      const path = resolveZipPath(opfDir, href);
      const content = await zip.file(path)?.async("string");
      if (content === void 0) {
        continue;
      }
      const parsed = await parseContentDocument(content, {
        base: `https://base.local/${path}`,
        resolveLocal: async (localPath) => zip.file(localPath)?.async("blob"),
        collector
      });
      chapters.push({
        title: parsed.title || String(chapters.length + 1),
        text: textFromBlocks(parsed.blocks),
        blocks: parsed.blocks
      });
    }
    return { title, chapters, assets: collector.assets };
  };

  // src/shared/parsers/txt.ts
  var PARAGRAPHS_PER_CHAPTER = 15;
  var chaptersFromBlocks = (blocks) => {
    const chapters = [];
    let current = [];
    let paragraphCount = 0;
    const flush = () => {
      if (current.length > 0) {
        chapters.push({
          title: String(chapters.length + 1),
          text: textFromBlocks(current),
          blocks: current
        });
        current = [];
        paragraphCount = 0;
      }
    };
    for (const block of blocks) {
      if (block.type === "text") {
        if (paragraphCount >= PARAGRAPHS_PER_CHAPTER) {
          flush();
        }
        paragraphCount += 1;
      }
      current.push(block);
    }
    flush();
    if (chapters.length === 0) {
      chapters.push({ title: "1", text: "" });
    }
    return chapters;
  };
  var chaptersFromParagraphs = (paragraphs) => {
    const chapters = [];
    for (let index = 0; index < paragraphs.length; index += PARAGRAPHS_PER_CHAPTER) {
      chapters.push({
        title: String(chapters.length + 1),
        text: paragraphs.slice(index, index + PARAGRAPHS_PER_CHAPTER).join("\n\n")
      });
    }
    if (chapters.length === 0) {
      chapters.push({ title: "1", text: "" });
    }
    return chapters;
  };
  var titleFromFileName = (name) => name.replace(/\\/g, "/").split("/").pop()?.replace(/\.[^.]+$/, "").trim() || "Untitled";
  var parseTxt = async (file) => {
    const text = await file.text();
    const paragraphs = text.split(/\n\s*\n+/).map((paragraph) => paragraph.trim()).filter((paragraph) => paragraph.length > 0);
    return {
      title: titleFromFileName(file.name),
      chapters: chaptersFromParagraphs(paragraphs)
    };
  };

  // src/shared/parsers/html.ts
  var IGNORED_TAGS2 = /* @__PURE__ */ new Set(["script", "style", "nav"]);
  var baseForFile = (name) => {
    const dir = name.replace(/\\/g, "/").split("/").slice(0, -1).join("/");
    return `https://base.local/${dir}/`;
  };
  var parseHtml = async (file, siblings = []) => {
    const text = await file.text();
    const document2 = new DOMParser().parseFromString(text, "text/html");
    const body = document2.body;
    const collector = new AssetCollector();
    const options = {
      base: baseForFile(file.name),
      resolveLocal: createSiblingResolver(siblings),
      collector
    };
    const collectNodeBlocks = async (root) => {
      const blocks2 = [];
      let buffer = [];
      const flush = () => {
        const content = buffer.join("").replace(/\s*\n\s*/g, " ").trim();
        if (content !== "") {
          blocks2.push({ type: "text", text: content });
        }
        buffer = [];
      };
      const visit = async (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          buffer.push(node.textContent ?? "");
          return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) {
          return;
        }
        const element = node;
        const tag = element.tagName.toLocaleLowerCase();
        if (IGNORED_TAGS2.has(tag)) {
          return;
        }
        if (tag === "img") {
          flush();
          const block = await resolveImageBlock(
            element.getAttribute("src") ?? "",
            element.getAttribute("alt") ?? "",
            options
          );
          if (block) {
            blocks2.push(block);
          }
          return;
        }
        for (const child of Array.from(node.childNodes)) {
          await visit(child);
        }
      };
      await visit(root);
      flush();
      return blocks2;
    };
    const chapters = [];
    let currentTitle = null;
    let blocks = [];
    const flushChapter = () => {
      if (currentTitle === null) {
        return;
      }
      chapters.push({
        title: currentTitle,
        text: textFromBlocks(blocks),
        blocks
      });
      currentTitle = null;
      blocks = [];
    };
    const startChapter = (title) => {
      if (currentTitle !== null) {
        flushChapter();
      }
      currentTitle = title;
    };
    for (const node of Array.from(body.childNodes)) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node;
        const tag = element.tagName.toLocaleLowerCase();
        if (tag === "h1" || tag === "h2") {
          startChapter(element.textContent?.trim() ?? "");
          continue;
        }
        blocks.push(...await collectNodeBlocks(element));
      } else if (node.nodeType === Node.TEXT_NODE) {
        const content = (node.textContent ?? "").replace(/\s*\n\s*/g, " ").trim();
        if (content !== "") {
          blocks.push({ type: "text", text: content });
        }
      }
    }
    flushChapter();
    return {
      title: titleFromFileName(file.name),
      chapters: chapters.length > 0 ? chapters : chaptersFromBlocks(blocks),
      assets: collector.assets
    };
  };

  // src/shared/parsers/markdown.ts
  var HEADING_RE = /^(#{1,6})\s+(.*)$/;
  var FENCE_RE = /^(?:```|~~~)/;
  var BLOCKQUOTE_RE = /^>\s?/;
  var LIST_MARKER_RE = /^\s*(?:[-*+]|\d+[.)])\s+/;
  var HR_RE = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/;
  var IMAGE_INLINE_RE = /!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g;
  var stripInline = (line) => line.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/_([^_]+)_/g, "$1").replace(/~~([^~]+)~~/g, "$1").trim();
  var baseForFile2 = (name) => {
    const dir = name.replace(/\\/g, "/").split("/").slice(0, -1).join("/");
    return `https://base.local/${dir}/`;
  };
  var parseMarkdown = async (file, siblings = []) => {
    const text = await file.text();
    const lines = text.split("\n");
    const collector = new AssetCollector();
    const options = {
      base: baseForFile2(file.name),
      resolveLocal: createSiblingResolver(siblings),
      collector
    };
    const chapters = [];
    let currentTitle = null;
    let blocks = [];
    let inFence = false;
    let breakParagraph = false;
    const appendLine = (lineBlocks) => {
      for (const block of lineBlocks) {
        const last = blocks[blocks.length - 1];
        if (!breakParagraph && block.type === "text" && last?.type === "text") {
          blocks[blocks.length - 1] = { type: "text", text: `${last.text}
${block.text}` };
        } else {
          blocks.push(block);
        }
        breakParagraph = false;
      }
    };
    const parseLine2 = async (rawLine) => {
      const result = [];
      const cleaned = rawLine.replace(BLOCKQUOTE_RE, "").replace(LIST_MARKER_RE, "");
      let lastIndex = 0;
      IMAGE_INLINE_RE.lastIndex = 0;
      let match;
      while ((match = IMAGE_INLINE_RE.exec(cleaned)) !== null) {
        const before = stripInline(cleaned.slice(lastIndex, match.index));
        if (before !== "") {
          result.push({ type: "text", text: before });
        }
        const alt = match[1] ?? "";
        const href = (match[2] ?? "").replace(/^<|>$/g, "");
        const image = await resolveImageBlock(href, alt, options);
        if (image) {
          result.push(image);
        }
        lastIndex = match.index + match[0].length;
      }
      const after = stripInline(cleaned.slice(lastIndex));
      if (after !== "") {
        result.push({ type: "text", text: after });
      }
      return result;
    };
    const flushChapter = () => {
      if (currentTitle === null) {
        return;
      }
      chapters.push({
        title: currentTitle,
        text: textFromBlocks(blocks),
        blocks
      });
      currentTitle = null;
      blocks = [];
    };
    const startChapter = (title) => {
      if (currentTitle !== null) {
        flushChapter();
      }
      currentTitle = title;
    };
    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (!inFence && FENCE_RE.test(trimmed)) {
        inFence = true;
        continue;
      }
      if (inFence) {
        if (FENCE_RE.test(trimmed)) {
          inFence = false;
        } else {
          appendLine([{ type: "text", text: rawLine }]);
        }
        continue;
      }
      if (trimmed === "") {
        breakParagraph = true;
        continue;
      }
      const heading = HEADING_RE.exec(rawLine);
      if (heading !== null) {
        const level = heading[1].length;
        if (level <= 2) {
          startChapter(stripInline(heading[2]));
        } else {
          const content = stripInline(heading[2]);
          if (content !== "") {
            appendLine([{ type: "text", text: content }]);
          }
        }
        continue;
      }
      if (HR_RE.test(trimmed)) {
        continue;
      }
      appendLine(await parseLine2(rawLine));
    }
    flushChapter();
    return {
      title: titleFromFileName(file.name),
      chapters: chapters.length > 0 ? chapters : chaptersFromBlocks(blocks),
      assets: collector.assets
    };
  };

  // src/shared/parsers/format.ts
  var getExtension = (name) => name.split(".").pop()?.toLocaleLowerCase() ?? "";
  var getBookFormat = (fileName) => {
    const extension = getExtension(fileName);
    switch (extension) {
      case "txt":
        return "txt";
      case "md":
      case "markdown":
        return "md";
      case "html":
      case "htm":
        return "html";
      case "epub":
        return "epub";
      case "pdf":
        return "pdf";
      default:
        throw new Error(`Unsupported file format: "${extension}"`);
    }
  };

  // src/shared/parsers/zip.ts
  var import_jszip2 = __toESM(require_jszip_min());
  var MAX_ZIP_BYTES = 100 * 1024 * 1024;
  var MAX_ZIP_ENTRIES = 2e3;
  var MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES = 100 * 1024 * 1024;
  var MAX_BOOK_ENTRY_BYTES = 25 * 1024 * 1024;
  var SUPPORTED_BOOK_FORMATS = /* @__PURE__ */ new Set(["txt", "md", "html", "epub"]);
  var normalizePath = (path) => path.replace(/\\/g, "/").replace(/^\.\//, "");
  var isIgnoredPath = (path) => path.startsWith("__MACOSX/") || path.split("/").some((part) => part.startsWith("."));
  var isZipFile = (name) => name.split(".").pop()?.toLocaleLowerCase() === "zip";
  var isResourceFile = (path) => mimeFromPath(path) !== void 0;
  var messageFrom = (err) => err instanceof Error ? err.message : String(err);
  var expandImportFiles = async (files) => {
    const looseFiles = files.filter((file) => !isZipFile(file.name));
    const candidates = [];
    const skipped = [];
    const errors = [];
    const zipPools = [];
    const found = [];
    for (const [order, file] of files.entries()) {
      if (!isZipFile(file.name)) {
        if (isResourceFile(file.name)) {
          continue;
        }
        let format;
        try {
          format = getBookFormat(file.name);
        } catch {
          skipped.push(file.name);
          continue;
        }
        if (!format || !SUPPORTED_BOOK_FORMATS.has(format)) {
          skipped.push(file.name);
          continue;
        }
        found.push({ file, format, source: file.name, zipIndex: -1 });
        continue;
      }
      const label = file.name;
      if (file.size > MAX_ZIP_BYTES) {
        errors.push(`${label}: ZIP demasiado grande`);
        continue;
      }
      let zip;
      try {
        zip = await import_jszip2.default.loadAsync(await file.arrayBuffer());
      } catch (err) {
        errors.push(`${label}: ${messageFrom(err)}`);
        continue;
      }
      const entries = Object.values(zip.files).filter((entry) => !entry.dir && !isIgnoredPath(entry.name));
      if (entries.length > MAX_ZIP_ENTRIES) {
        errors.push(`${label}: demasiados archivos (m\xE1ximo ${MAX_ZIP_ENTRIES})`);
        continue;
      }
      const declaredTotal = entries.reduce(
        (total, entry) => total + (entry._data?.uncompressedSize ?? 0),
        0
      );
      if (declaredTotal > MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES) {
        errors.push(`${label}: contenido descomprimido demasiado grande`);
        continue;
      }
      const pool = [];
      let actualTotal = 0;
      let exceeded = false;
      for (const entry of entries) {
        const path = normalizePath(entry.name);
        const resource = isResourceFile(path);
        let format;
        if (!resource) {
          try {
            format = getBookFormat(path);
          } catch {
            skipped.push(`${label}/${path}`);
            continue;
          }
          if (!format || !SUPPORTED_BOOK_FORMATS.has(format)) {
            skipped.push(`${label}/${path}`);
            continue;
          }
        }
        const blob = await entry.async("blob");
        actualTotal += blob.size;
        if (actualTotal > MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES) {
          exceeded = true;
          break;
        }
        const entryFile = new File([blob], path, { type: blob.type || void 0 });
        pool.push(entryFile);
        if (!resource && format && blob.size <= MAX_BOOK_ENTRY_BYTES) {
          found.push({ file: entryFile, format, source: `${label}/${path}`, zipIndex: order });
        } else if (!resource && format) {
          errors.push(`${label}/${path}: archivo demasiado grande`);
        }
      }
      if (exceeded) {
        errors.push(`${label}: contenido descomprimido demasiado grande`);
        continue;
      }
      zipPools[order] = pool;
    }
    for (const item of found) {
      const ownPool = item.zipIndex >= 0 ? zipPools[item.zipIndex] ?? [] : [];
      const otherPools = zipPools.filter((pool, index) => pool !== void 0 && index !== item.zipIndex).flat();
      const loosePool = item.zipIndex >= 0 ? looseFiles : [];
      candidates.push({
        file: item.file,
        format: item.format,
        siblings: [...ownPool, ...loosePool, ...otherPools],
        source: item.source
      });
    }
    return { candidates, skipped, errors };
  };

  // src/shared/parsers/index.ts
  var getExtension2 = (name) => name.split(".").pop()?.toLocaleLowerCase() ?? "";
  var parseBook = async (file, siblings = []) => {
    const extension = getExtension2(file.name);
    switch (extension) {
      case "txt":
        return parseTxt(file);
      case "md":
      case "markdown":
        return parseMarkdown(file, siblings);
      case "html":
      case "htm":
        return parseHtml(file, siblings);
      case "epub":
        return parseEpub(file);
      case "pdf":
        throw new Error(`Parser for "${extension}" is not implemented yet`);
      default:
        throw new Error(`Unsupported file format: "${extension}"`);
    }
  };

  // src/components/componentImportFile/componentImportFile.ts
  var ComponentImportFile = class extends i4 {
    constructor() {
      super(...arguments);
      this.active = false;
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        i`
      .drop-zone {
        border: 2px dashed var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 2rem;
        text-align: center;
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        cursor: pointer;
        transition:
          background-color var(--hzt-motion-card) var(--hzt-ease),
          border-color var(--hzt-motion-card) var(--hzt-ease);
      }

      .drop-zone:hover,
      .drop-zone.active {
        border-color: var(--hzt-accent);
        background-color: var(--hzt-well);
      }

      .drop-zone:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 2px;
      }
    `
      ];
    }
    firstUpdated() {
      this.input = this.shadowRoot?.querySelector('input[type="file"]') ?? void 0;
    }
    render() {
      return b2`
      <div
        class="${this.active ? "drop-zone active" : "drop-zone"}"
        role="button"
        tabindex="0"
        aria-label="Añadir archivos txt, markdown, html, epub o zip"
        @click=${this.openPicker}
        @keydown=${this.onKeyDown}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
      >
        <slot>Arrastra los archivos txt, markdown, html, epub o zip aquí o haz clic para seleccionarlos</slot>
      </div>
      <input
        type="file"
        accept=".txt,.md,.markdown,.html,.htm,.epub,.zip,text/plain,text/markdown,text/html,application/epub+zip,application/zip,application/x-zip-compressed"
        multiple
        hidden
        @change=${this.onInputChange}
      />
    `;
    }
    selectFiles(files) {
      if (files.length === 0) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent("files-selected", {
          detail: { files },
          bubbles: true,
          composed: true
        })
      );
    }
    openPicker() {
      this.input?.click();
    }
    onKeyDown(event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.openPicker();
      }
    }
    onDragOver(event) {
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "copy";
      }
      this.active = true;
    }
    onDragLeave() {
      this.active = false;
    }
    onDrop(event) {
      event.preventDefault();
      this.active = false;
      this.selectFiles(Array.from(event.dataTransfer?.files ?? []));
    }
    onInputChange(event) {
      const input = event.target;
      this.selectFiles(Array.from(input.files ?? []));
      input.value = "";
    }
  };
  __decorateClass([
    r5()
  ], ComponentImportFile.prototype, "active", 2);

  // src/components/componentImportFile/index.ts
  register("component-import-file", ComponentImportFile);

  // src/components/componentLibraryBookCard/componentLibraryBookCard.ts
  var ComponentLibraryBookCard = class extends i4 {
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.headerStyle,
        styles.cardStyle,
        styles.buttonStyle,
        i`
      .book-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
      }

      .book-info {
        min-width: 0;
      }

      .book-info h2 {
        margin-bottom: 0.25rem;
      }

      .format {
        margin: 0;
        font-size: var(--hzt-size-stamp);
        color: var(--hzt-muted);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .progress {
        margin: 0.25rem 0 0;
        font-size: var(--hzt-size-body);
        color: var(--hzt-accent);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
      }
    `
      ];
    }
    render() {
      const totalChapters = this.book?.chapterIds.length ?? 0;
      const progressText = this.progress ? `Cap\xEDtulo ${this.progress.chapterIndex + 1} / ${totalChapters}` : "";
      return b2`
      <article class="book-card hzt-card">
        <div class="book-info">
          <h2>${this.book?.title ?? ""}</h2>
          <p class="format">${this.book?.format ?? ""}</p>
          ${progressText ? b2`<p class="progress">${progressText}</p>` : ""}
        </div>
        <div class="actions">
          <button class="hzt-button hzt-button--primary" @click=${this.emitRead}>Leer</button>
          <button class="hzt-button hzt-button--destructive" @click=${this.emitDelete}>Eliminar</button>
        </div>
      </article>
    `;
    }
    emitRead() {
      if (!this.book) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent("read-book", {
          detail: { id: this.book.id },
          bubbles: true,
          composed: true
        })
      );
    }
    emitDelete() {
      if (!this.book) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent("delete-book", {
          detail: { id: this.book.id },
          bubbles: true,
          composed: true
        })
      );
    }
  };
  __decorateClass([
    n4({ type: Object })
  ], ComponentLibraryBookCard.prototype, "book", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentLibraryBookCard.prototype, "progress", 2);

  // src/components/componentLibraryBookCard/index.ts
  register("component-library-book-card", ComponentLibraryBookCard);

  // src/components/pageLibrary/pageLibrary.ts
  var PageLibrary = class extends Page {
    constructor() {
      super(...arguments);
      this.books = [];
      this.progressByBook = {};
      this.importing = false;
      this.importSummary = null;
    }
    async onPageInit() {
      await this.loadBooks();
    }
    async loadBooks() {
      const books = await this.api.getBooks();
      const entries = await Promise.all(
        books.map(async (book) => [book.id, await this.api.getProgress(book.id)])
      );
      this.books = books;
      this.progressByBook = Object.fromEntries(entries);
    }
    async onFilesSelected(event) {
      const { files } = event.detail;
      this.importing = true;
      this.importSummary = null;
      try {
        const { candidates, skipped, errors } = await this.api.expandImportFiles(files);
        let imported = 0;
        for (const candidate of candidates) {
          try {
            const parsed = await this.api.parseBook(candidate.file, candidate.siblings);
            await this.api.importBook(parsed, candidate.format);
            imported += 1;
          } catch (err) {
            errors.push(`${candidate.source}: ${err instanceof Error ? err.message : String(err)}`);
          }
        }
        this.importSummary = { imported, skipped: skipped.length, errors };
        await this.loadBooks();
      } finally {
        this.importing = false;
      }
    }
    async onDeleteBook(event) {
      const { id } = event.detail;
      if (!window.confirm("\xBFSeguro que quieres eliminar el libro?")) {
        return;
      }
      await this.api.deleteBook(id);
      await this.loadBooks();
    }
    onReadBook(event) {
      const { id } = event.detail;
      this.triggerPageNavigation({ page: "reading", bookId: id });
    }
    render() {
      const summary = this.importSummary;
      const errorCount = summary?.errors.length ?? 0;
      return b2`
      <div aria-busy=${this.importing ? "true" : "false"}>
        <h1>Biblioteca</h1>
        <component-import-file @files-selected=${this.onFilesSelected}></component-import-file>
        ${this.importing ? b2`<p class="empty" aria-live="polite">Importando...</p>` : ""}
        ${summary ? b2`
              <p class="empty" aria-live="polite">
                ${summary.imported === 1 ? "Importado" : "Importados"} ${summary.imported} ${summary.imported === 1 ? "libro" : "libros"};
                ${summary.skipped === 1 ? "omitido" : "omitidos"} ${summary.skipped} ${summary.skipped === 1 ? "archivo" : "archivos"}${errorCount > 0 ? `; ${errorCount} ${errorCount === 1 ? "error" : "errores"}` : ""}.
              </p>
              ${errorCount > 0 ? b2`
                    <details class="errors">
                      <summary>Ver errores</summary>
                      <ul>
                        ${summary.errors.map((error) => b2`<li>${error}</li>`)}
                      </ul>
                    </details>
                  ` : ""}
            ` : ""}
        <div class="books">
          ${this.books.length === 0 ? b2`<p class="empty">Aún no hay ningún libro.</p>` : this.books.map(
        (book) => b2`
                  <component-library-book-card
                    .book=${book}
                    .progress=${this.progressByBook[book.id]}
                    @read-book=${this.onReadBook}
                    @delete-book=${this.onDeleteBook}
                  ></component-library-book-card>
                `
      )}
        </div>
      </div>
    `;
    }
  };
  PageLibrary.styles = [
    ...Page.styles,
    styles.headerStyle,
    i`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 0.75rem;
      }

      .books {
        display: grid;
        gap: 0.75rem;
        margin-top: 1rem;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .errors {
        margin-top: 0.5rem;
        color: var(--hzt-muted);
      }

      .errors ul {
        padding-left: 1.25rem;
      }
    `
  ];
  __decorateClass([
    r5()
  ], PageLibrary.prototype, "books", 2);
  __decorateClass([
    r5()
  ], PageLibrary.prototype, "progressByBook", 2);
  __decorateClass([
    r5()
  ], PageLibrary.prototype, "importing", 2);
  __decorateClass([
    r5()
  ], PageLibrary.prototype, "importSummary", 2);
  PageLibrary = __decorateClass([
    api({ getBooks, importBook, deleteBook, getProgress, parseBook, expandImportFiles })
  ], PageLibrary);

  // src/components/pageLibrary/index.ts
  register("page-library", PageLibrary);

  // src/shared/dictionaryStore.ts
  var normalize = (word) => word.trim().toLocaleLowerCase();
  var getAllEntries = async () => {
    return getAll("dictionary");
  };
  var getEntry = async (word) => {
    return get("dictionary", normalize(word));
  };
  var upsertEntry = async (entry) => {
    const normalized = { ...entry, word: normalize(entry.word) };
    await put("dictionary", normalized);
    return normalized;
  };
  var removeEntry = async (word) => {
    await remove("dictionary", normalize(word));
  };
  var resolve = async (word) => {
    return getEntry(word);
  };

  // src/shared/openDataStore.ts
  var BASE_DIR = "opendata/eu-esp";
  var INDEX_FILE = `${BASE_DIR}/index.json`;
  var normalize2 = (word) => word.trim().normalize("NFC").toLocaleLowerCase();
  var assetUrl = (path) => new URL(path, typeof document === "undefined" ? "http://localhost/" : document.baseURI).href;
  var letterFor = (word) => {
    const initial = normalize2(word).normalize("NFD").charAt(0);
    return /^[a-z]$/.test(initial) ? initial : "otros";
  };
  var parseDomains = (value) => {
    const trimmed = (value ?? "").trim();
    if (!trimmed) {
      return [];
    }
    return trimmed.replace(/^\[|\]$/g, "").split(/[;,]\s*/).map((domain) => domain.trim()).filter(Boolean);
  };
  var parseLine = (line) => {
    const parts = line.split(" :_: ");
    if (parts.length < 2) {
      return void 0;
    }
    const word = normalize2(parts[0]);
    const translation = parts[1]?.trim();
    if (!word || !translation) {
      return void 0;
    }
    const partOfSpeech = parts[2]?.trim() || void 0;
    return {
      word,
      translations: [translation],
      ...partOfSpeech ? { partOfSpeech } : {},
      domains: parseDomains(parts[3])
    };
  };
  var addEntry = (entries, entry) => {
    const existing = entries.get(entry.word);
    if (!existing) {
      entries.set(entry.word, entry);
      return;
    }
    if (!existing.translations.includes(entry.translations[0])) {
      existing.translations.push(entry.translations[0]);
    }
    if (!existing.partOfSpeech && entry.partOfSpeech) {
      existing.partOfSpeech = entry.partOfSpeech;
    }
    for (const domain of entry.domains) {
      if (!existing.domains.includes(domain)) {
        existing.domains.push(domain);
      }
    }
  };
  var indexPromise;
  var indexCache;
  var letterPromises = /* @__PURE__ */ new Map();
  var loadLetter = (letter) => {
    const cached = letterPromises.get(letter);
    if (cached) {
      return cached;
    }
    const promise = fetch(assetUrl(`${BASE_DIR}/${letter}.json`)).then(async (response) => {
      if (!response.ok) {
        throw new Error(`Open Data letter ${letter} returned ${response.status}`);
      }
      const raw = await response.json();
      if (!Array.isArray(raw)) {
        throw new Error(`Open Data letter ${letter} is not an array`);
      }
      const entries = /* @__PURE__ */ new Map();
      for (const line of raw) {
        const entry = parseLine(String(line));
        if (entry) {
          addEntry(entries, entry);
        }
      }
      return entries;
    }).catch((error) => {
      letterPromises.delete(letter);
      console.warn(`[opendata] could not load ${letter}.json`, error);
      return /* @__PURE__ */ new Map();
    });
    letterPromises.set(letter, promise);
    return promise;
  };
  var loadOpenDataIndex = async () => {
    if (indexCache) {
      return indexCache;
    }
    if (!indexPromise) {
      indexPromise = fetch(assetUrl(INDEX_FILE)).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Open Data index returned ${response.status}`);
        }
        const raw = await response.json();
        if (!Array.isArray(raw)) {
          throw new Error("Open Data index is not an array");
        }
        return new Set(raw.map((word) => normalize2(String(word))).filter(Boolean));
      }).catch((error) => {
        indexPromise = void 0;
        console.warn("[opendata] could not load index.json", error);
        return /* @__PURE__ */ new Set();
      });
    }
    indexCache = await indexPromise;
    return indexCache;
  };
  var lookupOpenData = async (word) => {
    const normalized = normalize2(word);
    if (!normalized) {
      return void 0;
    }
    const entries = await loadLetter(letterFor(normalized));
    return entries.get(normalized);
  };

  // src/shared/verbStore.ts
  var BASE_DIR2 = "opendata/verbs";
  var DERIVED_DIR = `${BASE_DIR2}/derived`;
  var INDEX_FILE2 = `${BASE_DIR2}/index.json`;
  var DERIVED_INDEX_FILE = `${DERIVED_DIR}/index.json`;
  var DERIVATION_TYPES = /* @__PURE__ */ new Set([
    "root",
    "future",
    "habitual",
    "completive-en",
    "completive-enik",
    "completive-la"
  ]);
  var normalize3 = (word) => word.trim().normalize("NFC").toLocaleLowerCase();
  var assetUrl2 = (path) => new URL(path, typeof document === "undefined" ? "http://localhost/" : document.baseURI).href;
  var letterFor2 = (word) => {
    const initial = normalize3(word).normalize("NFD").charAt(0);
    return /^[a-z]$/.test(initial) ? initial : "otros";
  };
  var normalizePersons = (value) => {
    if (!value || typeof value !== "object") {
      return {};
    }
    const persons = value;
    return {
      ...typeof persons.nor === "string" ? { nor: persons.nor } : {},
      ...typeof persons.nori === "string" ? { nori: persons.nori } : {},
      ...typeof persons.nork === "string" ? { nork: persons.nork } : {}
    };
  };
  var parseAnalysis = (value) => {
    if (!value || typeof value !== "object") {
      return void 0;
    }
    const analysis = value;
    if (typeof analysis.lemma !== "string" || typeof analysis.paradigm !== "string" || typeof analysis.tense !== "string" || typeof analysis.mode !== "string") {
      return void 0;
    }
    const source = analysis.source;
    if (!source || typeof source !== "object") {
      return void 0;
    }
    const sourceRecord = source;
    const page = typeof sourceRecord.page === "number" ? sourceRecord.page : void 0;
    const table = typeof sourceRecord.table === "string" ? sourceRecord.table : void 0;
    const name = typeof sourceRecord.name === "string" ? sourceRecord.name : void 0;
    const url = typeof sourceRecord.url === "string" ? sourceRecord.url : void 0;
    const note = typeof sourceRecord.note === "string" ? sourceRecord.note : void 0;
    const hasPageTable = page !== void 0 && table !== void 0;
    if (!hasPageTable && !name && !url) {
      return void 0;
    }
    return {
      lemma: analysis.lemma,
      kind: analysis.kind === "synthetic" ? "synthetic" : "auxiliary",
      paradigm: analysis.paradigm,
      tense: analysis.tense,
      mode: analysis.mode,
      ...typeof analysis.subtype === "string" ? { subtype: analysis.subtype } : {},
      persons: normalizePersons(analysis.persons),
      ...analysis.allocutive === "m" || analysis.allocutive === "f" ? { allocutive: analysis.allocutive } : {},
      ...typeof analysis.meaning === "string" ? { meaning: analysis.meaning } : {},
      source: {
        ...hasPageTable ? { page, table } : {},
        ...name ? { name } : {},
        ...url ? { url } : {},
        ...note ? { note } : {}
      }
    };
  };
  var parseDerivation = (value) => {
    if (!value || typeof value !== "object") {
      return void 0;
    }
    const derivation = value;
    if (typeof derivation.type !== "string" || !DERIVATION_TYPES.has(derivation.type) || typeof derivation.from !== "string" || typeof derivation.lemma !== "string") {
      return void 0;
    }
    const from = normalize3(derivation.from);
    const lemma = normalize3(derivation.lemma);
    if (!from || !lemma) {
      return void 0;
    }
    const baseAnalysis = parseAnalysis(derivation.baseAnalysis);
    return {
      type: derivation.type,
      from,
      lemma,
      ...typeof derivation.meaning === "string" ? { meaning: derivation.meaning } : {},
      ...baseAnalysis ? { baseAnalysis } : {}
    };
  };
  var analysisKey = (analysis) => JSON.stringify([
    analysis.lemma,
    analysis.paradigm,
    analysis.tense,
    analysis.mode,
    analysis.subtype ?? "",
    analysis.persons.nor ?? "",
    analysis.persons.nori ?? "",
    analysis.persons.nork ?? "",
    analysis.allocutive ?? ""
  ]);
  var derivationKey = (derivation) => JSON.stringify([derivation.type, derivation.from, derivation.lemma]);
  var addEntry2 = (entries, entry) => {
    const existing = entries.get(entry.word);
    if (!existing) {
      entries.set(entry.word, {
        word: entry.word,
        analyses: [...entry.analyses],
        ...entry.derivations?.length ? { derivations: entry.derivations.map((derivation) => ({ ...derivation })) } : {}
      });
      return;
    }
    for (const analysis of entry.analyses) {
      if (!existing.analyses.some((candidate) => analysisKey(candidate) === analysisKey(analysis))) {
        existing.analyses.push(analysis);
      }
    }
    for (const derivation of entry.derivations ?? []) {
      const derivations = existing.derivations ?? [];
      if (!derivations.some((candidate) => derivationKey(candidate) === derivationKey(derivation))) {
        derivations.push({ ...derivation });
      }
      if (derivations.length > 0) {
        existing.derivations = derivations;
      }
    }
  };
  var isCompletiveSafe = (analysis) => analysis.tense !== "agintera" && analysis.tense !== "alegiazko" && analysis.subtype !== "conditional-ba" && analysis.subtype !== "subjunctive-la" && analysis.subtype !== "agintera";
  var indexPromise2;
  var indexCache2;
  var letterPromises2 = /* @__PURE__ */ new Map();
  var loadLetter2 = (directory, letter, label, optional = false) => {
    const cacheKey = `${directory}/${letter}`;
    const cached = letterPromises2.get(cacheKey);
    if (cached) {
      return cached;
    }
    const promise = fetch(assetUrl2(`${directory}/${letter}.json`)).then(async (response) => {
      if (!response.ok) {
        throw new Error(`${label} ${letter} returned ${response.status}`);
      }
      const raw = await response.json();
      if (!Array.isArray(raw)) {
        throw new Error(`${label} ${letter} is not an array`);
      }
      const entries = /* @__PURE__ */ new Map();
      for (const item of raw) {
        if (!item || typeof item !== "object") {
          continue;
        }
        const record = item;
        const word = normalize3(String(record.word ?? ""));
        if (!word) {
          continue;
        }
        const analyses = Array.isArray(record.analyses) ? record.analyses.map(parseAnalysis).filter((analysis) => Boolean(analysis)) : [];
        const derivations = Array.isArray(record.derivations) ? record.derivations.map(parseDerivation).filter((derivation) => Boolean(derivation)) : [];
        if (analyses.length > 0 || derivations.length > 0) {
          addEntry2(entries, { word, analyses, ...derivations.length > 0 ? { derivations } : {} });
        }
      }
      return entries;
    }).catch((error) => {
      if (!optional) {
        letterPromises2.delete(cacheKey);
      }
      console.warn(`[verbs] could not load ${label} ${letter}.json`, error);
      return /* @__PURE__ */ new Map();
    });
    letterPromises2.set(cacheKey, promise);
    return promise;
  };
  var loadIndexFile = async (file, label) => {
    try {
      const response = await fetch(assetUrl2(file));
      if (!response.ok) {
        throw new Error(`${label} returned ${response.status}`);
      }
      const raw = await response.json();
      if (!Array.isArray(raw)) {
        throw new Error(`${label} is not an array`);
      }
      return new Set(raw.map((word) => normalize3(String(word))).filter(Boolean));
    } catch (error) {
      console.warn(`[verbs] could not load ${label}`, error);
      return /* @__PURE__ */ new Set();
    }
  };
  var loadVerbIndex = async () => {
    if (indexCache2) {
      return indexCache2;
    }
    if (!indexPromise2) {
      indexPromise2 = Promise.all([
        loadIndexFile(INDEX_FILE2, "index.json"),
        loadIndexFile(DERIVED_INDEX_FILE, "derived/index.json")
      ]).then(([base, derived]) => /* @__PURE__ */ new Set([...base, ...derived]));
    }
    indexCache2 = await indexPromise2;
    return indexCache2;
  };
  var loadBaseAnalysis = async (word) => {
    const entries = await loadLetter2(BASE_DIR2, letterFor2(word), "verb letter");
    return entries.get(normalize3(word))?.analyses[0];
  };
  var enrichEntry = async (entry) => {
    const analyses = [...entry.analyses];
    const derivations = (entry.derivations ?? []).map((derivation) => ({ ...derivation }));
    if (entry.word.endsWith("n")) {
      for (const analysis of analyses) {
        if (!isCompletiveSafe(analysis)) {
          continue;
        }
        const exists = derivations.some(
          (derivation) => derivation.type === "completive-en" && derivation.from === entry.word && derivation.lemma === analysis.lemma
        );
        if (!exists) {
          derivations.push({
            type: "completive-en",
            from: entry.word,
            lemma: analysis.lemma,
            ...analysis.meaning ? { meaning: analysis.meaning } : {},
            baseAnalysis: analysis
          });
        }
      }
    }
    for (const derivation of derivations) {
      if (!derivation.baseAnalysis && derivation.type === "completive-en" && derivation.from === entry.word) {
        derivation.baseAnalysis = analyses.find((analysis) => analysis.lemma === derivation.lemma && isCompletiveSafe(analysis)) ?? analyses.find((analysis) => analysis.lemma === derivation.lemma);
      }
      if (!derivation.baseAnalysis && derivation.type.startsWith("completive-")) {
        derivation.baseAnalysis = await loadBaseAnalysis(derivation.from);
      }
      if (!derivation.meaning && derivation.baseAnalysis?.meaning) {
        derivation.meaning = derivation.baseAnalysis.meaning;
      }
    }
    return {
      word: entry.word,
      analyses,
      ...derivations.length > 0 ? { derivations } : {}
    };
  };
  var lookupVerb = async (word) => {
    const normalized = normalize3(word);
    if (!normalized) {
      return void 0;
    }
    const letter = letterFor2(normalized);
    const [baseEntries, derivedEntries] = await Promise.all([
      loadLetter2(BASE_DIR2, letter, "verb letter"),
      loadLetter2(DERIVED_DIR, letter, "derived verb letter", true)
    ]);
    const merged = /* @__PURE__ */ new Map();
    const baseEntry = baseEntries.get(normalized);
    if (baseEntry) {
      addEntry2(merged, baseEntry);
    }
    const derivedEntry = derivedEntries.get(normalized);
    if (derivedEntry) {
      addEntry2(merged, derivedEntry);
    }
    const entry = merged.get(normalized);
    return entry ? enrichEntry(entry) : void 0;
  };

  // src/shared/tokenizer.ts
  var isLetter = (char) => /^\p{L}$/u.test(char);
  var isSpace = (char) => /\s/.test(char);
  var tokenize = (text) => {
    const tokens = [];
    let index = 0;
    while (index < text.length) {
      const start = index;
      if (isSpace(text[index])) {
        while (index < text.length && isSpace(text[index])) index += 1;
        tokens.push({ type: "space", text: text.slice(start, index) });
      } else if (isLetter(text[index])) {
        while (index < text.length && isLetter(text[index])) index += 1;
        tokens.push({ type: "word", text: text.slice(start, index) });
      } else {
        while (index < text.length && !isSpace(text[index]) && !isLetter(text[index])) index += 1;
        tokens.push({ type: "punct", text: text.slice(start, index) });
      }
    }
    return tokens;
  };

  // src/shared/pagination.ts
  var segmentsFromBlocks = (blocks, text = "") => {
    if (!blocks || blocks.length === 0) {
      return text === "" ? [] : [{ kind: "text", text }];
    }
    const segments = [];
    for (const block of blocks) {
      if (block.type === "text") {
        if (block.text !== "") {
          segments.push({ kind: "text", text: block.text });
        }
      } else {
        segments.push({ kind: "image", block });
      }
    }
    return segments;
  };
  var paginateSegments = (segments, pageSize = 100) => {
    const size = Math.max(1, Math.floor(pageSize));
    const pages = [];
    let page = [];
    let wordCount = 0;
    for (const segment of segments) {
      if (segment.kind === "image") {
        if (wordCount >= size && page.length > 0) {
          pages.push(page);
          page = [];
          wordCount = 0;
        }
        page.push(segment);
        continue;
      }
      const tokens = tokenize(segment.text);
      let start = 0;
      for (let index = 0; index < tokens.length; index += 1) {
        if (tokens[index].type === "word") {
          wordCount += 1;
          if (wordCount >= size) {
            const chunk = tokens.slice(start, index + 1).map((token) => token.text).join("");
            if (chunk !== "") {
              page.push({ kind: "text", text: chunk });
            }
            pages.push(page);
            page = [];
            wordCount = 0;
            start = index + 1;
          }
        }
      }
      if (start < tokens.length) {
        page.push({ kind: "text", text: tokens.slice(start).map((token) => token.text).join("") });
      }
    }
    if (page.length > 0) {
      pages.push(page);
    }
    return pages.length > 0 ? pages : [[]];
  };
  var countChapterPages = (blocks, text, pageSize = 100) => paginateSegments(segmentsFromBlocks(blocks, text), pageSize).length;

  // src/shared/declensions.ts
  var SUFFIX_TABLE = [
    // ─── Long suffixes (10+) ─────────────────────────────────────────
    {
      suffix: "-enganaino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta donde (los/las)" }]
    },
    {
      suffix: "-anganaino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta donde (el/la)" }]
    },
    {
      suffix: "-rengandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (los/las)" }]
    },
    {
      suffix: "-rangandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (el/la)" }]
    },
    {
      suffix: "-eganaino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta donde (hombre)" }]
    },
    {
      suffix: "-regandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (hijo/hombre)" }]
    },
    {
      suffix: "-engandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (los/las)" }]
    },
    {
      suffix: "-arentzat",
      cases: [{ caseId: "destinativo", caseName: "Destinativo", meaning: "para el/la" }]
    },
    {
      suffix: "-etaraino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta (los/las / valle)" }]
    },
    {
      suffix: "-angandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (el/la)" }]
    },
    {
      suffix: "-rentzat",
      cases: [{ caseId: "destinativo", caseName: "Destinativo", meaning: "para (alguien)" }]
    },
    {
      suffix: "-ganaino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta donde (hijo)" }]
    },
    {
      suffix: "-rekin",
      cases: [{ caseId: "asociativo", caseName: "Asociativo", meaning: "con (alguien)" }]
    },
    {
      suffix: "-arekin",
      cases: [{ caseId: "asociativo", caseName: "Asociativo", meaning: "con el/la" }]
    },
    {
      suffix: "-angana",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a donde (el/la)" }]
    },
    {
      suffix: "-taraino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta (monte)" }]
    },
    {
      suffix: "-engana",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a donde (los/las)" }]
    },
    {
      suffix: "-entzat",
      cases: [{ caseId: "destinativo", caseName: "Destinativo", meaning: "para (los/las / valle / hombre)" }]
    },
    {
      suffix: "-gandik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (hijo/hombre)" }]
    },
    {
      suffix: "-eraino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta (el/la / Gasteiz)" }]
    },
    {
      suffix: "-retatik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (palabra en -r)" }]
    },
    {
      suffix: "-etatik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (los/las / valle)" }]
    },
    {
      suffix: "-egana",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a donde (hombre)" }]
    },
    {
      suffix: "-etara",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a (los/las / valle)" }]
    },
    {
      suffix: "-era",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "al/la / a (Gasteiz)" }]
    },
    {
      suffix: "-ekin",
      cases: [{ caseId: "asociativo", caseName: "Asociativo", meaning: "con (los/las / valle / hombre)" }]
    },
    {
      suffix: "-etako",
      cases: [{ caseId: "gen_locativo", caseName: "Genitivo Locativo", meaning: "de (los/las / valle)" }]
    },
    {
      suffix: "-tako",
      cases: [{ caseId: "gen_locativo", caseName: "Genitivo Locativo", meaning: "de (monte)" }]
    },
    {
      suffix: "-tatik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (monte)" }]
    },
    {
      suffix: "-etan",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (los/las / valle / hombre)" }]
    },
    {
      suffix: "-tara",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a (monte)" }]
    },
    {
      suffix: "-raino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta (el/la / Donostia)" }]
    },
    // ─── Medium suffixes (3–5) ───────────────────────────────────────
    {
      suffix: "-egan",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (hombre)" }]
    },
    {
      suffix: "-gana",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "a donde (hijo)" }]
    },
    {
      suffix: "-ean",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (el/la / Gasteiz)" }]
    },
    {
      suffix: "-aren",
      cases: [{ caseId: "genitivo", caseName: "Genitivo Posesivo", meaning: "del/la" }]
    },
    {
      suffix: "-gan",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (hijo)" }]
    },
    {
      suffix: "-retik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (el/la / palabra en -r)" }]
    },
    {
      suffix: "-etik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (el/la)" }]
    },
    {
      suffix: "-tzat",
      cases: [{ caseId: "prolativo", caseName: "Prolativo", meaning: "por (considerar)" }]
    },
    {
      suffix: "-ari",
      cases: [{ caseId: "dativo", caseName: "Dativo", meaning: "al/la" }]
    },
    // ─── Short suffixes (1–2) ────────────────────────────────────────
    {
      suffix: "-ak",
      cases: [
        { caseId: "nominativo", caseName: "Nominativo", meaning: "el/la/las/los" },
        { caseId: "ergativo", caseName: "Ergativo", meaning: "el/la (agente)" }
      ]
    },
    {
      suffix: "-ek",
      cases: [{ caseId: "ergativo", caseName: "Ergativo", meaning: "los/las (agente)" }]
    },
    {
      suffix: "-ei",
      cases: [{ caseId: "dativo", caseName: "Dativo", meaning: "a los/las" }]
    },
    {
      suffix: "-ri",
      cases: [{ caseId: "dativo", caseName: "Dativo", meaning: "a (alguien)" }]
    },
    {
      suffix: "-ko",
      cases: [{ caseId: "gen_locativo", caseName: "Genitivo Locativo", meaning: "del/la / de (lugar)" }]
    },
    {
      suffix: "-ra",
      cases: [{ caseId: "adlativo", caseName: "Adlativo", meaning: "al/la / a (Donostia)" }]
    },
    {
      suffix: "-rik",
      cases: [{ caseId: "partitivo", caseName: "Partitivo", meaning: "alg\xFAn" }]
    },
    {
      suffix: "-ik",
      cases: [{ caseId: "partitivo", caseName: "Partitivo", meaning: "alg\xFAn" }]
    },
    {
      suffix: "-az",
      cases: [{ caseId: "instrumental", caseName: "Instrumental", meaning: "con el/la" }]
    },
    {
      suffix: "-en",
      cases: [
        { caseId: "genitivo", caseName: "Genitivo Posesivo", meaning: "de (los/las / valle / hombre)" },
        { caseId: "inesivo", caseName: "Inesivo", meaning: "en (Gasteiz)" }
      ]
    },
    {
      suffix: "-an",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en el/la" }]
    },
    {
      suffix: "-tan",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (monte)" }]
    },
    {
      suffix: "-tik",
      cases: [{ caseId: "ablativo", caseName: "Ablativo", meaning: "de/desde (el/la / Donostia / Gasteiz)" }]
    },
    {
      suffix: "-ren",
      cases: [{ caseId: "genitivo", caseName: "Genitivo Posesivo", meaning: "de (alguien)" }]
    },
    {
      suffix: "-eko",
      cases: [{ caseId: "gen_locativo", caseName: "Genitivo Locativo", meaning: "del/la" }]
    },
    {
      suffix: "-aino",
      cases: [{ caseId: "adl_terminal", caseName: "Adlativo Terminal", meaning: "hasta (Gasteiz)" }]
    },
    {
      suffix: "-ez",
      cases: [{ caseId: "instrumental", caseName: "Instrumental", meaning: "con (los/las / valle / hombre)" }]
    },
    {
      suffix: "-k",
      cases: [{ caseId: "ergativo", caseName: "Ergativo", meaning: "monte/hijo/Donostia (agente)" }]
    },
    {
      suffix: "-i",
      cases: [{ caseId: "dativo", caseName: "Dativo", meaning: "a (valle/hombre/Gasteiz)" }]
    },
    {
      suffix: "-a",
      cases: [
        { caseId: "nominativo", caseName: "Nominativo", meaning: "el/la" },
        { caseId: "adlativo", caseName: "Adlativo", meaning: "a (Gasteiz)" }
      ]
    },
    {
      suffix: "-z",
      cases: [{ caseId: "instrumental", caseName: "Instrumental", meaning: "con (monte/hijo/Donostia)" }]
    },
    {
      suffix: "-n",
      cases: [{ caseId: "inesivo", caseName: "Inesivo", meaning: "en (Donostia)" }]
    }
  ];
  var SORTED_SUFFIX_TABLE = [...SUFFIX_TABLE].sort(
    (a3, b3) => b3.suffix.length - a3.suffix.length
  );
  var MIN_BASE_LENGTH = 2;
  function detectSuffixes(word) {
    const lower = word.trim().toLocaleLowerCase();
    const matches = [];
    for (const entry of SORTED_SUFFIX_TABLE) {
      const rawSuffix = entry.suffix.slice(1);
      if (!lower.endsWith(rawSuffix)) {
        continue;
      }
      const baseForm = lower.slice(0, lower.length - rawSuffix.length);
      if (baseForm.length < MIN_BASE_LENGTH) {
        continue;
      }
      const key = `${baseForm}|${entry.suffix}`;
      const existing = matches.find((m2) => `${m2.baseForm}|${m2.suffix}` === key);
      if (existing) {
        for (const c4 of entry.cases) {
          if (!existing.cases.some((ec) => ec.caseId === c4.caseId)) {
            existing.cases.push(c4);
          }
        }
        continue;
      }
      matches.push({
        baseForm,
        suffix: entry.suffix,
        cases: entry.cases
      });
    }
    return matches;
  }

  // src/components/componentTextReader/componentTextReader.ts
  var ComponentTextReader = class extends i4 {
    constructor() {
      super(...arguments);
      this.text = "";
      this.assets = {};
      this.dictionary = [];
      this.opendataIndex = /* @__PURE__ */ new Set();
      this.verbIndex = /* @__PURE__ */ new Set();
      this.pageSize = 100;
      this.pageIndex = 0;
      this.hasPreviousChapter = false;
      this.hasNextChapter = false;
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.buttonStyle,
        i`
      .reader-text {
        margin: 0 0 1rem;
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-title);
        line-height: 1.8;
        white-space: pre-wrap;
        overflow-wrap: break-word;
      }

      .reader-figure {
        margin: 1rem 0;
        text-align: center;
      }

      .reader-image {
        display: block;
        max-width: 100%;
        max-height: 70vh;
        margin: 0 auto;
        border: 2px solid var(--hzt-ink);
        box-shadow: var(--hzt-shadow-button);
        object-fit: contain;
      }

      .word {
        cursor: pointer;
      }

      .word--known {
        background: var(--hzt-mark-known);
        color: var(--hzt-on-mark-known);
        box-shadow: var(--hzt-mark-known-shadow);
        font-weight: var(--hzt-known-weight);
        font-style: var(--hzt-known-style);
        text-decoration: var(--hzt-known-decoration);
      }

      .word--unknown {
        background: var(--hzt-mark);
        color: var(--hzt-on-mark);
        box-shadow: var(--hzt-mark-shadow);
        font-weight: var(--hzt-unknown-weight);
        font-style: var(--hzt-unknown-style);
        text-decoration: var(--hzt-unknown-decoration);
      }

      .word--opendata {
        background: var(--hzt-opendata);
        color: var(--hzt-on-opendata);
        box-shadow: var(--hzt-opendata-shadow);
        font-weight: var(--hzt-opendata-weight);
        font-style: var(--hzt-opendata-style);
        text-decoration: var(--hzt-opendata-decoration);
      }

      .word--verb {
        background: var(--hzt-verb);
        color: var(--hzt-on-verb);
        box-shadow: var(--hzt-verb-shadow);
        font-weight: var(--hzt-verb-weight);
        font-style: var(--hzt-verb-style);
        text-decoration: var(--hzt-verb-decoration);
      }

      .controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }

      .page-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }
    `
      ];
    }
    willUpdate(changed) {
      if ((changed.has("text") || changed.has("blocks")) && !changed.has("pageIndex")) {
        this.pageIndex = 0;
      }
    }
    get pages() {
      return paginateSegments(segmentsFromBlocks(this.blocks, this.text), this.pageSize);
    }
    renderTokens(tokens, directMap) {
      return tokens.map((token) => {
        if (token.type !== "word") {
          return token.text;
        }
        const status = this.resolveWord(token.text, directMap).status;
        const className = status === "none" ? "word" : `word word--${status}`;
        return b2`<span class=${className} @click=${(event) => this.onWordClick(token.text, event)}>${token.text}</span>`;
      });
    }
    get directMap() {
      return new Map(this.dictionary.map((entry) => [entry.word.toLocaleLowerCase(), entry.status]));
    }
    resolveWord(word, directMap = this.directMap) {
      const lower = word.toLocaleLowerCase();
      const personal = directMap.get(lower);
      if (personal) {
        return { status: personal };
      }
      if (this.verbIndex.has(lower)) {
        return { status: "verb" };
      }
      if (this.opendataIndex.has(lower)) {
        return { status: "opendata" };
      }
      const matches = detectSuffixes(lower);
      for (const match of matches) {
        const status = directMap.get(match.baseForm);
        if (status) {
          return {
            status,
            baseForm: match.baseForm,
            suffix: match.suffix,
            cases: match.cases.map((c4) => c4.caseName)
          };
        }
      }
      for (const match of matches) {
        if (this.opendataIndex.has(match.baseForm)) {
          return {
            status: "opendata",
            baseForm: match.baseForm,
            suffix: match.suffix,
            cases: match.cases.map((c4) => c4.caseName)
          };
        }
      }
      return { status: "none" };
    }
    onPrevious() {
      if (this.pageIndex > 0) {
        this.pageIndex -= 1;
        this.emitPageChange();
        return;
      }
      if (this.hasPreviousChapter) {
        this.emitChapterNavigation("previous");
      }
    }
    onNext() {
      if (this.pageIndex < this.pages.length - 1) {
        this.pageIndex += 1;
        this.emitPageChange();
        return;
      }
      if (this.hasNextChapter) {
        this.emitChapterNavigation("next");
      }
    }
    emitChapterNavigation(direction) {
      this.dispatchEvent(
        new CustomEvent("chapter-navigation", {
          detail: { direction },
          bubbles: true,
          composed: true
        })
      );
    }
    emitPageChange() {
      this.dispatchEvent(
        new CustomEvent("page-change", {
          detail: { pageIndex: this.pageIndex, pageCount: this.pages.length },
          bubbles: true,
          composed: true
        })
      );
    }
    onWordClick(word, event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const { baseForm, suffix, cases } = this.resolveWord(word);
      this.dispatchEvent(
        new CustomEvent("word-click", {
          detail: {
            word,
            x: rect.left + rect.width / 2,
            y: rect.bottom,
            ...baseForm ? { baseForm, suffix, cases } : {}
          },
          bubbles: true,
          composed: true
        })
      );
    }
    render() {
      const pages = this.pages;
      const pageCount = pages.length;
      const currentIndex = Math.min(this.pageIndex, pageCount - 1);
      const current = pages[currentIndex] ?? [];
      const directMap = this.directMap;
      const isFirstPage = currentIndex === 0;
      const isLastPage = currentIndex === pageCount - 1;
      const showPreviousChapter = isFirstPage && this.hasPreviousChapter;
      const showNextChapter = isLastPage && this.hasNextChapter;
      return b2`
      <div class="reader">
        <div class="reader-text">${current.map((segment) => {
        if (segment.kind === "text") {
          return this.renderTokens(tokenize(segment.text), directMap);
        }
        const src = segment.block.assetId ? this.assets[segment.block.assetId] : segment.block.src;
        if (!src) {
          return "";
        }
        return b2`
            <figure class="reader-figure">
              <img class="reader-image" src=${src} alt=${segment.block.alt} loading="lazy" />
            </figure>
          `;
      })}</div>
        <div class="controls">
          ${showPreviousChapter ? b2`<button class="hzt-button" @click=${this.onPrevious}>Capítulo anterior</button>` : b2`<button class="hzt-button" ?disabled=${isFirstPage} @click=${this.onPrevious}>Anterior</button>`}
          <span class="page-info">Página ${currentIndex + 1} de ${pageCount}</span>
          ${showNextChapter ? b2`<button class="hzt-button hzt-button--primary" @click=${this.onNext}>Capítulo siguiente</button>` : b2`<button class="hzt-button hzt-button--primary" ?disabled=${isLastPage} @click=${this.onNext}>Siguiente</button>`}
        </div>
      </div>
    `;
    }
  };
  __decorateClass([
    n4({ type: String })
  ], ComponentTextReader.prototype, "text", 2);
  __decorateClass([
    n4({ type: Array })
  ], ComponentTextReader.prototype, "blocks", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentTextReader.prototype, "assets", 2);
  __decorateClass([
    n4({ type: Array })
  ], ComponentTextReader.prototype, "dictionary", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentTextReader.prototype, "opendataIndex", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentTextReader.prototype, "verbIndex", 2);
  __decorateClass([
    n4({ type: Number })
  ], ComponentTextReader.prototype, "pageSize", 2);
  __decorateClass([
    n4({ type: Number })
  ], ComponentTextReader.prototype, "pageIndex", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], ComponentTextReader.prototype, "hasPreviousChapter", 2);
  __decorateClass([
    n4({ type: Boolean })
  ], ComponentTextReader.prototype, "hasNextChapter", 2);

  // src/components/componentTextReader/index.ts
  register("component-text-reader", ComponentTextReader);

  // src/components/componentWordTooltip/componentWordTooltip.ts
  var EDGE_MARGIN = 8;
  var BELOW_OFFSET = 8;
  var ComponentWordTooltip = class extends i4 {
    constructor() {
      super(...arguments);
      this.position = { left: 0, top: 0 };
      this.onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
          this.emitClose();
        }
      };
      this.onKeyDown = (event) => {
        if (event.key === "Escape") {
          this.emitClose();
        }
      };
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.headerStyle,
        styles.buttonStyle,
        i`
      .tooltip {
        position: fixed;
        z-index: 1000;
        min-width: 220px;
        max-width: 320px;
        padding: 1rem 1.25rem;
        background: var(--hzt-panel);
        border: var(--hzt-border-panel) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        box-shadow: var(--hzt-shadow-modal);
      }

      .tooltip:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .tooltip-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
      }

      .tooltip-header h3 {
        margin: 0;
      }

      .close-button {
        padding: 0.15rem 0.5rem;
      }

      .badge {
        display: inline-block;
        padding: 0.1rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .badge--known {
        background: var(--hzt-ink);
        color: var(--hzt-panel);
      }

      .badge--unknown {
        background: var(--hzt-well);
        color: var(--hzt-ink);
      }

      .badge--opendata {
        background: var(--hzt-opendata);
        color: var(--hzt-on-opendata);
      }

      .badge--verb {
        background: var(--hzt-verb);
        color: var(--hzt-on-verb);
      }

      .no-entry,
      .translation,
      .note,
      .translations,
      .opendata-source {
        margin: 0.5rem 0 0;
      }

      .translation {
        font-weight: 700;
      }

      .translations {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding-left: 1.1rem;
      }

      .translations li {
        font-weight: 700;
      }

      .opendata-source {
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .note {
        color: var(--hzt-muted);
      }

      .verb-analyses {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        margin: 0.75rem 0 0;
        padding: 0;
        list-style: none;
      }

      .verb-analysis {
        padding-top: 0.6rem;
        border-top: var(--hzt-border-chip) solid var(--hzt-well);
      }

      .verb-analysis:first-child {
        padding-top: 0;
        border-top: 0;
      }

      .verb-lemma {
        font-weight: 900;
      }

      .verb-lemma span {
        font-weight: 400;
        color: var(--hzt-muted);
      }

      .verb-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        margin-top: 0.3rem;
      }

      .verb-tag {
        padding: 0.05rem 0.35rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        background: var(--hzt-well);
      }

      .verb-source {
        margin: 0.35rem 0 0;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .verb-source a {
        color: inherit;
      }

      .base-form {
        margin: 0.5rem 0 0;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .base-form strong {
        color: var(--hzt-ink);
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.75rem;
      }

      .actions .hzt-button {
        padding: 0.4rem 0.85rem;
      }
    `
      ];
    }
    connectedCallback() {
      super.connectedCallback();
      document.addEventListener("click", this.onDocumentClick, true);
      document.addEventListener("keydown", this.onKeyDown, true);
    }
    disconnectedCallback() {
      document.removeEventListener("click", this.onDocumentClick, true);
      document.removeEventListener("keydown", this.onKeyDown, true);
      super.disconnectedCallback();
    }
    firstUpdated() {
      this.renderRoot.querySelector(".tooltip")?.focus({ preventScroll: true });
      this.clampPosition();
    }
    updated(changed) {
      if (changed.has("x") || changed.has("y") || changed.has("word") || changed.has("entry") || changed.has("openDataEntry") || changed.has("verbEntry")) {
        this.clampPosition();
      }
    }
    clampPosition() {
      const tooltip = this.renderRoot.querySelector(".tooltip");
      if (!tooltip) {
        return;
      }
      const width = tooltip.offsetWidth;
      const height = tooltip.offsetHeight;
      const left = Math.max(
        EDGE_MARGIN,
        Math.min(this.x ?? 0, window.innerWidth - width - EDGE_MARGIN)
      );
      const top = Math.max(
        EDGE_MARGIN,
        Math.min((this.y ?? 0) + BELOW_OFFSET, window.innerHeight - height - EDGE_MARGIN)
      );
      if (left !== this.position.left || top !== this.position.top) {
        this.position = { left, top };
      }
    }
    tenseLabel(tense) {
      switch (tense) {
        case "orain":
          return "presente";
        case "iragan":
          return "pasado";
        case "alegiazko":
          return "condicional";
        case "agintera":
          return "imperativo";
      }
    }
    modeLabel(mode) {
      switch (mode) {
        case "ahala":
          return "-ahala";
        case "ke":
          return "+ke";
        case "agintera":
          return "agintera";
      }
    }
    subtypeLabel(subtype) {
      switch (subtype) {
        case "subjunctive":
          return "subjuntivo";
        case "subjunctive-la":
          return "subjuntivo -la";
        case "conditional-ba":
          return "condicional ba-";
        case "potential":
          return "potencial";
        case "agintera":
          return "imperativo";
      }
    }
    personTags(analysis) {
      return [
        analysis.persons.nor ? `nor: ${analysis.persons.nor}` : "",
        analysis.persons.nori ? `nori: ${analysis.persons.nori}` : "",
        analysis.persons.nork ? `nork: ${analysis.persons.nork}` : ""
      ].filter(Boolean);
    }
    renderVerbSource(source) {
      const parts = [];
      if (source.page !== void 0 && source.table) {
        parts.push(`p. ${source.page} \xB7 ${source.table}`);
      }
      if (source.name) {
        parts.push(
          source.url ? b2`<a href=${source.url} target="_blank" rel="noopener noreferrer">${source.name}</a>` : source.name
        );
      } else if (source.url) {
        parts.push(b2`<a href=${source.url} target="_blank" rel="noopener noreferrer">${source.url}</a>`);
      }
      if (source.note) {
        parts.push(source.note);
      }
      return b2`
      <p class="verb-source">
        ${parts.map((part, index) => b2`${index > 0 ? " \xB7 " : ""}${part}`)}
      </p>
    `;
    }
    derivationLabel(derivation) {
      switch (derivation.type) {
        case "root":
          return `Ra\xEDz de ${derivation.from}`;
        case "future":
          return `Futuro de ${derivation.from}`;
        case "habitual":
          return `Forma habitual de ${derivation.from} (-tzen/-ten)`;
        case "completive-en":
          return derivation.from === this.normalizeWord() ? `Completivo -en (misma forma que ${derivation.from})` : `Completivo -en de ${derivation.from}`;
        case "completive-enik":
          return `Completivo -enik de ${derivation.from}`;
        case "completive-la":
          return `Completivo -la de ${derivation.from}`;
      }
    }
    renderAnalysisTags(analysis) {
      return b2`
      <span class="verb-tag">${analysis.paradigm}</span>
      <span class="verb-tag">${this.tenseLabel(analysis.tense)}</span>
      <span class="verb-tag">${this.modeLabel(analysis.mode)}</span>
      ${analysis.subtype ? b2`<span class="verb-tag">${this.subtypeLabel(analysis.subtype)}</span>` : ""}
      ${this.personTags(analysis).map((tag) => b2`<span class="verb-tag">${tag}</span>`)}
      ${analysis.allocutive ? b2`<span class="verb-tag">alocutivo ${analysis.allocutive}</span>` : ""}
    `;
    }
    renderVerbDerivations(entry) {
      if (!entry.derivations?.length) {
        return "";
      }
      return b2`
      <ul class="verb-analyses">
        ${entry.derivations.map((derivation) => b2`
          <li class="verb-analysis">
            <div class="verb-lemma">
              ${this.derivationLabel(derivation)}${derivation.meaning ? b2` <span>· ${derivation.meaning}</span>` : ""}
            </div>
            <div class="verb-tags">
              <span class="verb-tag">forma base: ${derivation.from}</span>
              <span class="verb-tag">lema: ${derivation.lemma}</span>
              ${derivation.baseAnalysis ? this.renderAnalysisTags(derivation.baseAnalysis) : ""}
            </div>
            ${derivation.baseAnalysis ? this.renderVerbSource(derivation.baseAnalysis.source) : ""}
          </li>
        `)}
      </ul>
    `;
    }
    renderVerbAnalyses(entry) {
      if (!entry.analyses.length) {
        return "";
      }
      return b2`
      <ul class="verb-analyses">
        ${entry.analyses.map((analysis) => b2`
          <li class="verb-analysis">
            <div class="verb-lemma">
              ${analysis.lemma}${analysis.meaning ? b2` <span>· ${analysis.meaning}</span>` : ""}
            </div>
            <div class="verb-tags">
              ${this.renderAnalysisTags(analysis)}
            </div>
            ${this.renderVerbSource(analysis.source)}
          </li>
        `)}
      </ul>
    `;
    }
    emitSave(status) {
      const word = this.normalizeWord();
      if (!word) {
        return;
      }
      const entry = {
        word,
        status: status === "known" ? "known" : "unknown",
        ...this.entry?.translation ? { translation: this.entry.translation } : {},
        ...this.entry?.note ? { note: this.entry.note } : {}
      };
      this.dispatchEvent(
        new CustomEvent("save-entry", {
          detail: { entry },
          bubbles: true,
          composed: true
        })
      );
    }
    emitAdd() {
      const derivation = this.verbEntry?.derivations?.[0];
      const word = derivation?.lemma ?? this.baseForm ?? this.normalizeWord();
      if (!word) {
        return;
      }
      const translation = derivation?.meaning ?? this.openDataEntry?.translations[0];
      this.dispatchEvent(
        new CustomEvent("open-add-modal", {
          detail: { word, ...translation ? { translation } : {} },
          bubbles: true,
          composed: true
        })
      );
    }
    emitClose() {
      this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
    }
    normalizeWord() {
      return (this.word ?? "").trim().toLocaleLowerCase();
    }
    render() {
      const status = this.entry?.status ?? "unknown";
      const statusText = status === "known" ? "Conocida" : "Nueva";
      return b2`
      <div
        class="tooltip"
        role="dialog"
        aria-label="Detalle de la palabra ${this.baseForm ?? this.word ?? ""}"
        tabindex="-1"
        style="left: ${this.position.left}px; top: ${this.position.top}px;"
      >
        <header class="tooltip-header">
          <h3>${this.baseForm ? b2`${this.word} → ${this.baseForm}` : this.word ?? ""}</h3>
          <button
            class="hzt-button hzt-button--text close-button"
            aria-label="Cerrar"
            @click=${this.emitClose}
          >
            ×
          </button>
        </header>

        ${this.entry ? b2`<span class="badge badge--${status}">${statusText}</span>` : this.verbEntry ? b2`<span class="badge badge--verb">Verbo</span>` : this.openDataEntry ? b2`<span class="badge badge--opendata">Open Data</span>` : b2`<p class="no-entry">Esta palabra no está en el diccionario.</p>`}
        ${this.entry?.translation ? b2`<p class="translation">${this.entry.translation}</p>` : ""}
        ${this.entry?.note ? b2`<p class="note">${this.entry.note}</p>` : ""}
        ${!this.entry && this.verbEntry ? b2`
              ${this.renderVerbDerivations(this.verbEntry)}
              ${this.renderVerbAnalyses(this.verbEntry)}
            ` : ""}
        ${!this.entry && !this.verbEntry && this.openDataEntry ? b2`
              <ul class="translations">
                ${this.openDataEntry.translations.map((translation) => b2`<li>${translation}</li>`)}
              </ul>
              ${this.openDataEntry.partOfSpeech || this.openDataEntry.domains.length ? b2`<p class="note">
                    ${[
        this.openDataEntry.partOfSpeech,
        this.openDataEntry.domains.join(", ")
      ].filter(Boolean).join(" \xB7 ")}
                  </p>` : ""}
              <p class="opendata-source">Fuente: Open Data Euskadi (CC BY 4.0)</p>
            ` : ""}
        ${this.baseForm && this.word !== this.baseForm && this.suffix && this.cases?.length ? b2`
          <p class="base-form">
            ${this.suffix} (${this.cases[0]})
          </p>
        ` : ""}

        <div class="actions">
          ${this.entry ? b2`
                <button
                  class="hzt-button hzt-button--${status === "known" ? "primary" : "outline"}"
                  @click=${() => this.emitSave("known")}
                >
                  Marcar conocida
                </button>
                <button
                  class="hzt-button hzt-button--${status === "unknown" ? "primary" : "outline"}"
                  @click=${() => this.emitSave("unknown")}
                >
                  Marcar nueva
                </button>
              ` : b2`
                <button class="hzt-button hzt-button--primary" @click=${this.emitAdd}>
                  Añadir al diccionario
                </button>
              `}
        </div>
      </div>
    `;
    }
  };
  __decorateClass([
    n4({ type: String })
  ], ComponentWordTooltip.prototype, "word", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentWordTooltip.prototype, "entry", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentWordTooltip.prototype, "openDataEntry", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentWordTooltip.prototype, "verbEntry", 2);
  __decorateClass([
    n4({ type: Number })
  ], ComponentWordTooltip.prototype, "x", 2);
  __decorateClass([
    n4({ type: Number })
  ], ComponentWordTooltip.prototype, "y", 2);
  __decorateClass([
    n4({ type: String })
  ], ComponentWordTooltip.prototype, "baseForm", 2);
  __decorateClass([
    n4({ type: String })
  ], ComponentWordTooltip.prototype, "suffix", 2);
  __decorateClass([
    n4({ type: Array })
  ], ComponentWordTooltip.prototype, "cases", 2);
  __decorateClass([
    r5()
  ], ComponentWordTooltip.prototype, "position", 2);

  // src/components/componentWordTooltip/index.ts
  register("component-word-tooltip", ComponentWordTooltip);

  // src/components/componentDictionaryForm/componentDictionaryForm.ts
  var ComponentDictionaryForm = class extends i4 {
    constructor() {
      super(...arguments);
      this.open = false;
      this.draft = { word: "", status: "unknown", translation: "", note: "" };
      this.showError = false;
      this.onKeyDown = (event) => {
        if (event.key === "Escape" && this.open) {
          this.emitClose();
        }
      };
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.headerStyle,
        styles.cardStyle,
        styles.buttonStyle,
        i`
      :host {
        display: none;
      }

      :host([open]) {
        display: block;
      }

      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 999;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .modal {
        position: relative;
        max-width: 420px;
        width: calc(100% - 2rem);
        max-height: calc(100vh - 2rem);
        overflow-y: auto;
      }

      .entry-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.25rem;
      }

      .entry-form h2 {
        margin-bottom: 0.25rem;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        border: 0;
      }

      .field span,
      .field legend {
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-label);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      input[type='text'],
      textarea {
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        line-height: var(--hzt-line-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 0.5rem 0.6rem;
      }

      textarea {
        resize: vertical;
        min-height: 4.5rem;
      }

      input[type='text']:focus-visible,
      textarea:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      input[type='text'][aria-invalid='true'] {
        border-color: var(--hzt-error);
      }

      .status-options {
        display: flex;
        gap: 1rem;
      }

      .status-options label {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        font-size: var(--hzt-size-body);
      }

      input[type='radio'] {
        accent-color: var(--hzt-accent);
      }

      .error {
        margin: 0;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        color: var(--hzt-error);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
      }
    `
      ];
    }
    connectedCallback() {
      super.connectedCallback();
      document.addEventListener("keydown", this.onKeyDown);
    }
    disconnectedCallback() {
      document.removeEventListener("keydown", this.onKeyDown);
      super.disconnectedCallback();
    }
    willUpdate(changed) {
      if (changed.has("entry")) {
        this.draft = this.entry ? {
          word: this.entry.word,
          status: this.entry.status,
          translation: this.entry.translation ?? "",
          note: this.entry.note ?? ""
        } : { word: "", status: "unknown", translation: "", note: "" };
        this.showError = false;
      }
    }
    render() {
      if (!this.open) {
        return b2``;
      }
      return b2`
      <div class="backdrop" @click=${this.onBackdropClick}>
        <div
          class="modal hzt-card"
          role="dialog"
          aria-label="${this.entry ? "Editar entrada" : "Nueva entrada"}"
          @click=${(e5) => e5.stopPropagation()}
        >
          <form class="entry-form" @submit=${this.handleSubmit}>
            <h2>${this.entry ? "Editar entrada" : "Nueva entrada"}</h2>

            <label class="field">
              <span>Palabra</span>
              <input
                type="text"
                name="word"
                .value=${this.draft.word}
                aria-invalid=${this.showError}
                @input=${this.handleWordInput}
              />
            </label>

            <fieldset class="field">
              <legend>Estado</legend>
              <div class="status-options">
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="known"
                    .checked=${this.draft.status === "known"}
                    @change=${this.selectKnown}
                  />
                  Conocida
                </label>
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="unknown"
                    .checked=${this.draft.status === "unknown"}
                    @change=${this.selectUnknown}
                  />
                  Nueva
                </label>
              </div>
            </fieldset>

            <label class="field">
              <span>Traducción</span>
              <input
                type="text"
                name="translation"
                .value=${this.draft.translation}
                @input=${this.handleTranslationInput}
              />
            </label>

            <label class="field">
              <span>Nota</span>
              <textarea
                name="note"
                .value=${this.draft.note}
                @input=${this.handleNoteInput}
              ></textarea>
            </label>

            ${this.showError ? b2`<p class="error" role="alert">La palabra es obligatoria</p>` : ""}

            <div class="actions">
              <button type="button" class="hzt-button hzt-button--outline" @click=${this.emitClose}>
                Cancelar
              </button>
              <button type="submit" class="hzt-button hzt-button--primary">Guardar</button>
            </div>
          </form>
        </div>
      </div>
    `;
    }
    onBackdropClick() {
      this.emitClose();
    }
    handleWordInput(event) {
      const value = event.target.value;
      this.draft = { ...this.draft, word: value };
      if (this.showError) {
        this.showError = false;
      }
    }
    handleTranslationInput(event) {
      const value = event.target.value;
      this.draft = { ...this.draft, translation: value };
    }
    handleNoteInput(event) {
      const value = event.target.value;
      this.draft = { ...this.draft, note: value };
    }
    selectKnown() {
      this.draft = { ...this.draft, status: "known" };
    }
    selectUnknown() {
      this.draft = { ...this.draft, status: "unknown" };
    }
    handleSubmit(event) {
      event.preventDefault();
      const word = this.draft.word.trim();
      if (!word) {
        this.showError = true;
        return;
      }
      const translation = this.draft.translation.trim();
      const note = this.draft.note.trim();
      const entry = {
        word,
        status: this.draft.status,
        ...translation ? { translation } : {},
        ...note ? { note } : {}
      };
      this.dispatchEvent(
        new CustomEvent("save-entry", {
          detail: { entry },
          bubbles: true,
          composed: true
        })
      );
    }
    emitClose() {
      this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
    }
  };
  __decorateClass([
    n4({ type: Boolean, reflect: true })
  ], ComponentDictionaryForm.prototype, "open", 2);
  __decorateClass([
    n4({ type: Object })
  ], ComponentDictionaryForm.prototype, "entry", 2);
  __decorateClass([
    r5()
  ], ComponentDictionaryForm.prototype, "draft", 2);
  __decorateClass([
    r5()
  ], ComponentDictionaryForm.prototype, "showError", 2);

  // src/components/componentDictionaryForm/index.ts
  register("component-dictionary-form", ComponentDictionaryForm);

  // src/components/componentIframePanel/componentIframePanel.ts
  var ITZULI_URL = "https://www.euskara.euskadi.eus/itzuli/";
  var STORAGE_KEY = "hiztegi-itzuli-panel-open";
  var ComponentIframePanel = class extends i4 {
    constructor() {
      super(...arguments);
      this.open = false;
      this.word = "";
      this.searchWord = "";
      this.iframeSrc = ITZULI_URL;
    }
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.buttonStyle,
        i`
      :host {
        display: block;
        height: 100%;
      }

      .panel {
        display: flex;
        flex-direction: column;
        height: 100%;
        border-left: var(--hzt-border-panel) solid var(--hzt-ink);
        background: var(--hzt-panel);
      }

      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 0.75rem;
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
        background: var(--hzt-well);
      }

      .panel-header h3 {
        margin: 0;
        font-size: var(--hzt-size-stamp);
      }

      .search-container {
        display: flex;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
      }

      .search-input {
        flex: 1;
        padding: 0.35rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        background: var(--hzt-panel);
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
      }

      .search-input:focus {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
      }

      .iframe-container {
        flex: 1;
        overflow: hidden;
      }

      .iframe-container iframe {
        width: 100%;
        height: 100%;
        border: none;
      }
    `
      ];
    }
    connectedCallback() {
      super.connectedCallback();
      this.loadState();
    }
    updated(changed) {
      if (changed.has("word") && this.word) {
        this.searchWord = this.word;
        this.updateIframeSrc();
      }
    }
    loadState() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        this.open = saved === "true";
      }
    }
    saveState() {
      localStorage.setItem(STORAGE_KEY, String(this.open));
    }
    togglePanel() {
      this.open = !this.open;
      this.saveState();
      this.dispatchEvent(
        new CustomEvent("toggle", {
          detail: { open: this.open },
          bubbles: true,
          composed: true
        })
      );
    }
    onSearchInput(event) {
      this.searchWord = event.target.value;
    }
    onSearchKeydown(event) {
      if (event.key === "Enter") {
        this.updateIframeSrc();
      }
    }
    onSearchClick() {
      this.updateIframeSrc();
    }
    updateIframeSrc() {
      if (this.searchWord.trim()) {
        this.iframeSrc = `${ITZULI_URL}?q=${encodeURIComponent(this.searchWord.trim())}`;
      }
    }
    render() {
      if (!this.open) {
        return b2``;
      }
      return b2`
      <div class="panel">
        <header class="panel-header">
          <h3>Itzuli</h3>
          <button
            class="hzt-button hzt-button--text"
            aria-label="Cerrar panel"
            @click=${this.togglePanel}
          >
            ×
          </button>
        </header>
        <div class="search-container">
          <input
            class="search-input"
            type="text"
            placeholder="Bilatu hitza..."
            .value=${this.searchWord}
            @input=${this.onSearchInput}
            @keydown=${this.onSearchKeydown}
          />
          <button class="hzt-button hzt-button--primary" @click=${this.onSearchClick}>
            Bilatu
          </button>
        </div>
        <div class="iframe-container">
          <iframe
            src=${this.iframeSrc}
            title="Itzuli - Euskara hiztegia"
            sandbox="allow-same-origin allow-scripts allow-forms"
          ></iframe>
        </div>
      </div>
    `;
    }
  };
  __decorateClass([
    n4({ type: Boolean })
  ], ComponentIframePanel.prototype, "open", 2);
  __decorateClass([
    n4({ type: String })
  ], ComponentIframePanel.prototype, "word", 2);
  __decorateClass([
    r5()
  ], ComponentIframePanel.prototype, "searchWord", 2);
  __decorateClass([
    r5()
  ], ComponentIframePanel.prototype, "iframeSrc", 2);

  // src/components/componentIframePanel/index.ts
  register("component-iframe-panel", ComponentIframePanel);

  // src/components/pageReading/pageReading.ts
  var PageReading = class extends Page {
    constructor() {
      super(...arguments);
      this.bookId = "";
      this.chapters = [];
      this.chapterIndex = 0;
      this.pageIndex = 0;
      this.pageCount = 1;
      this.dictionary = [];
      this.opendataIndex = /* @__PURE__ */ new Set();
      this.verbIndex = /* @__PURE__ */ new Set();
      this.loading = true;
      this.error = "";
      this.showDictForm = false;
      this.showItzuliPanel = false;
      this.selectedWord = "";
      this.assets = {};
      this.assetUrls = [];
      this.loadStarted = false;
    }
    disconnectedCallback() {
      this.clearAssetUrls();
      super.disconnectedCallback();
    }
    clearAssetUrls() {
      this.assetUrls.forEach((url) => URL.revokeObjectURL(url));
      this.assetUrls = [];
      this.assets = {};
    }
    setAssets(assets) {
      this.clearAssetUrls();
      this.assets = Object.fromEntries(
        assets.map((asset) => {
          const url = URL.createObjectURL(asset.blob);
          this.assetUrls.push(url);
          return [asset.id, url];
        })
      );
    }
    willUpdate(changed) {
      if (changed.has("bookId") && this.bookId) {
        void this.ensureLoaded();
      }
    }
    async onPageInit() {
      await this.ensureLoaded();
    }
    async ensureLoaded() {
      if (this.loadStarted) {
        return;
      }
      this.loadStarted = true;
      try {
        const id = this.bookId || this.getBookIdFromQuery();
        await this.loadBook(id);
      } finally {
        this.loadStarted = false;
      }
    }
    getBookIdFromQuery() {
      return this.getQueryParamsURL().get("bookId") ?? "";
    }
    computePageCount(blocks, text, pageSize = 100) {
      return countChapterPages(blocks, text, pageSize);
    }
    async loadBook(id) {
      if (!id) {
        this.error = "No se ha indicado ning\xFAn libro.";
        this.loading = false;
        return;
      }
      this.loading = true;
      this.error = "";
      this.tooltip = void 0;
      this.tooltipEntry = void 0;
      this.tooltipOpenDataEntry = void 0;
      this.tooltipVerbEntry = void 0;
      this.showDictForm = false;
      this.dictFormEntry = void 0;
      const book = await this.api.getBook(id);
      if (!book) {
        this.error = "Libro no encontrado.";
        this.loading = false;
        return;
      }
      const [chapters, progress, entries, opendataIndex, verbIndex, assets] = await Promise.all([
        this.api.getChapters(id),
        this.api.getProgress(id),
        this.api.getAllEntries(),
        this.api.loadOpenDataIndex(),
        this.api.loadVerbIndex(),
        this.api.getAssets(id)
      ]);
      const lastChapter = Math.max(0, chapters.length - 1);
      this.book = book;
      this.chapters = chapters;
      this.dictionary = entries;
      this.opendataIndex = opendataIndex;
      this.verbIndex = verbIndex;
      this.setAssets(assets);
      this.chapterIndex = Math.min(progress?.chapterIndex ?? 0, lastChapter);
      const chapter = this.chapters[this.chapterIndex];
      this.pageCount = this.computePageCount(chapter?.blocks, chapter?.text ?? "");
      this.pageIndex = Math.min(progress?.pageIndex ?? 0, Math.max(0, this.pageCount - 1));
      this.loading = false;
    }
    async persistProgress() {
      await this.api.saveProgress({
        bookId: this.bookId,
        chapterIndex: this.chapterIndex,
        pageIndex: this.pageIndex
      });
    }
    async onPageChange(event) {
      const { pageIndex, pageCount } = event.detail;
      this.pageIndex = pageIndex;
      if (pageCount) {
        this.pageCount = pageCount;
      }
      await this.persistProgress();
    }
    async onPreviousChapter() {
      if (this.chapterIndex > 0) {
        await this.loadChapter(this.chapterIndex - 1);
      }
    }
    async onPreviousChapterEnd() {
      if (this.chapterIndex > 0) {
        const previousChapter = this.chapters[this.chapterIndex - 1];
        const lastPage = Math.max(0, this.computePageCount(previousChapter?.blocks, previousChapter?.text ?? "") - 1);
        await this.loadChapter(this.chapterIndex - 1, lastPage);
      }
    }
    async onNextChapter() {
      if (this.chapterIndex < this.chapters.length - 1) {
        await this.loadChapter(this.chapterIndex + 1);
      }
    }
    async onChapterNavigation(event) {
      const { direction } = event.detail;
      if (direction === "previous") {
        await this.onPreviousChapterEnd();
        return;
      }
      await this.onNextChapter();
    }
    async loadChapter(index, pageIndex = 0) {
      this.chapterIndex = index;
      const chapter = this.chapters[index];
      this.pageCount = this.computePageCount(chapter?.blocks, chapter?.text ?? "");
      const lastPage = Math.max(0, this.pageCount - 1);
      this.pageIndex = Math.min(Math.max(0, pageIndex), lastPage);
      await this.persistProgress();
    }
    async onWordClick(event) {
      const { word, x: x2, y: y3, baseForm, suffix, cases } = event.detail;
      const lookupWord = baseForm ?? word;
      const entry = await this.api.resolveWord(lookupWord);
      const verbEntry = entry ? void 0 : await this.api.lookupVerb(lookupWord);
      const openDataEntry = entry || verbEntry ? void 0 : await this.api.lookupOpenData(lookupWord);
      this.tooltip = { word, x: x2, y: y3, baseForm, suffix, cases };
      this.tooltipEntry = entry;
      this.tooltipVerbEntry = verbEntry;
      this.tooltipOpenDataEntry = openDataEntry;
      this.selectedWord = word;
    }
    onTooltipClose() {
      this.tooltip = void 0;
      this.tooltipEntry = void 0;
      this.tooltipOpenDataEntry = void 0;
      this.tooltipVerbEntry = void 0;
    }
    async onTooltipSave(event) {
      const { entry } = event.detail;
      const saved = await this.api.upsertEntry(entry);
      this.tooltipEntry = saved;
      this.tooltipOpenDataEntry = void 0;
      this.tooltipVerbEntry = void 0;
      this.dictionary = await this.api.getAllEntries();
    }
    onOpenAddModal(event) {
      const { word, translation } = event.detail;
      this.tooltip = void 0;
      this.tooltipEntry = void 0;
      this.tooltipOpenDataEntry = void 0;
      this.tooltipVerbEntry = void 0;
      this.dictFormEntry = {
        word,
        status: "unknown",
        ...translation ? { translation } : {}
      };
      this.showDictForm = true;
    }
    async onDictFormSave(event) {
      const { entry } = event.detail;
      const saved = await this.api.upsertEntry(entry);
      this.showDictForm = false;
      this.dictFormEntry = void 0;
      this.dictionary = await this.api.getAllEntries();
      this.tooltipEntry = saved;
    }
    onDictFormClose() {
      this.showDictForm = false;
      this.dictFormEntry = void 0;
    }
    onItzuliToggle(event) {
      const { open: open2 } = event.detail;
      this.showItzuliPanel = open2;
    }
    renderChapterControls(isFirst, isLast) {
      return b2`
      <div class="chapter-controls">
        <button class="hzt-button" ?disabled=${isFirst} @click=${this.onPreviousChapter}>
          Capítulo anterior
        </button>
        <span class="chapter-info"
          >Capítulo ${this.chapterIndex + 1} de ${this.chapters.length}</span
        >
        <button
          class="hzt-button hzt-button--primary"
          ?disabled=${isLast}
          @click=${this.onNextChapter}
        >
          Capítulo siguiente
        </button>
      </div>
    `;
    }
    render() {
      if (this.error) {
        return b2`
        <div>
          <p class="error" role="alert">${this.error}</p>
          <button class="hzt-button" @click=${() => this.triggerPageNavigation({ page: "library" })}>
            Volver a la biblioteca
          </button>
        </div>
      `;
      }
      if (this.loading) {
        return b2`<p class="empty" aria-live="polite">Cargando...</p>`;
      }
      const chapter = this.chapters[this.chapterIndex];
      if (!this.book || this.chapters.length === 0 || !chapter) {
        return b2`<p class="empty">Este libro no tiene capítulos.</p>`;
      }
      const isFirst = this.chapterIndex === 0;
      const isLast = this.chapterIndex === this.chapters.length - 1;
      return b2`
      <div>
        <header>
          <div class="toolbar">
            <h1>${this.book.title}</h1>
          <button class="hzt-button hzt-button--outline" @click=${() => this.triggerPageNavigation({ page: "library" })}>
              Volver a la biblioteca
            </button>
          </div>
          <p class="chapter-title">${chapter.title}</p>
          ${this.renderChapterControls(isFirst, isLast)}
        </header>

        <div class="reading-content">
          <component-text-reader
            .text=${chapter.text}
            .blocks=${chapter.blocks}
            .assets=${this.assets}
            .dictionary=${this.dictionary}
            .opendataIndex=${this.opendataIndex}
            .verbIndex=${this.verbIndex}
            .pageIndex=${this.pageIndex}
            .hasPreviousChapter=${!isFirst}
            .hasNextChapter=${!isLast}
            @page-change=${this.onPageChange}
            @chapter-navigation=${this.onChapterNavigation}
            @word-click=${this.onWordClick}
          ></component-text-reader>

          ${this.showItzuliPanel ? b2`
                <component-iframe-panel
                  .open=${this.showItzuliPanel}
                  .word=${this.selectedWord}
                  @toggle=${this.onItzuliToggle}
                ></component-iframe-panel>
              ` : ""}
        </div>



        ${this.tooltip ? b2`
              <component-word-tooltip
                .word=${this.tooltip.word}
                .entry=${this.tooltipEntry}
                .openDataEntry=${this.tooltipOpenDataEntry}
                .verbEntry=${this.tooltipVerbEntry}
                .x=${this.tooltip.x}
                .y=${this.tooltip.y}
                .baseForm=${this.tooltip.baseForm}
                .suffix=${this.tooltip.suffix}
                .cases=${this.tooltip.cases}
                @save-entry=${this.onTooltipSave}
                @open-add-modal=${this.onOpenAddModal}
                @close=${this.onTooltipClose}
              ></component-word-tooltip>
            ` : ""}

        <component-dictionary-form
          .open=${this.showDictForm}
          .entry=${this.dictFormEntry}
          @save-entry=${this.onDictFormSave}
          @close=${this.onDictFormClose}
        ></component-dictionary-form>
      </div>
    `;
    }
  };
  PageReading.styles = [
    ...Page.styles,
    styles.headerStyle,
    styles.buttonStyle,
    i`
      :host {
        padding: 1rem;
      }

      header {
        margin-bottom: 1rem;
      }

      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
      }

      .toolbar h1 {
        margin: 0;
      }

      .chapter-title {
        margin: 0 0 0.75rem;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        font-weight: 400;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .chapter-controls {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .chapter-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .reading-content {
        display: flex;
        gap: 1rem;
        min-height: 400px;
      }

      .reading-content > :first-child {
        flex: 1;
      }

      .reading-content > component-iframe-panel {
        width: 350px;
        flex-shrink: 0;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .error {
        color: var(--hzt-error);
      }
    `
  ];
  __decorateClass([
    n4({ type: String })
  ], PageReading.prototype, "bookId", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "book", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "chapters", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "chapterIndex", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "pageIndex", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "pageCount", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "dictionary", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "opendataIndex", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "verbIndex", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "tooltip", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "tooltipEntry", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "tooltipOpenDataEntry", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "tooltipVerbEntry", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "loading", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "error", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "showDictForm", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "dictFormEntry", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "showItzuliPanel", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "selectedWord", 2);
  __decorateClass([
    r5()
  ], PageReading.prototype, "assets", 2);
  PageReading = __decorateClass([
    api({
      getBook,
      getChapters,
      getAssets,
      getProgress,
      saveProgress,
      getAllEntries,
      resolveWord: resolve,
      loadOpenDataIndex,
      lookupOpenData,
      loadVerbIndex,
      lookupVerb,
      upsertEntry
    })
  ], PageReading);

  // src/components/pageReading/index.ts
  register("page-reading", PageReading);

  // src/components/componentDictionaryEntryRow/componentDictionaryEntryRow.ts
  var ComponentDictionaryEntryRow = class extends i4 {
    static {
      this.styles = [
        styles.hostStyle,
        styles.designTokens,
        styles.themeTokens,
        styles.accentTokens,
        styles.headerStyle,
        styles.cardStyle,
        styles.buttonStyle,
        i`
      .entry-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
      }

      .entry-info {
        min-width: 0;
      }

      .entry-info h2 {
        margin-bottom: 0.25rem;
      }

      .badge {
        display: inline-block;
        padding: 0.1rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .badge--known {
        background: var(--hzt-ink);
        color: var(--hzt-panel);
      }

      .badge--unknown {
        background: var(--hzt-well);
        color: var(--hzt-ink);
      }

      .note {
        margin: 0.25rem 0 0;
        color: var(--hzt-muted);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
      }
    `
      ];
    }
    render() {
      const status = this.entry?.status ?? "unknown";
      const statusText = status === "known" ? "Conocida" : "Nueva";
      return b2`
      <article class="entry-row hzt-card">
        <div class="entry-info">
          <h2>${this.entry?.word ?? ""}</h2>
          <span class="badge badge--${status}">${statusText}</span>
          ${this.entry?.note ? b2`<p class="note">${this.entry.note}</p>` : ""}
        </div>
        <div class="actions">
          <button class="hzt-button hzt-button--outline" @click=${this.emitEdit}>Editar</button>
          <button class="hzt-button hzt-button--destructive" @click=${this.emitDelete}>Eliminar</button>
        </div>
      </article>
    `;
    }
    emitEdit() {
      if (!this.entry) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent("edit-entry", {
          detail: { word: this.entry.word },
          bubbles: true,
          composed: true
        })
      );
    }
    emitDelete() {
      if (!this.entry) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent("delete-entry", {
          detail: { word: this.entry.word },
          bubbles: true,
          composed: true
        })
      );
    }
  };
  __decorateClass([
    n4({ type: Object })
  ], ComponentDictionaryEntryRow.prototype, "entry", 2);

  // src/components/componentDictionaryEntryRow/index.ts
  register("component-dictionary-entry-row", ComponentDictionaryEntryRow);

  // src/components/pageDictionary/pageDictionary.ts
  var PageDictionary = class extends Page {
    constructor() {
      super(...arguments);
      this.entries = [];
      this.search = "";
      this.showForm = false;
    }
    async onPageInit() {
      await this.loadEntries();
    }
    async loadEntries() {
      this.entries = await this.api.getEntries();
    }
    get filteredEntries() {
      const query = this.search.trim().toLocaleLowerCase();
      if (!query) {
        return this.entries;
      }
      return this.entries.filter(
        (entry) => entry.word.toLocaleLowerCase().includes(query) || (entry.translation ?? "").toLocaleLowerCase().includes(query) || (entry.note ?? "").toLocaleLowerCase().includes(query)
      );
    }
    onSearchInput(event) {
      this.search = event.target.value;
    }
    onAddClick() {
      this.editing = void 0;
      this.showForm = true;
    }
    onEditEntry(event) {
      const { word } = event.detail;
      this.editing = this.entries.find((entry) => entry.word === word);
      this.showForm = true;
    }
    async onDeleteEntry(event) {
      const { word } = event.detail;
      if (!window.confirm("\xBFSeguro que quieres eliminar la entrada?")) {
        return;
      }
      await this.api.deleteEntry(word);
      await this.loadEntries();
    }
    async onSaveEntry(event) {
      const { entry } = event.detail;
      await this.api.upsertEntry(entry);
      this.showForm = false;
      this.editing = void 0;
      await this.loadEntries();
    }
    onCancelEntry() {
      this.showForm = false;
      this.editing = void 0;
    }
    render() {
      const entries = this.filteredEntries;
      return b2`
      <div>
        <h1>Diccionario</h1>
        <div class="toolbar">
          <input
            type="search"
            class="search"
            placeholder="Buscar palabra..."
            aria-label="Buscar palabra"
            .value=${this.search}
            @input=${this.onSearchInput}
          />
          <button class="hzt-button hzt-button--primary" @click=${this.onAddClick}>Añadir</button>
        </div>

        <component-dictionary-form
          .open=${this.showForm}
          .entry=${this.editing}
          @save-entry=${this.onSaveEntry}
          @close=${this.onCancelEntry}
        ></component-dictionary-form>

        <div class="entries">
          ${entries.length === 0 ? b2`
                <p class="empty">
                  ${this.entries.length === 0 ? "A\xFAn no hay entradas." : "No hay resultados para tu b\xFAsqueda."}
                </p>
              ` : entries.map(
        (entry) => b2`
                  <component-dictionary-entry-row
                    .entry=${entry}
                    @edit-entry=${this.onEditEntry}
                    @delete-entry=${this.onDeleteEntry}
                  ></component-dictionary-entry-row>
                `
      )}
        </div>
      </div>
    `;
    }
  };
  PageDictionary.styles = [
    ...Page.styles,
    styles.headerStyle,
    styles.buttonStyle,
    i`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 0.75rem;
      }

      .toolbar {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        margin-bottom: 1rem;
      }

      .search {
        flex: 1;
        min-width: 0;
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 0.5rem 0.6rem;
      }

      .search:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .entries {
        display: grid;
        gap: 0.75rem;
      }

      .empty {
        color: var(--hzt-muted);
      }
    `
  ];
  __decorateClass([
    r5()
  ], PageDictionary.prototype, "entries", 2);
  __decorateClass([
    r5()
  ], PageDictionary.prototype, "search", 2);
  __decorateClass([
    r5()
  ], PageDictionary.prototype, "showForm", 2);
  __decorateClass([
    r5()
  ], PageDictionary.prototype, "editing", 2);
  PageDictionary = __decorateClass([
    api({ getEntries: getAllEntries, upsertEntry, deleteEntry: removeEntry })
  ], PageDictionary);

  // src/components/pageDictionary/index.ts
  register("page-dictionary", PageDictionary);

  // src/shared/settings.ts
  var SETTINGS_STORAGE_KEY = "hiztegi-settings";
  var FONT_OPTIONS = [
    { value: "'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif", label: "Noto Sans" },
    { value: "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif", label: "Sistema" },
    { value: "Georgia, 'Times New Roman', serif", label: "Serif" },
    { value: "'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace", label: "Monoespaciada" }
  ];
  var PALETTE_COLORS = [
    { value: "#ffd60a", label: "Amarillo", on: "#1b150d" },
    { value: "#f28c28", label: "Naranja", on: "#1b150d" },
    { value: "#2f8f83", label: "Verde azulado", on: "#1b150d" },
    { value: "#4ec9b0", label: "Menta", on: "#0c0a07" },
    { value: "#1f4ed8", label: "Azul", on: "#ffffff" },
    { value: "#d8202a", label: "Rojo", on: "#ffffff" },
    { value: "#b86bff", label: "Violeta", on: "#1b150d" },
    { value: "#7a7a7a", label: "Gris", on: "#000000" }
  ];
  var DEFAULT_SETTINGS = {
    theme: "day",
    highlights: {
      known: { color: "none", bold: true, italic: false, underline: false },
      unknown: { color: "theme", bold: false, italic: false, underline: false },
      opendata: { color: "theme", bold: false, italic: false, underline: false },
      verb: { color: "theme", bold: false, italic: false, underline: false }
    },
    fontFamily: FONT_OPTIONS[0].value,
    fontSizePx: 14
  };
  var isObject = (value) => typeof value === "object" && value !== null;
  var isTheme = (value) => value === "day" || value === "night" || value === "amoled" || value === "nord";
  var sanitizeHighlight = (value, fallback) => {
    if (!isObject(value)) return { ...fallback };
    const color = typeof value.color === "string" ? value.color : fallback.color;
    const bold = typeof value.bold === "boolean" ? value.bold : fallback.bold;
    const italic = typeof value.italic === "boolean" ? value.italic : fallback.italic;
    const underline = typeof value.underline === "boolean" ? value.underline : fallback.underline;
    return { color, bold, italic, underline };
  };
  var sanitizeSettings = (value) => {
    if (!isObject(value)) return structuredClone(DEFAULT_SETTINGS);
    const highlightsValue = isObject(value.highlights) ? value.highlights : {};
    return {
      theme: isTheme(value.theme) ? value.theme : DEFAULT_SETTINGS.theme,
      highlights: {
        known: sanitizeHighlight(highlightsValue.known, DEFAULT_SETTINGS.highlights.known),
        unknown: sanitizeHighlight(highlightsValue.unknown, DEFAULT_SETTINGS.highlights.unknown),
        opendata: sanitizeHighlight(highlightsValue.opendata, DEFAULT_SETTINGS.highlights.opendata),
        verb: sanitizeHighlight(highlightsValue.verb, DEFAULT_SETTINGS.highlights.verb)
      },
      fontFamily: typeof value.fontFamily === "string" && value.fontFamily.length > 0 ? value.fontFamily : DEFAULT_SETTINGS.fontFamily,
      fontSizePx: typeof value.fontSizePx === "number" && Number.isFinite(value.fontSizePx) ? Math.min(28, Math.max(10, Math.round(value.fontSizePx))) : DEFAULT_SETTINGS.fontSizePx
    };
  };
  var loadSettings = () => {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SETTINGS);
      return sanitizeSettings(JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_SETTINGS);
    }
  };
  var saveSettings = (settings) => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  };
  var paletteOnColor = (color) => {
    const found = PALETTE_COLORS.find((c4) => c4.value.toLowerCase() === color.toLowerCase());
    if (found) return found.on;
    const hex = color.replace("#", "");
    if (hex.length === 6) {
      const r6 = parseInt(hex.slice(0, 2), 16);
      const g2 = parseInt(hex.slice(2, 4), 16);
      const b3 = parseInt(hex.slice(4, 6), 16);
      const luma = 0.299 * r6 + 0.587 * g2 + 0.114 * b3;
      return luma > 150 ? "#1b150d" : "#ffffff";
    }
    return "#1b150d";
  };
  var setOrClear = (root, name, value) => {
    if (value === null) {
      root.style.removeProperty(name);
    } else {
      root.style.setProperty(name, value);
    }
  };
  var categoryVarNames = (category) => {
    switch (category) {
      case "known":
        return {
          bg: "--hzt-app-mark-known",
          on: "--hzt-app-on-mark-known",
          shadow: "--hzt-app-mark-known-shadow",
          weight: "--hzt-app-known-weight",
          style: "--hzt-app-known-style",
          decoration: "--hzt-app-known-decoration"
        };
      case "unknown":
        return {
          bg: "--hzt-app-mark",
          on: "--hzt-app-on-mark",
          shadow: "--hzt-app-mark-shadow",
          weight: "--hzt-app-unknown-weight",
          style: "--hzt-app-unknown-style",
          decoration: "--hzt-app-unknown-decoration"
        };
      case "opendata":
        return {
          bg: "--hzt-app-opendata",
          on: "--hzt-app-on-opendata",
          shadow: "--hzt-app-opendata-shadow",
          weight: "--hzt-app-opendata-weight",
          style: "--hzt-app-opendata-style",
          decoration: "--hzt-app-opendata-decoration"
        };
      case "verb":
        return {
          bg: "--hzt-app-verb",
          on: "--hzt-app-on-verb",
          shadow: "--hzt-app-verb-shadow",
          weight: "--hzt-app-verb-weight",
          style: "--hzt-app-verb-style",
          decoration: "--hzt-app-verb-decoration"
        };
    }
  };
  var applyHighlight = (root, category, style) => {
    const vars = categoryVarNames(category);
    if (style.color === "theme") {
      setOrClear(root, vars.bg, null);
      setOrClear(root, vars.on, null);
      setOrClear(root, vars.shadow, null);
    } else if (style.color === "none") {
      setOrClear(root, vars.bg, "transparent");
      setOrClear(root, vars.on, "var(--hzt-app-ink)");
      setOrClear(root, vars.shadow, "none");
    } else {
      setOrClear(root, vars.bg, style.color);
      setOrClear(root, vars.on, paletteOnColor(style.color));
      setOrClear(root, vars.shadow, "2px 2px 0 var(--hzt-shadow)");
    }
    setOrClear(root, vars.weight, style.bold ? "700" : "400");
    setOrClear(root, vars.style, style.italic ? "italic" : "normal");
    setOrClear(root, vars.decoration, style.underline ? "underline" : "none");
  };
  var applySettings = (settings) => {
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.style.setProperty("--hzt-app-font-body", settings.fontFamily);
    root.style.setProperty("--hzt-app-size-body", `${settings.fontSizePx}px`);
    const titleSize = Math.max(16, Math.round(settings.fontSizePx * 1.57));
    const displaySize = Math.max(20, Math.round(settings.fontSizePx * 2));
    root.style.setProperty("--hzt-app-size-title", `${titleSize}px`);
    root.style.setProperty("--hzt-app-size-display", `${displaySize}px`);
    ["known", "unknown", "opendata", "verb"].forEach((category) => {
      applyHighlight(root, category, settings.highlights[category]);
    });
  };
  var resetSettings = () => {
    const settings = structuredClone(DEFAULT_SETTINGS);
    saveSettings(settings);
    const root = document.documentElement;
    const props = [
      "--hzt-app-font-body",
      "--hzt-app-size-body",
      "--hzt-app-size-title",
      "--hzt-app-size-display",
      "--hzt-app-mark",
      "--hzt-app-on-mark",
      "--hzt-app-mark-shadow",
      "--hzt-app-unknown-weight",
      "--hzt-app-unknown-style",
      "--hzt-app-unknown-decoration",
      "--hzt-app-mark-known",
      "--hzt-app-on-mark-known",
      "--hzt-app-mark-known-shadow",
      "--hzt-app-known-weight",
      "--hzt-app-known-style",
      "--hzt-app-known-decoration",
      "--hzt-app-opendata",
      "--hzt-app-on-opendata",
      "--hzt-app-opendata-shadow",
      "--hzt-app-opendata-weight",
      "--hzt-app-opendata-style",
      "--hzt-app-opendata-decoration",
      "--hzt-app-verb",
      "--hzt-app-on-verb",
      "--hzt-app-verb-shadow",
      "--hzt-app-verb-weight",
      "--hzt-app-verb-style",
      "--hzt-app-verb-decoration"
    ];
    props.forEach((p3) => root.style.removeProperty(p3));
    applySettings(settings);
    return settings;
  };

  // src/components/pageOptions/pageOptions.ts
  var CATEGORIES = [
    { key: "known", label: "Conocidas", description: "Palabras marcadas como conocidas" },
    { key: "unknown", label: "Nuevas", description: "Palabras marcadas como desconocidas" },
    { key: "opendata", label: "Diccionario", description: "Coincidencias de Open Data" },
    { key: "verb", label: "Verbos", description: "Formas verbales detectadas" }
  ];
  var THEMES = [
    { value: "day", label: "Claro" },
    { value: "night", label: "Oscuro" },
    { value: "amoled", label: "Amoled" },
    { value: "nord", label: "Nord" }
  ];
  var PageOptions = class extends Page {
    constructor() {
      super(...arguments);
      this.settings = loadSettings();
    }
    static {
      this.styles = [
        ...Page.styles,
        styles.headerStyle,
        styles.buttonStyle,
        styles.cardStyle,
        i`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 1rem;
      }

      .section {
        margin-bottom: 1rem;
        padding: 1rem;
      }

      .section h2 {
        margin-bottom: 0.25rem;
      }

      .section-desc {
        margin: 0 0 0.75rem;
        color: var(--hzt-muted);
        font-size: var(--hzt-size-label);
      }

      .theme-options {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .theme-option {
        padding: 0.6rem 1rem;
        border: var(--hzt-border-button) solid var(--hzt-ink);
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-weight: 700;
        font-size: var(--hzt-size-label);
        cursor: pointer;
        box-shadow: var(--hzt-shadow-button);
      }

      .theme-option[aria-pressed='true'] {
        background: var(--hzt-accent);
        color: var(--hzt-on-accent);
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }

      .category {
        padding: 0.75rem 0;
        border-top: 1px solid var(--hzt-well);
      }

      .category:first-of-type {
        border-top: none;
        padding-top: 0;
      }

      .category-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
        flex-wrap: wrap;
      }

      .category-name {
        margin: 0;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .preview {
        display: inline-block;
        padding: 0.1rem 0.4rem;
        border: 2px solid var(--hzt-ink);
      }

      .row-label {
        display: block;
        margin: 0.35rem 0 0.25rem;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
        font-weight: 700;
      }

      .palette {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        align-items: center;
      }

      .swatch {
        width: 28px;
        height: 28px;
        border: 2px solid var(--hzt-ink);
        padding: 0;
        cursor: pointer;
        background: var(--hzt-panel);
        position: relative;
      }

      .swatch[aria-pressed='true'] {
        box-shadow: 0 0 0 2px #000000, 0 0 0 4px #ffffff;
        z-index: 1;
      }

      .swatch--none {
        background:
          linear-gradient(135deg, transparent 45%, var(--hzt-error) 45%, var(--hzt-error) 55%, transparent 55%),
          var(--hzt-panel);
      }

      .swatch--theme {
        background: linear-gradient(
          135deg,
          var(--hzt-swatch-theme-mark) 50%,
          var(--hzt-swatch-theme-opendata) 50%
        );
      }

      .style-toggles {
        display: flex;
        gap: 1rem;
        margin-top: 0.5rem;
        flex-wrap: wrap;
      }

      .toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        cursor: pointer;
      }

      .toggle input {
        width: 18px;
        height: 18px;
        accent-color: var(--hzt-accent);
      }

      .field {
        margin-bottom: 0.75rem;
      }

      .field label {
        display: block;
        margin-bottom: 0.25rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        color: var(--hzt-muted);
        text-transform: uppercase;
        letter-spacing: var(--hzt-tracking-label);
      }

      .field select,
      .field input[type='number'] {
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        padding: 0.5rem 0.6rem;
        min-width: 220px;
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .font-preview {
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: var(--hzt-well);
        border: 2px solid var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
      }
    `
      ];
    }
    updateSettings(next) {
      this.settings = next;
      saveSettings(next);
      applySettings(next);
    }
    onThemeChange(theme) {
      this.updateSettings({ ...this.settings, theme });
    }
    onFontFamilyChange(event) {
      const fontFamily = event.target.value;
      this.updateSettings({ ...this.settings, fontFamily });
    }
    onFontSizeChange(event) {
      const raw = Number(event.target.value);
      if (!Number.isFinite(raw)) return;
      const fontSizePx = Math.min(28, Math.max(10, Math.round(raw)));
      this.updateSettings({ ...this.settings, fontSizePx });
    }
    onColorChange(category, color) {
      this.updateSettings({
        ...this.settings,
        highlights: {
          ...this.settings.highlights,
          [category]: { ...this.settings.highlights[category], color }
        }
      });
    }
    onStyleToggle(category, prop, value) {
      this.updateSettings({
        ...this.settings,
        highlights: {
          ...this.settings.highlights,
          [category]: { ...this.settings.highlights[category], [prop]: value }
        }
      });
    }
    onReset() {
      this.settings = resetSettings();
    }
    previewStyle(category) {
      const varBg = category === "known" ? "var(--hzt-mark-known)" : category === "unknown" ? "var(--hzt-mark)" : category === "opendata" ? "var(--hzt-opendata)" : "var(--hzt-verb)";
      const varOn = category === "known" ? "var(--hzt-on-mark-known)" : category === "unknown" ? "var(--hzt-on-mark)" : category === "opendata" ? "var(--hzt-on-opendata)" : "var(--hzt-on-verb)";
      const varShadow = category === "known" ? "var(--hzt-mark-known-shadow)" : category === "unknown" ? "var(--hzt-mark-shadow)" : category === "opendata" ? "var(--hzt-opendata-shadow)" : "var(--hzt-verb-shadow)";
      const varWeight = category === "known" ? "var(--hzt-known-weight)" : category === "unknown" ? "var(--hzt-unknown-weight)" : category === "opendata" ? "var(--hzt-opendata-weight)" : "var(--hzt-verb-weight)";
      const varStyle = category === "known" ? "var(--hzt-known-style)" : category === "unknown" ? "var(--hzt-unknown-style)" : category === "opendata" ? "var(--hzt-opendata-style)" : "var(--hzt-verb-style)";
      const varDecoration = category === "known" ? "var(--hzt-known-decoration)" : category === "unknown" ? "var(--hzt-unknown-decoration)" : category === "opendata" ? "var(--hzt-opendata-decoration)" : "var(--hzt-verb-decoration)";
      return `background:${varBg};color:${varOn};font-weight:${varWeight};font-style:${varStyle};text-decoration:${varDecoration};box-shadow:${varShadow};`;
    }
    renderCategory(meta) {
      const h3 = this.settings.highlights[meta.key];
      return b2`
      <div class="category" data-category=${meta.key}>
        <div class="category-header">
          <div>
            <p class="category-name">${meta.label}</p>
            <span class="section-desc">${meta.description}</span>
          </div>
          <span class="preview" style=${this.previewStyle(meta.key)}>Adibidea</span>
        </div>

        <span class="row-label">Color</span>
        <div class="palette" role="group" aria-label=${`Color de ${meta.label}`}>
          <button
            class="swatch swatch--theme"
            aria-label="Por defecto del tema"
            aria-pressed=${h3.color === "theme"}
            title="Por defecto del tema"
            @click=${() => this.onColorChange(meta.key, "theme")}
          ></button>
          <button
            class="swatch swatch--none"
            aria-label="Sin color"
            aria-pressed=${h3.color === "none"}
            title="Sin color"
            @click=${() => this.onColorChange(meta.key, "none")}
          ></button>
          ${PALETTE_COLORS.map(
        (c4) => b2`
              <button
                class="swatch"
                style=${`background:${c4.value}`}
                aria-label=${c4.label}
                aria-pressed=${h3.color.toLowerCase() === c4.value.toLowerCase()}
                title=${c4.label}
                @click=${() => this.onColorChange(meta.key, c4.value)}
              ></button>
            `
      )}
        </div>

        <div class="style-toggles">
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h3.bold}
              @change=${(e5) => this.onStyleToggle(meta.key, "bold", e5.target.checked)}
            />
            Negrita
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h3.italic}
              @change=${(e5) => this.onStyleToggle(meta.key, "italic", e5.target.checked)}
            />
            Cursiva
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h3.underline}
              @change=${(e5) => this.onStyleToggle(meta.key, "underline", e5.target.checked)}
            />
            Subrayado
          </label>
        </div>
      </div>
    `;
    }
    render() {
      return b2`
      <div>
        <h1>Opciones</h1>

        <section class="hzt-card section" aria-labelledby="theme-heading">
          <h2 id="theme-heading">Tema</h2>
          <p class="section-desc">Elige la apariencia de la aplicación.</p>
          <div class="theme-options" role="group" aria-label="Tema">
            ${THEMES.map(
        (t3) => b2`
                <button
                  class="theme-option"
                  aria-pressed=${this.settings.theme === t3.value}
                  @click=${() => this.onThemeChange(t3.value)}
                >
                  ${t3.label}
                </button>
              `
      )}
          </div>
        </section>

        <section class="hzt-card section" aria-labelledby="highlight-heading">
          <h2 id="highlight-heading">Resaltado de palabras</h2>
          <p class="section-desc">Personaliza el color y estilo de cada tipo de palabra.</p>
          ${CATEGORIES.map((c4) => this.renderCategory(c4))}
        </section>

        <section class="hzt-card section" aria-labelledby="font-heading">
          <h2 id="font-heading">Fuente</h2>
          <p class="section-desc">Cambia la fuente y el tamaño base (en píxeles).</p>
          <div class="field">
            <label for="font-family">Familia de fuente</label>
            <select id="font-family" @change=${this.onFontFamilyChange}>
              ${FONT_OPTIONS.map(
        (f3) => b2`<option value=${f3.value} ?selected=${this.settings.fontFamily === f3.value}>${f3.label}</option>`
      )}
            </select>
          </div>
          <div class="field">
            <label for="font-size">Tamaño base (px)</label>
            <input
              id="font-size"
              type="number"
              min="10"
              max="28"
              .value=${String(this.settings.fontSizePx)}
              @input=${this.onFontSizeChange}
            />
          </div>
          <p class="font-preview">Etxe handi batean bizi da familia. 123 Ñ ñ.</p>
        </section>

        <div class="actions">
          <button class="hzt-button" @click=${this.onReset}>Restablecer valores por defecto</button>
        </div>
      </div>
    `;
    }
  };
  __decorateClass([
    r5()
  ], PageOptions.prototype, "settings", 2);

  // src/components/pageOptions/index.ts
  register("page-options", PageOptions);

  // src/components/pageHiztegiApp/index.ts
  register("page-hiztegi-app", PageHiztegiApp);
})();
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.1 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
