import type { CardData } from './types';

export function generateHtml(data: CardData): string {
  // 안전한 기본값 설정임
  const title = data.title || '제목 없음';
  const desc = data.description || '설명이 없습니다.';
  const dialogue = data.dialogue || '코멘트가 없습니다.';
  const imageUrl = data.imageUrl || 'https://placehold.co/400x400/18181b/ffffff?text=No+Image';
  const linkUrl = data.linkUrl || '#';
  const model = data.model || '프로챗 1.0 / 2.0';
  const mode = data.mode || 'C';
  const theme = data.theme || 'obsidian';
  const layout = data.layout || 'classic';
  const warnings = data.warnings || '';
  const role = data.role || '설정 없음';

  // 테마 색상 정의함
  let bgMain = '#0a0a0b';
  let bgSub = '#161618';
  let textMain = '#ffffff';
  let textSub = '#a1a1aa';
  let border = '#27272a';

  // 테마 로직임
  switch (theme) {
    case 'snow':
      bgMain = '#ffffff';
      bgSub = '#f4f4f5';
      textMain = '#18181b';
      textSub = '#71717a';
      border = '#e4e4e7';
      break;
    case 'midnight':
      bgMain = '#020617';
      bgSub = '#0f172a';
      textMain = '#f8fafc';
      textSub = '#94a3b8';
      border = '#1e293b';
      break;
    case 'slate':
      bgMain = '#18181b';
      bgSub = '#27272a';
      textMain = '#fafafa';
      textSub = '#a1a1aa';
      border = '#3f3f46';
      break;
    case 'obsidian':
    default:
      bgMain = '#0a0a0b';
      bgSub = '#161618';
      textMain = '#ffffff';
      textSub = '#a1a1aa';
      border = '#27272a';
      break;
  }

  const isDark = theme !== 'snow';

  // 모드별 색상 및 로직 설정임
  let pointColor = '#ff5000'; // 기본 C모드 주황색임
  let unsafeColor = '#ef4444'; // 기본 C모드 빨간색임
  let envText = '';
  let btnColor = '#ff5000';
  let btnBorderBottom = '#cc4400';
  let modelBorderColor = pointColor;

  if (mode === 'Z') {
    pointColor = '#8b5cf6'; // 보라색임
    btnColor = '#8b5cf6';
    btnBorderBottom = '#7c3aed';
    modelBorderColor = '#8b5cf6';

    if (data.isUnsafe) {
      envText = '언리밋';
      unsafeColor = '#8b5cf6';
    } else {
      envText = '언리밋 불가';
      unsafeColor = '#22c55e';
    }
  } else if (mode === 'B') {
    pointColor = '#f43f5e'; // 장미색임
    btnColor = '#f43f5e';
    btnBorderBottom = '#e11d48';
    modelBorderColor = '#f43f5e';

    if (data.isUnsafe) {
      envText = '성인';
      unsafeColor = '#f43f5e';
    } else {
      envText = '전연령';
      unsafeColor = '#22c55e';
    }
  } else if (mode === 'E') {
    pointColor = '#6A5ACD'; // 슬레이트 블루임
    btnColor = '#6A5ACD';
    btnBorderBottom = '#483d8b';

    if (data.isUnsafe) {
      envText = 'NSFW';
      unsafeColor = '#ef4444'; // NSFW는 빨간색임
    } else {
      envText = 'SFW';
      unsafeColor = '#22c55e';
    }

    // E모드 모델 색상임
    if (model.includes('FREE') || model.includes('Flash')) modelBorderColor = '#87CEEB'; // 하늘색임
    else if (model.includes('Opus')) modelBorderColor = '#DC143C'; // 진홍색임
    else modelBorderColor = '#8b5cf6'; // Pro는 보라색임
  } else {
    // C모드 (기본)임
    if (data.isUnsafe) {
      envText = '언세이프티 전용';
      unsafeColor = '#ef4444';
    } else {
      envText = '전연령 / 언세이프티';
      unsafeColor = '#22c55e';
    }

    if (model.includes('하이퍼챗')) modelBorderColor = '#ff5722';
    else if (model.includes('슈퍼챗')) modelBorderColor = '#6366f1';
    else if (model.includes('프로챗')) modelBorderColor = '#2dd4bf';
    else if (model.includes('파워챗')) modelBorderColor = '#84cc16';
    else modelBorderColor = pointColor;
  }

  const envDisplayColor = data.isUnsafe ? unsafeColor : (mode === 'C' ? '#22c55e' : (mode === 'B' ? '#22c55e' : (mode === 'E' ? '#22c55e' : (mode === 'Z' ? '#22c55e' : '#ef4444'))));

  const tagsHtml = data.tags
    .filter(t => t.trim() !== '')
    .map(tag =>
      `<span style="color:${pointColor}; border:1px solid ${pointColor}; padding:1px 5px; margin-right:4px; font-weight:bold;">#${tag.trim()}</span>`
    ).join('\n              ');

  // 레이아웃 로직임
  let topSectionHtml = '';

  // 너비 로직: 클래식은 가로형이라 넓게(800px), 나머지는 세로형이라 좁게(500px) 설정함
  // DCInside 호환성을 위해 max-width 스타일 뿐만 아니라 width 속성도 강제함
  const containerWidthStr = layout === 'classic' ? '800' : '500';

  // 이미지 고정 너비 계산 (Classic은 35%, 나머지는 500px 전체)
  const imageWidth = layout === 'classic' ? Math.floor(800 * 0.35) : 500;

  if (layout === 'wide') {
    // WIDE: Image Top (100%), Info Bottom
    topSectionHtml = `
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
            <td width="100%" valign="top" align="center" style="padding:0;">
                <img src="${imageUrl}" width="${imageWidth}" style="display:block; margin:0 auto; width:${imageWidth}px !important; max-width:100%; border-bottom:1px solid ${border};">
            </td>
        </tr>
        <tr>
            <td width="100%" valign="top" style="padding:25px 20px;">
                <div style="font-size:22px; color:${textMain}; font-weight:900; letter-spacing:-1px; line-height:1.2;">${title}</div>
                <div style="height:8px; font-size:1px; line-height:1px;">&nbsp;</div>
                <div style="font-size:14px; color:${textSub}; line-height:1.5; font-weight:400;">${desc.replace(/\n/g, '<br>')}</div>
                <div style="height:12px; font-size:1px; line-height:1px;">&nbsp;</div>
                <div style="font-size:11px;">
                  ${tagsHtml}
                </div>
            </td>
        </tr>
      </table>
        `;
  } else if (layout === 'rpg') {
    // RPG 레이아웃임
    topSectionHtml = `
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
         <!-- 헤더 / 상태바 스타일임 -->
         <tr>
            <td style="padding:15px; border-bottom:1px solid ${border}; bg-color:${bgSub};">
                <table width="100%">
                    <tr>
                        <td width="100%"><div style="font-size:20px; color:${textMain}; font-weight:900;">${title}</div></td>
                    </tr>
                </table>
            </td>
         </tr>
         <!-- 메인 이미지 영역임 -->
         <tr>
             <td align="center" style="padding:0;">
                <img src="${imageUrl}" width="${imageWidth}" style="display:block; margin:0 auto; width:${imageWidth}px !important; max-width:100%;">
             </td>
         </tr>
         <!-- 신분증 / 역할 섹션임 -->
         <tr>
            <td style="padding:15px; background-color:${bgSub}; border-bottom:1px solid ${border};">
                 <table width="100%" cellspacing="0" cellpadding="0" style="border:1px dashed ${border}; padding:10px;">
                    <tr>
                        <td width="20%" valign="top" style="padding:10px; border-right:1px dashed ${border}; font-size:11px; color:${textSub}; font-weight:bold;">
                            ID<br>CARD
                        </td>
                         <td width="80%" valign="top" style="padding:10px;">
                            <div style="font-size:10px; color:${pointColor}; margin-bottom:2px;">ROLE / SETTING</div>
                            <div style="font-size:13px; color:${textMain}; font-weight:bold; line-height:1.4;">${role}</div>
                        </td>
                    </tr>
                 </table>
            </td>
         </tr>
         <!-- 설명 영역임 -->
        <tr>
          <td width="100%" style="padding:20px;">
            <div style="font-size:14px; color:${textSub}; line-height:1.5; font-weight:400;">${desc.replace(/\n/g, '<br>')}</div>
            <div style="height:12px; font-size:1px; line-height:1px;">&nbsp;</div>
             <div style="font-size:11px;">
              ${tagsHtml}
            </div>
          </td>
        </tr>
      </table>
        `;
  } else if (layout === 'cinema') {
    // 시네마 레이아웃 (안전 모드)임
    topSectionHtml = `
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
            <td width="100%" valign="top" align="center" style="padding:0;">
                <img src="${imageUrl}" width="${imageWidth}" style="display:block; margin:0 auto; width:${imageWidth}px !important; max-width:100%; border-bottom:1px solid ${border};">
            </td>
        </tr>
        <tr>
           <td width="100%" style="background-color:${bgMain}; padding:20px; border-bottom:1px solid ${border};">
                <table width="100%" border="0" cellspacing="0" cellpadding="0">
                    <tr>
                        <td width="70%" valign="top">
                             <div style="font-size:26px; color:${textMain}; font-weight:900; letter-spacing:-1px; line-height:1.2;">${title}</div>
                             <div style="color:#46d369; font-size:12px; font-weight:bold; margin-top:5px;">98% Match <span style="color:${textSub}; font-weight:normal; margin-left:8px;">2026</span> <span style="border:1px solid ${textSub}; padding:0 2px; font-size:10px; margin-left:5px; color:${textSub};">HD</span></div>
                             <div style="font-size:13px; color:${textSub}; line-height:1.4; font-weight:400; margin-top:8px;">${desc.replace(/\n/g, '<br>')}</div>
                             <div style="font-size:11px; margin-top:10px;">
                                ${tagsHtml}
                             </div>
                        </td>
                         <td width="30%" valign="middle" align="right" style="padding-left:15px;">
                            <!-- 시네마 시청 버튼 (테이블 기반)임 -->
                            <table border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="background-color:#ffffff; border-radius:4px; border-collapse:collapse;">
                                <tr>
                                  <td align="center" valign="middle" style="text-align:center; padding:0;">
                                     <a href="${linkUrl}" target="_blank" style="text-decoration:none; display:inline-block; padding:10px 16px; color:#000000; font-size:14px; font-weight:bold;">▶ 시청</a>
                                  </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
           </td>
        </tr>
      </table>
        `;
  } else {
    // 클래식 (기본)임
    topSectionHtml = `
      <table width="100%" border="0" cellspacing="0" cellpadding="20" style="border-collapse:collapse;">
        <tr>
          <td width="35%" valign="top" style="padding-right:0;">
            <img src="${imageUrl}" width="${imageWidth}" style="display:block; width:${imageWidth}px !important; max-width:100%; border:1px solid ${border};">
          </td>
          <td width="65%" valign="middle" align="left" style="padding-left:20px;">
            <div style="font-size:22px; color:${textMain}; font-weight:900; letter-spacing:-1px; line-height:1.2;">${title}</div>
            <div style="height:8px; font-size:1px; line-height:1px;">&nbsp;</div>
            <div style="font-size:14px; color:${textSub}; line-height:1.5; font-weight:400;">${desc.replace(/\n/g, '<br>')}</div>
            <div style="height:12px; font-size:1px; line-height:1px;">&nbsp;</div>
            <div style="font-size:11px;">
              ${tagsHtml}
            </div>
          </td>
        </tr>
      </table>
        `;
  }

  // 전용 취향주의 카드임
  const warningsSection = warnings ? `
      <!-- 취향주의 카드 -->
       <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 20px 20px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="15" bgcolor="${bgSub}" style="background-color:${bgSub}; border:1px solid #ef4444; border-collapse:collapse;">
              <tr>
                <td align="center">
                    <div style="color:#ef4444; font-size:11px; font-weight:bold; margin-bottom:4px; word-break:keep-all;">※ 취향주의 (Warnings)</div>
                    <div style="color:#ef4444; font-size:13px; font-weight:bold; word-break:keep-all;">${warnings}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    ` : '';

  // 플레이 버튼 섹션 (시네마 레이아웃은 숨김)임
  // 수정: 파싱 문제를 막기 위해 앵커를 TD 안에 넣었음
  const playButtonSection = layout === 'cinema' ? '' : `
      <!-- 플레이 버튼 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 20px 20px;">
             <!-- 안전한 버튼 구조임 -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="${btnColor}" style="background-color:${btnColor}; border-bottom:4px solid ${btnBorderBottom}; border-collapse:collapse; height:60px;">
                <tr>
                  <td align="center" valign="middle" style="text-align:center; padding:0; height:60px;">
                    <a href="${linkUrl}" target="_blank" style="display:block; width:100%; height:100%; text-decoration:none; line-height:60px; background-color:transparent;">
                        <span style="color:#ffffff; font-size:18px; font-weight:900; letter-spacing:3px;">PLAY</span>
                    </a>
                  </td>
                </tr>
              </table>
          </td>
        </tr>
      </table>
    `;

  // 모바일 반응형을 위해 width는 100%로 풀고, max-width로 제한함
  return `<center>
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:${containerWidthStr}px; width:100%; table-layout:fixed; background-color:${bgMain}; border:1px solid ${border}; border-collapse:collapse;">
  <tr>
    <td bgcolor="${bgMain}" style="background-color:${bgMain}; padding:0;">
      
      ${topSectionHtml}

      ${playButtonSection}

      <!-- 2단 정보 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 15px 20px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
              <tr>
                <td width="49%" bgcolor="${bgSub}" style="background-color:${bgSub}; border-top:2px solid ${modelBorderColor}; padding:18px;">
                  <div style="color:${textSub}; font-size:11px; font-weight:bold; margin-bottom:4px;">권장 모델</div>
                  <div style="color:${textMain}; font-size:14px; font-weight:bold;">${model}</div>
                </td>
                <td width="2%" bgcolor="${bgMain}" style="background-color:${bgMain};">&nbsp;</td>
                <td width="49%" bgcolor="${bgSub}" style="background-color:${bgSub}; border-top:2px solid ${envDisplayColor}; padding:18px;">
                  <div style="color:${textSub}; font-size:11px; font-weight:bold; margin-bottom:4px;">연령 제한</div>
                  <div style="color:${envDisplayColor}; font-size:14px; font-weight:bold;">${envText}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- 코멘트(대화 예시) 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px ${warnings ? '15px' : '30px'} 20px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="${bgSub}" style="background-color:${bgSub}; border:1px solid ${border}; border-collapse:collapse;">
              <tr>
                <td width="5" bgcolor="${pointColor}" style="background-color:${pointColor};"></td>
                <td style="padding:15px 20px;">
                  <div style="color:${textSub}; font-size:11px; font-weight:bold; margin-bottom:6px;">코멘트</div>
                  <div style="color:${isDark ? '#e4e4e7' : '#3f3f46'}; font-size:13px; line-height:1.6; font-style:italic;">
                    "${dialogue.replace(/\n/g, '<br>')}"
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
      
      ${warningsSection}

    </td>
  </tr>
</table>
</center>`;
}
