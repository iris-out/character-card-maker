import type { CardData } from '../../lib/types';
import { generateHtml } from '../../lib/generator';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CodeOutputProps {
    data: CardData;
}

export function CodeOutput({ data }: CodeOutputProps) {
    const html = generateHtml(data);
    const [copied, setCopied] = useState(false);

    // 클립보드 복사 핸들러임
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(html);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">HTML 코드 (복사용)</h2>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? '복사됨!' : 'HTML 복사'}
                </button>
            </div>

            <div className="relative">
                <textarea
                    readOnly
                    value={html}
                    className="w-full h-48 p-4 font-mono text-xs bg-muted/50 text-muted-foreground rounded-lg border border-border resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </div>
            <p className="text-xs text-muted-foreground">
                * 이 코드를 복사하여 글쓰기 창의 HTML 편집기(PC 권장)에 붙여넣으세요.
            </p>
        </div>
    );
}
