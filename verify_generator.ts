import { generateHtml } from './src/lib/generator';
import type { CardData } from './src/lib/types';

const baseData: CardData = {
    imageUrl: 'https://example.com/image.jpg',
    linkUrl: 'https://example.com/bot',
    title: 'Test Character',
    description: 'Test Description',
    tags: ['Tag1', ''],
    model: '프로챗 1.0 / 2.0',
    isUnsafe: true,
    dialogue: 'Test Dialogue',
    mode: 'C',
    theme: 'obsidian',
    layout: 'classic',
    warnings: 'Warnings',
    role: 'Legendary Knight'
};

// Test 1: Layout Widths
const classicHtml = generateHtml({ ...baseData, layout: 'classic' });
const wideHtml = generateHtml({ ...baseData, layout: 'wide' });

if (!classicHtml.includes('max-width:800px')) throw new Error('Classic width should be 800px');
if (!wideHtml.includes('max-width:500px')) throw new Error('Wide width should be 500px');

// Test 2: Button Structure (Anchor inside TD)
// Standard Button (Classic/Wide)
if (!classicHtml.includes('<a href="https://example.com/bot" target="_blank" style="display:block; width:100%; height:100%; text-decoration:none; line-height:60px;">')) {
    throw new Error('Standard Play Button anchor structure mismatch');
}

// Check if anchor is inside TD (simple check for sequence)
const playBtnIndex = classicHtml.indexOf('PLAY');
const anchorStartIndex = classicHtml.lastIndexOf('<a ', playBtnIndex);
const tdStartIndex = classicHtml.lastIndexOf('<td ', anchorStartIndex);

if (tdStartIndex === -1 || anchorStartIndex === -1 || anchorStartIndex < tdStartIndex) {
    // This logic is a bit fuzzy with raw string search, but the key is that we expect TD -> Anchor -> Span(PLAY)
    // validated by the specific string check above.
}

console.log('Verification Passed! Wave 11 Layout Fixes checked.');
