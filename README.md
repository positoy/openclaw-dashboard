# openclaw-dashboard

OpenClaw workspace를 웹에서 읽기 전용으로 탐색하는 Next.js 대시보드입니다.

## 개요

이 프로젝트는 다음 목적을 가집니다.

- `/Users/positoy/.openclaw/workspace` 디렉토리를 직접 탐색
- Markdown 파일을 선택해서 웹에서 읽기 전용으로 조회
- 왼쪽에는 file tree, 오른쪽에는 markdown viewer 표시
- 파일 편집 기능은 제공하지 않음

## 기술 스택

- Node.js 24
- Next.js 16
- TypeScript
- pnpm
- shadcn/ui
- Tailwind CSS

## 실행

```bash
pnpm install
pnpm dev
```

기본 실행 주소:

- `http://localhost:80`

## 기능

- workspace 파일 트리 표시
- Markdown 파일 클릭 시 본문 렌더링
- 폴더 포함 전체 디렉토리 구조 탐색
- 읽기 전용 뷰어

## 구조

- `src/app/page.tsx` — 메인 레이아웃
- `src/components/workspace-tree.tsx` — 파일 트리 렌더링
- `src/lib/workspace.ts` — workspace fs 접근 유틸
- `src/components/ui/*` — shadcn/ui 컴포넌트

## 참고

이 프로젝트는 OpenClaw 워크스페이스를 문서 뷰어 형태로 빠르게 훑기 위한 내부 도구입니다.
