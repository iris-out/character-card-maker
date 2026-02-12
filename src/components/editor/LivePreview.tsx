import { useEffect, useRef, useState } from 'react';
import type { CardData } from '../../lib/types';
import { generateHtml } from '../../lib/generator';
import { clsx } from 'clsx';
import { ExternalLink } from 'lucide-react';

interface LivePreviewProps {
  data: CardData;
}

export function LivePreview({ data }: LivePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [html, setHtml] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 데이터 변경 시 HTML 재생성함
  useEffect(() => {
    setHtml(generateHtml(data));
  }, [data]);

  // 아이프레임 내용 업데이트 로직임
  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { margin: 0; padding: 20px; background-color: transparent; font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif; }
                /* 미리보기를 위한 리셋임 */
                * { box-sizing: border-box; }
                /* 스크롤바 숨김 처리임 */
                ::-webkit-scrollbar { display: none; }
              </style>
            </head>
            <body>
              ${html}
              <script>
                // 링크 클릭 가로채기 스크립트임
                document.addEventListener('click', function(e) {
                  const link = e.target.closest('a');
                  if (link) {
                    e.preventDefault();
                    // 부모 창으로 메시지 전송함
                    window.parent.postMessage({ type: 'LINK_CLICK', href: link.href }, '*');
                  }
                });
              </script>
            </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [html]);

  // 아이프레임 메시지 수신 리스너임
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'LINK_CLICK') {
        const href = event.data.href;
        setToastMessage(`${href} 가 실행될 것입니다.`);
        setTimeout(() => setToastMessage(null), 3000);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="relative w-full h-full">
      <iframe
        ref={iframeRef}
        title="Live Preview"
        className="w-full h-[720px] bg-white dark:bg-zinc-950/0 rounded-lg"
        style={{ border: 'none' }}
      />

      {/* 커스텀 토스트 메시지임 */}
      <div
        className={clsx(
          "absolute top-4 left-1/2 -translate-x-1/2 bg-foreground/90 text-background px-4 py-2 rounded-full shadow-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 pointer-events-none",
          toastMessage ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        )}
      >
        <ExternalLink className="w-4 h-4" />
        {toastMessage}
      </div>
    </div>
  );
}
