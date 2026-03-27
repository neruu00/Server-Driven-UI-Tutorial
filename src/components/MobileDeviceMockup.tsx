export default function MobileDeviceMockup({
    children,
    isLoading,
    pageData,
}: {
    children: React.ReactNode;
    isLoading?: boolean;
    pageData?: any;
}) {
    const backgroundColor = pageData?.pageContext?.backgroundColor || '#f9fafb';

    return (
        <div className="shrink-0 flex items-center justify-center">
            <div
                className="w-[390px] h-[844px] overflow-hidden shadow-2xl rounded-[3rem] border-[10px] border-gray-900 relative flex flex-col"
                style={{ backgroundColor }}
            >
                {/* 모바일 상단 상태바 디자인 (Mock) */}
                <div className="h-7 w-full shrink-0 flex justify-between items-center px-6 pt-3 bg-transparent z-10 sticky top-0">
                    <span className="text-[13px] font-bold text-gray-800">9:41</span>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-4 h-3.5 border-[2px] border-gray-800 rounded-sm"></div>
                        <div className="w-4 h-3.5 bg-gray-800 rounded-sm"></div>
                        <div className="w-5 h-3 bg-gray-800 rounded-sm relative">
                            <div className="absolute right-0 top-1/2 -mt-1 -mr-0.5 w-1 h-2 bg-gray-800 rounded-r-sm"></div>
                        </div>
                    </div>
                </div>

                {/* --- [핵심] SDUI 렌더러 --- */}
                {/* 이 부분 영역 전체는 전적으로 pageData.components(서버 응답)에 의해 그려집니다. */}

                {isLoading ? (<div className="flex-1 flex flex-col items-center justify-center text-gray-400" style={{ backgroundColor }}>
                    <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mb-4"></div>
                    <p className="font-medium text-sm text-gray-500">화면 구성을 가져오는 중...</p>
                    <p className="text-xs mt-2 opacity-70">Server-Driven UI 로딩 (API 모방)</p>
                </div>) : (
                    <div className="flex-1 overflow-y-auto pb-24 pt-4 custom-scrollbar">
                        <style jsx>{`
                            .custom-scrollbar::-webkit-scrollbar {
                                width: 2px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-track {
                                background: transparent;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb {
                                background: #cbd5e1;
                                border-radius: 10px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                                background: #94a3b8;
                            }
                        `}</style>
                        {children}
                    </div>
                )}

                {/* 모바일 하단 홈 인디케이터 (Mock) */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-gray-900 rounded-full"></div>
            </div>
        </div>
    );
}
