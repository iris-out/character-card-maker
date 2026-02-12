# 디시인사이드 시나리오 포스트 생성기 기술 레퍼런스
## 2. 디시인사이드 HTML/CSS 제약 사항 및 특성 (60가지)
1. `<script>` 태그 사용 불가 (보안상 자동 삭제)
2. `<style>` 태그 지원 안 함 (오직 인라인 스타일만 가능)
3. `<iframe>`, `<object>` 등 외부 콘텐츠 삽입 태그 차단
4. `display: flex` 속성이 모바일 앱 환경에서 자주 무시됨
5. `display: grid` 속성 미지원
6. `border-radius` 속성이 필터링되어 모서리가 직각으로 변함
7. `box-shadow` 속성이 악성 스크립트 오인으로 삭제됨
8. `@font-face` 등 외부 웹폰트 호출 불가
9. 외부 이미지 링크 시 리퍼러(Referrer) 정책으로 엑박 발생 가능
10. 디시 서버에 업로드한 이미지 주소 사용이 가장 안정적임
11. 에디터가 행(`<tr>`) 사이에 `<p>` 또는 `<br>`을 강제 삽입함
12. `border-collapse: collapse` 미지정 시 셀 사이 미세 유격 발생
13. `bgcolor` 속성(고전 HTML)이 CSS `background-color`보다 생존율 높음
14. `position: absolute` 사용 시 모바일에서 레이아웃이 완전히 붕괴됨
15. `width: 100%` 사용 시 내부 패딩에 의해 가로 스크롤이 생길 수 있음
16. `max-width`가 일부 인앱 브라우저에서 제대로 작동하지 않음
17. `z-index`를 통한 레이어 겹치기 구현 불가
18. `float` 사용 시 `clear:both` 처리가 불안정함
19. `background-image` 속성은 보안 필터에 의해 자주 삭제됨
20. `linear-gradient`와 같은 최신 CSS 배경 효과 지원 안 함
21. `aspect-ratio` 속성 지원 불투명 (이미지 비율 유지 어려움)
22. 에디터 [일반 모드] 전환 시 코드가 임의로 재구성됨
23. `<center>` 태그는 중앙 정렬 유지에 여전히 강력한 도구임
24. 내용이 없는 빈 `div`나 `td`는 에디터가 자동으로 삭제함
25. `line-height` 속성은 비교적 안정적으로 필터를 통과함
26. `letter-spacing`은 폰트 퀄리티 보정에 매우 효과적임
27. `text-align: center`는 블록 요소보다 부모 `td`에 넣는 게 확실함
28. 시스템 폰트(맑은 고딕, Apple SD Gothic) 외 폰트 지정 무의미
29. `!important` 키워드가 필터링 대상이 될 수 있음
30. `table-layout: fixed`가 없으면 콘텐츠 길이에 따라 표가 뒤틀림
31. `cellspacing`, `cellpadding`을 0으로 명시해야 레이아웃이 정확함
32. `img` 태그 하단에 3~4px의 미세 공백 발생 (`display:block` 필수)
33. `vertical-align: middle`은 테이블 환경에서 필수적인 속성임
34. CSS 단축 속성보다 개별 속성(border-top 등)이 필터링에 강함
35. 투명도는 `opacity`보다 `rgba()`를 배경색에 쓰는 것이 안정적임
36. `user-select` 등 텍스트 제어 속성 미지원
37. `:hover`, `:active` 등 마우스 이벤트 가상 선택자 사용 불가
38. `transition`, `animation` 등 동적 시각 효과 전면 차단
39. `overflow: hidden`이 의도와 다르게 작동하거나 무시됨
40. 게시물 등록 시 이미지의 `alt` 속성이 자동으로 변조될 수 있음
41. 코드 내의 엔터(줄바꿈)가 실등록 시 공백이나 줄바꿈으로 치환됨
42. `<section>`, `<article>` 등 HTML5 시맨틱 태그 지원 불안정
43. `min-height` 속성이 특정 환경에서 무시됨
44. `box-sizing: border-box`가 적용되지 않는 구형 엔진 존재
45. 인라인 스타일 내에 주석(`/* */`)을 넣으면 코드가 깨짐
46. 속성값에 따옴표(`"`)를 생략하면 필터링 시 코드가 파손됨
47. 특정 특수문자가 에디터에 의해 HTML 엔티티로 변환됨
48. `div` 중첩 구조가 너무 깊으면 렌더링 성능 및 레이아웃 문제 발생
49. 앱 하단바나 광고 영역에 의해 게시물 최하단이 가려질 수 있음
50. `img` 태그에 `width`를 픽셀 대신 %로 주는 것이 반응형에 유리
51. `valign="top"` 등 고전 속성이 CSS보다 우선순위가 높을 때가 있음
52. 링크(`<a>`) 내부에 복잡한 테이블 구조 삽입 시 클릭 인식 오류 발생
53. `text-shadow`는 다크 모드 가독성 확보에 유일하게 허용된 효과임
54. 배경색 끊김(흰 줄)은 행 사이의 엔터값이 원인임
55. 최외곽 테이블을 배경색으로 꽉 채우는 '원-셀 꼼수'가 가장 효과적임
56. `border-spacing: 0`은 테이블 유격 방지의 핵심임
57. 에디터가 자동 삽입하는 `<br>`을 막기 위해 한 줄로 코드 작성 필요
58. `margin: auto`보다 `align="center"` 속성이 더 확실하게 작동함
59. 전체 너비는 디시 권장값인 800px 내외로 설정하는 것이 안전함
60. 최종 코드는 반드시 공백이 제거된 'Minified' 형태여야 버그가 없음

## 3. 최종 기술 표준 코드 (Full Version)
```html
<center>
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:800px; background-color:#0a0a0b; border:1px solid #27272a; border-collapse:collapse;">
  <tr>
    <td bgcolor="#0a0a0b" style="background-color:#0a0a0b; padding:0;">
      
      <!-- 상단 가로 배치 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="20" style="border-collapse:collapse;">
        <tr>
          <td width="35%" valign="top" style="padding-right:0;">
            <img src="https://dcimg2.dcinside.co.kr/viewimage.php?id=3aafc428e4db&no=24b0d769e1d32ca73de786fa1bd62531cc2a4a3aab95ddaddf70cdf9077ceeba9c38239241e38710ad05e47c55673ab9c771648e6c07ba1ea1ac80e0f241cc9d1e5f" width="100%" style="display:block; border:1px solid #27272a;">
          </td>
          <td width="65%" valign="middle" align="left" style="padding-left:20px;">
            <div style="font-size:22px; color:#ffffff; font-weight:900; letter-spacing:-1px; line-height:1.2;">아 좀 씻고 창문도 열고</div>
            <div style="height:8px; font-size:1px; line-height:1px;">&nbsp;</div>
            <div style="font-size:14px; color:#a1a1aa; line-height:1.5; font-weight:400;">"너 진짜 이럴 거야?"<br>쿰척거리는 일상을 깨우는 여사친의 강제 갱생기.</div>
            <div style="height:12px; font-size:1px; line-height:1px;">&nbsp;</div>
            <div style="font-size:11px;">
              <span style="color:#ff5000; border:1px solid #ff5000; padding:1px 5px; margin-right:4px; font-weight:bold;">#로맨스</span>
              <span style="color:#ff5000; border:1px solid #ff5000; padding:1px 5px; font-weight:bold;">#일상물</span>
            </div>
          </td>
        </tr>
      </table>

      <!-- 플레이 버튼 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 20px 20px;">
            <a href="https://share.crack.wrtn.ai/kn2v7j" target="_blank" style="text-decoration:none; display:block;">
              <table width="100%" border="0" cellspacing="0" cellpadding="22" bgcolor="#ff5000" style="background-color:#ff5000; border-bottom:4px solid #cc4400; border-collapse:collapse;">
                <tr>
                  <td align="center" valign="middle" style="text-align:center;">
                    <span style="color:#ffffff; font-size:18px; font-weight:900; letter-spacing:3px;">지금 바로 시작하기</span>
                  </td>
                </tr>
              </table>
            </a>
          </td>
        </tr>
      </table>

      <!-- 2단 정보 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 15px 20px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
              <tr>
                <td width="49%" bgcolor="#161618" style="background-color:#161618; border-top:2px solid #ff5000; padding:18px;">
                  <div style="color:#71717a; font-size:11px; font-weight:bold; margin-bottom:4px;">권장 모델</div>
                  <div style="color:#ffffff; font-size:14px; font-weight:bold;">프로챗 1.0 / 2.0</div>
                </td>
                <td width="2%" bgcolor="#0a0a0b" style="background-color:#0a0a0b;">&nbsp;</td>
                <td width="49%" bgcolor="#161618" style="background-color:#161618; border-top:2px solid #ef4444; padding:18px;">
                  <div style="color:#71717a; font-size:11px; font-weight:bold; margin-bottom:4px;">작동 환경</div>
                  <div style="color:#ef4444; font-size:14px; font-weight:bold;">언세이프티 전용</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- 대화 예시 섹션 -->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 20px 30px 20px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#161618" style="background-color:#161618; border:1px solid #27272a; border-collapse:collapse;">
              <tr>
                <td width="5" bgcolor="#ff5000" style="background-color:#ff5000;"></td>
                <td style="padding:15px 20px;">
                  <div style="color:#71717a; font-size:11px; font-weight:bold; margin-bottom:6px;">대화 예시</div>
                  <div style="color:#e4e4e7; font-size:13px; line-height:1.6; font-style:italic;">
                    "뭐? 마지막으로 씻은 게 3일 전이라고? 너 진짜... 이리 와."
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

    </td>
  </tr>
</table>
</center>