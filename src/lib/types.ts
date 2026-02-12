export interface CardData {
    imageUrl: string; // 이미지 URL임
    linkUrl: string; // 봇/스토리 URL임
    title: string; // 캐릭터/카드 제목임
    description: string; // 설명 텍스트임
    tags: string[]; // 태그 목록임
    model: string; // 사용하는 AI 모델임
    isUnsafe: boolean; // 후방주의 여부임
    dialogue: string; // 대화 예시/코멘트임
    mode: 'C' | 'Z' | 'B' | 'E'; // 카드 모드 (C, Z, B, E)임
    theme: 'obsidian' | 'snow' | 'midnight' | 'slate'; // UI 테마임
    layout: 'classic' | 'wide' | 'rpg' | 'cinema'; // 카드 레이아웃임
    warnings: string; // 취향주의 경고 문구임
    role: string; // RPG 모드용 역할/설정임
}

export const INITIAL_CARD_DATA: CardData = {
    imageUrl: '',
    linkUrl: '',
    title: '',
    description: '',
    tags: [],
    model: '프로챗 1.0 / 2.0',
    isUnsafe: false,
    dialogue: '',
    mode: 'C',
    theme: 'obsidian',
    layout: 'classic',
    warnings: '',
    role: '',
};
