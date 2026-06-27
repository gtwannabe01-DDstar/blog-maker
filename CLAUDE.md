# Blog Maker

Markdown 파일을 읽어 정적 블로그 웹사이트로 변환하는 프로젝트.

## 기술 스택

- **HTML / CSS / JavaScript** (프레임워크 없음, 순수 바닐라)
- Markdown 파싱: 자체 구현 또는 경량 라이브러리(marked.js 등)
- 빌드 도구 없음 — 브라우저에서 바로 실행 가능

## 핵심 요구사항

- `.md` 파일을 읽고 HTML 블로그 페이지로 렌더링
- 다크모드 / 라이트모드 전환 지원
- 모바일 반응형 디자인
- 깔끔하고 읽기 좋은 타이포그래피

## 프로젝트 구조

```
blog-maker/
├── index.html          # 메인 페이지 (글 목록)
├── post.html           # 개별 포스트 페이지
├── css/
│   └── style.css       # 전체 스타일 (다크모드 포함)
├── js/
│   ├── main.js         # 글 목록 로딩·렌더링
│   ├── post.js         # 개별 포스트 렌더링
│   └── marked.min.js   # Markdown 파서
└── posts/              # .md 블로그 글 저장 폴더
    └── *.md
```

## Markdown 글 형식

각 `.md` 파일 상단에 YAML frontmatter 사용:

```yaml
---
title: 글 제목
date: 2026-06-27
tags: [태그1, 태그2]
summary: 한 줄 요약
---
```

## 컨벤션

- CSS 변수로 색상 관리 (`--bg`, `--text`, `--accent` 등)
- 다크모드는 `[data-theme="dark"]` 선택자 사용
- 시스템 설정 우선 → 사용자 토글로 오버라이드
- 한국어 기본, 코드/변수명은 영어
