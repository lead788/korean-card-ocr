# korean-card-ocr — 결제카드·사업자 서류 판독(OCR) (Payment card and business document OCR)

[![npm](https://img.shields.io/npm/v/korean-card-ocr.svg)](https://www.npmjs.com/package/korean-card-ocr) [![license](https://img.shields.io/npm/l/korean-card-ocr.svg)](LICENSE)

**결제카드와 사업자 서류 이미지를 판독하는 Node.js 라이브러리.** OCR for payment cards and Korean business documents.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr) · [개발가이드](https://apick.app/dev_guide/payment_card_ocr?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-card-ocr
```

```js
const { readPaymentCard } = require('korean-card-ocr');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await readPaymentCard({ image: 'sample-image' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await readPaymentCard({ image: 'sample-image' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**결제카드 판독** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/payment_card_ocr/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/payment_card_ocr \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [결제카드 판독 개발가이드](https://apick.app/dev_guide/payment_card_ocr?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-card-ocr` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-card-ocr').readPaymentCard({'image':'sample-image'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { readPaymentCard } = require('korean-card-ocr');

const result = await readPaymentCard({ image: 'sample-image' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `readPaymentCard()` | 결제카드 판독 | 15P |
| `readBusinessDoc()` | 사업자 서류 판독 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `readPaymentCard(input, options?)` — 결제카드 판독

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 카드 앞면 사진입니다. |

응답 예시:

```json
{
  "data": {
    "card_number": "123456******7890",
    "card_number_last4": "7890",
    "card_number_first6": "123456",
    "expiry": "08/29",
    "expiry_month": 8,
    "expiry_year": 2029,
    "cardholder": "HONG GILDONG",
    "checks": {
      "카드번호_형식": true,
      "카드번호_Luhn": true
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 1820,
    "pl_id": 108611
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 판독할 이미지(image)가 없습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 422 | - | 이미지에서 글자를 읽지 못했습니다. … |
| 422 | - | 카드번호를 찾지 못했습니다. … |
| 424 | - | 카드를 판독하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `readBusinessDoc(input, options?)` — 사업자 서류 판독

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서 가운데 한 장의 사진입니다. 등기부는 법인 정보가 적힌 첫 면을 보냅니다. |
| `doc_type` | string | 선택 | 문서 종류입니다. `auto`(기본, 자동 판별)·`business_registration`(사업자등록증)·`ecommerce_registration`(통신판매업 신고증)·`corporate_registry`(법인 등기사항증명서)·`seal_certificate`(인감증명서)·`tax_payment_cert`(납세증명서) 중 하나입니다. |
| `check_status` | string | 선택 | `1`이면 사업자등록번호로 현재 사업자 상태와 과세유형을 함께 확인합니다. 추가 요금이 없습니다. 등기부·인감증명서·납세증명서에는 적용 대상 밖입니다. |
| `include_text` | string | 선택 | `1`이면 서류에서 읽은 전체 글자를 `data.text`로 함께 돌려줍니다. |
| `include_sensitive` | string | 선택 | `1`이면 인감증명서·납세증명서의 `fields.주민등록번호`에 원문을 담고 가린 값을 `data.masked_fields`에 함께 돌려줍니다. `include_text` 원문은 그대로 가립니다. |

응답 예시:

```json
{
  "data": {
    "doc_type": "사업자등록증",
    "fields": {
      "사업자등록번호": "123-45-67891",
      "과세유형": "일반과세자",
      "상호": "에이픽상회",
      "대표자": "홍길동",
      "생년월일": "1985-03-12",
      "개업연월일": "2021-06-01",
      "법인등록번호": "",
      "사업장소재지": "서울특별시 강남구 테헤란로 100, 5층",
      "본점소재지": "",
      "업태": "도매 및 소매업",
      "종목": "전자상거래 소매업",
      "발급사유": "신규",
      "공동사업자": "",
      "전자세금계산서전자우편": "tax@example.com",
      "발급일자": "2021-06-03",
      "발급기관": "강남세무서장"
    },
    "checks": {
      "사업자등록번호_형식": true,
      "사업자등록번호_검증숫자": true,
      "문서종류_일치": true
    },
    "missing": [],
    "business_kind": "개인",
    "status": {
      "조회결과": "확인",
      "사업자상태": "계속사업자",
      "과세유형": "부가가치세 일반과세자",
      "폐업일": ""
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 20,
    "ms": 2310,
    "pl_id": 108611
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 판독할 이미지(image)가 없습니다. |
| 400 | - | 이미지 형식의 파일만 보낼 수 있습니다. |
| 400 | - | 문서 종류(doc_type)는 auto·business_registration·ecommerce_registration·corporate_registry·seal_certificate·tax_payment_cert 중 하나입니다. |
| 422 | - | 이미지에서 글자를 읽지 못했습니다. … |
| 422 | - | 사업자등록증·통신판매업 신고증·법인 등기사항증명서·인감증명서·납세증명서를 찾지 못했습니다. … |
| 424 | - | 서류를 판독하지 못했습니다. 잠시 후 다시 시도해 주세요. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**이미지는 어떻게 넘기나요?**

이미지를 `Buffer`, `Uint8Array`, `Blob` 또는 `{ path }` 형태로 전달합니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-ocr | [npm](https://www.npmjs.com/package/korean-ocr) | [GitHub](https://github.com/lead788/korean-ocr) |
| korean-id-ocr | [npm](https://www.npmjs.com/package/korean-id-ocr) | [GitHub](https://github.com/lead788/korean-id-ocr) |

## 링크

- [개발가이드](https://apick.app/dev_guide/payment_card_ocr?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-card-ocr)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
