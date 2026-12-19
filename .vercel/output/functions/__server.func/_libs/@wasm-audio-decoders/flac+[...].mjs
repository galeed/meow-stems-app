import { t as WASMAudioDecoderCommon } from "./common+[...].mjs";
// node_modules/codec-parser/src/constants.js
var symbol = Symbol;
var mappingJoin = ", ";
var channelMappings = (() => {
	const left = "left";
	const center = "center";
	const right = "right";
	return [
		"",
		"front ",
		"side ",
		"rear "
	].map((x) => [
		[left, right],
		[
			left,
			right,
			center
		],
		[
			left,
			center,
			right
		],
		[
			center,
			left,
			right
		],
		[center]
	].flatMap((y) => y.map((z) => x + z).join(mappingJoin)));
})();
var monophonic = "monophonic (mono)";
var stereo = "stereo";
var surround = "surround";
var getChannelMapping = (channelCount, ...mappings) => `${[
	monophonic,
	stereo,
	`linear ${surround}`,
	"quadraphonic",
	`5.0 ${surround}`,
	`5.1 ${surround}`,
	`6.1 ${surround}`,
	`7.1 ${surround}`
][channelCount - 1]} (${mappings.join(mappingJoin)})`;
var vorbisOpusChannelMapping = [
	monophonic,
	getChannelMapping(2, channelMappings[0][0]),
	getChannelMapping(3, channelMappings[0][2]),
	getChannelMapping(4, channelMappings[1][0], channelMappings[3][0]),
	getChannelMapping(5, channelMappings[1][2], channelMappings[3][0]),
	getChannelMapping(6, channelMappings[1][2], channelMappings[3][0], "LFE"),
	getChannelMapping(7, channelMappings[1][2], channelMappings[2][0], channelMappings[3][4], "LFE"),
	getChannelMapping(8, channelMappings[1][2], channelMappings[2][0], channelMappings[3][0], "LFE")
];
var rate192000 = 192e3;
var rate176400 = 176400;
var rate96000 = 96e3;
var rate88200 = 88200;
var rate64000 = 64e3;
var rate48000 = 48e3;
var rate44100 = 44100;
var rate32000 = 32e3;
var rate24000 = 24e3;
var rate22050 = 22050;
var rate16000 = 16e3;
var rate12000 = 12e3;
var rate11025 = 11025;
var rate8000 = 8e3;
var rate7350 = 7350;
var absoluteGranulePosition = "absoluteGranulePosition";
var bandwidth = "bandwidth";
var bitDepth = "bitDepth";
var bitrate = "bitrate";
var bitrateMaximum = "bitrateMaximum";
var bitrateMinimum = "bitrateMinimum";
var bitrateNominal = "bitrateNominal";
var buffer = "buffer";
var bufferFullness = "bufferFullness";
var codec = "codec";
var codecFrames$1 = "codecFrames";
var coupledStreamCount = "coupledStreamCount";
var crc16 = "crc16";
var crc32 = "crc32";
var data$1 = "data";
var description = "description";
var duration = "duration";
var emphasis = "emphasis";
var hasOpusPadding = "hasOpusPadding";
var header = "header";
var isContinuedPacket = "isContinuedPacket";
var isCopyrighted = "isCopyrighted";
var isFirstPage = "isFirstPage";
var isHome = "isHome";
var isLastPage$1 = "isLastPage";
var isOriginal = "isOriginal";
var isPrivate = "isPrivate";
var isVbr = "isVbr";
var layer = "layer";
var length = "length";
var mode = "mode";
var modeExtension = "modeExtension";
var mpeg = "mpeg";
var mpegVersion = "mpegVersion";
var numberAACFrames = "numberAACFrames";
var outputGain = "outputGain";
var preSkip = "preSkip";
var profile = "profile";
var profileBits = symbol();
var protection = "protection";
var rawData = "rawData";
var segments = "segments";
var subarray = "subarray";
var version = "version";
var vorbis = "vorbis";
var vorbisComments = "vorbisComments";
var vorbisSetup = "vorbisSetup";
var blockingStrategy = "blockingStrategy";
var blockingStrategyBits = symbol();
var blockSize = "blockSize";
var blocksize0 = "blocksize0";
var blocksize1 = "blocksize1";
var blockSizeBits = symbol();
var channelMappingFamily = "channelMappingFamily";
var channelMappingTable = "channelMappingTable";
var channelMode = "channelMode";
var channelModeBits = symbol();
var channels = "channels";
var copyrightId = "copyrightId";
var copyrightIdStart = "copyrightIdStart";
var frame = "frame";
var frameCount = "frameCount";
var frameLength = "frameLength";
var Number$1 = "Number";
var frameNumber = frame + Number$1;
var framePadding = "framePadding";
var frameSize = "frameSize";
var Rate = "Rate";
var inputSampleRate = "inputSampleRate";
var pageChecksum = "pageChecksum";
var pageSegmentBytes = symbol();
var pageSegmentTable = "pageSegmentTable";
var pageSequenceNumber = "pageSequenceNumber";
var sample = "sample";
var sampleNumber = sample + Number$1;
var sampleRate = sample + Rate;
var sampleRateBits = symbol();
var samples = "samples";
var streamCount = "streamCount";
var streamInfo = "streamInfo";
var streamSerialNumber = "streamSerialNumber";
var streamStructureVersion = "streamStructureVersion";
var totalBytesOut = "totalBytesOut";
var totalDuration = "totalDuration";
var totalSamples$1 = "totalSamples";
var readRawData = symbol();
var incrementRawData = symbol();
var mapCodecFrameStats = symbol();
var mapFrameStats = symbol();
var logWarning = symbol();
var logError$1 = symbol();
var syncFrame = symbol();
var fixedLengthFrameSync = symbol();
var getHeader = symbol();
var setHeader = symbol();
var getFrame = symbol();
var parseFrame = symbol();
var parseOggPage = symbol();
var checkCodecUpdate = symbol();
var reset = symbol();
var enable = symbol();
var getHeaderFromUint8Array = symbol();
var checkFrameFooterCrc16 = symbol();
var uint8Array = Uint8Array;
var dataView = DataView;
var reserved = "reserved";
var free = "free";
var none = "none";
var sixteenBitCRC = "16bit CRC";
// node_modules/codec-parser/src/utilities.js
var getCrcTable = (crcTable, crcInitialValueFunction, crcFunction) => {
	for (let byte = 0; byte < crcTable[length]; byte++) {
		let crc = crcInitialValueFunction(byte);
		for (let bit = 8; bit > 0; bit--) crc = crcFunction(crc);
		crcTable[byte] = crc;
	}
	return crcTable;
};
var crc8Table = getCrcTable(new uint8Array(256), (b) => b, (crc) => crc & 128 ? 7 ^ crc << 1 : crc << 1);
var flacCrc16Table = [getCrcTable(/* @__PURE__ */ new Uint16Array(256), (b) => b << 8, (crc) => crc << 1 ^ (crc & 32768 ? 32773 : 0))];
var crc32Table = [getCrcTable(/* @__PURE__ */ new Uint32Array(256), (b) => b, (crc) => crc >>> 1 ^ (crc & 1) * 0xedb88320)];
for (let i = 0; i < 15; i++) {
	flacCrc16Table.push(/* @__PURE__ */ new Uint16Array(256));
	crc32Table.push(/* @__PURE__ */ new Uint32Array(256));
	for (let j = 0; j <= 255; j++) {
		flacCrc16Table[i + 1][j] = flacCrc16Table[0][flacCrc16Table[i][j] >>> 8] ^ flacCrc16Table[i][j] << 8;
		crc32Table[i + 1][j] = crc32Table[i][j] >>> 8 ^ crc32Table[0][crc32Table[i][j] & 255];
	}
}
var crc8 = (data) => {
	let crc = 0;
	const dataLength = data[length];
	for (let i = 0; i !== dataLength; i++) crc = crc8Table[crc ^ data[i]];
	return crc;
};
var flacCrc16 = (data) => {
	const dataLength = data[length];
	const crcChunkSize = dataLength - 16;
	let crc = 0;
	let i = 0;
	while (i <= crcChunkSize) {
		crc ^= data[i++] << 8 | data[i++];
		crc = flacCrc16Table[15][crc >> 8] ^ flacCrc16Table[14][crc & 255] ^ flacCrc16Table[13][data[i++]] ^ flacCrc16Table[12][data[i++]] ^ flacCrc16Table[11][data[i++]] ^ flacCrc16Table[10][data[i++]] ^ flacCrc16Table[9][data[i++]] ^ flacCrc16Table[8][data[i++]] ^ flacCrc16Table[7][data[i++]] ^ flacCrc16Table[6][data[i++]] ^ flacCrc16Table[5][data[i++]] ^ flacCrc16Table[4][data[i++]] ^ flacCrc16Table[3][data[i++]] ^ flacCrc16Table[2][data[i++]] ^ flacCrc16Table[1][data[i++]] ^ flacCrc16Table[0][data[i++]];
	}
	while (i !== dataLength) crc = (crc & 255) << 8 ^ flacCrc16Table[0][crc >> 8 ^ data[i++]];
	return crc;
};
var crc32Function = (data) => {
	const dataLength = data[length];
	const crcChunkSize = dataLength - 16;
	let crc = 0;
	let i = 0;
	while (i <= crcChunkSize) crc = crc32Table[15][(data[i++] ^ crc) & 255] ^ crc32Table[14][(data[i++] ^ crc >>> 8) & 255] ^ crc32Table[13][(data[i++] ^ crc >>> 16) & 255] ^ crc32Table[12][data[i++] ^ crc >>> 24] ^ crc32Table[11][data[i++]] ^ crc32Table[10][data[i++]] ^ crc32Table[9][data[i++]] ^ crc32Table[8][data[i++]] ^ crc32Table[7][data[i++]] ^ crc32Table[6][data[i++]] ^ crc32Table[5][data[i++]] ^ crc32Table[4][data[i++]] ^ crc32Table[3][data[i++]] ^ crc32Table[2][data[i++]] ^ crc32Table[1][data[i++]] ^ crc32Table[0][data[i++]];
	while (i !== dataLength) crc = crc32Table[0][(crc ^ data[i++]) & 255] ^ crc >>> 8;
	return crc ^ -1;
};
var concatBuffers = (...buffers) => {
	const buffer = new uint8Array(buffers.reduce((acc, buf) => acc + buf[length], 0));
	buffers.reduce((offset, buf) => {
		buffer.set(buf, offset);
		return offset + buf[length];
	}, 0);
	return buffer;
};
var bytesToString = (bytes) => String.fromCharCode(...bytes);
var reverseTable = [
	0,
	8,
	4,
	12,
	2,
	10,
	6,
	14,
	1,
	9,
	5,
	13,
	3,
	11,
	7,
	15
];
var reverse = (val) => reverseTable[val & 15] << 4 | reverseTable[val >> 4];
var BitReader = class {
	constructor(data) {
		this._data = data;
		this._pos = data[length] * 8;
	}
	set position(position) {
		this._pos = position;
	}
	get position() {
		return this._pos;
	}
	read(bits) {
		const byte = Math.floor(this._pos / 8);
		const bit = this._pos % 8;
		this._pos -= bits;
		return (reverse(this._data[byte - 1]) << 8) + reverse(this._data[byte]) >> 7 - bit & 255;
	}
};
/**
* @todo Old versions of Safari do not support BigInt
*/
var readInt64le = (view, offset) => {
	try {
		return view.getBigInt64(offset, true);
	} catch {
		const sign = view.getUint8(offset + 7) & 128 ? -1 : 1;
		let firstPart = view.getUint32(offset, true);
		let secondPart = view.getUint32(offset + 4, true);
		if (sign === -1) {
			firstPart = ~firstPart + 1;
			secondPart = ~secondPart + 1;
		}
		if (secondPart > 0xfffff) console.warn("This platform does not support BigInt");
		return sign * (firstPart + secondPart * 2 ** 32);
	}
};
// node_modules/codec-parser/src/codecs/HeaderCache.js
var HeaderCache = class {
	constructor(onCodecHeader, onCodecUpdate) {
		this._onCodecHeader = onCodecHeader;
		this._onCodecUpdate = onCodecUpdate;
		this[reset]();
	}
	[enable]() {
		this._isEnabled = true;
	}
	[reset]() {
		this._headerCache = /* @__PURE__ */ new Map();
		this._codecUpdateData = /* @__PURE__ */ new WeakMap();
		this._codecHeaderSent = false;
		this._codecShouldUpdate = false;
		this._bitrate = null;
		this._isEnabled = false;
	}
	[checkCodecUpdate](bitrate, totalDuration) {
		if (this._onCodecUpdate) {
			if (this._bitrate !== bitrate) {
				this._bitrate = bitrate;
				this._codecShouldUpdate = true;
			}
			const codecData = this._codecUpdateData.get(this._headerCache.get(this._currentHeader));
			if (this._codecShouldUpdate && codecData) this._onCodecUpdate({
				bitrate,
				...codecData
			}, totalDuration);
			this._codecShouldUpdate = false;
		}
	}
	[getHeader](key) {
		const header = this._headerCache.get(key);
		if (header) this._updateCurrentHeader(key);
		return header;
	}
	[setHeader](key, header, codecUpdateFields) {
		if (this._isEnabled) {
			if (!this._codecHeaderSent) {
				this._onCodecHeader({ ...header });
				this._codecHeaderSent = true;
			}
			this._updateCurrentHeader(key);
			this._headerCache.set(key, header);
			this._codecUpdateData.set(header, codecUpdateFields);
		}
	}
	_updateCurrentHeader(key) {
		if (this._onCodecUpdate && key !== this._currentHeader) {
			this._codecShouldUpdate = true;
			this._currentHeader = key;
		}
	}
};
// node_modules/codec-parser/src/globals.js
var headerStore = /* @__PURE__ */ new WeakMap();
var frameStore = /* @__PURE__ */ new WeakMap();
// node_modules/codec-parser/src/codecs/Parser.js
/**
* @abstract
* @description Abstract class containing methods for parsing codec frames
*/
var Parser = class {
	constructor(codecParser, headerCache) {
		this._codecParser = codecParser;
		this._headerCache = headerCache;
	}
	*[syncFrame]() {
		let frameData;
		do {
			frameData = yield* this.Frame[getFrame](this._codecParser, this._headerCache, 0);
			if (frameData) return frameData;
			this._codecParser[incrementRawData](1);
		} while (true);
	}
	/**
	* @description Searches for Frames within bytes containing a sequence of known codec frames.
	* @param {boolean} ignoreNextFrame Set to true to return frames even if the next frame may not exist at the expected location
	* @returns {Frame}
	*/
	*[fixedLengthFrameSync](ignoreNextFrame) {
		let frameData = yield* this[syncFrame]();
		const frameLength = frameStore.get(frameData)[length];
		if (ignoreNextFrame || this._codecParser._flushing || (yield* this.Header[getHeader](this._codecParser, this._headerCache, frameLength))) {
			this._headerCache[enable]();
			this._codecParser[incrementRawData](frameLength);
			this._codecParser[mapFrameStats](frameData);
			return frameData;
		}
		this._codecParser[logWarning](`Missing ${frame} at ${frameLength} bytes from current position.`, `Dropping current ${frame} and trying again.`);
		this._headerCache[reset]();
		this._codecParser[incrementRawData](1);
	}
};
// node_modules/codec-parser/src/containers/Frame.js
/**
* @abstract
*/
var Frame = class {
	constructor(headerValue, dataValue) {
		frameStore.set(this, { [header]: headerValue });
		this[data$1] = dataValue;
	}
};
// node_modules/codec-parser/src/codecs/CodecFrame.js
var CodecFrame = class extends Frame {
	static *[getFrame](Header, Frame, codecParser, headerCache, readOffset) {
		const headerValue = yield* Header[getHeader](codecParser, headerCache, readOffset);
		if (headerValue) {
			const frameLengthValue = headerStore.get(headerValue)[frameLength];
			const samplesValue = headerStore.get(headerValue)[samples];
			return new Frame(headerValue, (yield* codecParser[readRawData](frameLengthValue, readOffset))[subarray](0, frameLengthValue), samplesValue);
		} else return null;
	}
	constructor(headerValue, dataValue, samplesValue) {
		super(headerValue, dataValue);
		this[header] = headerValue;
		this[samples] = samplesValue;
		this[duration] = samplesValue / headerValue[sampleRate] * 1e3;
		this[frameNumber] = null;
		this[totalBytesOut] = null;
		this[totalSamples$1] = null;
		this[totalDuration] = null;
		frameStore.get(this)[length] = dataValue[length];
	}
};
// node_modules/codec-parser/src/metadata/ID3v2.js
var unsynchronizationFlag = "unsynchronizationFlag";
var extendedHeaderFlag = "extendedHeaderFlag";
var experimentalFlag = "experimentalFlag";
var footerPresent = "footerPresent";
var ID3v2 = class ID3v2 {
	static *getID3v2Header(codecParser, headerCache, readOffset) {
		const headerLength = 10;
		const header = {};
		let data = yield* codecParser[readRawData](3, readOffset);
		if (data[0] !== 73 || data[1] !== 68 || data[2] !== 51) return null;
		data = yield* codecParser[readRawData](headerLength, readOffset);
		header[version] = `id3v2.${data[3]}.${data[4]}`;
		if (data[5] & 15) return null;
		header[unsynchronizationFlag] = !!(data[5] & 128);
		header[extendedHeaderFlag] = !!(data[5] & 64);
		header[experimentalFlag] = !!(data[5] & 32);
		header[footerPresent] = !!(data[5] & 16);
		if (data[6] & 128 || data[7] & 128 || data[8] & 128 || data[9] & 128) return null;
		header[length] = headerLength + (data[6] << 21 | data[7] << 14 | data[8] << 7 | data[9]);
		return new ID3v2(header);
	}
	constructor(header) {
		this[version] = header[version];
		this[unsynchronizationFlag] = header[unsynchronizationFlag];
		this[extendedHeaderFlag] = header[extendedHeaderFlag];
		this[experimentalFlag] = header[experimentalFlag];
		this[footerPresent] = header[footerPresent];
		this[length] = header[length];
	}
};
// node_modules/codec-parser/src/codecs/CodecHeader.js
var CodecHeader = class {
	/**
	* @private
	*/
	constructor(header) {
		headerStore.set(this, header);
		this[bitDepth] = header[bitDepth];
		this[bitrate] = null;
		this[channels] = header[channels];
		this[channelMode] = header[channelMode];
		this[sampleRate] = header[sampleRate];
	}
};
// node_modules/codec-parser/src/codecs/mpeg/MPEGHeader.js
var bitrateMatrix = {
	0: [
		free,
		free,
		free,
		free,
		free
	],
	16: [
		32,
		32,
		32,
		32,
		8
	],
	240: [
		"bad",
		"bad",
		"bad",
		"bad",
		"bad"
	]
};
var calcBitrate = (idx, interval, intervalOffset) => 8 * ((idx + intervalOffset) % interval + interval) * (1 << (idx + intervalOffset) / interval) - 8 * interval * (interval / 8 | 0);
for (let i = 2; i < 15; i++) bitrateMatrix[i << 4] = [
	i * 32,
	calcBitrate(i, 4, 0),
	calcBitrate(i, 4, -1),
	calcBitrate(i, 8, 4),
	calcBitrate(i, 8, 0)
];
var v1Layer1 = 0;
var v1Layer2 = 1;
var v1Layer3 = 2;
var v2Layer1 = 3;
var v2Layer23 = 4;
var bands = "bands ";
var to31 = " to 31";
var layer12ModeExtensions = {
	0: bands + 4 + to31,
	16: bands + 8 + to31,
	32: bands + 12 + to31,
	48: bands + 16 + to31
};
var bitrateIndex = "bitrateIndex";
var v2 = "v2";
var v1 = "v1";
var intensityStereo = "Intensity stereo ";
var msStereo = ", MS stereo ";
var on = "on";
var off = "off";
var layer3ModeExtensions = {
	0: intensityStereo + off + msStereo + off,
	16: intensityStereo + on + msStereo + off,
	32: intensityStereo + off + msStereo + on,
	48: intensityStereo + on + msStereo + on
};
var layersValues = {
	0: { [description]: reserved },
	2: {
		[description]: "Layer III",
		[framePadding]: 1,
		[modeExtension]: layer3ModeExtensions,
		[v1]: {
			[bitrateIndex]: v1Layer3,
			[samples]: 1152
		},
		[v2]: {
			[bitrateIndex]: v2Layer23,
			[samples]: 576
		}
	},
	4: {
		[description]: "Layer II",
		[framePadding]: 1,
		[modeExtension]: layer12ModeExtensions,
		[samples]: 1152,
		[v1]: { [bitrateIndex]: v1Layer2 },
		[v2]: { [bitrateIndex]: v2Layer23 }
	},
	6: {
		[description]: "Layer I",
		[framePadding]: 4,
		[modeExtension]: layer12ModeExtensions,
		[samples]: 384,
		[v1]: { [bitrateIndex]: v1Layer1 },
		[v2]: { [bitrateIndex]: v2Layer1 }
	}
};
var mpegVersionDescription = "MPEG Version ";
var isoIec = "ISO/IEC ";
var mpegVersions = {
	0: {
		[description]: `${mpegVersionDescription}2.5 (later extension of MPEG 2)`,
		[layer]: v2,
		[sampleRate]: {
			0: rate11025,
			4: rate12000,
			8: rate8000,
			12: reserved
		}
	},
	8: { [description]: reserved },
	16: {
		[description]: `${mpegVersionDescription}2 (${isoIec}13818-3)`,
		[layer]: v2,
		[sampleRate]: {
			0: rate22050,
			4: rate24000,
			8: rate16000,
			12: reserved
		}
	},
	24: {
		[description]: `${mpegVersionDescription}1 (${isoIec}11172-3)`,
		[layer]: v1,
		[sampleRate]: {
			0: rate44100,
			4: rate48000,
			8: rate32000,
			12: reserved
		}
	},
	length
};
var protectionValues$1 = {
	0: sixteenBitCRC,
	1: none
};
var emphasisValues = {
	0: none,
	1: "50/15 ms",
	2: reserved,
	3: "CCIT J.17"
};
var channelModes = {
	0: {
		[channels]: 2,
		[description]: stereo
	},
	64: {
		[channels]: 2,
		[description]: "joint " + stereo
	},
	128: {
		[channels]: 2,
		[description]: "dual channel"
	},
	192: {
		[channels]: 1,
		[description]: monophonic
	}
};
var MPEGHeader = class MPEGHeader extends CodecHeader {
	static *[getHeader](codecParser, headerCache, readOffset) {
		const header = {};
		const id3v2Header = yield* ID3v2.getID3v2Header(codecParser, headerCache, readOffset);
		if (id3v2Header) {
			yield* codecParser[readRawData](id3v2Header[length], readOffset);
			codecParser[incrementRawData](id3v2Header[length]);
		}
		const data = yield* codecParser[readRawData](4, readOffset);
		const key = bytesToString(data[subarray](0, 4));
		const cachedHeader = headerCache[getHeader](key);
		if (cachedHeader) return new MPEGHeader(cachedHeader);
		if (data[0] !== 255 || data[1] < 224) return null;
		const mpegVersionValues = mpegVersions[data[1] & 24];
		if (mpegVersionValues["description"] === "reserved") return null;
		const layerBits = data[1] & 6;
		if (layersValues[layerBits]["description"] === "reserved") return null;
		const layerValues = {
			...layersValues[layerBits],
			...layersValues[layerBits][mpegVersionValues[layer]]
		};
		header[mpegVersion] = mpegVersionValues[description];
		header[layer] = layerValues[description];
		header[samples] = layerValues[samples];
		header[protection] = protectionValues$1[data[1] & 1];
		header[length] = 4;
		header[bitrate] = bitrateMatrix[data[2] & 240][layerValues[bitrateIndex]];
		if (header["bitrate"] === "bad") return null;
		header[sampleRate] = mpegVersionValues[sampleRate][data[2] & 12];
		if (header["sampleRate"] === "reserved") return null;
		header[framePadding] = data[2] & 2 && layerValues["framePadding"];
		header[isPrivate] = !!(data[2] & 1);
		header[frameLength] = Math.floor(125 * header[bitrate] * header[samples] / header[sampleRate] + header[framePadding]);
		if (!header["frameLength"]) return null;
		const channelModeBits = data[3] & 192;
		header[channelMode] = channelModes[channelModeBits][description];
		header[channels] = channelModes[channelModeBits][channels];
		header[modeExtension] = layerValues[modeExtension][data[3] & 48];
		header[isCopyrighted] = !!(data[3] & 8);
		header[isOriginal] = !!(data[3] & 4);
		header[emphasis] = emphasisValues[data[3] & 3];
		if (header["emphasis"] === "reserved") return null;
		header[bitDepth] = 16;
		{
			const { length, frameLength, samples, ...codecUpdateFields } = header;
			headerCache[setHeader](key, header, codecUpdateFields);
		}
		return new MPEGHeader(header);
	}
	/**
	* @private
	* Call MPEGHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		super(header);
		this[bitrate] = header[bitrate];
		this[emphasis] = header[emphasis];
		this[framePadding] = header[framePadding];
		this[isCopyrighted] = header[isCopyrighted];
		this[isOriginal] = header[isOriginal];
		this[isPrivate] = header[isPrivate];
		this[layer] = header[layer];
		this[modeExtension] = header[modeExtension];
		this[mpegVersion] = header[mpegVersion];
		this[protection] = header[protection];
	}
};
// node_modules/codec-parser/src/codecs/mpeg/MPEGFrame.js
var MPEGFrame = class MPEGFrame extends CodecFrame {
	static *[getFrame](codecParser, headerCache, readOffset) {
		return yield* super[getFrame](MPEGHeader, MPEGFrame, codecParser, headerCache, readOffset);
	}
	constructor(header, frame, samples) {
		super(header, frame, samples);
	}
};
// node_modules/codec-parser/src/codecs/mpeg/MPEGParser.js
var MPEGParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this.Frame = MPEGFrame;
		this.Header = MPEGHeader;
		onCodec(this[codec]);
	}
	get [codec]() {
		return mpeg;
	}
	*[parseFrame]() {
		return yield* this[fixedLengthFrameSync]();
	}
};
// node_modules/codec-parser/src/codecs/aac/AACHeader.js
var mpegVersionValues = {
	0: "MPEG-4",
	8: "MPEG-2"
};
var layerValues = {
	0: "valid",
	2: "bad",
	4: "bad",
	6: "bad"
};
var protectionValues = {
	0: sixteenBitCRC,
	1: none
};
var profileValues = {
	0: "AAC Main",
	64: "AAC LC (Low Complexity)",
	128: "AAC SSR (Scalable Sample Rate)",
	192: "AAC LTP (Long Term Prediction)"
};
var sampleRates = {
	0: rate96000,
	4: rate88200,
	8: rate64000,
	12: rate48000,
	16: rate44100,
	20: rate32000,
	24: rate24000,
	28: rate22050,
	32: rate16000,
	36: rate12000,
	40: rate11025,
	44: rate8000,
	48: rate7350,
	52: reserved,
	56: reserved,
	60: "frequency is written explicitly"
};
var channelModeValues = {
	0: {
		[channels]: 0,
		[description]: "Defined in AOT Specific Config"
	},
	64: {
		[channels]: 1,
		[description]: monophonic
	},
	128: {
		[channels]: 2,
		[description]: getChannelMapping(2, channelMappings[0][0])
	},
	192: {
		[channels]: 3,
		[description]: getChannelMapping(3, channelMappings[1][3])
	},
	256: {
		[channels]: 4,
		[description]: getChannelMapping(4, channelMappings[1][3], channelMappings[3][4])
	},
	320: {
		[channels]: 5,
		[description]: getChannelMapping(5, channelMappings[1][3], channelMappings[3][0])
	},
	384: {
		[channels]: 6,
		[description]: getChannelMapping(6, channelMappings[1][3], channelMappings[3][0], "LFE")
	},
	448: {
		[channels]: 8,
		[description]: getChannelMapping(8, channelMappings[1][3], channelMappings[2][0], channelMappings[3][0], "LFE")
	}
};
var AACHeader = class AACHeader extends CodecHeader {
	static *[getHeader](codecParser, headerCache, readOffset) {
		const header = {};
		const data = yield* codecParser[readRawData](7, readOffset);
		const key = bytesToString([
			data[0],
			data[1],
			data[2],
			data[3] & 252 | data[6] & 3
		]);
		const cachedHeader = headerCache[getHeader](key);
		if (!cachedHeader) {
			if (data[0] !== 255 || data[1] < 240) return null;
			header[mpegVersion] = mpegVersionValues[data[1] & 8];
			header[layer] = layerValues[data[1] & 6];
			if (header["layer"] === "bad") return null;
			const protectionBit = data[1] & 1;
			header[protection] = protectionValues[protectionBit];
			header[length] = protectionBit ? 7 : 9;
			header[profileBits] = data[2] & 192;
			header[sampleRateBits] = data[2] & 60;
			const privateBit = data[2] & 2;
			header[profile] = profileValues[header[profileBits]];
			header[sampleRate] = sampleRates[header[sampleRateBits]];
			if (header["sampleRate"] === "reserved") return null;
			header[isPrivate] = !!privateBit;
			header[channelModeBits] = (data[2] << 8 | data[3]) & 448;
			header[channelMode] = channelModeValues[header[channelModeBits]][description];
			header[channels] = channelModeValues[header[channelModeBits]][channels];
			header[isOriginal] = !!(data[3] & 32);
			header[isHome] = !!(data[3] & 8);
			header[copyrightId] = !!(data[3] & 8);
			header[copyrightIdStart] = !!(data[3] & 4);
			header[bitDepth] = 16;
			header[samples] = 1024;
			header[numberAACFrames] = data[6] & 3;
			{
				const { length, channelModeBits, profileBits, sampleRateBits, frameLength, samples, numberAACFrames, ...codecUpdateFields } = header;
				headerCache[setHeader](key, header, codecUpdateFields);
			}
		} else Object.assign(header, cachedHeader);
		header[frameLength] = (data[3] << 11 | data[4] << 3 | data[5] >> 5) & 8191;
		if (!header["frameLength"]) return null;
		const bufferFullnessBits = (data[5] << 6 | data[6] >> 2) & 2047;
		header[bufferFullness] = bufferFullnessBits === 2047 ? "VBR" : bufferFullnessBits;
		return new AACHeader(header);
	}
	/**
	* @private
	* Call AACHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		super(header);
		this[copyrightId] = header[copyrightId];
		this[copyrightIdStart] = header[copyrightIdStart];
		this[bufferFullness] = header[bufferFullness];
		this[isHome] = header[isHome];
		this[isOriginal] = header[isOriginal];
		this[isPrivate] = header[isPrivate];
		this[layer] = header[layer];
		this[length] = header[length];
		this[mpegVersion] = header[mpegVersion];
		this[numberAACFrames] = header[numberAACFrames];
		this[profile] = header[profile];
		this[protection] = header[protection];
	}
	get audioSpecificConfig() {
		const header = headerStore.get(this);
		const audioSpecificConfig = header[profileBits] + 64 << 5 | header[sampleRateBits] << 5 | header[channelModeBits] >> 3;
		const bytes = new uint8Array(2);
		new dataView(bytes[buffer]).setUint16(0, audioSpecificConfig, false);
		return bytes;
	}
};
// node_modules/codec-parser/src/codecs/aac/AACFrame.js
var AACFrame = class AACFrame extends CodecFrame {
	static *[getFrame](codecParser, headerCache, readOffset) {
		return yield* super[getFrame](AACHeader, AACFrame, codecParser, headerCache, readOffset);
	}
	constructor(header, frame, samples) {
		super(header, frame, samples);
	}
};
// node_modules/codec-parser/src/codecs/aac/AACParser.js
var AACParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this.Frame = AACFrame;
		this.Header = AACHeader;
		onCodec(this[codec]);
	}
	get [codec]() {
		return "aac";
	}
	*[parseFrame]() {
		return yield* this[fixedLengthFrameSync]();
	}
};
// node_modules/codec-parser/src/codecs/flac/FLACFrame.js
var FLACFrame = class FLACFrame extends CodecFrame {
	static _getFrameFooterCrc16(data) {
		return (data[data[length] - 2] << 8) + data[data[length] - 1];
	}
	static [checkFrameFooterCrc16](data) {
		return FLACFrame._getFrameFooterCrc16(data) === flacCrc16(data[subarray](0, -2));
	}
	constructor(data, header, streamInfoValue) {
		header[streamInfo] = streamInfoValue;
		header[crc16] = FLACFrame._getFrameFooterCrc16(data);
		super(header, data, headerStore.get(header)[samples]);
	}
};
// node_modules/codec-parser/src/codecs/flac/FLACHeader.js
var getFromStreamInfo = "get from STREAMINFO metadata block";
var blockingStrategyValues = {
	0: "Fixed",
	1: "Variable"
};
var blockSizeValues = {
	0: reserved,
	16: 192
};
for (let i = 2; i < 16; i++) blockSizeValues[i << 4] = i < 6 ? 576 * 2 ** (i - 2) : 2 ** i;
var sampleRateValues = {
	0: getFromStreamInfo,
	1: rate88200,
	2: rate176400,
	3: rate192000,
	4: rate8000,
	5: rate16000,
	6: rate22050,
	7: rate24000,
	8: rate32000,
	9: rate44100,
	10: rate48000,
	11: rate96000,
	15: "bad"
};
var channelAssignments = {
	0: {
		[channels]: 1,
		[description]: monophonic
	},
	16: {
		[channels]: 2,
		[description]: getChannelMapping(2, channelMappings[0][0])
	},
	32: {
		[channels]: 3,
		[description]: getChannelMapping(3, channelMappings[0][1])
	},
	48: {
		[channels]: 4,
		[description]: getChannelMapping(4, channelMappings[1][0], channelMappings[3][0])
	},
	64: {
		[channels]: 5,
		[description]: getChannelMapping(5, channelMappings[1][1], channelMappings[3][0])
	},
	80: {
		[channels]: 6,
		[description]: getChannelMapping(6, channelMappings[1][1], "LFE", channelMappings[3][0])
	},
	96: {
		[channels]: 7,
		[description]: getChannelMapping(7, channelMappings[1][1], "LFE", channelMappings[3][4], channelMappings[2][0])
	},
	112: {
		[channels]: 8,
		[description]: getChannelMapping(8, channelMappings[1][1], "LFE", channelMappings[3][0], channelMappings[2][0])
	},
	128: {
		[channels]: 2,
		[description]: `${stereo} (left, diff)`
	},
	144: {
		[channels]: 2,
		[description]: `${stereo} (diff, right)`
	},
	160: {
		[channels]: 2,
		[description]: `${stereo} (avg, diff)`
	},
	176: reserved,
	192: reserved,
	208: reserved,
	224: reserved,
	240: reserved
};
var bitDepthValues = {
	0: getFromStreamInfo,
	2: 8,
	4: 12,
	6: reserved,
	8: 16,
	10: 20,
	12: 24,
	14: reserved
};
var FLACHeader = class FLACHeader extends CodecHeader {
	static _decodeUTF8Int(data) {
		if (data[0] > 254) return null;
		if (data[0] < 128) return {
			value: data[0],
			length: 1
		};
		let length = 1;
		for (let zeroMask = 64; zeroMask & data[0]; zeroMask >>= 1) length++;
		let idx = length - 1, value = 0, shift = 0;
		for (; idx > 0; shift += 6, idx--) {
			if ((data[idx] & 192) !== 128) return null;
			value |= (data[idx] & 63) << shift;
		}
		value |= (data[idx] & 127 >> length) << shift;
		return {
			value,
			length
		};
	}
	static [getHeaderFromUint8Array](data, headerCache) {
		const codecParserStub = { [readRawData]: function* () {
			return data;
		} };
		return FLACHeader[getHeader](codecParserStub, headerCache, 0).next().value;
	}
	static *[getHeader](codecParser, headerCache, readOffset) {
		let data = yield* codecParser[readRawData](6, readOffset);
		if (data[0] !== 255 || !(data[1] === 248 || data[1] === 249)) return null;
		const header = {};
		const key = bytesToString(data[subarray](0, 4));
		const cachedHeader = headerCache[getHeader](key);
		if (!cachedHeader) {
			header[blockingStrategyBits] = data[1] & 1;
			header[blockingStrategy] = blockingStrategyValues[header[blockingStrategyBits]];
			header[blockSizeBits] = data[2] & 240;
			header[sampleRateBits] = data[2] & 15;
			header[blockSize] = blockSizeValues[header[blockSizeBits]];
			if (header["blockSize"] === "reserved") return null;
			header[sampleRate] = sampleRateValues[header[sampleRateBits]];
			if (header["sampleRate"] === "bad") return null;
			if (data[3] & 1) return null;
			const channelAssignment = channelAssignments[data[3] & 240];
			if (channelAssignment === "reserved") return null;
			header[channels] = channelAssignment[channels];
			header[channelMode] = channelAssignment[description];
			header[bitDepth] = bitDepthValues[data[3] & 14];
			if (header["bitDepth"] === "reserved") return null;
		} else Object.assign(header, cachedHeader);
		header[length] = 5;
		data = yield* codecParser[readRawData](header[length] + 8, readOffset);
		const decodedUtf8 = FLACHeader._decodeUTF8Int(data[subarray](4));
		if (!decodedUtf8) return null;
		if (header[blockingStrategyBits]) header[sampleNumber] = decodedUtf8.value;
		else header[frameNumber] = decodedUtf8.value;
		header[length] += decodedUtf8[length];
		if (header[blockSizeBits] === 96) {
			if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
			header[blockSize] = data[header[length] - 1] + 1;
			header[length] += 1;
		} else if (header[blockSizeBits] === 112) {
			if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
			header[blockSize] = (data[header[length] - 1] << 8) + data[header[length]] + 1;
			header[length] += 2;
		}
		header[samples] = header[blockSize];
		if (header[sampleRateBits] === 12) {
			if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
			header[sampleRate] = data[header[length] - 1] * 1e3;
			header[length] += 1;
		} else if (header[sampleRateBits] === 13) {
			if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
			header[sampleRate] = (data[header[length] - 1] << 8) + data[header[length]];
			header[length] += 2;
		} else if (header[sampleRateBits] === 14) {
			if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
			header[sampleRate] = ((data[header[length] - 1] << 8) + data[header[length]]) * 10;
			header[length] += 2;
		}
		if (data["length"] < header["length"]) data = yield* codecParser[readRawData](header[length], readOffset);
		header["crc"] = data[header[length] - 1];
		if (header["crc"] !== crc8(data["subarray"](0, header["length"] - 1))) return null;
		if (!cachedHeader) {
			const { blockingStrategyBits, frameNumber, sampleNumber, samples, sampleRateBits, blockSizeBits, crc, length, ...codecUpdateFields } = header;
			headerCache[setHeader](key, header, codecUpdateFields);
		}
		return new FLACHeader(header);
	}
	/**
	* @private
	* Call FLACHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		super(header);
		this[crc16] = null;
		this[blockingStrategy] = header[blockingStrategy];
		this[blockSize] = header[blockSize];
		this[frameNumber] = header[frameNumber];
		this[sampleNumber] = header[sampleNumber];
		this[streamInfo] = null;
	}
};
// node_modules/codec-parser/src/codecs/flac/FLACParser.js
var MIN_FLAC_FRAME_SIZE = 2;
var MAX_FLAC_FRAME_SIZE = 524288;
var FLACParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this.Frame = FLACFrame;
		this.Header = FLACHeader;
		onCodec(this[codec]);
	}
	get [codec]() {
		return "flac";
	}
	*_getNextFrameSyncOffset(offset) {
		const data = yield* this._codecParser[readRawData](2, 0);
		const dataLength = data[length] - 2;
		while (offset < dataLength) {
			if (data[offset] === 255) {
				const secondByte = data[offset + 1];
				if (secondByte === 248 || secondByte === 249) break;
				if (secondByte !== 255) offset++;
			}
			offset++;
		}
		return offset;
	}
	*[parseFrame]() {
		do {
			const header = yield* FLACHeader[getHeader](this._codecParser, this._headerCache, 0);
			if (header) {
				let nextHeaderOffset = headerStore.get(header)[length] + MIN_FLAC_FRAME_SIZE;
				while (nextHeaderOffset <= MAX_FLAC_FRAME_SIZE) {
					if (this._codecParser._flushing || (yield* FLACHeader[getHeader](this._codecParser, this._headerCache, nextHeaderOffset))) {
						let frameData = yield* this._codecParser[readRawData](nextHeaderOffset);
						if (!this._codecParser._flushing) frameData = frameData[subarray](0, nextHeaderOffset);
						if (FLACFrame[checkFrameFooterCrc16](frameData)) {
							const frame = new FLACFrame(frameData, header);
							this._headerCache[enable]();
							this._codecParser[incrementRawData](nextHeaderOffset);
							this._codecParser[mapFrameStats](frame);
							return frame;
						}
					}
					nextHeaderOffset = yield* this._getNextFrameSyncOffset(nextHeaderOffset + 1);
				}
				this._codecParser[logWarning](`Unable to sync FLAC frame after searching ${nextHeaderOffset} bytes.`);
				this._codecParser[incrementRawData](nextHeaderOffset);
			} else this._codecParser[incrementRawData](yield* this._getNextFrameSyncOffset(1));
		} while (true);
	}
	[parseOggPage](oggPage) {
		if (oggPage["pageSequenceNumber"] === 0) {
			this._headerCache[enable]();
			this._streamInfo = oggPage[data$1][subarray](13);
		} else if (oggPage["pageSequenceNumber"] === 1) {} else oggPage[codecFrames$1] = frameStore.get(oggPage)[segments].map((segment) => {
			const header = FLACHeader[getHeaderFromUint8Array](segment, this._headerCache);
			if (header) return new FLACFrame(segment, header, this._streamInfo);
			else this._codecParser[logWarning]("Failed to parse Ogg FLAC frame", "Skipping invalid FLAC frame");
		}).filter((frame) => !!frame);
		return oggPage;
	}
};
// node_modules/codec-parser/src/containers/ogg/OggPageHeader.js
var OggPageHeader = class OggPageHeader {
	static *[getHeader](codecParser, headerCache, readOffset) {
		const header = {};
		let data = yield* codecParser[readRawData](28, readOffset);
		if (data[0] !== 79 || data[1] !== 103 || data[2] !== 103 || data[3] !== 83) return null;
		header[streamStructureVersion] = data[4];
		if (data[5] & 248) return null;
		header[isLastPage$1] = !!(data[5] & 4);
		header[isFirstPage] = !!(data[5] & 2);
		header[isContinuedPacket] = !!(data[5] & 1);
		const view = new dataView(uint8Array.from(data[subarray](0, 28))[buffer]);
		header[absoluteGranulePosition] = readInt64le(view, 6);
		header[streamSerialNumber] = view.getInt32(14, true);
		header[pageSequenceNumber] = view.getInt32(18, true);
		header[pageChecksum] = view.getInt32(22, true);
		const pageSegmentTableLength = data[26];
		header[length] = pageSegmentTableLength + 27;
		data = yield* codecParser[readRawData](header[length], readOffset);
		header[frameLength] = 0;
		header[pageSegmentTable] = [];
		header[pageSegmentBytes] = uint8Array.from(data[subarray](27, header[length]));
		for (let i = 0, segmentLength = 0; i < pageSegmentTableLength; i++) {
			const segmentByte = header[pageSegmentBytes][i];
			header[frameLength] += segmentByte;
			segmentLength += segmentByte;
			if (segmentByte !== 255 || i === pageSegmentTableLength - 1) {
				header[pageSegmentTable].push(segmentLength);
				segmentLength = 0;
			}
		}
		return new OggPageHeader(header);
	}
	/**
	* @private
	* Call OggPageHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		headerStore.set(this, header);
		this[absoluteGranulePosition] = header[absoluteGranulePosition];
		this[isContinuedPacket] = header[isContinuedPacket];
		this[isFirstPage] = header[isFirstPage];
		this[isLastPage$1] = header[isLastPage$1];
		this[pageSegmentTable] = header[pageSegmentTable];
		this[pageSequenceNumber] = header[pageSequenceNumber];
		this[pageChecksum] = header[pageChecksum];
		this[streamSerialNumber] = header[streamSerialNumber];
	}
};
// node_modules/codec-parser/src/containers/ogg/OggPage.js
var OggPage = class OggPage extends Frame {
	static *[getFrame](codecParser, headerCache, readOffset) {
		const header = yield* OggPageHeader[getHeader](codecParser, headerCache, readOffset);
		if (header) {
			const frameLengthValue = headerStore.get(header)[frameLength];
			const headerLength = headerStore.get(header)[length];
			const totalLength = headerLength + frameLengthValue;
			const rawDataValue = (yield* codecParser[readRawData](totalLength, 0))[subarray](0, totalLength);
			const frame = rawDataValue[subarray](headerLength, totalLength);
			return new OggPage(header, frame, rawDataValue);
		} else return null;
	}
	constructor(header, frame, rawDataValue) {
		super(header, frame);
		frameStore.get(this)[length] = rawDataValue[length];
		this[codecFrames$1] = [];
		this[rawData] = rawDataValue;
		this[absoluteGranulePosition] = header[absoluteGranulePosition];
		this[crc32] = header[pageChecksum];
		this[duration] = 0;
		this[isContinuedPacket] = header[isContinuedPacket];
		this[isFirstPage] = header[isFirstPage];
		this[isLastPage$1] = header[isLastPage$1];
		this[pageSequenceNumber] = header[pageSequenceNumber];
		this[samples] = 0;
		this[streamSerialNumber] = header[streamSerialNumber];
	}
};
// node_modules/codec-parser/src/codecs/opus/OpusFrame.js
var OpusFrame = class extends CodecFrame {
	constructor(data, header, samples) {
		super(header, data, samples);
	}
};
// node_modules/codec-parser/src/codecs/opus/OpusHeader.js
var channelMappingFamilies = {
	0: vorbisOpusChannelMapping.slice(0, 2),
	1: vorbisOpusChannelMapping
};
var silkOnly = "SILK-only";
var celtOnly = "CELT-only";
var hybrid = "Hybrid";
var narrowBand = "narrowband";
var mediumBand = "medium-band";
var wideBand = "wideband";
var superWideBand = "super-wideband";
var fullBand = "fullband";
var configTable = {
	0: {
		[mode]: silkOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 10
	},
	8: {
		[mode]: silkOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 20
	},
	16: {
		[mode]: silkOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 40
	},
	24: {
		[mode]: silkOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 60
	},
	32: {
		[mode]: silkOnly,
		[bandwidth]: mediumBand,
		[frameSize]: 10
	},
	40: {
		[mode]: silkOnly,
		[bandwidth]: mediumBand,
		[frameSize]: 20
	},
	48: {
		[mode]: silkOnly,
		[bandwidth]: mediumBand,
		[frameSize]: 40
	},
	56: {
		[mode]: silkOnly,
		[bandwidth]: mediumBand,
		[frameSize]: 60
	},
	64: {
		[mode]: silkOnly,
		[bandwidth]: wideBand,
		[frameSize]: 10
	},
	72: {
		[mode]: silkOnly,
		[bandwidth]: wideBand,
		[frameSize]: 20
	},
	80: {
		[mode]: silkOnly,
		[bandwidth]: wideBand,
		[frameSize]: 40
	},
	88: {
		[mode]: silkOnly,
		[bandwidth]: wideBand,
		[frameSize]: 60
	},
	96: {
		[mode]: hybrid,
		[bandwidth]: superWideBand,
		[frameSize]: 10
	},
	104: {
		[mode]: hybrid,
		[bandwidth]: superWideBand,
		[frameSize]: 20
	},
	112: {
		[mode]: hybrid,
		[bandwidth]: fullBand,
		[frameSize]: 10
	},
	120: {
		[mode]: hybrid,
		[bandwidth]: fullBand,
		[frameSize]: 20
	},
	128: {
		[mode]: celtOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 2.5
	},
	136: {
		[mode]: celtOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 5
	},
	144: {
		[mode]: celtOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 10
	},
	152: {
		[mode]: celtOnly,
		[bandwidth]: narrowBand,
		[frameSize]: 20
	},
	160: {
		[mode]: celtOnly,
		[bandwidth]: wideBand,
		[frameSize]: 2.5
	},
	168: {
		[mode]: celtOnly,
		[bandwidth]: wideBand,
		[frameSize]: 5
	},
	176: {
		[mode]: celtOnly,
		[bandwidth]: wideBand,
		[frameSize]: 10
	},
	184: {
		[mode]: celtOnly,
		[bandwidth]: wideBand,
		[frameSize]: 20
	},
	192: {
		[mode]: celtOnly,
		[bandwidth]: superWideBand,
		[frameSize]: 2.5
	},
	200: {
		[mode]: celtOnly,
		[bandwidth]: superWideBand,
		[frameSize]: 5
	},
	208: {
		[mode]: celtOnly,
		[bandwidth]: superWideBand,
		[frameSize]: 10
	},
	216: {
		[mode]: celtOnly,
		[bandwidth]: superWideBand,
		[frameSize]: 20
	},
	224: {
		[mode]: celtOnly,
		[bandwidth]: fullBand,
		[frameSize]: 2.5
	},
	232: {
		[mode]: celtOnly,
		[bandwidth]: fullBand,
		[frameSize]: 5
	},
	240: {
		[mode]: celtOnly,
		[bandwidth]: fullBand,
		[frameSize]: 10
	},
	248: {
		[mode]: celtOnly,
		[bandwidth]: fullBand,
		[frameSize]: 20
	}
};
var OpusHeader = class OpusHeader extends CodecHeader {
	static [getHeaderFromUint8Array](dataValue, packetData, headerCache) {
		const header = {};
		header[channels] = dataValue[9];
		header[channelMappingFamily] = dataValue[18];
		header[length] = header["channelMappingFamily"] !== 0 ? 21 + header[channels] : 19;
		if (dataValue["length"] < header["length"]) throw new Error("Out of data while inside an Ogg Page");
		const packetMode = packetData[0] & 3;
		const packetLength = packetMode === 3 ? 2 : 1;
		const key = bytesToString(dataValue[subarray](0, header[length])) + bytesToString(packetData[subarray](0, packetLength));
		const cachedHeader = headerCache[getHeader](key);
		if (cachedHeader) return new OpusHeader(cachedHeader);
		if (key.substr(0, 8) !== "OpusHead") return null;
		if (dataValue[8] !== 1) return null;
		header[data$1] = uint8Array.from(dataValue[subarray](0, header[length]));
		const view = new dataView(header[data$1][buffer]);
		header[bitDepth] = 16;
		header[preSkip] = view.getUint16(10, true);
		header[inputSampleRate] = view.getUint32(12, true);
		header[sampleRate] = rate48000;
		header[outputGain] = view.getInt16(16, true);
		if (header["channelMappingFamily"] in channelMappingFamilies) {
			header[channelMode] = channelMappingFamilies[header[channelMappingFamily]][header[channels] - 1];
			if (!header["channelMode"]) return null;
		}
		if (header["channelMappingFamily"] !== 0) {
			header[streamCount] = dataValue[19];
			header[coupledStreamCount] = dataValue[20];
			header[channelMappingTable] = [...dataValue[subarray](21, header[channels] + 21)];
		}
		const packetConfig = configTable[248 & packetData[0]];
		header[mode] = packetConfig[mode];
		header[bandwidth] = packetConfig[bandwidth];
		header[frameSize] = packetConfig[frameSize];
		switch (packetMode) {
			case 0:
				header[frameCount] = 1;
				break;
			case 1:
			case 2:
				header[frameCount] = 2;
				break;
			case 3:
				header[isVbr] = !!(128 & packetData[1]);
				header[hasOpusPadding] = !!(64 & packetData[1]);
				header[frameCount] = 63 & packetData[1];
				break;
			default: return null;
		}
		{
			const { length, data: headerData, channelMappingFamily, ...codecUpdateFields } = header;
			headerCache[setHeader](key, header, codecUpdateFields);
		}
		return new OpusHeader(header);
	}
	/**
	* @private
	* Call OpusHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		super(header);
		this[data$1] = header[data$1];
		this[bandwidth] = header[bandwidth];
		this[channelMappingFamily] = header[channelMappingFamily];
		this[channelMappingTable] = header[channelMappingTable];
		this[coupledStreamCount] = header[coupledStreamCount];
		this[frameCount] = header[frameCount];
		this[frameSize] = header[frameSize];
		this[hasOpusPadding] = header[hasOpusPadding];
		this[inputSampleRate] = header[inputSampleRate];
		this[isVbr] = header[isVbr];
		this[mode] = header[mode];
		this[outputGain] = header[outputGain];
		this[preSkip] = header[preSkip];
		this[streamCount] = header[streamCount];
	}
};
// node_modules/codec-parser/src/codecs/opus/OpusParser.js
var OpusParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this.Frame = OpusFrame;
		this.Header = OpusHeader;
		onCodec(this[codec]);
		this._identificationHeader = null;
		this._preSkipRemaining = null;
	}
	get [codec]() {
		return "opus";
	}
	/**
	* @todo implement continued page support
	*/
	[parseOggPage](oggPage) {
		if (oggPage["pageSequenceNumber"] === 0) {
			this._headerCache[enable]();
			this._identificationHeader = oggPage[data$1];
		} else if (oggPage["pageSequenceNumber"] === 1) {} else oggPage[codecFrames$1] = frameStore.get(oggPage)[segments].map((segment) => {
			const header = OpusHeader[getHeaderFromUint8Array](this._identificationHeader, segment, this._headerCache);
			if (header) {
				if (this._preSkipRemaining === null) this._preSkipRemaining = header[preSkip];
				let samples = header[frameSize] * header[frameCount] / 1e3 * header[sampleRate];
				if (this._preSkipRemaining > 0) {
					this._preSkipRemaining -= samples;
					samples = this._preSkipRemaining < 0 ? -this._preSkipRemaining : 0;
				}
				return new OpusFrame(segment, header, samples);
			}
			this._codecParser[logError$1]("Failed to parse Ogg Opus Header", "Not a valid Ogg Opus file");
		});
		return oggPage;
	}
};
// node_modules/codec-parser/src/codecs/vorbis/VorbisFrame.js
var VorbisFrame = class extends CodecFrame {
	constructor(data, header, samples) {
		super(header, data, samples);
	}
};
// node_modules/codec-parser/src/codecs/vorbis/VorbisHeader.js
var blockSizes = {};
for (let i = 0; i < 8; i++) blockSizes[i + 6] = 2 ** (6 + i);
var VorbisHeader = class VorbisHeader extends CodecHeader {
	static [getHeaderFromUint8Array](dataValue, headerCache, vorbisCommentsData, vorbisSetupData) {
		if (dataValue["length"] < 30) throw new Error("Out of data while inside an Ogg Page");
		const key = bytesToString(dataValue[subarray](0, 30));
		const cachedHeader = headerCache[getHeader](key);
		if (cachedHeader) return new VorbisHeader(cachedHeader);
		const header = { [length]: 30 };
		if (key.substr(0, 7) !== "vorbis") return null;
		header[data$1] = uint8Array.from(dataValue[subarray](0, 30));
		const view = new dataView(header[data$1][buffer]);
		header[version] = view.getUint32(7, true);
		if (header["version"] !== 0) return null;
		header[channels] = dataValue[11];
		header[channelMode] = vorbisOpusChannelMapping[header["channels"] - 1] || "application defined";
		header[sampleRate] = view.getUint32(12, true);
		header[bitrateMaximum] = view.getInt32(16, true);
		header[bitrateNominal] = view.getInt32(20, true);
		header[bitrateMinimum] = view.getInt32(24, true);
		header[blocksize1] = blockSizes[(dataValue[28] & 240) >> 4];
		header[blocksize0] = blockSizes[dataValue[28] & 15];
		if (header["blocksize0"] > header["blocksize1"]) return null;
		if (dataValue[29] !== 1) return null;
		header[bitDepth] = 32;
		header[vorbisSetup] = vorbisSetupData;
		header[vorbisComments] = vorbisCommentsData;
		{
			const { length, data, version, vorbisSetup, vorbisComments, ...codecUpdateFields } = header;
			headerCache[setHeader](key, header, codecUpdateFields);
		}
		return new VorbisHeader(header);
	}
	/**
	* @private
	* Call VorbisHeader.getHeader(Array<Uint8>) to get instance
	*/
	constructor(header) {
		super(header);
		this[bitrateMaximum] = header[bitrateMaximum];
		this[bitrateMinimum] = header[bitrateMinimum];
		this[bitrateNominal] = header[bitrateNominal];
		this[blocksize0] = header[blocksize0];
		this[blocksize1] = header[blocksize1];
		this[data$1] = header[data$1];
		this[vorbisComments] = header[vorbisComments];
		this[vorbisSetup] = header[vorbisSetup];
	}
};
// node_modules/codec-parser/src/codecs/vorbis/VorbisParser.js
var VorbisParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this.Frame = VorbisFrame;
		onCodec(this[codec]);
		this._identificationHeader = null;
		this._setupComplete = false;
		this._prevBlockSize = null;
	}
	get [codec]() {
		return vorbis;
	}
	[parseOggPage](oggPage) {
		oggPage[codecFrames$1] = [];
		for (const oggPageSegment of frameStore.get(oggPage)[segments]) if (oggPageSegment[0] === 1) {
			this._headerCache[enable]();
			this._identificationHeader = oggPage[data$1];
			this._setupComplete = false;
		} else if (oggPageSegment[0] === 3) this._vorbisComments = oggPageSegment;
		else if (oggPageSegment[0] === 5) {
			this._vorbisSetup = oggPageSegment;
			this._mode = this._parseSetupHeader(oggPageSegment);
			this._setupComplete = true;
		} else if (this._setupComplete) {
			const header = VorbisHeader[getHeaderFromUint8Array](this._identificationHeader, this._headerCache, this._vorbisComments, this._vorbisSetup);
			if (header) oggPage[codecFrames$1].push(new VorbisFrame(oggPageSegment, header, this._getSamples(oggPageSegment, header)));
			else this._codecParser[logError]("Failed to parse Ogg Vorbis Header", "Not a valid Ogg Vorbis file");
		}
		return oggPage;
	}
	_getSamples(segment, header) {
		const currentBlockSize = this._mode.blockFlags[segment[0] >> 1 & this._mode.mask] ? header[blocksize1] : header[blocksize0];
		const samplesValue = this._prevBlockSize === null ? 0 : (this._prevBlockSize + currentBlockSize) / 4;
		this._prevBlockSize = currentBlockSize;
		return samplesValue;
	}
	_parseSetupHeader(setup) {
		const bitReader = new BitReader(setup);
		const mode = {
			count: 0,
			blockFlags: []
		};
		while ((bitReader.read(1) & 1) !== 1);
		let modeBits;
		while (mode.count < 64 && bitReader.position > 0) {
			reverse(bitReader.read(8));
			let currentByte = 0;
			while (bitReader.read(8) === 0 && currentByte++ < 3);
			if (currentByte === 4) {
				modeBits = bitReader.read(7);
				mode.blockFlags.unshift(modeBits & 1);
				bitReader.position += 6;
				mode.count++;
			} else {
				if (((reverse(modeBits) & 126) >> 1) + 1 !== mode.count) this._codecParser[logWarning]("vorbis derived mode count did not match actual mode count");
				break;
			}
		}
		mode.mask = (1 << Math.log2(mode.count)) - 1;
		return mode;
	}
};
// node_modules/codec-parser/src/containers/ogg/OggParser.js
var OggStream = class {
	constructor(codecParser, headerCache, onCodec) {
		this._codecParser = codecParser;
		this._headerCache = headerCache;
		this._onCodec = onCodec;
		this._continuedPacket = new uint8Array();
		this._codec = null;
		this._isSupported = null;
		this._previousAbsoluteGranulePosition = null;
	}
	get [codec]() {
		return this._codec || "";
	}
	_updateCodec(codec, Parser) {
		if (this._codec !== codec) {
			this._headerCache[reset]();
			this._parser = new Parser(this._codecParser, this._headerCache, this._onCodec);
			this._codec = codec;
		}
	}
	_checkCodecSupport({ data }) {
		const idString = bytesToString(data[subarray](0, 8));
		switch (idString) {
			case "fishead\0": return false;
			case "OpusHead":
				this._updateCodec("opus", OpusParser);
				return true;
			case /^\x7fFLAC/.test(idString) && idString:
				this._updateCodec("flac", FLACParser);
				return true;
			case /^\x01vorbis/.test(idString) && idString:
				this._updateCodec(vorbis, VorbisParser);
				return true;
			default: return false;
		}
	}
	_checkPageSequenceNumber(oggPage) {
		if (oggPage["pageSequenceNumber"] !== this._pageSequenceNumber + 1 && this._pageSequenceNumber > 1 && oggPage["pageSequenceNumber"] > 1) this._codecParser[logWarning]("Unexpected gap in Ogg Page Sequence Number.", `Expected: ${this._pageSequenceNumber + 1}, Got: ${oggPage[pageSequenceNumber]}`);
		this._pageSequenceNumber = oggPage[pageSequenceNumber];
	}
	_parsePage(oggPage) {
		if (this._isSupported === null) {
			this._pageSequenceNumber = oggPage[pageSequenceNumber];
			this._isSupported = this._checkCodecSupport(oggPage);
		}
		this._checkPageSequenceNumber(oggPage);
		const oggPageStore = frameStore.get(oggPage);
		const headerData = headerStore.get(oggPageStore[header]);
		let offset = 0;
		oggPageStore[segments] = headerData[pageSegmentTable].map((segmentLength) => oggPage[data$1][subarray](offset, offset += segmentLength));
		if (this._continuedPacket["length"]) {
			oggPageStore[segments][0] = concatBuffers(this._continuedPacket, oggPageStore[segments][0]);
			this._continuedPacket = new uint8Array();
		}
		if (headerData[pageSegmentBytes][headerData[pageSegmentBytes]["length"] - 1] === 255) this._continuedPacket = concatBuffers(this._continuedPacket, oggPageStore[segments].pop());
		if (this._previousAbsoluteGranulePosition !== null) oggPage[samples] = Number(oggPage[absoluteGranulePosition] - this._previousAbsoluteGranulePosition);
		this._previousAbsoluteGranulePosition = oggPage[absoluteGranulePosition];
		if (this._isSupported) {
			const frame = this._parser[parseOggPage](oggPage);
			this._codecParser[mapFrameStats](frame);
			return frame;
		} else return oggPage;
	}
};
var OggParser = class extends Parser {
	constructor(codecParser, headerCache, onCodec) {
		super(codecParser, headerCache);
		this._onCodec = onCodec;
		this.Frame = OggPage;
		this.Header = OggPageHeader;
		this._streams = /* @__PURE__ */ new Map();
		this._currentSerialNumber = null;
	}
	get [codec]() {
		const oggStream = this._streams.get(this._currentSerialNumber);
		return oggStream ? oggStream.codec : "";
	}
	*[parseFrame]() {
		const oggPage = yield* this[fixedLengthFrameSync](true);
		this._currentSerialNumber = oggPage[streamSerialNumber];
		let oggStream = this._streams.get(this._currentSerialNumber);
		if (!oggStream) {
			oggStream = new OggStream(this._codecParser, this._headerCache, this._onCodec);
			this._streams.set(this._currentSerialNumber, oggStream);
		}
		if (oggPage["isLastPage"]) this._streams.delete(this._currentSerialNumber);
		return oggStream._parsePage(oggPage);
	}
};
// node_modules/codec-parser/src/CodecParser.js
var noOp = () => {};
var CodecParser = class {
	constructor(mimeType, { onCodec, onCodecHeader, onCodecUpdate, enableLogging = false, enableFrameCRC32 = true } = {}) {
		this._inputMimeType = mimeType;
		this._onCodec = onCodec || noOp;
		this._onCodecHeader = onCodecHeader || noOp;
		this._onCodecUpdate = onCodecUpdate;
		this._enableLogging = enableLogging;
		this._crc32 = enableFrameCRC32 ? crc32Function : noOp;
		this[reset]();
	}
	/**
	* @public
	* @returns The detected codec
	*/
	get [codec]() {
		return this._parser ? this._parser[codec] : "";
	}
	[reset]() {
		this._headerCache = new HeaderCache(this._onCodecHeader, this._onCodecUpdate);
		this._generator = this._getGenerator();
		this._generator.next();
	}
	/**
	* @public
	* @description Generator function that yields any buffered CodecFrames and resets the CodecParser
	* @returns {Iterable<CodecFrame|OggPage>} Iterator that operates over the codec data.
	* @yields {CodecFrame|OggPage} Parsed codec or ogg page data
	*/
	*flush() {
		this._flushing = true;
		for (let i = this._generator.next(); i.value; i = this._generator.next()) yield i.value;
		this._flushing = false;
		this[reset]();
	}
	/**
	* @public
	* @description Generator function takes in a Uint8Array of data and returns a CodecFrame from the data for each iteration
	* @param {Uint8Array} chunk Next chunk of codec data to read
	* @returns {Iterable<CodecFrame|OggPage>} Iterator that operates over the codec data.
	* @yields {CodecFrame|OggPage} Parsed codec or ogg page data
	*/
	*parseChunk(chunk) {
		for (let i = this._generator.next(chunk); i.value; i = this._generator.next()) yield i.value;
	}
	/**
	* @public
	* @description Parses an entire file and returns all of the contained frames.
	* @param {Uint8Array} fileData Coded data to read
	* @returns {Array<CodecFrame|OggPage>} CodecFrames
	*/
	parseAll(fileData) {
		return [...this.parseChunk(fileData), ...this.flush()];
	}
	/**
	* @private
	*/
	*_getGenerator() {
		if (this._inputMimeType.match(/aac/)) this._parser = new AACParser(this, this._headerCache, this._onCodec);
		else if (this._inputMimeType.match(/mpeg/)) this._parser = new MPEGParser(this, this._headerCache, this._onCodec);
		else if (this._inputMimeType.match(/flac/)) this._parser = new FLACParser(this, this._headerCache, this._onCodec);
		else if (this._inputMimeType.match(/ogg/)) this._parser = new OggParser(this, this._headerCache, this._onCodec);
		else throw new Error(`Unsupported Codec ${mimeType}`);
		this._frameNumber = 0;
		this._currentReadPosition = 0;
		this._totalBytesIn = 0;
		this._totalBytesOut = 0;
		this._totalSamples = 0;
		this._sampleRate = void 0;
		this._rawData = /* @__PURE__ */ new Uint8Array(0);
		while (true) {
			const frame = yield* this._parser[parseFrame]();
			if (frame) yield frame;
		}
	}
	/**
	* @protected
	* @param {number} minSize Minimum bytes to have present in buffer
	* @returns {Uint8Array} rawData
	*/
	*[readRawData](minSize = 0, readOffset = 0) {
		let rawData;
		while (this._rawData[length] <= minSize + readOffset) {
			rawData = yield;
			if (this._flushing) return this._rawData[subarray](readOffset);
			if (rawData) {
				this._totalBytesIn += rawData[length];
				this._rawData = concatBuffers(this._rawData, rawData);
			}
		}
		return this._rawData[subarray](readOffset);
	}
	/**
	* @protected
	* @param {number} increment Bytes to increment codec data
	*/
	[incrementRawData](increment) {
		this._currentReadPosition += increment;
		this._rawData = this._rawData[subarray](increment);
	}
	/**
	* @protected
	*/
	[mapCodecFrameStats](frame) {
		this._sampleRate = frame[header][sampleRate];
		frame[header][bitrate] = frame["duration"] > 0 ? Math.round(frame[data$1][length] / frame[duration]) * 8 : 0;
		frame[frameNumber] = this._frameNumber++;
		frame[totalBytesOut] = this._totalBytesOut;
		frame[totalSamples$1] = this._totalSamples;
		frame[totalDuration] = this._totalSamples / this._sampleRate * 1e3;
		frame[crc32] = this._crc32(frame[data$1]);
		this._headerCache[checkCodecUpdate](frame[header][bitrate], frame[totalDuration]);
		this._totalBytesOut += frame[data$1][length];
		this._totalSamples += frame[samples];
	}
	/**
	* @protected
	*/
	[mapFrameStats](frame) {
		if (frame["codecFrames"]) {
			if (frame["isLastPage"]) {
				let absoluteGranulePositionSamples = frame[samples];
				frame[codecFrames$1].forEach((codecFrame) => {
					const untrimmedCodecSamples = codecFrame[samples];
					if (absoluteGranulePositionSamples < untrimmedCodecSamples) {
						codecFrame[samples] = absoluteGranulePositionSamples > 0 ? absoluteGranulePositionSamples : 0;
						codecFrame[duration] = codecFrame[samples] / codecFrame[header][sampleRate] * 1e3;
					}
					absoluteGranulePositionSamples -= untrimmedCodecSamples;
					this[mapCodecFrameStats](codecFrame);
				});
			} else {
				frame[samples] = 0;
				frame[codecFrames$1].forEach((codecFrame) => {
					frame[samples] += codecFrame[samples];
					this[mapCodecFrameStats](codecFrame);
				});
			}
			frame[duration] = frame["samples"] / this._sampleRate * 1e3 || 0;
			frame[totalSamples$1] = this._totalSamples;
			frame[totalDuration] = this._totalSamples / this._sampleRate * 1e3 || 0;
			frame[totalBytesOut] = this._totalBytesOut;
		} else this[mapCodecFrameStats](frame);
	}
	/**
	* @private
	*/
	_log(logger, messages) {
		if (this._enableLogging) {
			const stats = [
				`${codec}:         ${this[codec]}`,
				`inputMimeType: ${this._inputMimeType}`,
				`readPosition:  ${this._currentReadPosition}`,
				`totalBytesIn:  ${this._totalBytesIn}`,
				`${totalBytesOut}: ${this._totalBytesOut}`
			];
			const width = Math.max(...stats.map((s) => s[length]));
			messages.push(`--stats--${"-".repeat(width - 9)}`, ...stats, "-".repeat(width));
			logger("codec-parser", messages.reduce((acc, message) => acc + "\n  " + message, ""));
		}
	}
	/**
	* @protected
	*/
	[logWarning](...messages) {
		this._log(console.warn, messages);
	}
	/**
	* @protected
	*/
	[logError$1](...messages) {
		this._log(console.error, messages);
	}
};
// node_modules/codec-parser/index.js
var codec_parser_default = CodecParser;
var codecFrames = codecFrames$1;
var data = data$1;
var isLastPage = isLastPage$1;
var totalSamples = totalSamples$1;
// node_modules/@wasm-audio-decoders/flac/src/EmscriptenWasm.js
function EmscriptenWASM(WASMAudioDecoderCommon) {
	var Module = Module;
	var out = (text) => console.log(text);
	var err = (text) => console.error(text);
	function ready() {}
	Module = {};
	/** @param {string|number=} what */ function abort(what) {
		throw what;
	}
	var HEAPU8, HEAPU32, wasmMemory;
	function updateMemoryViews() {
		var b = wasmMemory.buffer;
		new Int8Array(b);
		new Int16Array(b);
		HEAPU8 = new Uint8Array(b);
		new Uint16Array(b);
		new Int32Array(b);
		HEAPU32 = new Uint32Array(b);
		new Float32Array(b);
		new Float64Array(b);
		new BigInt64Array(b);
		new BigUint64Array(b);
	}
	var __abort_js = () => abort("");
	var __emscripten_runtime_keepalive_clear = () => {};
	var timers = {};
	var callUserCallback = (func) => func();
	var _emscripten_get_now = () => performance.now();
	var __setitimer_js = (which, timeout_ms) => {
		if (timers[which]) {
			clearTimeout(timers[which].id);
			delete timers[which];
		}
		if (!timeout_ms) return 0;
		timers[which] = {
			id: setTimeout(() => {
				delete timers[which];
				callUserCallback(() => __emscripten_timeout(which, _emscripten_get_now()));
			}, timeout_ms),
			timeout_ms
		};
		return 0;
	};
	var _emscripten_resize_heap = (requestedSize) => {
		HEAPU8.length;
		requestedSize >>>= 0;
		return false;
	};
	var _fd_close = (fd) => 52;
	var _fd_read = (fd, iov, iovcnt, pnum) => 52;
	var INT53_MAX = 0x20000000000000;
	var INT53_MIN = -0x20000000000000;
	var bigintToI53Checked = (num) => num < INT53_MIN || num > INT53_MAX ? NaN : Number(num);
	function _fd_seek(fd, offset, whence, newOffset) {
		offset = bigintToI53Checked(offset);
		return 70;
	}
	var printCharBuffers = [
		null,
		[],
		[]
	];
	var UTF8Decoder = new TextDecoder();
	/**
	* Given a pointer 'idx' to a null-terminated UTF8-encoded string in the given
	* array that contains uint8 values, returns a copy of that string as a
	* Javascript String object.
	* heapOrArray is either a regular array, or a JavaScript typed array view.
	* @param {number=} idx
	* @param {number=} maxBytesToRead
	* @return {string}
	*/ var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead = NaN) => {
		var endIdx = idx + maxBytesToRead;
		var endPtr = idx;
		while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
		return UTF8Decoder.decode(heapOrArray.buffer ? heapOrArray.subarray(idx, endPtr) : new Uint8Array(heapOrArray.slice(idx, endPtr)));
	};
	var printChar = (stream, curr) => {
		var buffer = printCharBuffers[stream];
		if (curr === 0 || curr === 10) {
			(stream === 1 ? out : err)(UTF8ArrayToString(buffer));
			buffer.length = 0;
		} else buffer.push(curr);
	};
	var _fd_write = (fd, iov, iovcnt, pnum) => {
		var num = 0;
		for (var i = 0; i < iovcnt; i++) {
			var ptr = HEAPU32[iov >> 2];
			var len = HEAPU32[iov + 4 >> 2];
			iov += 8;
			for (var j = 0; j < len; j++) printChar(fd, HEAPU8[ptr + j]);
			num += len;
		}
		HEAPU32[pnum >> 2] = num;
		return 0;
	};
	var _proc_exit = (code) => {
		throw `exit(${code})`;
	};
	for (var base64ReverseLookup = /* @__PURE__ */ new Uint8Array(123), i = 25; i >= 0; --i) {
		base64ReverseLookup[48 + i] = 52 + i;
		base64ReverseLookup[65 + i] = i;
		base64ReverseLookup[97 + i] = 26 + i;
	}
	base64ReverseLookup[43] = 62;
	base64ReverseLookup[47] = 63;
	var wasmImports = {
		/** @export */ "c": __abort_js,
		/** @export */ "b": __emscripten_runtime_keepalive_clear,
		/** @export */ "d": __setitimer_js,
		/** @export */ "e": _emscripten_resize_heap,
		/** @export */ "g": _fd_close,
		/** @export */ "i": _fd_read,
		/** @export */ "f": _fd_seek,
		/** @export */ "h": _fd_write,
		/** @export */ "a": _proc_exit
	};
	function assignWasmExports(wasmExports) {
		_free = wasmExports["l"];
		_create_decoder = wasmExports["m"];
		_malloc = wasmExports["n"];
		_destroy_decoder = wasmExports["o"];
		_decode_frame = wasmExports["p"];
		__emscripten_timeout = wasmExports["r"];
	}
	var _free, _create_decoder, _malloc, _destroy_decoder, _decode_frame, __emscripten_timeout;
	function initRuntime(wasmExports) {
		wasmExports["k"]();
	}
	if (!EmscriptenWASM.wasm) Object.defineProperty(EmscriptenWASM, "wasm", { get: () => String.raw`dynEncode0157f2ad514d¢­gAÈ 7Â-ÊêÓ3ÌàÓwÊzßéE	®ä9TèWÏM¢{»@pîV]µéÓîS%«ÝO÷e}i@ç*"tOÍÉç*ebm'X&·Zõ~#xX'dÏôKd«²Î+º£¦ç1Ö÷L|=M_at|­rÇíÃûh2½ É Ò.8ô×N8ZÓuöÇ#¾#PY®ÙÆ¯B#ß\ÒÚú4ÚT$ôäDLì,4ö¶ÈÖ®XÞ»"l¬NMD4MáòÃÌ¼8Ü*
9 ÍR-qºzIví2Ø0tæ
#»Ì_iÙNfmwW[_;¶ÛnwWÙ~ NôÊþþÎM|ØÍ=}ó²Ì% JÔ¬Ì¥$vúÛäé¼éÈðÓÈbÈj6¹t"(: ú%øÃÞó£ì$åâ2}îé7i+  lî:+n«~|³K«eÉ¯~ÐL Ì6ò­z«#gî¤aF=MÛÖÍ¦f>ÌáGûú"V¨ÇJ¨i£ü%Ø,ÀË p»VÅR=M;,lwé*lêKbïÛÍU¾ßIc9¸'h0>ª µ;®N&ËdæLª¹+c{lîjôQæ²dÞÛð ¼àëµí¢áêâÚpw¡Ð»"+KhO¿£²ÄeC~RÈÙ\e­a4=}Ô49S¬Ó ¥ÎÙ= 4×¦¸oÀ-S!JC©L[­o´¾íßnõ×Ñxd?mih3NÊp©C
õ^I(z	i"Wå(¥æú÷(n¢{fq!î>KÛ9¶?çÃ{
!S2ôÀ)8â9.WaLR &ÕTà8{nBIf.~ï5òæ"zÿón%Ò#Vx¦cÑÍ/=}§9\YVUû¾ÛV,àÐk¯ÑÛV/çì= ÄÖn¼Û­ñÐëü5éïyI>¦ÇÕG0G>æe>(y;üxíuï R08Îà§éoÐ$:ìRÐ»½:UÌÅ=MJY/=}CwÁE·èâ2EÐ=}³AÀôÎ§CÍ/e­Où×X^;¿¦qvé\õr]è6µÙ¥Tý,s°ËÍ5W-SADÑµ8â"9=}õÛ«R= &ÔÁ­HU¹A!6smÝ§ú÷\- 6ið&ñ½9ªT[Â	#I÷f)?F½o¡õ(BÁq¥3¤û´_(gÖ_y¿Ëü²>Ï;»Ð-}üÕf	Û1³SfÁÓ×X pôÈ¬â'<(kÝ=}¦k±Óê,BÖÜ",Hòp´½s\¨VÒÁ5³Èù0eZ'¾²
:OH­4jÄ¥ó}äé­q3.Xå¦]ÿÒ¸¬ö£í öég\¹z&ê4ïçÀp²Éá}IjþÍ³Ú2ë\X¯{ËêV>-üBæ£RÎFxvÅà|mio62fÖÂ95ÕBTwªVêù*a fCO òºx¥¸ÏùfDÒªÕÆ!fÞ¥ØÕµ#)02x)Ú³sß¡ ötY/þëGKÑ©£Ï-uòÝ}(%·EÏ#ÇõZÂàég?¢tjL7ÇfÁ£´+k?%Gúô8#Øà%ÛÎÅ^Ä=M*Edñ½Óµ½É¯zìûÈ0ÐsÐ¶ê(ð¿£ÇH[ú[nQ4>Ý8³PM¦º6×¾Ô¨ÌD´c¨Ì4tÏÏ¥¯Lô-Î+ÎLÔN^>ÆºôÎiY®ü¨örÓ<×Ëò.-°ÝB;":ScöäM¸á}^éofoÞsKÇ4'z-ãzÞª6ðqÄýÕõÚðÂL¤ò (½óv1c*º¼Ð¿û£rÀáíº+{çNqÀ¼ää/Ïr_Ü´ªèA"'ä_&Át±Ísú½ß÷ÆúæÍÂÌ¡HÚÎ]  Õ÷þq? Å? ¦Lú~E? Å? ¦Ñ9åõ_ôKñûá9hÈ÷e éyVDÆä9¥HÃ¢¾ÓìmYHm6I9¯å¨[yÖ»ñâGXëÑ'þÞë.è;0Zª©O=}å*MÞ¶9Ífgqº]SaNº¾qÞ½£Bþ±ãÂ»ÿ~=}ZÕ¿"Þ*B¡Úä2Ã±Á«òG!-ÀôüÍù÷1ã¬Òb¾±±D¿xýtúeòM DuïM@D8uñM0Z=MüM_è%ßàgG%Ò0¢à!X2Dááð!1Fþñ¾H¬¤qªbRN-(ÎUVý¼¬M¢òûTQöÄÏ©ÅýÇP¥ÉkvLë.M§v¨£ÉRIVÝ±éZ¸S[ÔÄBM1RÔVéK*QÄÃ2³ãÄ&=MÄ2L|^ÊF"¨|LR¡üÊ£+ÂUååÉÖúsj¡Ú"i]TÞHÝ¯niëoés&<ðÊ)7zbslTÝæßZs/ÎûÊú¨PÆû¬{eec1Báúñ6b®feeÃÇÒYyçWGáÞü]FÌ¸pÀR >ëkçKòrß_óßw ÇÄ0	wÍy	Ø×ZæÍóÿ=Mq»sCõ0¼ÔåØ]$q×Ò/¡) ¨Ü¬MîÁ¶áÛà>²Ê:k¤©:ýV»¡ßMÛ13ÆÅÅqØ®äýýlRôé¹ªX°¶ÜÝÔm-q©OK¨¯^¼p/ÜÈj_¾¤ÑÒ#Ñ®fKò~È'=}d1Ý·0Wëx{µÅÑJÄå¤ï2Êj¨·Ô7£9oT7XÀÕiÿ)/;ûé¬ðÊ¾í¨à:U) 3Ð¼m¦¬Ý±<ÿ<0+=}!=M+ÄÖeu}rQ¿-D"¬q÷.ãìeáJlìBß¹«¾ÿÖÉÃ&Ø)×¬êö#Ïë®Ó¶Sù5Ð¦y|ûí=}*ê ÑÝ.ÃNýµõhL1Â!{uÿak«ñÄÑ¦N|âÊ£1ËoA$ê;½£çý{1l3Í	UÈûô+ÇÙ'Ltä5³Ì:!W îû³î÷rø[f®m@Ù|êDdç4àç'6/T¾$VH5Ä×ju8#çàäjðßkÅ§&%ÔËr5fè:lØ®7HÑ# ¦IE¤¯²QÁG!µNdð~ÈVuñª½Cì¨l,É#Å.afÍT7V*§ðÙ5*RØ¤´²A_ÿ¬«ã¦ÏMCÄrNÂ,Ä8ÿ:¦1éReÉìÉéÀYíI(;(³+Ùû±Ø×Bì\*òÐ¡49q.i±\q~êÏ²Jð¥¬qÑMÜ ýt?êBÒ=}Då³èGðÅ.1¥ ½¥¶ÊÈ²Åa?ýRäf+<-@3d
-î×à3ÕýJÎEõÉ9)ªûÃ6øêÓä$dî«,ÄCCBÆ®³wä[léI4rÃÛ¥¢7È»ö° 229-üÈá¸3V¨ÙÉ÷ ²*ü4ò\!úË8°óÎÈ¸ÐJ~CPûµkd6ÑçOh6)>4FöÕ#2N×1ÌóPôPÊ%NSÐF¢	ÆKÏ%à;!½ö0{iÅGÁusÆ:1ÜÛi÷ØÉö/	gDyR Ãqc»²n3­²mÇ"Ù¹Øa\)±ÇâîqÁXÎh·áòÄ[Á5»6N$ðN4RCî»t\VðF6#N$~Böª¦ü¨ÉÕ8íRÁúµ³ëÔò&çü@$Sýoä)¿]=MÚi®GwwÀFÌ&¼¾}ps3µ ÅF«í¬lR*­òn¦¾:-{1FWýÖ¦¸NK«¾Tk,éærá~ÌÑ¯®O¶Vh·ÔÐ$¤´Ý°#EÐ®3u+bÚýK¦,¼ù­F5$TVUDÅUr}×AñÉPÐECsÎpbü²
:zXV,L7¾æ_Uî-ÚzÙuÓÍ{ÇBÒE.M'thØ¤wWìWhWlâØ[ØtW£Ðe´h2,ÌS?³+% ûÑÝ´}^Ñ¡îF¨ò÷= ÔÑ)>]²OYáK1JT .ÝsÉÐsNÏÆÝS;v_PªÚ¾vN800ûCî¤¹U;:æwVSBÊgaóm8~ãP*öñ"w¥C"0 õñjøÅÍC¡§DÉ5y¿#_Ø81 +ÍuW¢E½NÛ%gx^~;ÿXF øïÚÒïDg«âý±,©kª|¨£ì¬ã¹gpø=}òÝTYUC'!k­= xØÀª+§eÁó>!ùÑgÆàz.Ý 
jêìúËërÉå×s÷ca*-a¸D¾+ÿ\TcÜÂ{õ¤q¡ñ{pàóÕÐ6'frèrCÓÿ[A&MîJ¢oúïf­öðÐÚlpIs3Z©ñ³µLm±#Hµ²61)°Úó¯	@H=}Ï§Ò"ØA¾²ð}öÙ=}Á¯ öy;ké+¹n¿iÊÏÖ<ÛÌ¯_93láøBMrQî)6~M|zufq¢GiõR8÷J
°Þª´ÒUüÏ5±þ>)ø HNµrk¨#ø£È ¢Â^\Ól+IÄ­Þj-6!Ed+g3u^ zÁxcqkÍ&§KÏ«e.{'À;O~Ýs§ikýê0er% k-Ó\8ÓWB³¹õ5¾õ&§ñ\æòo>¢Å§i%~Ýwd¸d»«yúáyúÁ¤»«yúÁ´»«ì[åìrÈ«k	è¶óüËÇcÁ×iðW· ÐtÚçE ôU¶-4Xô2rEôNTäÞ×IôÄ¯èÞH[Îº?î%ÇxLD·Jâû/óÑ/#Q:å2:tüuÆQ8Æ©êjEïÕTÆ§!çájìsÖ¸M1§K×þ´E­¹-¡%R¡ÍÚlG%TtÊÀã*Óo?-ÖT'sa	ÅJ§Û§iîéPdOÃi[3ÏlÒ¶æXvÉÍÖ¡VÖ>Q;YHp;»¥
â
¼¿
2X!¤®|jmÔßgxP:*«¼ë7ßVEðÐ6 ùùðf´ ÄÑÆ_Þw}´8!¢l¢
Qrãàd²Öjq ká,=MÅ2sclÌï= 6·3!Ì«µfÈ]TWÆÝú«©åæUi,R0|®}B°k°V6
ä	Eö5¶5 ÁPº|¸¥?jAxWJæd¼¥@ªá¸ÅBd´;2ò0ÅÊ§6&HÊÆG*LrOÀQÕ!æ|D(·{\¾Á¿îóÜ¬»¼áª©½pðÝ2ç£ðªå$½³
ðª%7#ãAØhÂÛÛêv)<Y@)¬)øý;ñ@Y@£çM
l+¥Áöj»¡ÝÙ¸o¥ù\ok ý¼7lSá\Õ\]µ7n]ª»r]YÍ7HkÇ}×ó,6YÔ¹Á}£ñ&Dù ³u|'_(r÷Í&ò¾2j$T3CØ/cLòøU@Mï2K$@þóNdT/Ú2øIM0Íæöð}ßÉ~ºÿu&¯tÔÎd>tìë©ëY%Éâjgô²<óï¹ûÙFà¬¬Âïa]*ßwºcCh· «yl÷ÐxÝÈo~o4:Ö¸JRÿÈÕÊ"SíãìPð=}»¡%é »Õ¢ýèPðdù²8OÈ}8/\Àõ6bû¢ /Smû"k@1ÿtº+ER\>7~*ËØ¶
y²ûJ²ç£Xkhl%ýJR¯nï/kjò¹¹z}ä#¦õ6*ý9½4xJÒIÀJÆaE·êð­&¨Q£åJsJ±I$ïéFìSHö¢Õ=}b öqJjÍ¸àæjÜkø½/»kÕÀQ¹\ÜdøTb2ìx±uù9!Õ«¢¿o1usQé.-qøÀoÑ+JÑïÉY¶¾¯Ù¦JüwnJ$iÉ%ùñ¬rÎwÁu|#cõoSï§XÄ_IQqlPöçÚp4ËÇôý;¥ %Þµò®\©}\3ÇÞÃ»ä·TàYÒ$[ öºôwwâ¼5+å6¼º?ã)¡±@»èï ¼k2¯¸¤{¡ÊLë¬|«nøã,¼±´ÜA}­ÀÌ³&'á¹Ü7Ýhô¤«ÿå÷Y9Ì¤ú.|N¦úa îYu¦X¾7 Üaz(´ÜaËúaïÛ'°!ûÚ·-×Wý0\©«Ìê;¦õ»©½~ÐaÂdÎyµèÉ\«ôÃO¿¾ä­ð´ ÓÉ½OÅ}aW¦@¡lsÈ|cÂ:¡ÿ'uöL
]­ÙªÝW/*¡Nk³7!
íâ¡g=M³+ß{:¯äîêÂ.ÛÌ³Xjh~¢¸fñáâÝ­[%+Â§ÿ¸Âýwës= ýiÒHé(é\iZ¯äëeäK¤Ëåò?Ú®ù3_ç/ât­ Ýòv tþåcý	n ð¯\¹,¾xÁµå©¨	³»ª¨*îúÿXîß±ÖáÿlªöØQC
÷õ£Õ³ûf©vDT&TÑòõÑebxK3§Ç«Q¾P-ôB§QÌåPÕíçëÈtE]­Gn#h¹óvªíø=M÷ç:mÙãÓç¡¨§Ð±<mÏÄ¨óÅ¿|­ÆûÐ"Çlöª>&¼>|Ê2è+0Ê0° Êðê+C³ê«ÎB{¬õ"!Èð.#b¥Ìb¸Zæí(IáÚÞIxÆËcd\-EFÇè.!EBGOª?H#êÊ?2O@²õ&Y%MFÑþ|ÁPfë;F§E-øgF O%ÀÁþQåtÂæn:ÿaú=Mp6Jvú]n²|Z
´+XVJaì£sV»ÓÂ©Ùav?N¤®ÈùãcLýQ8}ØãNk¸ßGÔÈ^äÙÒ¾y8]Ù¹]äUS*Í6öÊÍL¸í×
v.pyEÆôð¤9*H>BÚ,)N×nx¶)ÆóèÙN%§í±T!aAÐ}@PvôèBFóð
åÿÞ
%çXMÔAcËlJî(Ø¨:Úy½ÑÀ¿QT P6VHÖUÖIÒ4TeIÖVIÆV@VT¶S>K²oSTÊtú$?7õÎðß²Õ6MÉ<:Ò6TúcWÏÅLÙRrFóÌr){I¹Ë
þwº.ÏG.ÉÈÚ6Úko^þÒ
÷rMy"= ãioÓ®ÜvDÄ9Læä!NLLÂÄCQFµu«OÇs,<ºà¾=MP×P.6´ÔÝö±q26>ÎÇë=M¦3úõó³t^)¾ÐÎýãv°Ëÿçîó"XV¶-øáóÒç[K* PçèËö~Xç~sHg8»Ø·Ñl1Ð1VDâMñgÀkV)í=M³/gÉS»e0Ð{t+²²anÄ	¦²áæi-ö¡ß¾¢õ= @0©ã= n	Z¾¢EÊç T\ûÕËÉÍ^~\-mÅ»à.¹Ú{çÎÇ¡m)Æ¶ñªÑæi$õO+õädÃ»ãåèºcÇé¬]rÕE©!'áêXÈF°p^·rCÉþÈ ÝÛ38õâÎ¿»ûüÀY-¯¡àXkL÷½M¸Kã¡ÑwO$æ¤ÏÍiêh¤ó ?|8*1SbêXKXtWja#yM¥x{ý[¥:7xrK]¢!vbê÷w§!ö>!ê¯^c¨~ëºôÈ<©´P= Ì$ìÌÔÁÆ6{Eå	¦yÎÓÌTvÉd®EÇ×Ñ­Ö§Mª¾Oc½ÞÏ?,ªä9éú æXbk·|Ëü4½ìrV¿ª		}íÓ¤¥S¨K]Ã×X±Ø|åÃÂø¶ì,É ù÷4aV÷6ËPÍ¶Q3²{±ÌQ±6Ï%wëÙúáÂ.ß\mdÇ9cÒÜìmûË5+Z² %ÃÞÑ	9úqX²Nÿæ1¨,õS 'èI ,=}(úQ³aß¿õS-\Ö3­mÅ¸Gá|p»Ð$¦$;ü>bÁÃ¹Û£X?h¿ÝõP¯l\¡ÿ8Ûðò½¥,k1KÅ¡¢R¬ö(Ò½öHë1¦zm¬»qÑ 9}ïÙÂ©Ä÷»Ú;L»/ßÀhüE$kÌòÌJ+"	&ô,ÊümÔ|bVÊéËO$V´ÃRêÕ3ýQyuÁ]J 5%Gv±þ	H?ÛÖL5ËÁË¼ÔPK¾Lb@"´»Íö3Yî²NkÕÿ"\Êñ.àß¿×Cc+=} #:PöÊkÛ¹YÉ&sdGñfÉáäú§5<çÍ¯öTJô
2S÷7¨äK7¸ç2qOZfo-óvv9åº+¥8tn³5,¥ohÖ-Áé)®Ëß<¢£sMn)ë[ÔÉq¡8÷ÂÛ+øÛë5QÙÓ<aøÔ	¡K'Ø>¦ÂI¶Â{ò6AÑû¨¸K#¸SÜS-îr¶><<jHöÅêü¡þö¢®Ì»n(ÏB'w³ø ø'ÅÛßª´vM!C³bÈê¬JÒzB6×mÚÉ°ô
*C7ÑL®%Ó']t0×ò¶fòiY>P"nÜ=MBÖît¿/G0­Ü=M%ÅòsºQCÜ_&âì1ÆÒÖ9@· Þ»òrNéÍ"·æ_ÄÝÀÕÚëdÙÉÇ«$ µ"ÙI¿Íó&VD×²Gn¶­©÷!ÇgÃZð«bùOhZÛn7-Õ÷KúRDâ·Lv³oÃ³,Æ´ß ®n 6¶{¢¥äaÑJYÖ<3*6x¯Qp®f¾lÛÿµÈ%áUÜÞV[Haß	KT;UP*ð ,àÃÃýwÊ#g)£ïÉJÈäÎÖÉq»ªÈO_MD ÊÓ#Z=MHÔµ
%;¥RÖþ= Öl¹ÊVp+'wê_	+<rp¶æJíæÇOPÑÆâ²ËoúB¶z»À17 Bcä¬¬Y$±2KMçI9çIÓüm÷õîÈ¶óEüz¬Ç5åPÕ:AìtÁI¿=MùpæÜ=}}^RÇºÔûóéæ¾Fõ=}KÈkyeÃ3+ù8lËáøVÝýÔþVMBÿ9Éð9ï?»áw]P#~síd!rÓó= ±GQzåWDj,³7.S1=MáCäïÖ4±YwLÖ²UÚØè+3y¨­«6}ìÎ Éì 8N Ç}Üð;µæêet3¬ ê¥ÂüBvkÖ¶Oè\áë@zlÜ[ÄB' håpÕ_Téå:UÅ±² ÕPê¶ æ«6£$ØÁµèÕÄèÂHoaÁámwP[ÙÝÐóÒ"eA=}{®7¼à$SíMaj­à£JÈ OÎKó+÷/QUð§âBÞ£sê?BÞ×(w¨å©Vù×OÔnñ&ä©jþ >¹@¹j¼#@GXqáÃphOBKb$@6qV¢¯$×ÓÜ+)SÒX¬ä/zÖ#¬¶ TvU7fÖ6 )ÉN© oaNÙëx¡||üaüO ßÎ¾9¡¨âgaÞS²s¦_\äýÅE#nL²aÖ¢èjàe´lM©hø! ¬')ÀðdÆ©§·=}7FòCkÞ4*×ð&"Xâ
ScÕ6Ã?x9þ#³=M£aIZáÞç/JÍg¨-ì"'ÞghN0ðügp¼®êÔ¾5ÂêoºÙ©o-æp«hÍqáÖ|¥·ç³È®é»Þñéñ6h}¼¦<4ÎB<Ä!¤p$ãñôÙªP­èÞÚ8¬Tû¿ÑõÁÛ[õìP¼§ù¬·ñÎÄÂqâ¬LçMàrêy"bÍó]Ã»àæ*ÕËbO|µïóspÝh¤ìemoJaýâÛ|.#âl³©ü|]À¶µÙ4vTbÑ¼ß2{Û=MÇ¶Û©Þ÷K£Ù]í-,ZÆKê¢ÙÌ³¥º@pç]ÄÜ{ªCËy°­èça°Ìb°*èßaÀ)iÚU£­Z	Ýyi]Ûô*U¶SÅólêê½R¦Û*©x}ü ¯¹þ ¼{£Cne¡ã°ð¡w£¹ùã0q¢ ·c´ÛÅ æN¤ßA¦¼*§*/¿âop³ÇcQÙ£¼*ñ p)þãª½°ëÎOêÌdf3²ËºÜÀÓ¸[z"uòG#Y¢¢¤»yµ×°×n=M=}©!ÉÞº£BË£ïjx¯tá]ª*Ó³V°ðê\ìºqÿ3áìÈäÁáí(ú©:jzgÆ1¿!~mòdâ´âTé±G'jÆ«Ã"Dª;÷ÀâTêûØÝ,#©þNWZrNæÐEV°Þ	=}q¨D(çÊñ,à¬P°ø£ÈVlÙ{ÍÚ¤2 ¤Ïd@[ähï³ï7Rs-P¬9&»Ïc¡åqJ¼->ÕNdàÒüÊ«EN¨Ï
käIÏÍVÍ©Ô,B"YI¾)ËÜ0ª²sxâ$ëÍ_Jó¥µÁ¥ëlÕr¡Üè4ªÅ¶éçFV×}WÛ{]=}Õå¨CpÁÏ(ù¨O;(>s¾Íàgý gý7j¢ïÕg[¦}áweiÏªhÆýzÆ=}¤XÉÜS÷Ïm%;ë¹×bX¬3ev>ØcuÃîáøÜÝù§£æ´ïýíþdô@<ê!æÈ-%jSp,/9}*ÈS9.æuEèMP]0 ·(µIBS¼iWyR±>¥ëñOha©pÇVèfy¬UãìBè©h ²ªÍÓ¤0Ã¤0 ¯}ÒâàÛMGøáÑ½òß©¯F,élzdgâ£a#ô¦óÄ»Ô#eK8¨DkÀ[Ùbsú¼/ªB·ÌaYCOäúö|Q_Ï<sº9D)]êWÇ[ùß· hFÛ·rÊãu¼P¸çÄ=}O-Ï	bGâÄk½ðW_xfÀ\»áÊeF;ú¶ýW«Ç¿äÆd­nêæ=M+ = }VåkX .,ç
¸ú)+jÓåå¾ºÅÓ÷>/pìym:ÎµEÇÑÝëw¨¾èÙàämq10ãs#TNU:¨Üâ¡K&æ=}¼}Ùmþv9d9¦¶è­:®ûDuø¶çOîbwÄÚd\Åî= $­¹¶Çù­	³:æô§°bÈu¥a½sx»ýópÛä»'?Ë[y½ ##Û×ðnAîL Ýpcqºa £c@i;ahxÙ½[äüx{¨= ìÞp¹ù¯Õ½ñ# èï<76hÀàØt'- 7gÞ$ib±eT|¹*¥">P\ó/Y¸%,'rý®+)dg¤
%*;B$úý@¨*á|¤ÉZMÁKè27¥@é«DÄUãRï0{èu)5à5'c²ù'Þ4ú
 ¾ ;J| Þ¡éÆ·üòÞ{Ñu1
õz»t4õãIôáÒ2ÚÜ/ð|>¼o³ø¬l±µ8G	þÉfHFÁóÍdÖ;J«Ò$Æ9ÕjÚòðùÖ-AGn Q{Qf!ÞC"! ³ù ¯WÕÙ0í¼Í<¥$I/o7ØO=}ûó­ÌÈåâ'ÞÄÏx¼ÔE¶Q®Ð*3"VÁAïÈÅïR´«T°-ëN¶®$»(G6 ý¯SV ºEäÎ8EVÞì=}U¦uzi¢#ôá
¯ G§ =}d¤¶´:­uVÿêÂÒ#ëA&ÁoÂ9Þ§©d#Åoê²Ò45KaX8]µ$Xöø° m]éÝ,
{k¸Ô= ä¯¾k~Üñ{cíZ?3¢¢8´çFOËvFð ¥#LñTaÑîûdíX¡ >ÌøÜ¢qÖÝ¬
øX:ÕD64õJ,ãð¯Ùé´6®ìÊ|-$Nq.,ª'õ ~*eûhôMOóMF "û*nT7¼iúUÖëÆù³¢P«U¸ö÷3Pa"öërë²ÝäAû³øv"à#4TÕÞ
@îN¯|ÿÉú|)èÚMÎ 2rb·Ñ2DCm6PØqæZæmífKø\}<Ø P{ÎÒÔ¯N+¿Þ­2&Á®á>ÿ^ÍÍNVM/¯è×æ½fMQ0è*wxOÅföÍcµºrªHwòÿ	·MòÞãeújì(Ãef¬ð³«<§nP­¯'oVw¤o+Æ©øíÿÕÜaúù·Ñ"Üù|76>Ò."Ê°s¡)ñÿb= MÝv¡h­[êdií" YµxÚçÍøÜX<SÍwÌ2Ê®leM.Ne¤/¿Ùåñ·Ú)¸ï¬[¬7¿r ÙÓÖùë©Íþ¬çDzùkìø^$qfÏ<÷)]½¨T%Þ$þ ¹Fã´<3Ü3 2Úq(ÊË8Áà¹¨Û1q¬>¨·t= @rO(ðÉá .8o¡~;þ²ûJºÙ ªã2÷fgÿyØHàªZF·dÌjþnû@héýª)'$5Ý%H^ê¢ûzó÷òD2a!{}Y8¢]¥ZCwx;GôÑÓ=MñÕJÜ®«cU¿S¨Oê$ÑòxsMr5æK[9a®á

¨upÒ¡wkwíCAù3åydTÓ#RcÉþkIýþÇPu3D+Dn%Hvi<è'Ño +ÇÉ­ÿÇ×í¯u¯ûdT]+nÍ©aÍ0(l»ª2ò¼qdÎÛ2¯?­@Ïn\nïm^òvì¸ñ!5åX¥ZJ7´Üòôm ÒóOß®Ôl½C·Þµ® #8ôñØ¥¢Ä±ÜyÛ> n-Öø½pÚÖÖôòó¶fÖõ6¶^VÕ×V]PIÑO.#ÞÌGv[OÆÉêbB8Ç<æ-ªøV¤ÅIìLG¶h¤²^V¸×V²3;B8!ìµZ¦ÜYV .-Öä±^V¨×«
uÀH±ë^&Ä· õ5Els»MþËj2Gø¶²L@y-î8ÓáGxr­= êv= eJD«qW}´Ê|1pN??ÙLÛn(yÛ© _Áf ;#QyFê{^zÈtpå½óP$ÞÇ¢æþý£þ³® &ÚÚgí¯Ì%ÁÖC ÀaÐHq>µ/ÓäØ[«9X!ëy*æx·5go3÷9å=}#êûsÚ1¯k¥afC)ë0e;aãòÎ7ÿ[þOmÔ¸R;/ÇhÖÍÔ×g·+eÉç <ÿëHµtÜG7Y\¶tWûîÅöc!µxü.Ø4ìîþ©¾Ñ3=MôBn ªÑçxóÉåz°ük	Uù%G8Ëy6Ø/Ä+,T%Ù!(ÎIÍ¡3$?µUºÅ>vµo7âõøär[Ï÷ÎÍµG	|Ð{¿Xa^o9 ´ì¯©Ü;ÑtãvM	ËSPÐ¶)&eÒýT°O@q=M8&,èj&ÊÊ}f¦´&Qd?xÖ[g6Û¾Yã2ã °£Ä«jªÄ£¬¬ÝëL|¢r8Ø[=MÝçæ½á6 ßb·;Ãy¦·ÐVIËõì²Û¦"Þ¤Íµéïé\g½Ð´Dd³g_{âÙé¼w¡æfÞòÜéÝáºl¼*&§b«ùÑÓæm¬õ×ØÙßé)á©»+FµM¿Þ<w;÷ãÊéin¶-±?9eùÈ[çÓ¬sËNò&û-8U^åï@xû¸üÏ2~ºgmé,0¹óo&SU·ÎEÏ  $ £·;t!ÿhky5ïC¦N´hÒeù¨Ø|ø<<ãNF%áúæs¥|®9êU:Ùw,ùÝBHGë+¯mÙù]ÓÐâWPÚÑðvwÇ3²øZha¶ºãâ5tWY½ø´8Nô¡¶£DAz'Uæ»*wÑÏ[n«tËfMÆ<ä+îÙ-$T0ó>W£8PújU»¿Êà*¨^Øâ4 Ç7-_¾CDdìt1= ®sv4jßgG¯Ò²'v>7Cjs)·>= 4¨ub%6¹Ü~7Éü®êÀ?SóvðæËRs­HïX·Am¿ â\BEO×´Íjè'CaâÃ<­yá½Hí©"²¡o>ÍÎÓÂ÷lC×à7Á¨Þ}T9Ìi×Q\¡#çÇ.ÎLÎ*{q&ò´nöªIPI'üþ¯%ÀÐÕ¶àÁp	Öc|z|ï´Î»§Î$â.ÿY¡´pÚ=MEGÀ1¡¾= WÌ[{OÉs®ÍìËØúãg½æïµ½P_6u&!ü+«ØqB|%i± ª©­cç÷]aã[¤\x¥æ¦¤úäs®Ìvpøød¬DØÔÏì°¶¼äip¼ÓÒ_YHètgj¨¾Ùi?ô[µëáÛaÞí~/|Kþ=MÞ=MßÛÀxùlBÇ­= jÕGÆZú¤ÁçÅV0OV!ÁÅ®Yaý½2¥xÑã°uF=}ÇJÅO³¼h]5q$Ó9pJÑ,#î¹2F¹=}fC]MjjgBµ@b¹2¬¹2ÄDì/M/Í¿æs2Í Ä=MÆ0M¿2-=MÊ³ÂsfD:¤R8'ÕÊHÛºkÜ¡/~-Ì=}Ïmí¡nÞWUæÒõZEQ]éÆ&=}¬qjuòÌs}¢^N±|
"çùÞQ!RªÚNþÚ¸+&Xñqá?T_?Tos àNº¬hqH\·FþyFþß5&h¥Nî5&
[\½È óÂ°{5æ°:T«úNÚ""}'¤nöLÕ½ð$7TØ±pÎé9AIlMéöAóËlëòa%g~¶üûì;¡íé ²ÙQÊ=}Y-È{àå* ­f4(=}FeÊ=}ïððx"ãV­wµHá¦Ë£9huDB7fù®Liõ8RÔD.f@amØ¦e×8~gMSYð$ÉõLdçívw³8gÅ9Gf_äÂ¯íLfçzeFtD9GXÛRÓg8øÈÝü	Ó Þub$xÓË¿e8:Ê_öÅ¸ -«¶wöuQOC'n>ÞgÏ3Jµ¾çfÔxÓÌ?b8B¶_q&· ð µnQ¡Üg5mQÏ./­´06sòp'o*HvHpì<¿ù ë?mïæ¤C4ÕêóÞbUSðâ÷"ø>«#j¦0VÏ9 Æ¹_ð·/p&6C©ÖÑ÷B*cÀò)¦r²ëeÓAÖqó0EäòOð%R1]ÙeÅhÙ+ÍÅ@Îiº÷o§~= ÆP7Ö= ¹ 	­"Ðx¹Gcâî6äÞñÍ8D1Î6æÂü:(´Ü:(J@ÈüÜ)Ú4V÷Ñ¥=}ÏhÍlUð6"YíÊhÅ¡
IéÀmöê½ö°
I ñ½C±
ï:
>¯Õ=}Ðöís wlUf = îåÃ®gð50Æ9×j®^sÒú¢Xv°ÈpGj]G}GbmGGreGG^G~XGnp7Æ×
W>×ÖX%ZVXVWtGõ¿9Ýà²
ðJïÕ´1ÁÕ=M­³õ³­½
,1øä¯rBVkßª3Ä®°õn&Q}ø>lÔô'Êá¡?°µ?p±?Øù¶Ë¶(m?>b4¨K
ÜÅQ@kT»øòáÕ'd±?£(Û¥lÔ?ùN= ´¨KøºýÞ Ï.{ÓIö¸6o= DöÅêËjüò{´@ ü­)p¡¾{D¨1êÀ¢)ã)£)qü j¡j º¡º .³|TG»7ø½È&îwÎ¯¼H<Óá+u~Þï#÷Þ»Á1H, î© ú³Ú1Ê¤Á1a.}Ø³Þ»Ê´Ê£ABR2ñDJM_¹ÍÎ(³ß1ýïlÄ¨#É½rk
çp¹¡¢¯þïLwmáÑÈÝ=}kÐ£ììèiÓ®ùöb·]g¨X8ßlKÛ¡\Ò"ü-îúÉËÙs)öÁÒð±üuú¢v;Í,Å¿¬Qª²Ò°ótuþÜ"oé¢ÉÍ2ÅÈ2'=MKø2²ôË5òò¿Þ}ûÉíI¶7¨ï'7mqø\  ìC¥µµê"ÂÝIû}üA|02dF=}Hbñ.ïÉäÀÿ¨]¬³ IØubZ"¿±çJhø{4ö±¢= ÓvRv¥V,ëcÂIä«úÐkÔZÂIQ©¬±ãx <Oî°³=}ñ*¢ÍýÁ¼ú¨«µx/«ýáüIÊP=MË¨>ù Ýßýnæ,9?àMÚ
ñÊáÃcr![º¼Ù¯ð·£­}ojãì= ![º¼Ù¯ð·£­}ojãì¸º\Em½ÞìïºÈ8s­©7¹0¨1¬Â(ä7kÎ2yÅ­Ð1Q}ø>lÔô'Êá¡?°µ?p±?Øù¶Ë¶(m?>b4¨K
ÜÅQ@kT»øòáÕ'd±?£(Û¥lÔ?ùN= ´¨Kød*_eÓIö8o= Ä(þ2{4@} .¨¥©¢ ìËÝ)p ÒëM{Ä¨1éúêÀ¤)Û))ï)¯)â)æPëNìmVMO3í#ÌqPú¼Z\q-´ âaÎ tÞñËÒ Ìæ[ÈR }Î×Ê^IÁøð¼<{q»ßç\ß¢5Tk
=MR½¸N©#Eøï|4¤Bâ¹mJ¡á° ãF	b×hËq¡ÌÄ=MëùÏ/=}elÁzÙws¨ÏßQg ­±~Ä³Ü!¡Ø¼A±æí»FC±±¬RIÆN¹Í	kw@¥®L(¶/æø9)u<â¹bèIË,Ëël­<µ¶Ä4%¢=}É¼Ó¬-ün]p¯"Ë)ßø"®ÇÑ«}¾ÜìÿyqåÊhVÕ¹Æ®ÙUe-yÜ	¹Ó ýî+U§#9JÝìê ßß¡zäó:NÌªÿv'óYú®Íf¢+PpÛõjÌV«¶Ã$+Z×ÈE_"Ó&æañS(»9vÐÖyRXíÈ´d'Úûâ¼î)l"Wz¯WÓºjW/YÓÙc¸]ZS]b»oèhsWVWóXUÚc¸ÝÆeOWÇuOw'YvY7òØ72×B×FZ^õWÅWÕW(æf3;^ÅM:ZOHØ²TOÄÕÓ7ÍÇÞvÈÄ|ó(Pr%yzÁ>>½¾u?NôMÀ¤ 1ôIYTªQìMÇ[¨WWËÄ2=Mb2U6;Q£ïúKd¡¶úKUf/¨ÑÞtü/¨ÑÜtün/¨ÑÝtü~/¨Ñ×tüÒ/¨Útü²/¨ØtüÂ/¨ÙtübHfõâ¶G«ÓÚ~9jmF7èÏ\fÏwuÈfEß²Ç®³Ú²9i3m>7Ó!aÐö]ÆSÝó´dÛµ®Q>õÊ6Î%2#$*Ö~Â&ô½Ô~¤$÷?tD}0Û¬mâj{òò|DÛäoÙCÙïw·(¼íù_ÍAÂ\¸ÚwrëEJSõ>5JÆÅêhÊEPOôJóFNÕó64ÇÕõÏÀ&{²U(äÖõ?÷ì'Õ)3uU@OäàªÅ9ë#;Xp"L<5ÚE@ÚÍy:ÇO¶æ%û¸×¦£Ä¢(íàa¶Ä×j$ÖÔ½T/­{Â& È°Rcº±è Îs&OÖ¿Ó×vÒÈ*	¿Èc ÿºè4ÆGoä2¯Ç¥ ëýü;ªÎ­Ù^Þ¹1õÁO"L	W"he0Fn:ÈðÄX / -×á_²i.÷À¾«0~.DÛÆw\JªÇ§Ã:)=M­þ	m3ÅQ	³Ò»6èL;T9ðºÿ©&w¬;îØéJ!QzØ(f¶5~STG¦OfR8bRÙæ-,L,öN=}§E*×o÷÷ót¿<çâ\àXz× ]kSç£RôÌá>nÓù£7
mÅÃ«Ü= yÃ[súDôb%®rq­KQ>+÷Uî,ÖßT3Ã©;hÃÐÃ= ¸=MJâ>CwVG
$å{s+1oRôæ±ù)Þ»½#"?s ¦hhÁåzú½äq½®#Ù#V¯¦¶2]Pô'üèbUd
÷clHGÁ°mº17å éiÛì»d¤M1·¨¸ÛË£oxBe*1{<t=Mo"nØÅÚÿ.ÛfM^¾[Ä.)&|ÑÚù(ôQß<Go.Ä¡=M²ìãkÂ´-Ì¡Kí ±þà0 wwDã+Oùj1	ãoÿP³[®éd#M~NÝ]ØÎº9Lk!òG÷µ	$F7%x±ñì·ÐFÅ=MP*«$';§¶L¤¾WúTQ(õ­6ã-ø©ÝØG¹Ünùs¶zeúPåÆiò¦É­u%Ø¶a@+ðÃ&ìpçíÝLC¦PÒós1sjÈu%M(Ó%Ô|Ýúe¹K¾d?ö¬èS0üfââÑEþÞM­Ñ<ÔPX©§êmcQg²fJ6½dF:-Òt5~9Äsmý{RÙ¾-â\È¡ÈÉÈ¾Lè¬.<t ,´bõû©0j T=}d33k ¶ÝÎGx@èt'ùnKü³ëün}¦®uGIa-©)Å¿ö?ßJZìþèîã<õõ:TëÁ  Ozv2D5s²Úe8{ÐÐä5ÿcæÅfi"TíFÕ8÷C§24ÑÓ¦ÂîHÃoó;3×î*Xmp«­C=}|­åcwÔoh9ø ²²»ß·}ÒüÓ8¡ÀtqKþga@©Ï¬H&¢èÜÔ½aT|°ºÜ.Ï3£ØðW8ìæC\G/°%¥RIüNÖØ?ÖDwãbõùxc«6\Ö¹ÍIvÑûIòúnPÓæóW:JÂ~&f!íãÁìI[6ÂA(pÿ»ãëlkaüZc­0w¶¨Ê¥M÷q°÷×R0Û ú/q¸sa³	kçx.©ø$»= ½nú= süfÊ½¦oÄë íaîO£óH#oèdÂ¬\æ­ZF®¨uûîÁAf/ÉÓG ÿÕKAÉa©¶Å
éøÜ;·­Wèº{<VÒV&ø =M7jh¶åà,¥là´ó(é áßòá0½m­{%Û¾»7Îºáý°J*(éÎÄ«è¯Yè/Ëáj^¹Å«{}¶C÷Ô³èo,¨Ô½rLðDÛ
åDëªoæÿ|@0è= ²@	OÉÈ¡;7è×Ü}½I§µµé/Haë¹%w (ÕS¨5F6®SR	-æ¶;ÚSZÖ×{ÆN:6;SVY 5@ÚÔOáV|é2æÖnèæRGælV{5æåÆQG6U.ÉvÖaè¦QG¦kÖm %Lû~"÷TqºÃðªß7ÏìiC+[Ö/ï}Ëa#F Ù!_jìÓzáL.= j¬Êâüö@÷}´ÇÓ9ÈùóÝ¬cª´¹Ârà%ÎPI¹S1Á$l­gJÚb9ë9;9{:Z±= Ísï§·( ûvIñçìÀ¹ªàÈg(ÙkÚ ÎÐÁñµ¹SüT¬X/ªß_Ù)ÌçBêçr*ç¦lÉÅ¥UdüçòhÉÒiÉ¾qIðÅ4 ¶þxö;ÅÛC¤ïÝÓ ç_= P;Ü3jßK¤e~øbVþcÁ/dÊbvÿx'ß·]%%ÁT~k{1këª'q\Ï5Y¡±0ÉÉNé).q¤Ðoy-f§qÏ>
Sþ÷&½«øká: Ï</QÕÙ©/ä¦Z= _ÆEó¼ÞÆjycÿú0Ì{¼Åù¾;Éº4·D1|SºÝs?ßÂÚ±WY¿6S-©G²z'oùB=}ü­+¡<¶"&:<4ÏÐÂºzyýàÃ¼«¤K_|Ò¨ µ£Ûpo.i/EúX;7§iÖl ¥à= =M{qòøêÄ¯¿ ÓJ9ë9c8{2±»FrÈvqàÔÃ(e¬q	TñÕ"¤½ß÷G§GFóçRO= gÎè¸<4BO° ÆâåÿS.¯Â*Ó"Ós¢Í©¯£öóüÛ<³çÿè²û¾«Oû"òH.=MûPËU$ófÛ-·®¢pAt	71ø¿LíÌ5	µ}{Ãs=M¿>OÄÄ÷'{¬6µ0Ï¤ø¦³3çW±~Óìö]FlËhëB¥¶ï«£Mð@ÔÜ¢B=  [Æ/Ç¦aÊ¥MîS:qAÝ»Ð¦
 ì= ÏZäKÔpÈÚä< *2ú}HÖ
}6YÌVnèÃòr¸ú9é=}O iëÊEel ç¼Dp½;°¸Y=}»4pÃ\¢,ÐðD®lsÔéçr
= H¬MIÎ;|~¾Hû!|ð«gÇ
ð!Te,Ê«9 &w¬P*vÐ1»Û|ûH^È.t?X¯#/*eSÛÊ¤>v_ÄÝãkèczvÒdkU«Í©²p/Ãc¾*Qº²OV» 6!àáªE·°øXöa8±YöIè¿HùÞ¤cÛ
ó6{ÏMWÞFHì×øÉÑx¦°ç}ø{6Ó3­$ÏÓ¾t0dO{cø© \×4fC­^Ú4@æã½äç¸$~Ê;SÎp!é¹L½$o¸ÓµàÛ@=}%
ëG n½³(#Ñs3=}óaÅuÕz #hr¦:PnUæþ·b¸ôÀå¢"}²í¾8W¤ $´]o	4D§µüS¦ îÝ¿¸uNí,;èZlÊÙ	N%ÚUzXKþøâx²»äÉ ÆÎW5ü©i½¿ÔCÂÉN)À:$¬ØxêDøc»|÷xuá§l£© ·oaßSd= ÚüL-þy»~¿=}]äÒÑ·Ï«t±º
þÜPù¬pr}¸FÛÎv{xÖ2/u2äú*³¶ìù­z¼³ÒðÇÈÊ	È«9TµÐZNV¼ëcØÝ¸ó^&d591C=M8)¥£s5xÈÏkÞNO:G5¹'ÏÞzæò¼9j¢<U¼Ð3ãhôÁ ï+êº¦ùÜ§3ûzâ}?yÒGÄüÂk£û<ï´¾1+EªM!:©Ä6àSlÝeeìÓðslº»ÞÇE¤ñÊø]ã8íÓNÊ¹^þ4E¼Ê]Ç¼:5Ï5ãf:2^Çô(õÏ!ºÊ(üî4Ç^Kh±TÖÐPä¥óý§i­ÏÀ%ÜÇßÏÂ¹ÌøJ³¦btÏ%GÕ= ÐósDL"/Y³rfHÜvWaXLUeb[½£¸W(eb y^e= sril{zÇÎÕÐÃÂ¹¼¦«ª±´7>E@SRIL/6-(!$çîõðãâÙÜÿýø
 %23,)VOHM:;DAüùæßØÝêëôñ~wvohmZ[da®§°µ¢£Æ¿¸½ÊËÔÑàåÞ×ìéòó=MúûPUNG<9BC&41*+ÀÅ¾·ÌÉÒÓ¨­¶¯¤¡pung\Ybcx}¥ ©¬³²ÍÈÏÖÁÄ»ºy|]X_fqtkj ÷þ	íèïöáäÛÚ50'.#"=}8?[Z·wWWYÑ2=MÄ2=MÄ2½Ä2=MÄ2=MÄº24VÔ\	xix]ùÉøWIdéø±øZ1f]øaÁAøø[áAÿ¥7s¥BmEBý7j§ÖG­vGcæ_"¨Â®^dò¬f
a:©+zåúâJ*ªà2Ô'Ò-rãâTß&T(ÆO.XS&Ar2J@zéCÉFEEµsÅåÅD½£E«#%Ù%DÃãï¥CÏcFcßÑ×eZaÙWÏF=M=MÄ2=MÄ2=M$1=MÄ2=MÄôSÐ=M]m^àg6)x
ükÝ)­,÷÷l»Å?ÄÄW}1kãÇÂÀÄ'= Duq²´ØÀæDu52~ªJww+U*Õ2Ã´×Í]nDti$=MeJÄh½·¤*ð³#ÐõòËÜ<Èõ)bÑíÒKwÎÊòÕ>L'c(]*¦ö?¢Õ=}&Ñ	}B¿z&Í1ðÄ0Þ@¿¥<[tx1¢ò=}½¨m'áùüªä½)KãþàpîyïÜ\éWÂ\shnW>{ve¸Þ;nÈXG¦xaX9Y7l^3hnW.§¤³Wç?Ù­9Y·c} oQàb×u	\Ð§MøóWØ»9YwÚ#iiðmgskWW</= ÛÛgYxxg_ÛÛgYxxgÉ_ÛÛ_xxgi_ÛÛ_xxgiÑfï:[h»8eèéÊO7bÕ(îÆõ¨ô®ëÏ9X\C°»p-ÇÜlÍGuõÃ
àj¯·k=M#âãåo¸TòeÂ?ï½ñ9ã1þü*¥ÁEÝuÑüREA
BAé¥7áRÿñÆÿùåe+JªÄÔ®bëI­Ð¼M¯¨¬zfKºuk¬ÚW.öÂÁåÄ2=M=MÄ2#1=MÄ2=MÄ2QE8Ðèa³ß¨ÝµOa\´·iÕÚsÓf}ÓZe¸d^¾l×Â/[be/Þ¼·lm·= SÝÇt;´§Xá8m[÷t5Ø±ÏXæls[F]\d×^MÚn'^d¯A°TT~ÿUn,áÁÿf,þ¨§ô+NABÿä¹ËúHooqv(Þ?ò±ºv,oNù<<mñòÉ$=}I8lJü³ª
±«÷ß0ÀôE´òð£±$ïVïá-¾#-âmãJkNuNªßR.ÀB+:]Èô@´ÌåÈä%ÆÃ 4åÔ)½0F/¦DúMÍlÒ'õåR1b5¸£|³K5Ki8¬è§*B<jí2OªSjFÊ4ÈÓ|üò.Ö@ú"Û¦ F ÝÜ;Ö=M¸ÐçãÕI,Gï¢5oUýëãADë~z­P¥Pq´ª­^ú !ÿÆk/*vB&jQ"²9V¤V¨k¶LràT	ÕÈÀ¤|c µo~¬é±]ÐÚÉ)î²)Êi]kòÔïTÛ
l#Ý½*'Ø0|ðD$-8öÀí-Ô£j)v*æ1$ËÄ¦òñe*ÑÀ°Á|4+¨A»êòóª¶ª¤ë;|À©¤üm£m%OÃÓf#ÙàÈ,pS^l:&74Oo×;rá{ÕjW>ï.Y×Ðà;qªá±VÄz°ÁÉI6È:uHY~ÈÆè#÷:ªA9Ép3Ñ2®wi¸äGoðæ;úïKß¸7«o_WWsø$ºÄ1s-=}¯òEsn_xÛg_xÛg_xÛg_xÛg_xÛg_xÛGMr¶sèãfZðÒj5Ü&mÖ*ÏBB1¥Â^DKí,¹Q£ÂBfTì+ýQÚ Ì÷Å¸]5,å±Ûì\ó= y¦;ü<
«çI¢¥¢rÀþû3ç)  ÚbÏ­ù¡e´P§ª-WXÿãöZååîÓÐâ&­O£PÚ¶àE°Ü@æ|@×Å°Ý4ÀÞm0äi=M·ªñGy»íu~¾7Ì âûä{F¤qûAôSÓÇ= õÕoR¨nÙVHæ$¶^×UãojºÀÉ:Ãm#H)=}sqJÄãÐÐB¹¨&qú!°å?¿,'1mzFW^þCu3*É=}Å-äDó²Ò¹H&¥9X51pRå¿6nMkÞUVc,ØºbäpHÒ6Àáú+Àá§A_²s -2mÁÊ²Äå/»B/ùÌÌ±À²Ñó­1íµò)z±¾pb¹êºÃ	ÌC=MãÜ1Rrõ6>PmêÈ¨7¾|«ßýdÖµ¯q­;¦ã}~î:ú)æºú'hÐ¼U	'_E»{Rß=}ûÂ5Ê©u®¶ ËãjªY~ã~Qa2¯ÀÃ²\ tùóë­Â]äøcuÒ£ ÓÉÞ¤qÅÅ)óÊ¼põÊIãQ´úºÝÇ-Ï-´6·ò}¤ÂÂwþc,ÂªCµ_ùø%ìö1¶ýf+²Bd@Û9Ïlx¡ÒgùÚþÛ«{7k»ã¦> £y}|.7ê*&¾¹ê(àÐ,UA'EË{d¢"@!®I<ìLµ¡ÈÌ7íHí¼&=M¡±,-=}d\óXÄõT]ë¢>e5b}jÆAn/lZ..dWºEþã(F¹ÇÈ¨®çng[78Üô8¥6yÎÎ¹= {r¶ñÕìq²á&BHNÛíÊ.y"¼0.×#9bHb«½ëJAÔhn#½móÞ8#Q·Îª¹m= &¡³ã¼ø
JñT$ø03üsÃ¥M|$¼.Y¼Ø>	´.Eï=}[o¯ÉKt=MÜ)=MeÉ5§
¬&5]¼*0ÚÄ=}m*³ÕÅÖbÂoG°Ô]ÚAøxWÁëi©ä÷ ÙÁû=Mü:d ;[îÁ H¥]*¹jþ²ýph,Æ}ð@©¬Î@$Y>+ð	ÐÚ|^µg¨@ªÔ{gìîX§DÛ«¾=M,©¸%¥°´ÚL\.ár£rOämb³g¤=}½¹j¼ì_úåÄ?Í¸	ì4¹2yÄC[Í{Íg³=MÍqÎCN_Òçø´CÅ2ÅÀî8WÐ'Ì§÷4æFJEZNeàÞ¤ÞPí¹/lÈ¸f úì·«ìGüí©åìPÁØt¨¢!d§Z4?÷¨·g«­2üq'é¿x± ÍZA÷2ts!aÜñ/½²
+»g×÷_1.2bMªn6À@Øz4¯æFXGHçÏ4îFN?Rå?´8É~k»ò\d& ¾¾!ÊÄ[vGe×è/ªHà@= V+I_ÕsÐãIx65ÆÚÏ#rZ^º.ý.S"¢O;\M)cÓ¡ÓyÝ fI?zTHuÔ~5ÞkÅâ¢áÑÖ´àk(ï"L"4kÝ¤IÒëÇ©p Y¯¾Ü¥õ=Möx}èªo®&¦dõìý 9>ncr&ú
îCnà°;ýäJHÊÚ®ûÜISO¼ÿB)Îyß^ª¶ö
2t÷Ê0lÕ³tEâMPñ¶Ù¶×¿Slá±Æ2Öï =}ÕÖoé{Ö5fÃ)(òv¸oÅÌÍú2T&8Ë0aC+-Íï¶¹ÍsÎÇüN	ÒSÆ48¿£0üPfOºOÖú¥BCV{_I>#VVIbe ìÖi¦¿7Op¸tÂvó{ =}EÊ5tsxtèæZöå+ðþºdÏúØý°ö­Þ*ùêìq÷¬îw=}sZÆÎÇ¾)s"Q¾á$8(ü ê^5×r¤?BR¡9}@¾mÊâÏ³}¶äXu??yf$mCuÕ6°7µ6¸FQ.â¹Ï¤Ëi+ÓbSzS~:(6²ÄM9f;ÆðÆÇ6;ÖnSñ{ 8O.[VXV4OZKÆ-yÚOPn=}R3NO^¼Ut·¯Î¯Ö_P»9vóNQR%ÖãÞNNaWãYª7{[ì¼Ëò"rs¢%«ÍçÍÑnî{m¢R;Ú!}aÅØzr'YÃdõÏ5úÚCtU Oqçö^eµúSd(aÚ$âËø4¯vgÌ»Z´)Ó ¯}¬!ë©¶É=MA#P¥NDVZÍXàUÜ(æ8àHXhþxø
¨¸ÈUXOhIxK=}7¨A¸CÈ%Øèø-'(183H«X©h¯xµ£¡¨¸È»Ø¹è¿øÅÓÑ(Ç8ÍHØèø(|8zHXX^hdxbpv¨l¸jÈÚêú
*~:xJZZ\jfz= rtªnºhÊ­Z§j±z³¥ªºÊ½Ú·êÁúÃ
ÕÏ*É:ËJSZQjGzM;9ª?ºEÊ#Ú!êú
+)*/:5JðÚöêìúê
ØÞ*ä:âJ ZjüzúªºÊÿYiûyù=M©¹ÉïÙõéëùé	×Ý)ã9áI$Ù"éù	,*)096ITYRiHyN<:©@¹FÉ¾Ù¸éÂùÄ	ÖÐ)Ê9ÌI®Y¨i²y´¦ ©¹ÉYY[iey_qs©m¹gÉÙéù	)}9wIa &®¤#«#¨¤¢¢½Ç¢## ¤¨ ®#  ¦¥ ¬XcøYI&à86Ö7µwÖÚ{Ú:iÅ¢uw^ÛÐÈ·»ÐukC/·âãXÚt®oÊÊ]¿Ùó¦ºÅ7ß%\ºÅxÍÿyew5xf{¯osVoÊ
S^Y7ç = zÇ9kX8=}:Y8]9j!§]uªÅ­çm÷ ýànW` });
	var imports = { "a": wasmImports };
	this.setModule = (data) => {
		WASMAudioDecoderCommon.setModule(EmscriptenWASM, data);
	};
	this.getModule = () => WASMAudioDecoderCommon.getModule(EmscriptenWASM);
	this.instantiate = () => {
		this.getModule().then((wasm) => WebAssembly.instantiate(wasm, imports)).then((instance) => {
			const wasmExports = instance.exports;
			assignWasmExports(wasmExports);
			wasmMemory = wasmExports["j"];
			updateMemoryViews();
			initRuntime(wasmExports);
			ready();
		});
		this.ready = new Promise((resolve) => {
			ready = resolve;
		}).then(() => {
			this.HEAP = wasmMemory.buffer;
			this.malloc = _malloc;
			this.free = _free;
			this.create_decoder = _create_decoder;
			this.destroy_decoder = _destroy_decoder;
			this.decode_frame = _decode_frame;
		});
		return this;
	};
}
// node_modules/@wasm-audio-decoders/flac/src/FLACDecoder.js
function _FLACDecoder() {
	this._init = () => {
		return new this._WASMAudioDecoderCommon().instantiate(this._EmscriptenWASM, this._module).then((common) => {
			this._common = common;
			this._inputBytes = 0;
			this._outputSamples = 0;
			this._frameNumber = 0;
			this._channels = this._common.allocateTypedArray(1, Uint32Array);
			this._sampleRate = this._common.allocateTypedArray(1, Uint32Array);
			this._bitsPerSample = this._common.allocateTypedArray(1, Uint32Array);
			this._samplesDecoded = this._common.allocateTypedArray(1, Uint32Array);
			this._outputBufferPtr = this._common.allocateTypedArray(1, Uint32Array);
			this._outputBufferLen = this._common.allocateTypedArray(1, Uint32Array);
			this._errorStringPtr = this._common.allocateTypedArray(1, Uint32Array);
			this._stateStringPtr = this._common.allocateTypedArray(1, Uint32Array);
			this._decoder = this._common.wasm.create_decoder(this._channels.ptr, this._sampleRate.ptr, this._bitsPerSample.ptr, this._samplesDecoded.ptr, this._outputBufferPtr.ptr, this._outputBufferLen.ptr, this._errorStringPtr.ptr, this._stateStringPtr.ptr);
		});
	};
	Object.defineProperty(this, "ready", {
		enumerable: true,
		get: () => this._ready
	});
	this.reset = () => {
		this.free();
		return this._init();
	};
	this.free = () => {
		this._common.wasm.destroy_decoder(this._decoder);
		this._common.free();
	};
	this._decode = (data) => {
		if (!(data instanceof Uint8Array)) throw Error("Data to decode must be Uint8Array. Instead got " + typeof data);
		const input = this._common.allocateTypedArray(data.length, Uint8Array, false);
		input.buf.set(data);
		this._common.wasm.decode_frame(this._decoder, input.ptr, input.len);
		let errorMessage = [], error;
		if (this._errorStringPtr.buf[0]) errorMessage.push("Error: " + this._common.codeToString(this._errorStringPtr.buf[0]));
		if (this._stateStringPtr.buf[0]) errorMessage.push("State: " + this._common.codeToString(this._stateStringPtr.buf[0]));
		if (errorMessage.length) {
			error = errorMessage.join("; ");
			console.error("@wasm-audio-decoders/flac: \n	" + errorMessage.join("\n	"));
		}
		const output = new Float32Array(this._common.wasm.HEAP, this._outputBufferPtr.buf[0], this._outputBufferLen.buf[0]);
		const decoded = {
			error,
			outputBuffer: this._common.getOutputChannels(output, this._channels.buf[0], this._samplesDecoded.buf[0]),
			samplesDecoded: this._samplesDecoded.buf[0]
		};
		this._common.wasm.free(this._outputBufferPtr.buf[0]);
		this._outputBufferLen.buf[0] = 0;
		this._samplesDecoded.buf[0] = 0;
		return decoded;
	};
	this.decodeFrames = (frames) => {
		let outputBuffers = [], errors = [], outputSamples = 0;
		for (let i = 0; i < frames.length; i++) {
			let offset = 0;
			const data = frames[i];
			while (offset < data.length) {
				const chunk = data.subarray(offset, offset + this._MAX_INPUT_SIZE);
				offset += chunk.length;
				const decoded = this._decode(chunk);
				outputBuffers.push(decoded.outputBuffer);
				outputSamples += decoded.samplesDecoded;
				if (decoded.error) this._common.addError(errors, decoded.error, data.length, this._frameNumber, this._inputBytes, this._outputSamples);
				this._inputBytes += data.length;
				this._outputSamples += decoded.samplesDecoded;
			}
			this._frameNumber++;
		}
		return this._WASMAudioDecoderCommon.getDecodedAudioMultiChannel(errors, outputBuffers, this._channels.buf[0], outputSamples, this._sampleRate.buf[0], this._bitsPerSample.buf[0]);
	};
	this._isWebWorker = _FLACDecoder.isWebWorker;
	this._WASMAudioDecoderCommon = _FLACDecoder.WASMAudioDecoderCommon || WASMAudioDecoderCommon;
	this._EmscriptenWASM = _FLACDecoder.EmscriptenWASM || EmscriptenWASM;
	this._module = _FLACDecoder.module;
	this._MAX_INPUT_SIZE = 524280;
	this._ready = this._init();
	return this;
}
var setDecoderClass = Symbol();
var determineDecodeMethod = Symbol();
var decodeFlac = Symbol();
var decodeOggFlac = Symbol();
var placeholderDecodeMethod = Symbol();
var decodeMethod = Symbol();
var init = Symbol();
var totalSamplesDecoded = Symbol();
var FLACDecoder = class {
	constructor() {
		this._onCodec = (codec) => {
			if (codec !== "flac") throw new Error("@wasm-audio-decoders/flac does not support this codec " + codec);
		};
		new WASMAudioDecoderCommon();
		this[init]();
		this[setDecoderClass](_FLACDecoder);
	}
	[init]() {
		this[decodeMethod] = placeholderDecodeMethod;
		this[totalSamplesDecoded] = 0;
		this._codecParser = null;
	}
	[determineDecodeMethod](data) {
		if (!this._codecParser && data.length >= 4) {
			let codec = "audio/";
			if (data[0] !== 79 || data[1] !== 103 || data[2] !== 103 || data[3] !== 83) {
				codec += "flac";
				this[decodeMethod] = decodeFlac;
			} else {
				codec += "ogg";
				this[decodeMethod] = decodeOggFlac;
			}
			this._codecParser = new codec_parser_default(codec, {
				onCodec: this._onCodec,
				enableFrameCRC32: false
			});
		}
	}
	[setDecoderClass](decoderClass) {
		if (this._decoder) {
			const oldDecoder = this._decoder;
			oldDecoder.ready.then(() => oldDecoder.free());
		}
		this._decoder = new decoderClass();
		this._ready = this._decoder.ready;
	}
	[decodeFlac](flacFrames) {
		return this._decoder.decodeFrames(flacFrames.map((f) => f[data] || f));
	}
	[decodeOggFlac](oggPages) {
		const frames = oggPages.map((page) => page[codecFrames].map((f) => f[data])).flat();
		const decoded = this._decoder.decodeFrames(frames);
		const oggPage = oggPages[oggPages.length - 1];
		if (oggPage && oggPage[isLastPage]) {
			const samplesToTrim = this[totalSamplesDecoded] - oggPage[totalSamples];
			if (samplesToTrim > 0) {
				for (let i = 0; i < decoded.channelData.length; i++) decoded.channelData[i] = decoded.channelData[i].subarray(0, decoded.samplesDecoded - samplesToTrim);
				decoded.samplesDecoded -= samplesToTrim;
			}
		}
		this[totalSamplesDecoded] += decoded.samplesDecoded;
		return decoded;
	}
	[placeholderDecodeMethod]() {
		return WASMAudioDecoderCommon.getDecodedAudio([], [], 0, 0, 0);
	}
	get ready() {
		return this._ready;
	}
	async reset() {
		this[init]();
		return this._decoder.reset();
	}
	free() {
		this._decoder.free();
	}
	async decode(flacData) {
		if (this[decodeMethod] === placeholderDecodeMethod) this[determineDecodeMethod](flacData);
		return this[this[decodeMethod]]([...this._codecParser.parseChunk(flacData)]);
	}
	async flush() {
		const decoded = this[this[decodeMethod]]([...this._codecParser.flush()]);
		await this.reset();
		return decoded;
	}
	async decodeFile(flacData) {
		this[determineDecodeMethod](flacData);
		const decoded = this[this[decodeMethod]]([...this._codecParser.parseAll(flacData)]);
		await this.reset();
		return decoded;
	}
	async decodeFrames(flacFrames) {
		return this[decodeFlac](flacFrames);
	}
};
export { FLACDecoder };
