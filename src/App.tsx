import { useState } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import type { CardData } from './lib/types';
import { INITIAL_CARD_DATA } from './lib/types';
import { EditorForm } from './components/editor/EditorForm';
import { LivePreview } from './components/editor/LivePreview';
import { CodeOutput } from './components/editor/CodeOutput';
import { clsx } from 'clsx';

function App() {
  const [data, setData] = useState<CardData>(INITIAL_CARD_DATA);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  return (
    <AppLayout>
      {/* 모바일 탭 영역임 */}
      <div className="lg:hidden col-span-1 flex mb-4 bg-muted/50 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('edit')}
          className={clsx(
            "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
            activeTab === 'edit' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          편집 (Edit)
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={clsx(
            "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
            activeTab === 'preview' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          미리보기 (Preview)
        </button>
      </div>

      {/* 편집 영역임 */}
      <div className={clsx(
        "col-span-1 lg:col-span-5 flex-col gap-6",
        activeTab === 'edit' ? "flex" : "hidden lg:flex"
      )}>
        <section className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4">카드 정보 입력</h2>
          <EditorForm data={data} onChange={setData} />
        </section>

        <section className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <CodeOutput data={data} />
        </section>
      </div>

      {/* 미리보기 영역임 */}
      <div className={clsx(
        "col-span-1 lg:col-span-7 flex-col gap-6",
        activeTab === 'preview' ? "flex" : "hidden lg:flex"
      )}>
        <section className="sticky top-24">
          <div className={clsx(
            "h-fit",
            // 데스크탑: 카드 스타일임
            "lg:bg-card lg:rounded-2xl lg:p-6 lg:shadow-sm lg:border lg:border-border",
            // 모바일: 투명 배경임 (카드 속 카드 문제 해결)
            "bg-transparent p-0 border-none shadow-none"
          )}>
            <h2 className="text-lg font-semibold mb-4 flex justify-between items-center px-1 lg:px-0">
              <span>실시간 미리보기</span>
            </h2>
            <div className={clsx(
              "flex justify-center overflow-x-auto rounded-xl",
              // 데스크탑: 스타일 컨테이너임
              "lg:bg-zinc-900/5 lg:dark:bg-zinc-950/50 lg:p-4 lg:border lg:border-dashed lg:border-border",
              // 모바일: 전체 너비, 추가 패딩 없음
              "bg-transparent p-0 border-0"
            )}>
              <LivePreview data={data} />
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}

export default App;
