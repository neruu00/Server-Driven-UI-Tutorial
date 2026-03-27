'use client';

import { useEffect, useState } from 'react';
import { fetchSduiData } from '../mocks/sdui';
import SduiRenderer from '../components/sdui/SduiRenderer';
import MobileDeviceMockup from '@/components/MobileDeviceMockup';

import SduiEditor from '@/components/SduiEditor';

export default function Home() {
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 앱 진입/화면 로드 시 서버로 SDUI API 요청
    fetchSduiData().then(data => {
      setPageData(data);
      setLoading(false);
    });
  }, []);

  return (
    <main className="min-h-screen flex flex-col xl:flex-row items-center xl:items-start justify-center gap-10 bg-gray-200 p-10">
      <MobileDeviceMockup isLoading={loading} pageData={pageData}>
        {pageData && <SduiRenderer className='flex flex-col px-4' components={pageData.components} />}
      </MobileDeviceMockup>

      <SduiEditor
        initialData={pageData}
        onApply={(newData) => setPageData(newData)}
      />
    </main>
  );
}
