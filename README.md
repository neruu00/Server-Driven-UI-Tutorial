# SDUI Fintech Demo: Server-Driven UI Playground

<img width="1248" height="889" alt="image" src="https://github.com/user-attachments/assets/7a5f47ff-ba89-4755-8cea-8bb6011634de" />


이 프로젝트는 **Server-Driven UI (SDUI)** 아키텍처를 실습하고 테스트할 수 있는 핀테크 애플리케이션 데모입니다. 서버에서 내려주는 JSON 스키마를 통해 앱의 레이아웃과 UI 컴포넌트를 실시간으로 제어하는 핵심 원리를 보여줍니다.

## 주요 기능

- **실시간 SDUI 렌더링**: 서버에서 정의한 JSON 구조에 따라 화면이 동적으로 빌드됩니다.
- **Monaco 기반 JSON 에디터**: VS Code와 동일한 엔진을 사용하여 SDUI 데이터를 실시간으로 편집하고 화면에 즉각 반영할 수 있습니다.
- **모바일 디바이스 목업**: 실제 스마트폰(iPhone 규격) 환경에서의 UI를 시뮬레이션합니다.
- **중첩(Nested) 컴포넌트 지원**: 컴포넌트 내부에 또 다른 SDUI 컴포넌트를 조립할 수 있는 유연한 구조를 가집니다. (예: `BalanceCard` 내부의 동적 버튼)
- **컴포넌트 스니펫 삽입**: 에디터 상단 버튼을 통해 새로운 UI 블록을 손쉽게 추가할 수 있습니다.

## 기술 스택

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Editor**: [@monaco-editor/react](https://www.npmjs.com/package/@monaco-editor/react)

## 프로젝트 구조

```text
src/
├── app/
│   └── page.tsx           # 메인 진입점 및 레이아웃 관리
├── components/
│   ├── sdui/              # SDUI 핵심 컴포넌트 및 추상화 레이어
│   │   ├── SduiRenderer.tsx  # 데이터-컴포넌트 매핑 및 동적 렌더링 엔진
│   │   └── ... (Header, BalanceCard, Button 등 개별 위젯)
│   ├── MobileDeviceMockup.tsx # 모바일 기기 시뮬레이터 UI
│   └── SduiEditor.tsx        # Monaco 기반 실시간 JSON 편집 컴포넌트
└── mocks/
    └── sdui.ts            # 초기 SDUI Mock 데이터 스키마
```

## 시작하기

### 1. 패키지 설치
```bash
pnpm install
```

### 2. 개발 서버 실행
```bash
pnpm dev
```
이후 `http://localhost:3000`에 접속하여 실시간 에디터를 테스트해보세요.

## 사용 방법

1.  좌측 하단 목업에서 현재 렌더링된 스마트폰 화면을 확인합니다.
2.  우측 **SDUI JSON 코어 에디터**에서 원하는 컴포넌트의 속성(`props`)이나 순서를 변경합니다.
3.  상단의 **[+ Header]**, **[+ BalanceCard]** 버튼을 눌러 새로운 컴포넌트를 배열 끝에 추가해봅니다.
4.  **[화면에 반영하기]** 버튼을 클릭하면 수정한 내용이 즉시 좌측 화면에 렌더링됩니다.
