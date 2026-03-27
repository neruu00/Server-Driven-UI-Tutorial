// src/mocks/sdui.ts

/**
 * Server-Driven UI (SDUI) Mock Data
 *
 * SDUI(Server-Driven UI)는 화면 구성을 나타내는 데이터 위젯 단위별로
 * 서버에서 클라이언트로 내려주어, 클라이언트 빌드(앱 업데이트 등) 없이도
 * 즉각적으로 화면 레이아웃과 구성을 변경할 수 있는 아키텍처 패턴입니다.
 *
 * 아래의 JSON 데이터는 서버가 응답으로 주는 SDUI 스키마를 모방한 것입니다.
 * 각 객체는 고유한 `type`을 가지며, 클라이언트는 이 `type`에 맞는 컴포넌트를 매핑하여 UI를 동적으로 그립니다.
 */
export const fetchSduiData = async () => {
  // 실제 환경에서는 이 부분이 fetch('https://api.example.com/sdui/home') 등 서버 API 호출로 대체됩니다.
  // 시뮬레이션을 위해 약간의 딜레이를 줍니다.
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    // 전체 페이지 설정 데이터
    pageContext: {
      backgroundColor: '#f9fafb', // gray-50
      title: '홈',
    },
    // 화면에 렌더링 될 컴포넌트들의 순서와 속성 정보 (핵심)
    // 서버가 이 배열의 순서를 바꾸면 클라이언트의 앱 화면 순서도 바뀌게 됩니다.
    components: [
      {
        /** 1. 헤더 (사용자 정보 인사말) */
        type: 'Header',
        props: {
          userName: '김프로토스',
          profileImageUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix', // 임의의 아바타 이미지
          greeting: '안녕하세요,',
        },
      },
      {
        /** 2. 메인 통장 잔고 카드 */
        type: 'BalanceCard',
        props: {
          accountName: '리시브뱅크 통장',
          accountNumber: '1000-1234-5678',
          balance: 15400000,
          currency: 'KRW',
          theme: 'blue', // UI의 모양/테마도 서버에서 결정할 수 있습니다
          // 내부에 들어갈 자식 컴포넌트들도 서버에서 결정! (Nested SDUI)
          childComponents: [
            {
              type: 'Button',
              props: {
                label: '이체하기',
                theme: 'light',
                fullWidth: true,
              },
            },
          ],
        },
      },
      {
        /** 3. 바로가기 액션 그리드 */
        type: 'ActionGrid',
        props: {
          actions: [
            { id: 'transfer', label: '송금', icon: '💸', actionUrl: '/transfer' },
            { id: 'charge', label: '채우기', icon: '➕', actionUrl: '/charge' },
            { id: 'credit', label: '신용', icon: '💎', actionUrl: '/credit' },
            { id: 'history', label: '내역', icon: '📄', actionUrl: '/history' },
          ],
        },
      },
      {
        /** 4. 예적금 계좌 추가 카드 (서버 이벤트/프로모션용) */
        type: 'PromoCard',
        props: {
          title: '적금 시작하기',
          subtitle: '연 4.5% 최고 이자',
          imageUrl: '💰',
          backgroundColor: '#fffbeb', // amber-50
        },
      },
      {
        /** 5. 섹션 타이틀 */
        type: 'SectionTitle',
        props: {
          title: '최근 이체 내역',
          actionLabel: '더보기',
          actionUrl: '/transactions',
        },
      },
      {
        /** 6. 거래 내역 리스트 */
        type: 'TransactionList',
        props: {
          transactions: [
            { id: 't1', title: '카카오페이 충전', amount: -50000, date: '오늘 14:30' },
            { id: 't2', title: '배달의민족', amount: -21000, date: '어제 19:40' },
            { id: 't3', title: '급여 입금', amount: 3500000, date: '10.25', isPositive: true },
            { id: 't4', title: '스타벅스', amount: -4500, date: '10.24' },
          ],
        },
      },
    ],
  };
};
