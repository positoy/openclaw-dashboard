# openclaw-dashboard

OpenClaw workspace를 웹에서 읽기 전용으로 탐색하는 Next.js 대시보드입니다.

## 개요

이 프로젝트는 다음 목적을 가집니다.

- `/Users/positoy/.openclaw/workspace` 디렉토리를 직접 탐색
- 텍스트 파일을 선택해서 웹에서 읽기 전용으로 조회
- 왼쪽에는 file tree, 오른쪽에는 viewer 표시
- 파일 편집 기능은 제공하지 않음

## 기술 스택

- Node.js 24
- Next.js 16
- TypeScript
- pnpm
- react-aria-components
- shadcn/ui
- Tailwind CSS

## 실행

```bash
pnpm install
pnpm dev
```

기본 실행 주소:

- `http://localhost:3000`

## 기능

- `/Users/positoy/.openclaw/workspace`를 루트로 한 파일 트리 표시
- 텍스트 파일만 트리에 표시하고 `.openclaw`, `.git`, `node_modules` 같은 내부 디렉토리는 숨김
- 파일을 한 번 클릭하면 오른쪽 뷰어에 즉시 열림
- Markdown 파일은 렌더링해서 표시하고, 그 외 텍스트 파일은 plain text로 표시
- 폴더 포함 전체 디렉토리 구조 탐색
- 읽기 전용 뷰어
- 시스템 sans 폰트 스택 사용

## 구조

- `src/app/page.tsx` — 메인 레이아웃
- `src/components/workspace-tree.tsx` — react-aria 기반 파일 트리 렌더링
- `src/lib/workspace.ts` — workspace fs 접근 및 텍스트 파일 필터링
- `src/lib/workspace-shared.ts` — 공유 타입 및 파일 경로 헬퍼
- `src/components/ui/*` — shadcn/ui 컴포넌트

## 참고

이 프로젝트는 OpenClaw 워크스페이스를 문서 뷰어 형태로 빠르게 훑기 위한 내부 도구입니다.
