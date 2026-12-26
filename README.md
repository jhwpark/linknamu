# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 기능

- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 링크별 클릭 수 집계
- 다크모드: 시스템 설정 자동 적용 (화면에서 직접 바꾸는 토글은 예정)

## 기술 스택

- Next.js 14 (App Router), TypeScript
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)

## 시작하기

### 준비물

- Node.js 18.17 이상
- MongoDB Atlas 클러스터와 접속 문자열

### 실행

1. 패키지를 설치합니다.

   ```bash
   npm install
   ```

2. 프로젝트 루트에 `.env.local` 파일을 만들고 접속 문자열을 넣습니다. 이 파일은 커밋하지 않습니다.

   ```
   MONGODB_URI=<Atlas 접속 문자열>
   ```

3. Atlas의 Network Access에서 현재 IP를 허용합니다.

4. 개발 서버를 실행하고 <http://localhost:3000>을 엽니다.

   ```bash
   npm run dev
   ```

### 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | 코드 검사 |

## 내용 수정

- **프로필**: `src/app/page.tsx`의 `profile`
- **링크**: `src/lib/links.ts`의 `links`. `id`는 클릭 수를 저장하는 키이므로, 제목이나 주소를 바꿔도 `id`는 그대로 두세요.

## 클릭 수 저장

클릭 수는 MongoDB의 `linknamu` 데이터베이스, `clicks` 컬렉션에 저장됩니다.

저장에 실패해도 화면의 숫자는 올라갑니다. 실제로 저장됐는지는 페이지를 새로고침하거나 서버 로그를 확인하세요.

## Vercel 배포

1. Vercel 프로젝트의 환경 변수에 `MONGODB_URI`를 등록합니다.
2. Atlas가 Vercel의 접속을 받도록 설정합니다. Vercel은 기본적으로 출발 IP가 고정되지 않으므로, 로컬 IP만 허용하면 클릭 수가 저장되지 않습니다.
   - Atlas의 Vercel 연동을 사용하거나, Network Access에서 `0.0.0.0/0`을 허용합니다.
   - `0.0.0.0/0`은 어디에서든 접속을 시도할 수 있게 합니다. 강한 비밀번호를 쓰고, DB 사용자에게는 필요한 최소 권한만 주세요.
