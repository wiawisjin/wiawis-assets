/**캐시 삭제   https://purge.jsdelivr.net/gh/wiawisjin/wiawis-assets/js/promotions.js


 * ============================================
 * WIAWIS 프로모션 관리 스크립트
 * ============================================
 * 
 * [프로모션 페이지 사용법]
 * div#promo-page 삽입 후 이 스크립트 호출
 * → 히어로 + 카테고리 아코디언 + 전체 프로모션 렌더링
 * 
 * [모델 페이지 사용법]
 * div#promo-voucher-xp2, div#promo-installment 등 삽입 후 이 스크립트 호출
 * → 선택한 프로모션만 렌더링
 * 
 * [endDate 설정]
 * - "YYYY-MM-DD" 형식 (예: "2024-12-31")
 * - 해당 날짜 23:59:59 지나면 자동으로 안보임
 * - null = 상시 노출
 * 
 * [startDate 설정]
 * - "YYYY-MM-DD" 형식 (예: "2026-06-15")
 * - 해당 날짜 전까지는 자동으로 안보임 (미공개 상태)
 * - "2099-12-31" = 사실상 영구 미공개
 * 
 * [이미지]
 * - 이미지 경로가 없거나 로드 실패 시 자동으로 placeholder 표시
 * 
 * [링크]
 * <!-- 페이지 내 이동을 위해서는 어드민에서 <p id="제품명"></p>본제품명 이 카테고리 안에 들어가야 정상 작동함 -->
 * <a href="https://wiawis.com/bikes/kr/2/1/category.do#WAWS_2" class="wiawis-promo-model-btn">WAWS 2</a>
 * 
 * 
 * [문단]
 * <ul calss="wiawis-promo-list"></ul>안에 감싸져있어야함
 * 색상 지정을 위해서는 <span class="text-red"> 으로 감싸져있어야함
 * 
 * ============================================
 */


/* ============================================
 * 개별 프로모션 데이터
 * ============================================ */
const WIAWIS_PROMOS = {


  /* ==========================================
   * WINTER BIKE CHECK (겨울 정비 지원 이벤트)
   * 사용: <div id="promo-winter"></div>
   * 기간: 2026-12-01 ~ 2027-01-31
   * - 정비 패키지 25만원 중 15만원 위아위스 지원 → 고객 부담 10만원
   * - 대상 대리점: 지정 대리점 47곳 (지역별 접기)
   * - 이미지: 정비 사진을 홈페이지에 업로드한 뒤 src 교체 (현재는 placeholder로 표시됨)
   * ========================================== */
  "winter": {
    startDate: "2026-12-01",
    endDate: "2027-01-31",
    category: "winter",
    html: `
      <div class="wiawis-promo-item">

        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202612335160446hvppkvn9C7.jpg" alt="WINTER BIKE CHECK 위아위스 카본 로드바이크 겨울 정비 지원 이벤트" style="object-position: 30% 40%;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>

        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">WINTER BIKE CHECK</span>
          <span class="wiawis-promo-desc">겨울 정비 지원 이벤트<br><span class="text-red"><b>정비 비용 15만원 위아위스 지원</b></span></span>
          <span class="wiawis-promo-period">기간: 12월 1일 ~ 1월 31일</span>

          <span class="wiawis-promo-desc">정비 비용을 위아위스에서 지원합니다.</span>

          <span class="wiawis-promo-section">대상</span>
          <ul class="wiawis-promo-list">
            <li>위아위스 모든 자전거 (1대당 1회)</li>
          </ul>

          <span class="wiawis-promo-section">정비처</span>
          <ul class="wiawis-promo-list">
            <li>지정 위아위스 대리점 (아래 대상 대리점 참고)</li>
          </ul>

          <span class="wiawis-promo-section">위아위스 정비 패키지 구성</span>
          <ul class="wiawis-promo-list">
            <li>완성차 분해, 프레임 세척, 구동계 세척, 재조립 (기본 정비 포함)</li>
          </ul>

          <span class="wiawis-promo-section">정비 비용</span>
          <ul class="wiawis-promo-list">
            <li>위아위스 정비 패키지 250,000원</li>
            <li>위아위스 지원금 150,000원</li>
            <li>소비자 부담금 <b class="text-red">100,000원</b></li>
            <li class="wiawis-promo-small">* 부품 교체 비용 별도</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">이용 안내 및 유의사항</span>
            <ul class="wiawis-promo-list">
              <li>본 이벤트는 위아위스 자전거 고객을 대상으로 하는 한시적 정비 비용 지원 이벤트입니다.</li>
              <li>위아위스 정비 패키지는 본 이벤트를 위해 구성된 별도의 정비 프로그램입니다.</li>
              <li>정비 지원금은 현금으로 지급되거나 환급되지 않습니다.</li>
              <li>이벤트 기간 내 자전거 1대당 1회 지원됩니다.</li>
              <li>일반 분해 정비 및 오버홀 서비스와 정비 범위가 다를 수 있습니다.</li>
              <li>자전거의 모델, 사양 및 상태에 따라 세부 정비 범위가 달라질 수 있습니다.</li>
              <li>패키지에 포함되지 않은 추가 정비 및 부품 교체 비용은 별도입니다.</li>
              <li>패키지 외 추가 정비 비용은 대리점의 정비 기준에 따릅니다.</li>
              <li>대리점별 정비 일정에 따라 사전 예약이 필요할 수 있습니다.</li>
              <li>세부 정비 내용 및 추가 비용은 정비 전 대리점과 상담 바랍니다.</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 대리점</span>

          <div class="wiawis-region-tabs">
            <input type="radio" name="wiawis-winter-region" id="wwr-0" checked><label for="wwr-0">서울</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-1"><label for="wwr-1">경기/인천</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-2"><label for="wwr-2">강원</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-3"><label for="wwr-3">충청</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-4"><label for="wwr-4">대구/경북</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-5"><label for="wwr-5">부산/울산/경남</label>
            <input type="radio" name="wiawis-winter-region" id="wwr-6"><label for="wwr-6">전라/광주</label>
            <div class="wiawis-region-panel wwr-p0">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>위아위스 올림픽공원점</td><td>강동구 강동대로 177</td><td><a href="tel:07078025252">070-7802-5252</a></td></tr>
                <tr><td>바이크랜드</td><td>중랑구 동일로 717</td><td><a href="tel:050714145501">0507-1414-5501</a></td></tr>
                <tr><td>자전거연구소 천호</td><td>강동구 천중로 9</td><td><a href="tel:024771279">02-477-1279</a></td></tr>
                <tr><td>자타자</td><td>구로구 구로동로22길 78-2</td><td><a href="tel:050713188034">0507-1318-8034</a></td></tr>
                <tr><td>어반바이크</td><td>양천구 오목로52길 6</td><td><a href="tel:01063618073">010-6361-8073</a></td></tr>
                <tr><td>바이클로반포</td><td>서초구 반포대로 316</td><td><a href="tel:050713572121">0507-1357-2121</a></td></tr>
                <tr><td>원사이클</td><td>서초구 방배중앙로 204</td><td><a href="tel:028512813">02-851-2813</a></td></tr>
                <tr><td>바이클로송파</td><td>송파구 위례성대로 114</td><td><a href="tel:050713843324">0507-1384-3324</a></td></tr>
                <tr><td>아프로바이크</td><td>송파구 동남로6길 3-10</td><td><a href="tel:025655689">02-565-5689</a></td></tr>
                <tr><td>RMP스포츠</td><td>영등포구 선유로54길 5-4</td><td><a href="tel:0226710994">02-2671-0994</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p1">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>돼지바이크</td><td>인천 서구 청라에메랄드로41번길 30</td><td><a href="tel:0322433747">032-243-3747</a></td></tr>
                <tr><td>바이크브로스</td><td>인천 연수구 컨벤시아대로 55</td><td><a href="tel:01030165949">010-3016-5949</a></td></tr>
                <tr><td>싸이클로직</td><td>인천 부평구 경인로 1047</td><td><a href="tel:0325192975">032-519-2975</a></td></tr>
                <tr><td>바이크캠프</td><td>고양시 덕양구 행주로 71</td><td><a href="tel:0319704793">031-970-4793</a></td></tr>
                <tr><td>얼바인의정부</td><td>의정부시 장곡로 442</td><td><a href="tel:0318484284">031-848-4284</a></td></tr>
                <tr><td>마이로드</td><td>수원시 권선구 구운로63번길 19</td><td><a href="tel:0312962377">031-296-2377</a></td></tr>
                <tr><td>바이크스페이스</td><td>수원시 장안구 월드컵로 453</td><td><a href="tel:0318927457">031-892-7457</a></td></tr>
                <tr><td>디파인 워크샵</td><td>수원시 영통구 덕영대로1556번길 16</td><td><a href="tel:050713623463">0507-1362-3463</a></td></tr>
                <tr><td>김포 BC자전거</td><td>김포시 고촌읍 아라육로58번길 97</td><td><a href="tel:01046886954">010-4688-6954</a></td></tr>
                <tr><td>소보루자전거(이휘윤업사)</td><td>성남시 수정구 위례광장로 36</td><td><a href="tel:01051387896">010-5138-7896</a></td></tr>
                <tr><td>자전거타고</td><td>시흥시 서울대학로 59-47</td><td><a href="tel:01030536811">010-3053-6811</a></td></tr>
                <tr><td>심즈바이크</td><td>안산시 단원구 광덕4로 112</td><td><a href="tel:050714367848">0507-1436-7848</a></td></tr>
                <tr><td>지구한바퀴</td><td>성남시 분당구 하오개로 362</td><td><a href="tel:0317180323">031-718-0323</a></td></tr>
                <tr><td>동탄바이시클</td><td>화성시 지산2길 16-9</td><td><a href="tel:050713719929">0507-1371-9929</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p2">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>바이크월드</td><td>춘천시 후석로 49</td><td><a href="tel:01050337228">010-5033-7228</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p3">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>바이크피트</td><td>충주시 형설로 99-1</td><td><a href="tel:050713871335">0507-1387-1335</a></td></tr>
                <tr><td>리버바이크</td><td>청주시 흥덕구 옥산면 오송가락로 1056</td><td><a href="tel:050714371283">0507-1437-1283</a></td></tr>
                <tr><td>씨엔제이</td><td>청주시 청원구 무심동로 530-1</td><td><a href="tel:0432364743">043-236-4743</a></td></tr>
                <tr><td>싸이클러리</td><td>대전 중구 유천로 75</td><td><a href="tel:050714131525">0507-1413-1525</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p4">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>팍스엠티비</td><td>김천시 부거리길 55</td><td><a href="tel:050714813804">0507-1481-3804</a></td></tr>
                <tr><td>블랙바이크</td><td>구미시 송선로 464</td><td><a href="tel:0544551009">054-455-1009</a></td></tr>
                <tr><td>겁쟁이페달</td><td>대구 수성구 달구벌대로627길 16</td><td><a href="tel:01041347685">010-4134-7685</a></td></tr>
                <tr><td>바이크박스</td><td>대구 달서구 조암남로 14안길 52</td><td><a href="tel:01042215685">010-4221-5685</a></td></tr>
                <tr><td>선데이모닝</td><td>대구 달서구 화암로 327</td><td><a href="tel:0536421980">053-642-1980</a></td></tr>
                <tr><td>고라운드</td><td>대구 북구 성북로 63-1</td><td><a href="tel:0533590230">053-359-0230</a></td></tr>
                <tr><td>바이크아레나</td><td>대구 달성군 유가읍 테크노상업로 120</td><td><a href="tel:0536178088">053-617-8088</a></td></tr>
                <tr><td>오투 자전거방</td><td>대구 달서구 상화북로 75-1</td><td><a href="tel:0536360541">053-636-0541</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p5">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>HM바이크</td><td>양산시 물금읍 물금역2길 19</td><td><a href="tel:01052251689">010-5225-1689</a></td></tr>
                <tr><td>통영바이크존</td><td>통영시 도남로 98</td><td><a href="tel:0556487366">055-648-7366</a></td></tr>
                <tr><td>오럼바이크</td><td>울산 중구 염포로 60</td><td><a href="tel:0522222358">052-222-2358</a></td></tr>
                <tr><td>스피드엠티비</td><td>부산 남구 이기대공원로 16</td><td><a href="tel:0516230972">051-623-0972</a></td></tr>
                <tr><td>엠티비랜드</td><td>부산 동래구 석사로 39</td><td><a href="tel:0515011133">051-501-1133</a></td></tr>
                <tr><td>엠티비월드</td><td>부산 사상구 낙동대로 1222</td><td><a href="tel:0513035110">051-303-5110</a></td></tr>
                </tbody>
              </table>
            </div>
            <div class="wiawis-region-panel wwr-p6">
              <table class="wiawis-dealer-table">
                <tbody>
                <tr><td>달려라자전거</td><td>익산시 하나로 441</td><td><a href="tel:050713771343">0507-1377-1343</a></td></tr>
                <tr><td>랩360</td><td>광주 북구 양산택지로 140</td><td><a href="tel:0625722909">062-572-2909</a></td></tr>
                <tr><td>더바이시클</td><td>순천시 율산길 11</td><td><a href="tel:0617424626">061-742-4626</a></td></tr>
                <tr><td>뉴바이크</td><td>여수시 문수로 22</td><td><a href="tel:0616510032">061-651-0032</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    `
  },




  /* ==========================================
   * WIAWIS CUSTOM COLOR WEEKS (커스텀 컬러 · 신규 주문 & 재도장)
   *   부제: MY FIRST WIAWIS, MY NEXT STYLE
   * 사용: <div id="promo-custom"></div>
   * 기간: 2026-11-02 ~ 2026-12-27 주문분
   * - 사진: 다른 프로모션과 같은 4장 사용
   *   data-random-offset="3" → 에어로(0)·프라임(1)·FALL(2)과 같은 날 다른 사진
   * ========================================== */
  "custom": {
    startDate: "2026-11-02",
    endDate: "2026-12-27",
    category: "custom",
    html: `
      <div class="wiawis-promo-item">

        <!-- ===== 이미지 (여러 개 쌓으면 하루 단위 랜덤, 1개면 고정) ===== -->
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/images/bikes/custom_new/custom_bg.png" alt="WIAWIS CUSTOM COLOR WEEKS 위아위스 커스텀 컬러 프로모션 신규 주문 재도장" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>

        <!-- ===== content ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">WIAWIS CUSTOM COLOR WEEKS</span>
          <span class="wiawis-promo-desc">MY FIRST WIAWIS, MY NEXT STYLE<br><span class="text-red"><b>커스텀 컬러 최대 130만원 혜택</b></span><br><b>로드 · MTB · 그래블 위아위스 전 모델 대상</b></span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-desc">처음부터 나답게, 다시 한번 새롭게!<br>새로 만나는 WIAWIS는 내가 선택한 컬러로, 함께 달려온 WIAWIS는 새로운 스타일로!<br></span>

          <span class="wiawis-promo-section">MY FIRST WIAWIS — 신규 주문 시 커스텀 비용</span>
          <table class="wiawis-promo-table">
            <thead>
              <tr><th>구분</th><th>싱글</th><th>더블 / 페이드</th><th>디자이너</th></tr>
            </thead>
            <tbody>
              <tr><th>XP</th><td class="free">무상</td><td class="free">무상</td><td class="free">무상</td></tr>
              <tr><th>PRO</th><td class="free">무상</td><td class="free">무상</td><td>30% 할인</td></tr>
              <tr><th>기본</th><td class="free">무상</td><td>50% 할인</td><td>30% 할인</td></tr>
            </tbody>
          </table>

          <span class="wiawis-promo-section">MY NEXT STYLE — 재도장 시 커스텀 비용</span>
          
          <table class="wiawis-promo-table">
            <thead>
              <tr><th>싱글</th><th>더블 / 페이드</th><th>디자이너</th></tr>
            </thead>
            <tbody>
              <tr><td>50% 할인</td><td>50% 할인</td><td>30% 할인</td></tr>
            </tbody>
          </table>

          <span class="wiawis-promo-section">대상 모델 (신규 주문)</span>
          <ul class="wiawis-promo-list">
            <li><b>XP</b></li>
            <li class="wiawis-promo-small">ROAD : VENTER / WAWS-PRO XP 2 / RADICAL-PRO XP 2</li>
            <li class="wiawis-promo-small">MTB : HEXION-PRO XP / HEXION-G</li>
            <li><b>PRO</b></li>
            <li class="wiawis-promo-small">ROAD : WAWS-PRO 2 / RADICAL-PRO 2</li>
            <li class="wiawis-promo-small">MTB : HEXION-PRO / ELNATH-PRO / ALPECA-PRO / VOLTIO NANO</li>
            <li><b>기본</b></li>
            <li class="wiawis-promo-small">ROAD : WAWS 2 / RADICAL-M</li>
            <li class="wiawis-promo-small">MTB : ELNATH / ALPECA / VOLTIO / TIERA</li>
            <li class="wiawis-promo-small">GRAVEL : TUSCIA</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">기타 안내</span>
            <ul class="wiawis-promo-list">
              <li>프로모션 진행 중인 모델도 동일하게 적용됩니다</li>
              <li>트랙·BMX 구매는 대상에서 제외됩니다</li>
              <li>재도장 시 일반 컬러에서 UD 마감으로는 변경 불가합니다</li>
              <li>싯포스트·핸들바 컬러 커스텀은 개별 10만원이 추가됩니다</li>
             <li>컬러 선택에는 제한이 없으나, 제작이 어려운 경우 사전문의 바랍니다</li> 
              <li>제작 기간은 최소 3주 이상 소요되며, 모델 및 선택 사양에 따라 달라질 수 있습니다</li>
              <li>자세한 사항은 가까운 위아위스 대리점에 문의 바랍니다</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">바로가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/custom/new.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">커스텀 컬러 시작하기</a>
            <a href="https://wiawis.com/kr/bikesBranch" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">대리점 찾기</a>
          </div>
        </div>

      </div>
    `
  },


  /* ==========================================
   * SUPER AERO FESTA (WAWS 2 시리즈 할인)
   * 사용: <div id="promo-superaero"></div>
   * 기간: 2026-08-24 ~ 2026-10-31
   * ========================================== */
  "superaero": {
    startDate: "2026-08-24",
    endDate: "2026-12-27",
    category: "superaero",
    html: `
      <div class="wiawis-promo-item">

        <!-- ===== 이미지 (여러 개 쌓으면 하루 단위 랜덤, 1개면 고정) ===== -->
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161237qsS2iLXELy.jpeg" style="object-position: 45% 35%;" alt="와스 2 시리즈 에어로 로드 할인 프로모션 슈퍼 에어로 페스타 1" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161248khKXz9ROgG.jpeg" style="object-position: 50% 45%;" alt="와스 2 시리즈 에어로 로드 할인 프로모션 슈퍼 에어로 페스타 2" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161627hL1CkeCQUw.jpg" style="object-position: 71% 40%;" alt="와스 2 시리즈 에어로 로드 할인 프로모션 슈퍼 에어로 페스타 3" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161632jbBDFZa3uo.jpg" style="object-position: 25% 30%;" alt="와스 2 시리즈 에어로 로드 할인 프로모션 슈퍼 에어로 페스타 4" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>

        <!-- ===== content (여러 개 쌓으면 하루 단위 랜덤, 1개면 고정) ===== -->

        <!-- ===== content 세트1 · 와스프로 XP 2 ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">와스프로 XP 2, 최대 25%</span>
          <span class="wiawis-promo-desc">SUPER AERO FESTA. 에어로의 정점을 가장 좋은 조건으로.</span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>와스프로 XP 2</b> : DURA-ACE / RED E1</li>
            <li><b>와스프로 2</b> : FORCE E1 / ULTEGRA</li>
            <li><b>와스 2</b> : FORCE E1 / ULTEGRA / RIVAL E1 / 105 Di2</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/10/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">WAWS 2 시리즈</a>
          </div>
        </div>

        <!-- ===== content 세트2 · 와스프로 2 ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">와스프로 2, 최대 211만원 할인</span>
          <span class="wiawis-promo-desc">SUPER AERO FESTA. 레이스 퍼포먼스를 가장 좋은 조건으로.</span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>와스프로 2</b> : FORCE E1 / ULTEGRA</li>
            <li><b>와스프로 XP 2</b> : DURA-ACE / RED E1</li>
            <li><b>와스 2</b> : FORCE E1 / ULTEGRA / RIVAL E1 / 105 Di2</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/10/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">WAWS 2 시리즈</a>
          </div>
        </div>

        <!-- ===== content 세트3 · 와스 2 ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">와스 2, 448만원부터</span>
          <span class="wiawis-promo-desc">SUPER AERO FESTA. 에어로 로드의 시작을 가장 좋은 조건으로.</span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>와스 2</b> : FORCE E1 / ULTEGRA / RIVAL E1 / 105 Di2</li>
            <li><b>와스프로 2</b> : FORCE E1 / ULTEGRA</li>
            <li><b>와스프로 XP 2</b> : DURA-ACE / RED E1</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/10/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">WAWS 2 시리즈</a>
          </div>
        </div>

        <!-- ===== content 세트4 · 테크 ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">공기를 설계하다</span>
          <span class="wiawis-promo-desc">SUPER AERO FESTA. 와스(WAWS) 2 시리즈 특별가.</span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-section">와스(WAWS) 2가 빠른 이유</span>
          <ul class="wiawis-promo-list">
            <li><b>CFD 에어로 설계</b> : 공기 흐름을 따라 다듬은 프레임 형상</li>
            <li><b>그래핀 나노카본</b> : 가볍고 단단하게, 노면 진동은 부드럽게</li>
            <li><b>국내 설계·생산</b> : 설계부터 제작까지, 직접 만든 완성도</li>
          </ul>

          <span class="wiawis-promo-section">혜택</span>
          <ul class="wiawis-promo-list">
            <li>와스(WAWS) 2 시리즈 <span class="text-red"><b>최대 25% 할인</b></span></li>
          </ul>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>와스프로 XP 2</b> : DURA-ACE / RED E1</li>
            <li><b>와스프로 2</b> : FORCE E1 / ULTEGRA</li>
            <li><b>와스 2</b> : FORCE E1 / ULTEGRA / RIVAL E1 / 105 Di2</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/10/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">WAWS 2 자세히 보기</a>
          </div>
        </div>

        <!-- ===== content 세트5 · 기존 문구 ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">SUPER AERO FESTA</span>
          <span class="wiawis-promo-desc">에어로 로드의 정점, 와스(WAWS) 2 시리즈. 지금 단 한 번의 조건.</span>
          <span class="wiawis-promo-period">기간: ~ 12월 27일</span>

          <span class="wiawis-promo-desc">가장 빠른 선택은, 가장 좋은 조건일 때 완성됩니다.</span>
          <span class="wiawis-promo-desc">와스프로 XP 2 <span class="text-red"><b>최대 25% 할인</b></span></span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>와스프로 XP 2</b> : DURA-ACE / RED E1</li>
            <li><b>와스프로 2</b> : FORCE E1 / ULTEGRA</li>
            <li><b>와스 2</b> : FORCE E1 / ULTEGRA / RIVAL E1 / 105 Di2</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/10/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">WAWS 2 시리즈</a>
          </div>
        </div>

      </div>
    `
  },


  /* ==========================================
   * FALL IN WIAWIS (RADICAL-M 카본 핸들바 무상 업그레이드)
   * 사용: <div id="promo-fall"></div>
   * - 기간 표시 없음 / 노출 시작일은 startDate 로 조정
   * - 사진: SUPER AERO FESTA 와 같은 4장 사용
   *   data-random-offset="2" → 같은 날 슈퍼 에어로 페스타와 다른 사진이 나옴
   * ========================================== */
  "fall": {
    startDate: "2099-12-31",   // 준비 상태(미공개). 공개할 날짜로 변경
    endDate: null,
    category: "fall",
    html: `
      <div class="wiawis-promo-item" data-random-offset="2">

        <!-- ===== 이미지 (여러 개 쌓으면 하루 단위 랜덤, 1개면 고정) ===== -->
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161237qsS2iLXELy.jpeg" style="object-position: 45% 35%;" alt="RADICAL-M 카본 핸들바 무상 업그레이드 FALL IN WIAWIS 1" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161248khKXz9ROgG.jpeg" style="object-position: 50% 45%;" alt="RADICAL-M 카본 핸들바 무상 업그레이드 FALL IN WIAWIS 2" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161627hL1CkeCQUw.jpg" style="object-position: 71% 40%;" alt="RADICAL-M 카본 핸들바 무상 업그레이드 FALL IN WIAWIS 3" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161632jbBDFZa3uo.jpg" style="object-position: 25% 30%;" alt="RADICAL-M 카본 핸들바 무상 업그레이드 FALL IN WIAWIS 4" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>

        <!-- ===== content ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">FALL IN WIAWIS</span>
          <span class="wiawis-promo-desc">가을 라이딩, 핸들바 카본 업그레이드로 완성하다</span>

          <span class="wiawis-promo-section">혜택</span>
          <ul class="wiawis-promo-list">
            <li>알로이 핸들바 → <b>카르마토 카본 일체형 핸들바 무상 업그레이드</b></li>
            <li>55만원 상당 HB-RADICAL AI ENT, 추가 비용 없이 장착</li>
          </ul>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>RADICAL-M B</b> : ULTEGRA Di2</li>
            <li><b>RADICAL-M F</b> : FORCE eTap AXS</li>
            <li><b>RADICAL-M V</b> : RIVAL eTap AXS</li>
            <li><b>RADICAL-M C</b> : 105 Di2</li>
            <li class="wiawis-promo-small">* 기계식 구동계 모델 제외</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>핸들바 재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
              <li>사이즈 등 자세한 사항은 가까운 대리점에 문의 바랍니다</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/11/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">RADICAL-M 보러가기</a>
            <a href="https://wiawis.com/bikes/kr/1/2/567/view.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">핸들바 보러가기</a>
          </div>
        </div>

      </div>
    `
  },


  /* ==========================================
   * SUMMER BIKE CHECK
   * 사용: <div id="promo-summer-check"></div>
   * ========================================== */
  "summer-check": {
    startDate: "2026-07-01",
    endDate: "2026-07-31",
    category: "summer",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/2026071821533160TxcVnoHJb.jpg" alt="SUMMER BIKE CHECK" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">SUMMER BIKE CHECK</span>
          <span class="wiawis-promo-desc">위아위스 라이더를 위한 무상 점검 서비스</span>
          <span class="wiawis-promo-period">기간: 7월 1일 ~ 7월 31일</span>

          <p class="wiawis-promo-text">점검 하나로, 흔들림도 망설임도 없는 여름을.<br><br>라이딩 전 완벽한 점검.<br>어떤 길에서도 흔들리지 않는 여름.</p>

          <span class="wiawis-promo-section">대상</span>
          <ul class="wiawis-promo-list">
            <li>위아위스 라이더</li>
            <li class="wiawis-promo-small">* 부품 및 소모품 교체 시 비용이 발생할 수 있습니다.</li>
          </ul>
          
          
          <span class="wiawis-promo-section">내용</span>
          <ul class="wiawis-promo-list">
            <li>위아위스 자전거 무상 점검</li>
            <li class="wiawis-promo-small">* 부품 및 소모품 교체 시 비용이 발생할 수 있습니다.</li>
          </ul>

          <span class="wiawis-promo-section">이용 방법</span>
          <ul class="wiawis-promo-list">
            <li>대리점 전화 예약 후 방문</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">🎁 점검 인증하면 물통 사은품!</span>
            <ul class="wiawis-promo-list">
              <li>SNS에 점검 인증샷 + @wiawis_bike 태그</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">무상 점검 진행 대리점</span>
          
          <details class="wiawis-dealer-toggle">
            <summary>서울</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>위아위스 올림픽공원점</td><td>강동구 강동대로 177</td><td>070-7802-5252</td></tr>
                <tr><td>뚜르드벨로</td><td>노원구 동일로237다길 29</td><td>02-937-0808</td></tr>
                <tr><td>킹바이크</td><td>중랑구 상봉로 100-1</td><td>0507-1470-9125</td></tr>
                <tr><td>자타자</td><td>구로구 구로동로22길 78-2</td><td>0507-1318-8034</td></tr>
                <tr><td>원사이클</td><td>서초구 방배중앙로 204</td><td>02-851-2813</td></tr>
                <tr><td>사이클인</td><td>강동구 천중로 9</td><td>0507-1307-1279</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>경기</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>순풍자전거</td><td>남양주시 진접읍 장현로 11</td><td>031-529-8266</td></tr>
                <tr><td>얼바인 의정부점</td><td>의정부시 장곡로 442</td><td>031-848-4284</td></tr>
                <tr><td>바이크캠프</td><td>고양시 덕양구 행주로 71</td><td>031-970-4793</td></tr>
                <tr><td>자전거타고</td><td>시흥시 월곶중앙로46번길 26-1</td><td>070-8877-5333</td></tr>
                <tr><td>BC자전거</td><td>김포시 고촌읍 아라육로58번길 97</td><td>010-4688-6954</td></tr>
                <tr><td>올리브맨</td><td>경기 군포시 군포역2길 11</td><td>010-6635-4854</td></tr>
                <tr><td>지구한바퀴</td><td>성남시 분당구 하오개로 362</td><td>031-718-0323</td></tr>
                <tr><td>이휘윤업사</td><td>성남시 수정구 위례광장로 36</td><td>010-5138-7896</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>충청</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>바이크피트</td><td>충주시 형설로 99-1</td><td>0507-1387-1335</td></tr>
                <tr><td>월드바이크</td><td>제천시 의림대로 264</td><td>043-643-4491</td></tr>
                <tr><td>씨엔제이</td><td>청주시 청원구 무심동로 530-1</td><td>043-236-4743</td></tr>
                <tr><td>리버바이크</td><td>청주시 흥덕구 오송가락로 1056</td><td>010-9797-1231</td></tr>
                <tr><td>바이크팩토리</td><td>천안시 서북구 불당16길 7</td><td>010-2299-5886</td></tr>
                <tr><td>싸이클러리</td><td>대전 중구 유천로 75</td><td>0507-1413-1525</td></tr>
                <tr><td>더웨이</td><td>대전 유성구 북유성대로 188</td><td>070-8828-0110</td></tr>
                <tr><td>바이크스타일</td><td>대전 유성구 관들1길 8-7</td><td>042-931-3009</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>대구/경북</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>팍스엠티비</td><td>김천시 부거리길 55</td><td>0507-1481-3804</td></tr>
                <tr><td>블랙바이크</td><td>구미시 송선로 464</td><td>054-455-1009</td></tr>
                <tr><td>바이크박스</td><td>대구 달서구 조암남로14안길 52</td><td>010-4221-5685</td></tr>
                <tr><td>고라운드</td><td>대구 북구 성북로 63-1</td><td>053-359-0230</td></tr>
                <tr><td>오투</td><td>대구 달서구 상화북로 75-1</td><td>053-636-0541</td></tr>
                <tr><td>선데이모닝</td><td>대구 달서구 화암로 327</td><td>053-642-1980</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>부산/울산/경남</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>오럼바이크</td><td>울산 중구 염포로 60</td><td>052-222-2358</td></tr>
                <tr><td>HM바이크</td><td>양산시 물금읍 물금역2길 19</td><td>010-5225-1689</td></tr>
                <tr><td>스피드엠티비</td><td>부산 남구 이기대공원로 16</td><td>051-623-0972</td></tr>
                <tr><td>엠티비월드</td><td>부산 사상구 낙동대로 1222</td><td>010-7711-0204</td></tr>
                <tr><td>엠티비랜드</td><td>부산 동래구 석사로 39</td><td>051-501-1133</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>전라/광주</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>잭인더바이크</td><td>전주시 덕진구 사평로 74</td><td>063-272-6796</td></tr>
                <tr><td>달려라자전거</td><td>익산시 하나로 441</td><td>0507-1377-1343</td></tr>
                <tr><td>위너바이크</td><td>남원시 역재3길 19</td><td>010-8482-4852</td></tr>
                <tr><td>랩360</td><td>광주 북구 양산택지로 140</td><td>062-572-2909</td></tr>
                <tr><td>더바이시클</td><td>순천시 율산길 11</td><td>061-742-4626</td></tr>
                <tr><td>뉴바이크</td><td>여수시 문수로 22</td><td>061-651-0032</td></tr>
                <tr><td>가람119</td><td>목포시 영산로 683-1</td><td>061-283-2483</td></tr>
              </tbody>
            </table>
          </details>

          <details class="wiawis-dealer-toggle">
            <summary>제주</summary>
            <table class="wiawis-dealer-table">
              <tbody>
                <tr><td>제주싸이클</td><td>제주시 연삼로 520</td><td>070-7763-1320</td></tr>
              </tbody>
            </table>
          </details>

        </div>
      </div>
    `
  },


  /* ==========================================
   * SUMMER PERFORMANCE FESTA - 27.5 MTB
   * 사용: <div id="promo-summer-mtb"></div>
   * ========================================== */
  "summer-mtb": {
    startDate: "2025-12-31",
    endDate: "2026-12-31",
    category: "xx1",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202606156193535UCcKKCoUIi.jpg" alt="27.5 MTB 라인업" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">27.5인치 MTB 라인업 특별 할인</span>
          <span class="wiawis-promo-desc">가볍고 민첩한 27.5인치 카본 MTB, 지금 가장 좋은 조건으로</span>
          <span class="wiawis-promo-period">기간: ~ 12월 31일</span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>헥시온-G</b> : 경량 레이싱에 최적화된 고성능 MTB</li>
            <li><b>볼티오 나노</b> : 민첩한 조작감과 뛰어난 반응성</li>
            <li><b>볼티오</b> : 안정적인 주행감과 강력한 내구성</li>
            <li><b>티에라</b> : 편안한 지오메트리로 장거리 라이딩에 적합</li>
          </ul>

          <span class="wiawis-promo-section">구매 혜택</span>
          <ul class="wiawis-promo-list">
            <li>최대 <b class="text-red">179만원 할인!</b></li>
          </ul>

          <span class="wiawis-promo-section">27.5인치 MTB의 장점</span>
          <ul class="wiawis-promo-list">
            <li><b>최적의 컨트롤과 민첩성</b> : 27.5인치 휠은 다양한 지형에서 뛰어난 조향성과 반응성을 제공하여 다이내믹한 라이딩을 가능하게 합니다.</li>
            <li><b>위아위스 카본 기술</b> : 위아위스만의 독자적인 카본 기술이 적용되어 뛰어난 내구성과 퍼포먼스를 자랑하며, 거친 환경에서도 라이더에게 안정감을 선사합니다.</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>재고 한정으로 조기 종료될 수 있습니다.</li>
              <li>자세한 사항은 가까운 대리점에 문의 바랍니다.</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/165/category.do" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">대상모델 보러가기</a>
          </div>
        </div>
      </div>
    `
  },


  /* ==========================================
   * SUMMER PERFORMANCE FESTA - 로드
   * 사용: <div id="promo-summer-road"></div>
   * ========================================== */
  "summer-road": {
    startDate: "2025-12-31",  // 미공개 상태
    endDate: "2026-07-30",
    category: "summer",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202606156191950FTn88eQB4v.png" alt="WAWS 스페셜 에디션" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">WAWS-PRO 2 & WAWS 2 스페셜 에디션</span>
          <span class="wiawis-promo-desc">SRAM FORCE & RIVAL & ARC1100, 최고의 조합으로 완성된 궁극의 로드 사이클!</span>
          <span class="wiawis-promo-period">기간 한정</span>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>WAWS-PRO 2</b> : SRAM FORCE & DT SWISS ARC 1100</li>
            <li><b>WAWS 2</b> : SRAM RIVAL & DT SWISS ARC 1100</li>
          </ul>

          <span class="wiawis-promo-section">구매 혜택</span>
          <ul class="wiawis-promo-list">
            <li>최대 <b class="text-red">200만원 할인!</b></li>
          </ul>

          <span class="wiawis-promo-section">스페셜 에디션 특징</span>
          <ul class="wiawis-promo-list">
            <li><b>최고의 기술 집약</b> : 위아위스 그래핀 나노카본(WINACT-G2) 프레임의 경량성, 강성, 진동흡수력과 스램 구동계의 정교함, ARC1100 휠셋의 에어로 성능이 완벽한 조화를 이룹니다.</li>
            <li><b>압도적인 가성비</b> : 최상급 부품 구성에도 불구하고, 오직 이번 프로모션에서만 누릴 수 있는 특별한 가격으로 최고의 로드 사이클을 소유할 기회입니다.</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>재고 한정으로 조기 종료될 수 있습니다.</li>
              <li>자세한 사항은 가까운 대리점에 문의 바랍니다.</li>
            </ul>
          </div>
          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/200/category.do?dataId=263" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">대상모델 보러가기</a>
          </div>
        </div>
      </div>
    `
  },


  /* ==========================================
   * PERFORMANCE CHALLENGE
   * 사용: <div id="promo-challenge"></div>
   * ========================================== */
  "challenge": {
    startDate: "2025-06-01",
    endDate: "2026-08-31",     
    category: "challenge",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202606152192305hKhup34cQY.png" alt="PERFORMANCE CHALLENGE" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">PERFORMANCE CHALLENGE</span>
          <span class="wiawis-promo-desc">위아위스로 PR 갱신 인증하고, 선물 받아가자!</span>
          <span class="wiawis-promo-period">기간: 6월 1일 ~ 8월 30일 (2개월간)</span>

          <span class="wiawis-promo-section">참여 대상</span>
          <ul class="wiawis-promo-list">
            <li>현행 WIAWIS 제품 보유자</li>
            <li>타 브랜드 경험자 한정</li>
            <li>위아위스 내 업그레이드도 OK</li>
            <li>시승차도 참여 OK</li>
          </ul>

          <span class="wiawis-promo-section">챌린지 조건</span>
          <ul class="wiawis-promo-list">
            <li>스트라바(STRAVA)에서 본인의 PR(개인 기록)을 갱신하세요</li>
            <li>구간 무관, 본인 기록 갱신이면 OK</li>
          </ul>

          <span class="wiawis-promo-section">참여 절차</span>
          <ul class="wiawis-promo-list">
            <li><b>STEP 1.</b> 스트라바에서 PR 갱신</li>
            <li><b>STEP 2.</b> PR 인증 스크린샷이 포함된 온라인 후기 작성</li>
            <li><b>STEP 3.</b> 이벤트 페이지에서 후기 URL 접수</li>
            <li><b>STEP 4.</b> 이벤트 종료 후 경품 발송</li>
          </ul>

          <span class="wiawis-promo-section">챌린지 경품</span>
          <ul class="wiawis-promo-list">
            <li><b class="text-red">최우수 후기 (1명)</b> : CARRMATO CXT-R50 WAVY 휠셋</li>
            <li><b>우수 후기 (10명)</b> : WIAWIS 셋트 (투어링백팩·팔토시·양말·물통)</li>
            <li><b>PR 인증 전원</b> : WIAWIS 450CC 물통</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>후기에는 스트라바 PR 갱신 내역 스크린샷이 반드시 포함되어야 합니다.</li>
              <li>자전거 기변 후 새롭게 갱신한 PR 기록만 인정됩니다.</li>
              <li>작성해주신 후기는 검토 후 승인된 건에 한해 이벤트 페이지에 게시됩니다.</li>
              <li>우수 후기 선정 결과는 이벤트 종료 후 개별 안내드릴 예정입니다.</li>
              <li>허위 작성 또는 타인의 후기를 도용한 경우 당첨 취소 및 경품 회수가 진행될 수 있습니다.</li>
              <li>최우수 후기 당첨 시 경품 수령에 따른 제세공과금이 발생할 수 있습니다.</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">참여하기</span>
          <div>
            <a href="https://pr-challenge.wiawisjin-31e.workers.dev/" class="wiawis-promo-model-btn" target="_blank">챌린지 참여하기</a>
          </div>
        </div>
      </div>
    `
  },


  /* ==========================================
   * 무이자 할부 (전 모델)
   * 사용: <div id="promo-card"></div>
   * ========================================== */
  "card": {
    endDate: null,
    category: "all",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/2026123651639437fasRyYNAV.png" alt="무이자 할부" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">6 / 12 / 24개월 무이자 할부</span>
          <span class="wiawis-promo-desc">전국 위아위스 대리점에서 위아위스 자전거 구매 시 무이자 할부를 제공합니다.</span>
          <span class="wiawis-promo-period">상시 진행</span>

          <span class="wiawis-promo-section">대상</span>
          <ul class="wiawis-promo-list">
            <li>위아위스 자전거를 구매하는 고객</li>
          </ul>

          <span class="wiawis-promo-section">제휴 카드</span>
          <ul class="wiawis-promo-list">
            <li>6 / 12개월 무이자 할부 : KB국민카드, 삼성카드, 현대카드</li>
            <li>6 / 12 / 24개월 무이자 할부 : 하나카드</li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>24개월 무이자 할부는 하나카드만 진행됩니다.</li>
              <li>본 행사는 제휴사 사정에 의해 사전 고지 없이 변경, 조기 종료될 수 있습니다.</li>
              <li>자세한 사항은 위아위스 대리점에 문의 바랍니다.</li>
            </ul>
          </div>
        </div>
      </div>
    `
  },


  /* ==========================================
   * WIAWIS SUPER PRIME DEAL (SRAM RIVAL D1 최대 33%)
   * 사용: <div id="promo-xx1"></div>  ※ 키는 기존 xx1 유지 (소환 코드 그대로)
   * - 사진: FALL IN WIAWIS·SUPER AERO FESTA 와 같은 4장
   *   data-random-offset="1" → 에어로 페스타(0)·FALL(2)과 같은 날 다른 사진
   * ========================================== */
  "xx1": {
    endDate: null,
    category: "xx1",
    html: `
      <div class="wiawis-promo-item" data-random-offset="1">

        <!-- ===== 이미지 (여러 개 쌓으면 하루 단위 랜덤, 1개면 고정) ===== -->
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161237qsS2iLXELy.jpeg" style="object-position: 45% 35%;" alt="WIAWIS SUPER PRIME DEAL SRAM RIVAL D1 카본 로드바이크 할인 1" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161248khKXz9ROgG.jpeg" style="object-position: 50% 45%;" alt="WIAWIS SUPER PRIME DEAL SRAM RIVAL D1 카본 로드바이크 할인 2" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161627hL1CkeCQUw.jpg" style="object-position: 71% 40%;" alt="WIAWIS SUPER PRIME DEAL SRAM RIVAL D1 카본 로드바이크 할인 3" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202610274161632jbBDFZa3uo.jpg" style="object-position: 25% 30%;" alt="WIAWIS SUPER PRIME DEAL SRAM RIVAL D1 카본 로드바이크 할인 4" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>

        <!-- ===== content ===== -->
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">WIAWIS SUPER PRIME DEAL</span>
          <span class="wiawis-promo-desc">더 합리적인 가격으로 WIAWIS 카본 로드바이크를 시작해 보세요.</span>

          <span class="wiawis-promo-section">혜택</span>
          <ul class="wiawis-promo-list">
            <li>SRAM RIVAL D1 장착 모델 <span class="text-red"><b>최대 33% 할인</b></span></li>
          </ul>

          <span class="wiawis-promo-section">대상 모델</span>
          <ul class="wiawis-promo-list">
            <li><b>WAWS-PRO 2 V</b></li>
            <li><b>WAWS 2 V</b></li>
            <li><b>WAWS 2 V</b> CARRMATO CXT-R50 ENT CARBON</li>
            <li><b>RADICAL-M V</b> CARRMATO CXT-R40 ENT CARBON</li>
            <li><b>RADICAL-M V</b></li>
          </ul>

          <div class="wiawis-promo-notice">
            <span class="wiawis-promo-notice-title">유의 사항</span>
            <ul class="wiawis-promo-list">
              <li>재고 소진 시 조기 종료될 수 있습니다</li>
              <li>타 할인 프로모션과 중복 적용 불가 (커스텀 컬러 프로모션은 함께 적용)</li>
            </ul>
          </div>

          <span class="wiawis-promo-section">대상 모델 보러가기</span>
          <div>
            <a href="https://wiawis.com/bikes/kr/3/200/category.do?dataId=250" class="wiawis-promo-model-btn" target="_blank" rel="noopener noreferrer">SUPER PRIME DEAL 모델 보기</a>
          </div>
        </div>

      </div>
    `
  },


  /* ==========================================
   * 롯데카드 (링크형)
   * 사용: <div id="promo-lotte"></div>
   * ========================================== */
  "lotte": {
    startDate: "2026-09-16",
    endDate: "2026-12-31",
    category: "all",
    html: `
      <div class="wiawis-promo-item">
        <div class="wiawis-promo-image">
          <img src="https://wiawis.com/upload/editor/202609259104702ZjnwcxIPzq.png" alt="무이자 할부" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="wiawis-promo-placeholder">
            <img src="https://wiawis.com/upload/editor/202512344152326xiqlB4h2ov.png" alt="WIAWIS">
            <span>PROMOTION</span>
          </div>
        </div>
        <div class="wiawis-promo-content">
          <span class="wiawis-promo-title">12 / 24개월 무이자 할부 & 최대 16만원 캐시백</span>
          <span class="wiawis-promo-desc">무이자 할부로 결제하고 최대 16만원 캐시백 받아가자</span>
          <span class="wiawis-promo-period">~ 12월 31일</span>
          <br>

          <span class="wiawis-promo-section">상세 내용 보러가기</span>
          <div>
          <ul class="wiawis-promo-list">
          <li>아래의 링크를 눌러 자세한 내용을 확인하세요</li>
          <li>* 대상 내용을 확인바랍니다.(신규 혹은 6개월 이상 롯데카드 이력이 없을 경우만 해당)</li>
          <li>* 대상 카드를 반드시 발급 받아야합니다.</li>
          </ul>
          <br>
          <a href="https://wiawis.com/bikes/kr/view.do?idx=42" class="wiawis-promo-model-btn">상세내용 보기</a>
          </div>
        </div>
      </div>
    `
  }


};


/* ============================================
 * 카테고리 그룹 정의
 * ============================================ */
const WIAWIS_CATEGORIES = {


  /* ------ SUPER AERO FESTA ------ */
  "superaero": {
    title: "SUPER AERO FESTA × CUSTOM COLOR WEEKS",
    sub: "와스(WAWS) 2 최대 25% 할인, 커스텀 컬러는 위아위스 전 모델 적용",
    promos: ["superaero", "custom"]
  },

    /* ------ WIAWIS CUSTOM COLOR WEEKS (커스텀 컬러) ------ */
  "custom": {
    title: "WIAWIS CUSTOM COLOR WEEKS",
    sub: "커스텀 컬러 최대 130만원 혜택",
    promos: []
  },
  
  /* ------ WIAWIS SUPER PRIME DEAL (SRAM RIVAL D1) ------ */
  "xx1": {
    title: "WIAWIS SUPER PRIME DEAL",
    sub: "로드부터 MTB까지, 위아위스가 엄선한 특별 조건",
    promos: ["xx1", "summer-mtb"]
  },

  /* ------ WINTER BIKE CHECK ------ */
  "winter": {
    title: "WINTER BIKE CHECK",
    sub: "겨울 정비, 위아위스가 15만원 지원합니다",
    promos: ["winter"]
  },




  /* ------ FALL IN WIAWIS ------ */
  "fall": {
    title: "FALL IN WIAWIS",
    sub: "가을 라이딩, 핸들바 카본 업그레이드로 완성하다",
    promos: ["fall"]
  },

  /* ------ SUMMER PERFORMANCE FESTA ------ */
  "summer": {
    title: "SUMMER PERFORMANCE FESTA",
    sub: "여름, 최고의 퍼포먼스를 경험하라!",
    promos: ["summer-check", "summer-road", "challenge"]
  },

 

  /* ------ 전 모델 대상 ------ */
  "all": {
    title: "전 모델 대상",
    sub: "위아위스 전 모델 구매 고객 대상",
    promos: ["card", "lotte"]
  }

};


/* ============================================
 * 히어로 섹션
 * ============================================ */
const WIAWIS_HERO = `
  <div class="wiawis-promo-hero">
    <h1>WIAWIS 프로모션</h1>
    <p>위아위스가 제안하는 다양한 프로모션 혜택을 확인해보세요.</p>
  </div>
`;


/* ============================================
 * 스타일 (좌우 이미지 버전 + 카테고리 아코디언)
 * ============================================ */
const WIAWIS_PROMO_STYLES = `
<style>
/* 개별 호출 시 좌우 번갈아 */
.wiawis-promo-group > div:nth-child(even) .wiawis-promo-item {
  direction: rtl !important;
}
.wiawis-promo-group > div:nth-child(even) .wiawis-promo-item > * {
  direction: ltr !important;
}

/* 상위 CSS 리셋 - 브라우저 호환성 개선 */
.wiawis-promo-wrap {
  display: block !important;
  box-sizing: border-box !important;
  font-family: 'Noto Sans KR', -apple-system, sans-serif;
  background: #fff;
  color: #0a0a0a;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

.wiawis-promo-item {
  display: grid !important;
  grid-template-columns: 1fr 1fr !important;
  box-sizing: border-box !important;
  border-bottom: 1px solid #e5e5e5;
  font-family: 'Noto Sans KR', -apple-system, sans-serif;
  line-height: 1.7;
  color: #0a0a0a;
}

.wiawis-promo-item:last-child {
  border-bottom: none;
}

/* 취소선 스타일 복원 */
.wiawis-promo-item strike,
.wiawis-promo-item s,
.wiawis-promo-item del {
  text-decoration: line-through !important;
}

/* 히어로 */
.wiawis-promo-hero {
  display: block !important;
  background: #0a0a0a;
  color: #fff;
  padding: 80px 20px;
  text-align: center;
}

.wiawis-promo-hero h1 {
  display: block !important;
  font-size: 42px;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.wiawis-promo-hero p {
  display: block !important;
  font-size: 17px;
  color: #a3a3a3;
  max-width: 500px;
  margin: 0 auto;
}

/* 카테고리 아코디언 */
.wiawis-promo-category {
  display: block !important;
  border-bottom: 1px solid #e5e5e5;
}

.wiawis-promo-category:last-child {
  border-bottom: none;
}

.wiawis-promo-category summary {
  display: flex !important;
  justify-content: space-between;
  align-items: center;
  padding: 24px 40px;
  cursor: pointer;
  list-style: none;
  background: #222;
  color: #fff;
}

.wiawis-promo-category summary::-webkit-details-marker {
  display: none;
}

.wiawis-promo-category-title {
  display: block !important;
  font-size: 22px;
  font-weight: 700;
}

.wiawis-promo-category-sub {
  display: block !important;
  font-size: 14px;
  color: #a3a3a3;
  margin-top: 4px;
}

.wiawis-promo-category-arrow {
  display: block !important;
  font-size: 14px;
  color: #a3a3a3;
  transition: transform 0.3s;
}

.wiawis-promo-category[open] .wiawis-promo-category-arrow {
  transform: rotate(180deg);
}

.wiawis-promo-category-body {
  display: block !important;
  background: #fff;
}

/* 짝수번째 좌우 반전 */
.wiawis-promo-category-body .wiawis-promo-item:nth-child(even) {
  direction: rtl;
}

.wiawis-promo-category-body .wiawis-promo-item:nth-child(even) > * {
  direction: ltr;
}

.wiawis-promo-image {
  display: block !important;
  background: #0a0a0a;
  overflow: hidden;
  position: relative;
}

.wiawis-promo-image img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Placeholder (테두리 프레임) */
.wiawis-promo-placeholder {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  width: 100%;
  height: 100%;
  min-height: 400px;
  background: #0a0a0a;
  position: relative;
}

.wiawis-promo-placeholder::before {
  content: '';
  position: absolute;
  top: 24px;
  left: 24px;
  right: 24px;
  bottom: 24px;
  border: 1px solid #222;
}

.wiawis-promo-placeholder img {
  position: static !important;
  height: 38px;
  width: auto;
  filter: brightness(0) invert(1);
  object-fit: contain;
}

.wiawis-promo-placeholder span {
  font-size: 13px;
  color: #555;
  letter-spacing: 4px;
  font-family: 'Noto Sans KR', -apple-system, sans-serif;
}

.wiawis-promo-content {
  display: flex !important;
  flex-direction: column;
  justify-content: center;
  padding: 40px 48px;
  background: #fff;
}

.wiawis-promo-title {
  display: block !important;
  font-size: 28px;
  font-weight: 700;
  color: #0a0a0a;
  margin-bottom: 10px;
}

.wiawis-promo-desc {
  display: block !important;
  font-size: 16px;
  color: #525252;
  margin-bottom: 20px;
}

.wiawis-promo-period {
  display: inline-block !important;
  font-size: 14px;
  font-weight: bold;
  color: #fff;
  padding: 8px 14px;
  background: #0a0a0a;
  margin-bottom: 24px;
  align-self: flex-start;
}

.wiawis-promo-section {
  display: block !important;
  font-size: 14px;
  font-weight: 600;
  color: #0a0a0a;
  margin-top: 20px;
  margin-bottom: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid #e5e5e5;
}

.wiawis-promo-item .text-red {
  color: #e53935 !important;
}

.wiawis-promo-list {
  display: block !important;
  list-style: none;
  margin: 0;
  padding: 0;
}

.wiawis-promo-list li {
  display: block !important;
  font-size: 15px;
  color: #262626;
  padding: 5px 0 5px 14px;
  position: relative;
}

.wiawis-promo-list li::before {
  content: '·';
  position: absolute;
  left: 0;
  font-weight: 400;
}

.wiawis-promo-list li.wiawis-promo-small {
  font-size: 13px;
  color: #737373;
}

.wiawis-promo-list li.wiawis-promo-small::before {
  content: '';
}

.wiawis-promo-text {
  display: block !important;
  font-size: 15px;
  color: #262626;
  line-height: 1.8;
  margin: 16px 0;
}

.wiawis-promo-notice {
  display: block !important;
  margin-top: 24px;
  padding: 16px;
  background: #f5f5f5;
}

.wiawis-promo-notice-title {
  display: block !important;
  font-size: 13px;
  font-weight: 600;
  color: #999;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.wiawis-promo-notice li {
  font-size: 13px;
  color: #737373;
  padding: 3px 0 3px 14px;
}

/* b, strong 태그 스타일 */
.wiawis-promo-item b,
.wiawis-promo-item strong {
  font-weight: 700 !important;
}

/* 모델 버튼 링크 */
.wiawis-promo-model-btn {
  display: inline-block !important;
  font-size: 13px;
  color: #0a0a0a;
  padding: 8px 14px;
  background: #fff;
  border: 1px solid #0a0a0a;
  text-decoration: none;
  margin-right: 8px;
  margin-bottom: 8px;
  transition: all 0.2s;
  cursor: pointer;
}

.wiawis-promo-model-btn:hover {
  background: #0a0a0a;
  color: #fff;
}

/* 링크형 */
.wiawis-promo-link {
  display: grid !important;
  grid-template-columns: 1fr 1fr;
  min-height: 300px;
  text-decoration: none;
  color: #0a0a0a;
  cursor: pointer;
  border-bottom: 1px solid #e5e5e5;
  transition: opacity 0.2s;
  font-family: 'Noto Sans KR', -apple-system, sans-serif;
}

.wiawis-promo-link:last-child {
  border-bottom: none;
}

.wiawis-promo-link:hover {
  opacity: 0.85;
}

.wiawis-promo-link .wiawis-promo-content {
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.wiawis-promo-link .wiawis-promo-title {
  margin-bottom: 6px;
}

.wiawis-promo-link .wiawis-promo-desc {
  margin-bottom: 0;
}

.wiawis-promo-arrow {
  display: block !important;
  font-size: 32px;
  color: #ccc;
  margin-left: 20px;
}

.wiawis-promo-link .wiawis-promo-placeholder {
  min-height: 300px;
}

/* 대리점 토글 */
.wiawis-dealer-toggle {
  display: block !important;
  margin-top: 8px;
  border: 1px solid #e5e5e5;
}

.wiawis-dealer-toggle summary {
  display: block !important;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #0a0a0a;
  background: #f9f9f9;
  cursor: pointer;
  list-style: none;
}

.wiawis-dealer-toggle summary::-webkit-details-marker {
  display: none;
}

.wiawis-dealer-toggle summary::before {
  content: '▼';
  font-size: 10px;
  margin-right: 8px;
  display: inline-block;
  transition: transform 0.2s;
}

.wiawis-dealer-toggle[open] summary::before {
  transform: rotate(180deg);
}

.wiawis-dealer-toggle summary:hover {
  background: #f0f0f0;
}

/* 대리점 테이블 */
.wiawis-dealer-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.wiawis-dealer-table td {
  padding: 10px 12px;
  border-top: 1px solid #e5e5e5;
  color: #262626;
  vertical-align: top;
}

.wiawis-dealer-table tr:hover {
  background: #fafafa;
}

.wiawis-dealer-table td:first-child {
  font-weight: 600;
  width: 25%;
}

.wiawis-dealer-table td:nth-child(2) {
  width: 50%;
  color: #525252;
}

.wiawis-dealer-table td:last-child {
  width: 25%;
  color: #0a0a0a;
}

/* 혜택 표 (커스텀 컬러 등) */
.wiawis-promo-table {
  width: 100% !important;
  border-collapse: collapse !important;
  margin: 4px 0 8px 0;
  font-size: 14px;
  table-layout: fixed;
}
.wiawis-promo-table th,
.wiawis-promo-table td {
  border: 1px solid #e5e5e5 !important;
  padding: 10px 6px !important;
  text-align: center !important;
  color: #262626 !important;
  background: #fff;
  word-break: keep-all;
}
.wiawis-promo-table thead th {
  background: #0a0a0a !important;
  color: #fff !important;
  font-weight: 600;
  font-size: 13px;
}
.wiawis-promo-table tbody th {
  background: #f5f5f5 !important;
  font-weight: 700;
}
.wiawis-promo-table td.free {
  color: #e53935 !important;
  font-weight: 700;
}
@media (max-width: 600px) {
  .wiawis-promo-table { font-size: 12px; }
  .wiawis-promo-table th,
  .wiawis-promo-table td { padding: 8px 3px !important; }
}

/* 반응형 */
@media (max-width: 900px) {
  .wiawis-promo-item,
  .wiawis-promo-link {
    grid-template-columns: 1fr !important;
  }

  .wiawis-promo-category-body .wiawis-promo-item:nth-child(even) {
    direction: ltr;
  }

  .wiawis-promo-image {
    min-height: 250px;
  }

  .wiawis-promo-placeholder {
    min-height: 250px;
  }

  .wiawis-promo-content {
    padding: 32px 24px;
  }

  .wiawis-promo-link .wiawis-promo-image {
    min-height: 200px;
  }

  .wiawis-promo-link .wiawis-promo-placeholder {
    min-height: 200px;
  }

  .wiawis-promo-category summary {
    padding: 20px 24px;
  }

  .wiawis-dealer-table td:first-child {
    width: 30%;
  }

  .wiawis-dealer-table td:nth-child(2) {
    width: 45%;
  }

  .wiawis-dealer-table td:last-child {
    width: 25%;
  }
}

@media (max-width: 600px) {
  .wiawis-promo-hero {
    padding: 60px 20px;
  }

  .wiawis-promo-hero h1 {
    font-size: 32px;
  }

  .wiawis-promo-title {
    font-size: 22px;
  }

  .wiawis-promo-content {
    padding: 28px 20px;
  }

  .wiawis-promo-image {
    min-height: 200px;
  }

  .wiawis-promo-placeholder {
    min-height: 200px;
  }

  .wiawis-promo-placeholder::before {
    top: 16px;
    left: 16px;
    right: 16px;
    bottom: 16px;
  }

  .wiawis-promo-category summary {
    padding: 20px;
  }

  .wiawis-promo-category-title {
    font-size: 18px;
  }

  .wiawis-dealer-table {
    font-size: 12px;
  }

  .wiawis-dealer-table td {
    padding: 8px;
    display: block;
    width: 100% !important;
    border-top: none;
  }

  .wiawis-dealer-table tr {
    display: block;
    border-top: 1px solid #e5e5e5;
    padding: 8px 0;
  }

  .wiawis-dealer-table td:first-child {
    padding-bottom: 2px;
  }

  .wiawis-dealer-table td:nth-child(2) {
    padding-top: 2px;
    padding-bottom: 2px;
  }

  .wiawis-dealer-table td:last-child {
    padding-top: 2px;
  }
}

/* 대리점 지역 탭 (WINTER BIKE CHECK) */
.wiawis-region-tabs { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px; }
.wiawis-region-tabs > input { position: absolute; opacity: 0; pointer-events: none; }
.wiawis-region-tabs > label {
  padding: 6px 12px; border: 1px solid #d4d4d4; border-radius: 999px;
  font-size: 13px; font-weight: 600; color: #404040; background: #fff; cursor: pointer; line-height: 1.3;
}
.wiawis-region-tabs > input:checked + label { background: #0a0a0a; border-color: #0a0a0a; color: #fff; }
.wiawis-region-panel { display: none; width: 100%; margin-top: 4px; border-top: 2px solid #0a0a0a; }
.wiawis-region-tabs > #wwr-0:checked ~ .wwr-p0 { display: block; }
.wiawis-region-tabs > #wwr-1:checked ~ .wwr-p1 { display: block; }
.wiawis-region-tabs > #wwr-2:checked ~ .wwr-p2 { display: block; }
.wiawis-region-tabs > #wwr-3:checked ~ .wwr-p3 { display: block; }
.wiawis-region-tabs > #wwr-4:checked ~ .wwr-p4 { display: block; }
.wiawis-region-tabs > #wwr-5:checked ~ .wwr-p5 { display: block; }
.wiawis-region-tabs > #wwr-6:checked ~ .wwr-p6 { display: block; }

.wiawis-region-panel .wiawis-dealer-table td { padding: 7px 10px; font-size: 13px; line-height: 1.35; vertical-align: middle; }
.wiawis-region-panel .wiawis-dealer-table a { color: inherit; text-decoration: none; }
@media (max-width: 600px) {
  .wiawis-region-tabs > label { padding: 5px 10px; font-size: 12px; }
  .wiawis-region-panel .wiawis-dealer-table tr {
    display: grid !important; grid-template-columns: 1fr auto; column-gap: 10px; align-items: center;
    padding: 7px 4px !important; border: 0 !important; border-top: 1px solid #eeeeee !important;
  }
  .wiawis-region-panel .wiawis-dealer-table td {
    display: block !important; width: auto !important; padding: 0 !important; border: 0 !important;
    font-size: 12.5px; line-height: 1.35;
  }
  .wiawis-region-panel .wiawis-dealer-table td:first-child { grid-column: 1; grid-row: 1; }
  .wiawis-region-panel .wiawis-dealer-table td:nth-child(2) { grid-column: 1; grid-row: 2; font-size: 11px; color: #8a8a8a; word-break: keep-all; }
  .wiawis-region-panel .wiawis-dealer-table td:last-child { grid-column: 2; grid-row: 1 / span 2; white-space: nowrap; text-align: right; }
  .wiawis-region-panel .wiawis-dealer-table a { color: #2E75B6; }
}
</style>
`;


/* ============================================
 * 날짜 체크 함수
 * ============================================ */
function isPromoActive(startDate, endDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (startDate) {
    const start = new Date(startDate + "T00:00:00");
    if (today < start) return false;
  }
  
  if (endDate) {
    const end = new Date(endDate + "T23:59:59");
    if (today > end) return false;
  }
  
  return true;
}


/* ============================================
 * 랜덤 노출 (하루 1회 고정 + 전날과 다름)
 * - 한 프로모션 안에 .wiawis-promo-image 가 여러 개면 하루 기준 1개만 남김
 * - .wiawis-promo-content 가 여러 개면 하루 기준 1개만 남김
 * - 1개면 그대로 고정 / 이미지와 content는 독립 선택
 * ============================================ */
function wiawisDailyIndex(count, mult, offset) {
  const d = Math.floor(Date.now() / 86400000);
  return (((d * mult + offset) % count) + count) % count;
}

function wiawisPickOne(itemEl, selector, mult, offset) {
  const blocks = Array.prototype.slice.call(itemEl.children).filter(function (el) {
    return el.matches && el.matches(selector);
  });
  if (blocks.length <= 1) return;
  const keep = wiawisDailyIndex(blocks.length, mult, offset);
  blocks.forEach(function (el, i) {
    if (i !== keep) el.parentNode.removeChild(el);
  });
}

function wiawisApplyRandomAll(root) {
  const items = (root || document).querySelectorAll('.wiawis-promo-item');
  for (let i = 0; i < items.length; i++) {
    var off = parseInt(items[i].getAttribute('data-random-offset') || '0', 10);
    wiawisPickOne(items[i], '.wiawis-promo-image', 1, 0 + off);
    wiawisPickOne(items[i], '.wiawis-promo-content', 7, 3 + off);
  }
}


/* ============================================
 * 프로모션 페이지 렌더링 (전체)
 * ============================================ */
function renderPromoPage() {
  const pageEl = document.getElementById("promo-page");
  if (!pageEl) return;

  let html = '<div class="wiawis-promo-wrap">';
  html += WIAWIS_HERO;

  Object.keys(WIAWIS_CATEGORIES).forEach(function(catKey) {
    const cat = WIAWIS_CATEGORIES[catKey];
    
    const activePromos = cat.promos.filter(function(promoKey) {
      const promo = WIAWIS_PROMOS[promoKey];
      return promo && isPromoActive(promo.startDate, promo.endDate);
    });

    if (activePromos.length > 0) {
      html += `
        <details class="wiawis-promo-category" id="cat-${catKey}" open>
          <summary>
            <div>
              <span class="wiawis-promo-category-title">${cat.title}</span>
              <span class="wiawis-promo-category-sub">${cat.sub}</span>
            </div>
            <span class="wiawis-promo-category-arrow">▼</span>
          </summary>
          <div class="wiawis-promo-category-body">
      `;

      activePromos.forEach(function(promoKey) {
        html += WIAWIS_PROMOS[promoKey].html;
      });

      html += `
          </div>
        </details>
      `;
    }
  });

  html += '</div>';
  pageEl.innerHTML = html;
  wiawisApplyRandomAll(pageEl);
}


/* ============================================
 * 개별 프로모션 렌더링 (모델 페이지용)
 * - 등록된 프로모션 렌더링
 * - 등록되지 않은 promo-xxx div 자동 제거
 * ============================================ */
function renderIndividualPromos() {
  // 등록된 프로모션 처리
  Object.keys(WIAWIS_PROMOS).forEach(function(key) {
    const el = document.getElementById("promo-" + key);
    if (el) {
      const promo = WIAWIS_PROMOS[key];
      if (isPromoActive(promo.startDate, promo.endDate)) {
        el.innerHTML = promo.html;
        wiawisApplyRandomAll(el);
      } else {
        el.remove();
      }
    }
  });

  // 등록되지 않은 promo-xxx div 자동 제거
  document.querySelectorAll('[id^="promo-"]').forEach(function(el) {
    const key = el.id.replace('promo-', '');
    // promo-page는 제외 (전체 페이지용)
    if (key !== 'page' && !WIAWIS_PROMOS[key]) {
      el.remove();
    }
  });
}


/* ============================================
 * 메인 렌더링 함수
 * ============================================ */
function renderPromos() {
  if (!document.getElementById('wiawis-promo-styles')) {
    const styleDiv = document.createElement('div');
    styleDiv.id = 'wiawis-promo-styles';
    styleDiv.innerHTML = WIAWIS_PROMO_STYLES;
    document.body.appendChild(styleDiv);
  }

  renderPromoPage();
  renderIndividualPromos();
  wiawisScrollToHash(0);
}


/* ============================================
 * 책갈피 이동 (팝업·배너 링크용)
 * - 프로모션 페이지 주소 뒤에 #cat-카테고리키 를 붙이면 해당 칸으로 이동
 *   예) .../promotion#cat-winter , .../promotion#cat-xx1
 * - 접혀 있으면 펼친 뒤 이동
 * ============================================ */
function wiawisScrollToHash(tries) {
  // "#cat-winter#" 처럼 뒤에 # 이 더 붙어도 첫 번째 이름만 사용
  var id = decodeURIComponent((location.hash || '').replace(/^#+/, '').split('#')[0].split('?')[0]).trim();
  if (!id) return;
  var target = document.getElementById(id);
  if (!target) {
    // 페이지가 늦게 그려지는 경우 잠시 후 다시 시도 (최대 약 5초)
    tries = (typeof tries === 'number') ? tries : 0;
    if (tries < 20) setTimeout(function () { wiawisScrollToHash(tries + 1); }, 250);
    return;
  }
  if (target.tagName === 'DETAILS') target.open = true;
  setTimeout(function () {
    var offset = 100; // 상단 고정 메뉴 높이만큼 여유
    // 모바일에서는 화면(html)이 아니라 body 등 안쪽 영역이 스크롤되는 경우가 있어,
    // 실제로 스크롤되는 영역을 찾아서 그 영역을 움직임
    var sc = wiawisFindScroller(target);
    if (sc) {
      var top = target.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - offset;
      sc.scrollTo({ top: top, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
    }
  }, 300);
}

function wiawisFindScroller(el) {
  var n = el.parentElement;
  while (n && n !== document.documentElement) {
    var oy = window.getComputedStyle(n).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return n;
    n = n.parentElement;
  }
  return null;
}
window.addEventListener('hashchange', function () { wiawisScrollToHash(0); });


/* ============================================
 * 실행
 * ============================================ */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderPromos);
} else {
  renderPromos();
}
