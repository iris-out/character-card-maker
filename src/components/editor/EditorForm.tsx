import type { CardData } from '../../lib/types';
import type { ChangeEvent } from 'react';
import { useEffect } from 'react';
import { Info, AlertTriangle, LayoutPanelLeft, Clapperboard, Gamepad2, RectangleHorizontal, Palette, Moon, Sun, Cloud } from 'lucide-react';
import { clsx } from 'clsx';

interface EditorFormProps {
    data: CardData;
    onChange: (data: CardData) => void;
}

export function EditorForm({ data, onChange }: EditorFormProps) {
    // 입력값 변경 핸들러임
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            onChange({ ...data, [name]: checked });
        } else if (name === 'tags') {
            onChange({ ...data, tags: value.split(',') });
        } else {
            onChange({ ...data, [name]: value });
        }
    };

    // 테마 변경 핸들러임
    const handleThemeChange = (theme: CardData['theme']) => {
        onChange({ ...data, theme });
    };

    // 레이아웃 변경 핸들러임
    const handleLayoutChange = (layout: CardData['layout']) => {
        onChange({ ...data, layout });
    };

    // 안전 모드 토글 함수임
    const toggleSafety = () => {
        onChange({ ...data, isUnsafe: !data.isUnsafe });
    };

    // 모드 변경 시 모델 자동 업데이트 로직임
    useEffect(() => {
        const currentMode = data.mode || 'C';
        const currentModel = data.model;

        const bModels = ['Gemini 3 Pro', 'Gemini 2.5 Pro', 'Gemini 3 Flash', 'Gemini 2.5 Flash', 'Sonnet 4.5', 'GPT-5.1'];
        const zModels = ['기본 모델 가능', 'Koji 권장'];
        const eModels = ['FREE', 'Gemini 3.0 Flash', 'Gemini 2.5 Pro', 'Gemini 3.0 Pro', 'Opus 4.6'];
        const cModels = ['프로챗 1.0 / 2.0', '하이퍼챗', '슈퍼챗 1.5 / 2.0', '파워챗'];

        if (currentMode === 'B' && !bModels.includes(currentModel)) {
            onChange({ ...data, model: bModels[0] });
        } else if (currentMode === 'Z' && !zModels.includes(currentModel)) {
            onChange({ ...data, model: zModels[0] });
        } else if (currentMode === 'E' && !eModels.includes(currentModel)) {
            onChange({ ...data, model: eModels[0] });
        } else if (currentMode === 'C' && !cModels.includes(currentModel)) {
            onChange({ ...data, model: '프로챗 1.0 / 2.0' });
        }
    }, [data.mode]);

    const tagsValue = data.tags.join(',');

    // 헬퍼 함수들임
    const getSwitchColor = () => {
        if (!data.isUnsafe) return 'bg-zinc-200 dark:bg-zinc-700';
        if (data.mode === 'Z') return 'bg-violet-500';
        if (data.mode === 'B') return 'bg-rose-500';
        if (data.mode === 'E') return 'bg-indigo-500'; // 슬레이트 블루 느낌임
        return 'bg-primary';
    };

    const getUnsafeLabel = () => {
        return data.isUnsafe ? 'NSFW (성인)' : 'SFW (전연령)';
    };

    // 상수 옵션들임
    const THEMES = [
        { id: 'obsidian', label: 'Obsidian', icon: Palette, color: 'bg-zinc-950 text-white border-zinc-800' },
        { id: 'snow', label: 'Snow', icon: Sun, color: 'bg-white text-zinc-900 border-zinc-200' },
        { id: 'midnight', label: 'Midnight', icon: Moon, color: 'bg-slate-950 text-slate-100 border-slate-800' },
        { id: 'slate', label: 'Slate', icon: Cloud, color: 'bg-zinc-900 text-zinc-100 border-zinc-700' },
    ] as const;

    const LAYOUTS = [
        { id: 'classic', label: 'Classic', icon: LayoutPanelLeft },
        { id: 'wide', label: 'Wide', icon: RectangleHorizontal },
        { id: 'rpg', label: 'RPG', icon: Gamepad2 },
        { id: 'cinema', label: 'Cinema', icon: Clapperboard },
    ] as const;

    return (
        <div className="space-y-6">

            {/* 카드 모드 선택 영역임 */}
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none">카드 모드</label>
                <select
                    name="mode"
                    value={data.mode || 'C'}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
                >
                    <option value="C">C모드</option>
                    <option value="Z">Z모드</option>
                    <option value="B">B모드</option>
                    <option value="E">E모드</option>
                </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 테마 디자인 선택기임 */}
                <div className="space-y-3">
                    <label className="text-sm font-medium leading-none flex items-center gap-2">
                        <Palette className="w-4 h-4 text-muted-foreground" /> 테마 디자인
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {THEMES.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => handleThemeChange(t.id)}
                                className={clsx(
                                    "relative flex flex-col items-center justify-center gap-1 p-2 h-16 rounded-lg border-2 transition-all text-xs font-medium",
                                    t.color,
                                    data.theme === t.id ? "border-primary ring-1 ring-primary" : "border-transparent opacity-70 hover:opacity-100"
                                )}
                            >
                                <t.icon className="w-5 h-5" />
                                {t.label}
                                {data.theme === t.id && <div className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></div>}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 레이아웃 선택기임 */}
                <div className="space-y-3">
                    <label className="text-sm font-medium leading-none flex items-center gap-2">
                        <LayoutPanelLeft className="w-4 h-4 text-muted-foreground" /> 레이아웃
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {LAYOUTS.map((l) => (
                            <button
                                key={l.id}
                                onClick={() => handleLayoutChange(l.id)}
                                className={clsx(
                                    "relative flex flex-col items-center justify-center gap-1 p-2 h-16 rounded-lg border-2 bg-muted/40 transition-all text-xs font-medium hover:bg-muted/60",
                                    data.layout === l.id ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                                )}
                            >
                                <l.icon className="w-5 h-5" />
                                {l.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="border-t border-border/50 my-4"></div>

            {/* 콘텐츠 입력 영역임 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 relative">
                    <div className="flex items-center gap-1.5 mb-2">
                        <label className="text-sm font-medium leading-none">
                            이미지 URL
                        </label>
                        <div className="relative group cursor-help">
                            <Info className="w-3.5 h-3.5 text-muted-foreground" />
                            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 bg-popover text-popover-foreground text-xs p-2 rounded-md shadow-md border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                                (특정 커뮤니티는 이미지를 먼저 업로드 후, 이미지 주소를 적어야 함)
                                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-popover"></div>
                            </div>
                        </div>
                    </div>
                    <input
                        type="text"
                        name="imageUrl"
                        value={data.imageUrl}
                        onChange={handleChange}
                        placeholder="미입력 시 기본 이미지 적용"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">
                        스토리 URL
                    </label>
                    <input
                        type="text"
                        name="linkUrl"
                        value={data.linkUrl}
                        onChange={handleChange}
                        placeholder="url 입력"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
                    />
                </div>
            </div>

            {/* 제목, 역할 및 설명 입력임 */}
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none">제목</label>
                <input
                    type="text"
                    name="title"
                    value={data.title}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                />
            </div>

            {/* RPG 모드 전용 역할 입력 (조건부 렌더링됨) */}
            {data.layout === 'rpg' && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                    <label className="text-sm font-bold leading-none text-indigo-500 flex items-center gap-1.5">
                        <Gamepad2 className="w-4 h-4" /> 역할 / 시작 설정 (RPG 전용)
                    </label>
                    <input
                        type="text"
                        name="role"
                        value={data.role || ''}
                        onChange={handleChange}
                        placeholder="예: 제국의 기사단장, 혹은 폐허가 된 서울의 생존자..."
                        className="flex h-10 w-full rounded-md border border-indigo-200 bg-indigo-50 dark:bg-indigo-950/20 dark:border-indigo-900 px-3 py-2 text-sm text-indigo-700 dark:text-indigo-400 ring-offset-background placeholder:text-indigo-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200"
                    />
                </div>
            )}

            <div className="space-y-2">
                <label className="text-sm font-medium leading-none">설명</label>
                <textarea
                    name="description"
                    value={data.description}
                    onChange={handleChange}
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 resize-none"
                />
            </div>

            {/* 취향주의 경고 입력임 */}
            <div className="space-y-2">
                <label className="text-sm font-bold leading-none text-rose-500 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> 취향주의 (선택) <span className="text-xs font-normal opacity-80">(쉼표로 구분)</span>
                </label>
                <input
                    type="text"
                    name="warnings"
                    value={data.warnings || ''}
                    onChange={handleChange}
                    placeholder="예: NTR, 유혈 (쉼표로 구분)"
                    className="flex h-10 w-full rounded-md border border-rose-200 bg-rose-50 dark:bg-rose-950/20 dark:border-rose-900 px-3 py-2 text-sm text-rose-700 dark:text-rose-400 ring-offset-background placeholder:text-rose-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 transition-all duration-200"
                />
            </div>

            {/* 태그 입력임 */}
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none">태그 <span className="text-xs font-normal text-muted-foreground">(쉼표로 구분)</span></label>
                <input
                    type="text"
                    name="tags"
                    value={tagsValue}
                    onChange={handleChange}
                    placeholder="#로맨스, #일상물"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                />
            </div>

            {/* 모델 및 안전 스위치 영역임 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">권장 모델</label>
                    <select
                        name="model"
                        value={data.model}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
                    >
                        {data.mode === 'E' ? (
                            <>
                                <option value="FREE">FREE</option>
                                <option value="Gemini 3.0 Flash">Gemini 3.0 Flash</option>
                                <option value="Gemini 2.5 Pro">Gemini 2.5 Pro</option>
                                <option value="Gemini 3.0 Pro">Gemini 3.0 Pro</option>
                                <option value="Opus 4.6">Opus 4.6</option>
                            </>
                        ) : data.mode === 'B' ? (
                            <>
                                <option value="Gemini 3 Pro">Gemini 3 Pro</option>
                                <option value="Gemini 2.5 Pro">Gemini 2.5 Pro</option>
                                <option value="Gemini 3 Flash">Gemini 3 Flash</option>
                                <option value="Gemini 2.5 Flash">Gemini 2.5 Flash</option>
                                <option value="Sonnet 4.5">Sonnet 4.5</option>
                                <option value="GPT-5.1">GPT-5.1</option>
                            </>
                        ) : data.mode === 'Z' ? (
                            <>
                                <option value="기본 모델 가능">기본 모델 가능</option>
                                <option value="Koji 권장">Koji 권장</option>
                            </>
                        ) : (
                            <>
                                <option value="프로챗 1.0 / 2.0">프로챗 1.0 / 2.0</option>
                                <option value="하이퍼챗">하이퍼챗</option>
                                <option value="슈퍼챗 1.5 / 2.0">슈퍼챗 1.5 / 2.0</option>
                                <option value="파워챗">파워챗</option>
                            </>
                        )}
                    </select>
                </div>

                <div className="flex items-center space-x-3 pt-8">
                    <button
                        role="switch"
                        aria-checked={data.isUnsafe}
                        onClick={toggleSafety}
                        className={clsx(
                            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            getSwitchColor()
                        )}
                    >
                        <span
                            className={clsx(
                                "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform",
                                data.isUnsafe ? "translate-x-5" : "translate-x-0.5"
                            )}
                        />
                    </button>
                    <label
                        className="text-sm font-medium leading-none cursor-pointer select-none"
                        onClick={toggleSafety}
                    >
                        {getUnsafeLabel()}
                    </label>
                </div>
            </div>

            {/* 코멘트 영역임 */}
            <div className="space-y-2">
                <label className="text-sm font-medium leading-none">코멘트</label>
                <textarea
                    name="dialogue"
                    value={data.dialogue}
                    onChange={handleChange}
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200 resize-none font-mono"
                />
            </div>
        </div>
    );
}
