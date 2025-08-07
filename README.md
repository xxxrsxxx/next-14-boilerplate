# Next.js Boilerplate

Next.js 14를 기반으로 한 모던 웹 애플리케이션 보일러 플레이트입니다.

## 기술 스택

### 핵심 기술

- **Framework**: Next.js 14.2.22
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4.1
- **Package Manager**: Yarn

### 주요 의존성

- React 18
- class-variance-authority 0.7.1
- clsx 2.1.1
- tailwind-merge 3.3.1

### 개발 도구

- ESLint
- Prettier 3.6.2
    - @trivago/prettier-plugin-sort-imports 5.2.2
    - prettier-plugin-tailwindcss 0.6.14
- TypeScript

## 프로젝트 구조

## 주요 기능

- **Standalone Mode**: `next.config.mjs`에서 `output: 'standalone'` 설정
- **Docker 지원**: 개발 및 프로덕션 환경을 위한 Docker 설정 포함
- **커스텀 Tailwind 플러그인**: 스크롤바 숨김 등 커스텀 유틸리티 클래스 지원

## 시작하기

### 개발 환경 실행

```bash
  yarn install yarn dev
```
