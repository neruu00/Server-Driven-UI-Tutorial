import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';

// 삽입 가능한 컴포넌트들의 기본 템플릿 모음
const COMPONENT_TEMPLATES: Record<string, any> = {
  Header: {
    type: 'Header',
    props: {
      userName: '새로운유저',
      profileImageUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=New',
      greeting: '반갑습니다,'
    }
  },
  BalanceCard: {
    type: 'BalanceCard',
    props: {
      accountName: '새로운 계좌',
      accountNumber: '1000-0000-0000',
      balance: 0,
      currency: 'KRW',
      theme: 'gray',
      childComponents: []
    }
  },
  ActionGrid: {
    type: 'ActionGrid',
    props: {
      actions: [
        { id: '1', label: '액션1', icon: '⚡', actionUrl: '/' },
        { id: '2', label: '액션2', icon: '🔥', actionUrl: '/' },
      ]
    }
  },
  PromoCard: {
    type: 'PromoCard',
    props: {
      title: '새로운 프로모션',
      subtitle: '클릭해보세요',
      imageUrl: '🎁',
      backgroundColor: '#f3f4f6'
    }
  },
  SectionTitle: {
    type: 'SectionTitle',
    props: {
      title: '새로운 섹션',
      actionLabel: '전체보기',
      actionUrl: '/'
    }
  },
  TransactionList: {
    type: 'TransactionList',
    props: {
      transactions: [
        { id: 'new_1', title: '새로운 내역', amount: 1000, date: '방금 전', isPositive: true }
      ]
    }
  },
  Button: {
    type: 'Button',
    props: {
      label: '새로운 버튼',
      theme: 'light',
      fullWidth: true
    }
  }
};

interface SduiEditorProps {
  initialData: any;
  onApply: (data: any) => void;
}

export default function SduiEditor({ initialData, onApply }: SduiEditorProps) {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // 초기 데이터 주입
  useEffect(() => {
    if (initialData && !jsonText) {
      setJsonText(JSON.stringify(initialData, null, 2));
    }
  }, [initialData]);

  const handleApply = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setError(null);
      setSuccess(true);
      onApply(parsed);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err: any) {
      setError('JSON 형식이 올바르지 않습니다. 쉼표(,)나 괄호의 짝이 맞는지 확인해주세요.');
      setSuccess(false);
    }
  };

  const handleInsertComponent = (templateKey: string) => {
    try {
      // 현재 텍스트를 파싱해서 마지막에 추가
      const parsed = JSON.parse(jsonText);
      if (!parsed.components || !Array.isArray(parsed.components)) {
        parsed.components = [];
      }
      parsed.components.push(COMPONENT_TEMPLATES[templateKey]);
      
      const newJsonText = JSON.stringify(parsed, null, 2);
      setJsonText(newJsonText);
      setError(null);
    } catch (err: any) {
      setError('컴포넌트 삽입 실패: JSON 형식이 올바르지 않아 새로운 컴포넌트를 추가할 수 없습니다.');
    }
  };

  return (
    <div className="flex flex-col w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-200 h-[800px] overflow-hidden">
      
      {/* 툴바 / 액션 파트 */}
      <div className="p-4 bg-gray-50 border-b border-gray-200 shrink-0">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">SDUI JSON 코어 에디터</h2>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors shadow-sm"
          >
            화면에 반영하기
          </button>
        </div>

        {/* 컴포넌트 추가 버튼 그룹 */}
        <div>
          <span className="text-xs font-bold text-gray-500 mb-2 block">컴포넌트 삽입 (배열 끝에 추가)</span>
          <div className="flex flex-wrap gap-2">
            {Object.keys(COMPONENT_TEMPLATES).map((key) => (
              <button
                key={key}
                onClick={() => handleInsertComponent(key)}
                className="px-3 py-1.5 text-xs font-medium bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors shadow-sm"
              >
                + {key}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 에러/성공 알림 */}
      {error && (
        <div className="px-4 py-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium">
          ⚠️ {error}
        </div>
      )}
      {success && !error && (
        <div className="px-4 py-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-sm font-medium">
          ✅ 성공적으로 반영되었습니다!
        </div>
      )}

      {/* 모나코 코드 에디터 */}
      <div className="flex-1 relative pt-4 pb-8">
        <Editor
          height="100%"
          defaultLanguage="json"
          value={jsonText}
          onChange={(val: string | undefined) => setJsonText(val || '')}
          theme="light"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            formatOnPaste: true,
            scrollBeyondLastLine: false,
            tabSize: 2,
            padding: { top: 16, bottom: 40 }
          }}
        />
      </div>
    </div>
  );
}
