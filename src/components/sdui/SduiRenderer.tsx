import React from 'react';
import Header from './Header';
import BalanceCard from './BalanceCard';
import ActionGrid from './ActionGrid';
import PromoCard from './PromoCard';
import SectionTitle from './SectionTitle';
import TransactionList from './TransactionList';
import Button from './Button';

// -------------------------------------------------------------
// [2] 컴포넌트 레지스트리 (Registry) - SDUI 코어 
// -------------------------------------------------------------
// "타입 문자열(String)" 과 "실제 React 컴포넌트(Function)"를 연결하는 사전입니다.
// 서버는 단순히 `{ type: "Header" }` 라고 문자열만 주고, 실제 구현체는 이 사전을 통해 찾습니다.
const ComponentRegistry: Record<string, React.FC<any>> = {
  Header,
  BalanceCard,
  ActionGrid,
  PromoCard,
  SectionTitle,
  TransactionList,
  Button
};

// -------------------------------------------------------------
// [3] SDUI 렌더러 (동적 렌더링 엔진)
// -------------------------------------------------------------
/**
 * 서버에서 받아온 컴포넌트 JSON 배열을 순회하며 매칭되는 컴포넌트를 그립니다.
 * 화면의 순서, 구성 요소 유무, 데이터 등을 클라이언트 수정 없이 서버의 응답만으로 통제하게 됩니다.
 */
export default function SduiRenderer({ className, components }: { className?: string, components: any[] }) {
  return (
    <div className={`${className}`}>
      {components.map((comp, index) => {
        // 서버가 내려준 type을 기반으로 레지스트리에서 컴포넌트를 꺼냅니다.
        const Component = ComponentRegistry[comp.type];

        if (!Component) {
          // 서버에서 새로운 신규 모듈을 추가했으나, 유저가 앱을 업데이트하지 않아 
          // 클라이언트에 해당 컴포넌트 코드가 없는 경우 에러를 내뿜지 않고 무시(Fallback)합니다.
          console.warn(`[SDUI] 정의되지 않거나 지원하지 않는 컴포넌트 타입입니다: ${comp.type}`);
          return null;
        }

        // 컴포넌트를 찾았다면 서버가 내려준 다양한 props를 화면에 주입하여 그립니다.
        return <Component key={`${comp.type}-${index}`} {...comp.props} />;
      })}
    </div>
  );
}
