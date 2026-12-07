'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	readPaymentCard: { path: "/rest/payment_card_ocr", method: "POST" },
	readBusinessDoc: { path: "/rest/business_doc_ocr", method: "POST" },
};

/** 결제카드 판독 */
function readPaymentCard(input, options) {
	return request(OPS.readPaymentCard, input, options);
}

/** 사업자 서류 판독 */
function readBusinessDoc(input, options) {
	return request(OPS.readBusinessDoc, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		readPaymentCard: bind(readPaymentCard),
		readBusinessDoc: bind(readBusinessDoc),
	};
}

module.exports = readPaymentCard;
module.exports.default = readPaymentCard;
Object.assign(module.exports, { readPaymentCard, readBusinessDoc, createClient, ApickError });
