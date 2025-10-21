# 🍜 울산味 (울산미) - 울산 맛집 추천 웹

> 신뢰성 높고 취향에 맞는 울산 지역 맛집 정보를 직관적이고 트렌디한 모바일 인터페이스로 제공하는 웹 애플리케이션

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📋 목차

- [프로젝트 소개](#프로젝트-소개)
- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [시작하기](#시작하기)
- [파일 구조](#파일-구조)
- [주요 기능 상세](#주요-기능-상세)
- [커스터마이징](#커스터마이징)
- [브라우저 지원](#브라우저-지원)
- [라이센스](#라이센스)

---

## 🎯 프로젝트 소개

**울산味**는 울산 지역 맛집을 추천하는 모바일 최적화 웹 애플리케이션입니다. 광고 최소화를 통한 신뢰성 높은 정보 제공과 사용자 중심의 직관적인 UX를 특징으로 합니다.

### 대상 고객
- 🏠 울산 거주자
- 🧳 울산을 방문하는 관광객
- 💼 울산 출장자
- 🎯 타겟 연령: 20대~40대 중심

### 프로젝트 목표
사용자들에게 신뢰성 높고 취향에 맞는 울산 지역 맛집 정보를 제공하여, 울산 미식 생활의 필수 앱으로 자리 잡는 것

---

## ✨ 주요 기능

### 🔍 스마트 검색 & 필터링
- 실시간 검색으로 맛집, 음식 종류 검색
- 카테고리별 필터 (한식, 일식, 중식, 양식, 카페, 분식)
- 평점순, 리뷰순, 거리순 정렬

### ❤️ 찜하기 기능
- 원클릭으로 맛집 저장
- 로컬 스토리지를 활용한 데이터 영구 보관
- 저장된 맛집 모아보기

### 📝 리뷰 시스템
- 5점 만점 별점 평가
- 리뷰 작성 및 즉시 반영
- 평점 분포 시각화
- 리뷰 통계 자동 계산

### 🎨 모던한 UI/UX
- 모바일 우선 반응형 디자인
- 부드러운 애니메이션 효과
- 직관적인 네비게이션
- 감성적인 색상 팔레트

### 📍 맛집 상세 정보
- 고해상도 이미지 갤러리
- 주소, 전화번호, 영업시간
- 메뉴 및 가격 정보
- 실시간 리뷰 및 평점

---

## 🛠️ 기술 스택

### Frontend
- **HTML5** - 시맨틱 마크업
- **CSS3** - CSS Variables, Flexbox, Grid, Animations
- **Vanilla JavaScript (ES6+)** - 클래스 기반 구조, 모듈 패턴

### 데이터 저장
- **Local Storage** - 찜하기 데이터 저장
- **JSON** - 맛집 데이터 구조

### 이미지
- **Unsplash API** - 고품질 음식 이미지 (플레이스홀더)
- AI 생성 이미지 권장 (가이드 참조)

---

## 🚀 시작하기

### 필수 조건
- 모던 웹 브라우저 (Chrome, Firefox, Safari, Edge)
- 로컬 웹 서버 (선택사항)

### 설치 및 실행

#### 방법 1: 직접 열기 (간단)
```bash
# 1. 프로젝트 다운로드
git clone https://github.com/yourusername/ulsan-mi.git
cd ulsan-mi

# 2. index.html 파일을 브라우저에서 열기
# 더블클릭하거나 브라우저로 드래그
```

#### 방법 2: 로컬 서버 사용 (권장)

**VS Code Live Server 사용**
```bash
# 1. VS Code에서 프로젝트 열기
# 2. Live Server 확장 프로그램 설치
# 3. index.html에서 우클릭 → "Open with Live Server"
```

**Python 간단 서버**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# 브라우저에서 http://localhost:8000 접속
```

**Node.js 사용**
```bash
# http-server 설치
npm install -g http-server

# 서버 실행
http-server

# 브라우저에서 http://localhost:8080 접속
```

---

## 📁 파일 구조

```
ulsan-mi/
│
├── index.html              # 메인 페이지 (맛집 리스트)
├── detail.html             # 맛집 상세 페이지
├── styles.css              # 전역 스타일시트
├── app.js                  # 메인 페이지 로직
├── detail.js               # 상세 페이지 로직
├── data.js                 # 맛집 데이터 및 Storage 유틸리티
├── README.md               # 프로젝트 문서
├── AI_IMAGE_GUIDE.md       # AI 이미지 생성 가이드
│
└── images/                 # 이미지 폴더 (선택사항)
    ├── 1-1.jpg
    ├── 1-2.jpg
    └── ...
```

---

## 🎮 주요 기능 상세

### 1. 검색 기능
```javascript
// 실시간 검색 구현
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    // 맛집 이름, 설명, 카테고리에서 검색
    filterRestaurants(query);
});
```

### 2. 카테고리 필터
- 전체, 한식, 일식, 중식, 양식, 카페·디저트, 분식
- 원클릭 필터링
- 활성 상태 시각적 피드백

### 3. 정렬 기능
- **평점순**: 높은 평점 → 낮은 평점
- **리뷰순**: 많은 리뷰 → 적은 리뷰
- **거리순**: 가까운 곳 → 먼 곳

### 4. 찜하기 (로컬 스토리지)
```javascript
// 저장
Storage.saveRestaurant(id);

// 불러오기
Storage.getSavedRestaurants();

// 삭제
Storage.removeSavedRestaurant(id);
```

### 5. 리뷰 시스템
- 5점 만점 별점
- 텍스트 리뷰 작성
- 평균 평점 자동 계산
- 평점 분포 차트

---

## 🎨 커스터마이징

### 색상 테마 변경
`styles.css`의 CSS 변수를 수정하세요:

```css
:root {
    --primary-color: #FF6B6B;      /* 메인 컬러 */
    --secondary-color: #4ECDC4;    /* 보조 컬러 */
    --accent-color: #FFE66D;       /* 강조 컬러 */
    /* ... */
}
```

### 맛집 데이터 추가
`data.js`의 `restaurants` 배열에 새로운 맛집 객체 추가:

```javascript
{
    id: 9,
    name: "새로운 맛집",
    category: "한식",
    rating: 4.5,
    reviewCount: 100,
    distance: "1.5km",
    description: "맛집 설명...",
    address: "울산광역시...",
    phone: "052-1234-5678",
    hours: "매일 11:00 - 21:00",
    priceRange: "10,000원 - 30,000원",
    images: ["url1", "url2", "url3"],
    menu: [
        { name: "메뉴1", price: "15,000원" }
    ],
    reviews: []
}
```

### 카테고리 추가
1. `index.html`의 필터 칩에 새 카테고리 추가
2. `data.js`에 해당 카테고리 맛집 추가
3. 필요시 `styles.css`에서 스타일 조정

---

## 🌐 브라우저 지원

| Browser | Version |
|---------|---------|
| Chrome  | ✅ Latest |
| Firefox | ✅ Latest |
| Safari  | ✅ 14+ |
| Edge    | ✅ Latest |
| IE      | ❌ Not Supported |

---

## 📊 성공 지표

프로젝트의 성공을 측정하는 주요 지표:

- 📈 주간/월간 활성 사용자 수 (WAU/MAU)
- 👁️ 맛집 상세 페이지 조회수
- ❤️ '찜하기/저장하기' 기능 사용률
- ✍️ 사용자 리뷰 작성 수

---

## 🔮 향후 계획

### Phase 2
- [ ] 지도 API 연동 (카카오맵/네이버맵)
- [ ] 실제 위치 기반 거리 계산
- [ ] 백엔드 연동 (Firebase/Node.js)
- [ ] 사용자 인증 시스템

### Phase 3
- [ ] PWA (Progressive Web App) 변환
- [ ] 푸시 알림 기능
- [ ] 소셜 공유 기능
- [ ] 다크 모드 지원

### Phase 4
- [ ] AI 기반 맛집 추천
- [ ] 음성 검색 기능
- [ ] 다국어 지원 (영어, 일본어, 중국어)

---

## 🤝 기여하기

기여를 환영합니다! 다음 단계를 따라주세요:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 라이센스

이 프로젝트는 MIT 라이센스 하에 있습니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

---

## 📧 문의

프로젝트 관련 문의사항이 있으시면 언제든지 연락주세요.

- 📧 Email: your.email@example.com
- 🌐 Website: https://your-website.com
- 💬 Issue: GitHub Issues 페이지

---

## 🙏 감사의 말

- [Unsplash](https://unsplash.com) - 무료 고품질 이미지 제공
- [Google Fonts](https://fonts.google.com) - Noto Sans KR 폰트
- 울산의 모든 맛집 사장님들께 감사드립니다! 🍜

---

## 📸 스크린샷

### 메인 페이지
<img src="https://via.placeholder.com/800x400/FF6B6B/FFFFFF?text=Main+Page" alt="메인 페이지" width="100%">

### 맛집 상세 페이지
<img src="https://via.placeholder.com/800x400/4ECDC4/FFFFFF?text=Detail+Page" alt="상세 페이지" width="100%">

### 리뷰 작성
<img src="https://via.placeholder.com/800x400/FFE66D/000000?text=Review+Modal" alt="리뷰 모달" width="100%">

---

<div align="center">

**⭐ 프로젝트가 마음에 드셨다면 Star를 눌러주세요! ⭐**

Made with ❤️ for 울산 맛집 탐방러들

</div>



