export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface ReadPaymentCardInput {
	/** 카드 앞면 사진입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 결제카드 판독 */
export function readPaymentCard(input: ReadPaymentCardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ReadBusinessDocInput {
	/** 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서 가운데 한 장의 사진입니다. 등기부는 법인 정보가 적힌 첫 면을 보냅니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 문서 종류입니다. `auto`(기본, 자동 판별)·`business_registration`(사업자등록증)·`ecommerce_registration`(통신판매업 신고증)·`corporate_registry`(법인 등기사항증명서)·`seal_certificate`(인감증명서)·`tax_payment_cert`(납세증명서) 중 하나입니다. */
	doc_type?: string;
	/** `1`이면 사업자등록번호로 현재 사업자 상태와 과세유형을 함께 확인합니다. 추가 요금이 없습니다. 등기부·인감증명서·납세증명서에는 적용 대상 밖입니다. */
	check_status?: string;
	/** `1`이면 서류에서 읽은 전체 글자를 `data.text`로 함께 돌려줍니다. */
	include_text?: string;
	/** `1`이면 인감증명서·납세증명서의 `fields.주민등록번호`에 원문을 담고 가린 값을 `data.masked_fields`에 함께 돌려줍니다. `include_text` 원문은 그대로 가립니다. */
	include_sensitive?: string;
}
/** 사업자 서류 판독 */
export function readBusinessDoc(input: ReadBusinessDocInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	readPaymentCard(input: ReadPaymentCardInput, options?: ApickOptions): Promise<ApickResponse>;
	readBusinessDoc(input: ReadBusinessDocInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof readPaymentCard;
export default main;
