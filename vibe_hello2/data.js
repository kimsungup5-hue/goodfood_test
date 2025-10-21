// ========================================
// 더미 데이터 - 울산 맛집 정보
// ========================================

const restaurants = [
    {
        id: 1,
        name: "언양불고기 명가",
        category: "한식",
        rating: 4.8,
        reviewCount: 324,
        distance: "1.2km",
        description: "전통 방식으로 숯불에 구워내는 언양불고기의 진수. 60년 전통의 비법 양념으로 만든 불고기가 일품입니다.",
        address: "울산광역시 울주군 언양읍 중앙길 123",
        phone: "052-1234-5678",
        hours: "매일 11:00 - 21:00 (라스트오더 20:30)",
        priceRange: "15,000원 - 35,000원",
        images: [
            "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
        ],
        menu: [
            { name: "언양불고기 (1인분)", price: "18,000원" },
            { name: "특수부위 모둠", price: "35,000원" },
            { name: "냉면", price: "8,000원" },
            { name: "된장찌개", price: "7,000원" }
        ],
        reviews: [
            { 
                author: "김민수", 
                rating: 5, 
                date: "2025-10-15", 
                text: "울산 와서 꼭 가봐야 할 맛집! 불고기가 정말 부드럽고 맛있어요. 양념도 달지 않고 딱 좋습니다."
            },
            { 
                author: "이지은", 
                rating: 5, 
                date: "2025-10-10", 
                text: "60년 전통 맛집답게 맛이 정말 일품입니다. 친절한 서비스도 좋았어요."
            },
            { 
                author: "박준호", 
                rating: 4, 
                date: "2025-10-05", 
                text: "맛있긴 한데 주말에는 웨이팅이 길어요. 평일 방문 추천합니다."
            }
        ]
    },
    {
        id: 2,
        name: "태화강 횟집",
        category: "일식",
        rating: 4.7,
        reviewCount: 256,
        distance: "2.3km",
        description: "매일 아침 직접 잡은 신선한 회를 제공하는 횟집. 태화강변의 아름다운 뷰와 함께 즐기는 회는 최고의 경험입니다.",
        address: "울산광역시 중구 태화강변길 45",
        phone: "052-2345-6789",
        hours: "매일 12:00 - 22:00 (월요일 휴무)",
        priceRange: "30,000원 - 80,000원",
        images: [
            "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
            "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=800",
            "https://images.unsplash.com/photo-1580959375944-c7cc92e19050?w=800"
        ],
        menu: [
            { name: "모둠회 (소)", price: "45,000원" },
            { name: "모둠회 (중)", price: "65,000원" },
            { name: "특선 모둠회", price: "80,000원" },
            { name: "광어회", price: "40,000원" }
        ],
        reviews: [
            { 
                author: "최서연", 
                rating: 5, 
                date: "2025-10-18", 
                text: "회가 정말 신선하고 맛있어요! 강변 뷰도 너무 좋고 데이트 코스로 추천합니다."
            },
            { 
                author: "정우성", 
                rating: 4, 
                date: "2025-10-12", 
                text: "가격대비 훌륭한 맛과 양. 주차장이 좁은 게 유일한 단점."
            }
        ]
    },
    {
        id: 3,
        name: "차이나타운",
        category: "중식",
        rating: 4.5,
        reviewCount: 189,
        distance: "800m",
        description: "중국 본토의 맛을 그대로 재현한 정통 중식당. 중국인 셰프가 직접 요리하는 마라탕과 짜장면이 유명합니다.",
        address: "울산광역시 남구 삼산로 78",
        phone: "052-3456-7890",
        hours: "매일 11:00 - 21:30",
        priceRange: "8,000원 - 40,000원",
        images: [
            "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800",
            "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800",
            "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800"
        ],
        menu: [
            { name: "마라탕", price: "12,000원" },
            { name: "짜장면", price: "8,000원" },
            { name: "깐풍기", price: "25,000원" },
            { name: "탕수육 (소)", price: "20,000원" }
        ],
        reviews: [
            { 
                author: "강민지", 
                rating: 5, 
                date: "2025-10-20", 
                text: "마라탕 맛집! 얼얼한 맛이 일품이에요. 중독성 있어요."
            },
            { 
                author: "윤지훈", 
                rating: 4, 
                date: "2025-10-14", 
                text: "정통 중식당이라 그런지 맛이 진짜 현지 느낌. 추천합니다."
            }
        ]
    },
    {
        id: 4,
        name: "파스타 펠리체",
        category: "양식",
        rating: 4.9,
        reviewCount: 412,
        distance: "1.5km",
        description: "이탈리아에서 수년간 수업한 셰프의 정통 이탈리안 레스토랑. 직접 만든 생면 파스타가 별미입니다.",
        address: "울산광역시 남구 문수로 234",
        phone: "052-4567-8901",
        hours: "화~일 11:30 - 21:00 (월요일 휴무)",
        priceRange: "15,000원 - 45,000원",
        images: [
            "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
            "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800",
            "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800"
        ],
        menu: [
            { name: "알리오올리오", price: "15,000원" },
            { name: "봉골레 파스타", price: "18,000원" },
            { name: "까르보나라", price: "17,000원" },
            { name: "T-본 스테이크", price: "45,000원" }
        ],
        reviews: [
            { 
                author: "송혜교", 
                rating: 5, 
                date: "2025-10-19", 
                text: "울산 최고의 이탈리안! 파스타 면발이 쫄깃하고 소스가 환상적이에요."
            },
            { 
                author: "김태희", 
                rating: 5, 
                date: "2025-10-16", 
                text: "분위기도 좋고 맛도 훌륭해요. 기념일 데이트로 완벽합니다."
            },
            { 
                author: "전지현", 
                rating: 5, 
                date: "2025-10-11", 
                text: "스테이크도 완전 맛있어요. 굽기도 딱 맞게 해주시고 서비스도 최고!"
            }
        ]
    },
    {
        id: 5,
        name: "달빛 카페",
        category: "카페",
        rating: 4.6,
        reviewCount: 578,
        distance: "500m",
        description: "감성 가득한 루프탑 카페. 직접 로스팅한 원두로 내린 커피와 수제 디저트가 일품입니다.",
        address: "울산광역시 남구 신정동 123-45",
        phone: "052-5678-9012",
        hours: "매일 10:00 - 23:00",
        priceRange: "5,000원 - 12,000원",
        images: [
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
            "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
        ],
        menu: [
            { name: "아메리카노", price: "5,000원" },
            { name: "카페라떼", price: "5,500원" },
            { name: "바닐라라떼", price: "6,000원" },
            { name: "티라미수", price: "7,000원" }
        ],
        reviews: [
            { 
                author: "박보영", 
                rating: 5, 
                date: "2025-10-21", 
                text: "야경이 정말 예쁜 카페! 커피도 맛있고 분위기 최고예요."
            },
            { 
                author: "아이유", 
                rating: 4, 
                date: "2025-10-17", 
                text: "디저트가 너무 맛있어요. 특히 티라미수 추천합니다!"
            },
            { 
                author: "수지", 
                rating: 5, 
                date: "2025-10-13", 
                text: "인스타 감성 카페. 사진 찍기 좋고 커피 맛도 훌륭해요."
            }
        ]
    },
    {
        id: 6,
        name: "엄마손 분식",
        category: "분식",
        rating: 4.4,
        reviewCount: 234,
        distance: "700m",
        description: "30년 전통의 동네 분식집. 푸짐한 양과 저렴한 가격, 그리고 엄마의 정성이 담긴 맛이 특징입니다.",
        address: "울산광역시 중구 성안동 56-7",
        phone: "052-6789-0123",
        hours: "매일 08:00 - 20:00",
        priceRange: "3,000원 - 8,000원",
        images: [
            "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800",
            "https://images.unsplash.com/photo-1626266061368-46a8f578ddd6?w=800",
            "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800"
        ],
        menu: [
            { name: "김밥", price: "3,000원" },
            { name: "라면", price: "4,000원" },
            { name: "떡볶이", price: "4,500원" },
            { name: "튀김 모둠", price: "5,000원" }
        ],
        reviews: [
            { 
                author: "홍길동", 
                rating: 5, 
                date: "2025-10-18", 
                text: "가격 대비 양도 많고 맛도 좋아요. 김밥 진짜 맛있습니다!"
            },
            { 
                author: "김영희", 
                rating: 4, 
                date: "2025-10-09", 
                text: "어릴 적 먹던 그 맛! 향수 느껴지는 분식집이에요."
            }
        ]
    },
    {
        id: 7,
        name: "한우마을",
        category: "한식",
        rating: 4.7,
        reviewCount: 167,
        distance: "3.1km",
        description: "1++ 등급 한우만 사용하는 고급 한우 전문점. 최고급 한우를 합리적인 가격에 즐길 수 있습니다.",
        address: "울산광역시 북구 산업로 890",
        phone: "052-7890-1234",
        hours: "매일 12:00 - 22:00",
        priceRange: "25,000원 - 80,000원",
        images: [
            "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800",
            "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800",
            "https://images.unsplash.com/photo-1558030006-450675393462?w=800"
        ],
        menu: [
            { name: "한우 등심 (100g)", price: "28,000원" },
            { name: "한우 안심 (100g)", price: "35,000원" },
            { name: "한우 특수부위", price: "40,000원" },
            { name: "육회", price: "25,000원" }
        ],
        reviews: [
            { 
                author: "이병헌", 
                rating: 5, 
                date: "2025-10-15", 
                text: "고기 질이 정말 좋아요. 입에서 살살 녹습니다!"
            },
            { 
                author: "하정우", 
                rating: 4, 
                date: "2025-10-08", 
                text: "가격은 있지만 그만한 값어치를 합니다. 특별한 날 추천!"
            }
        ]
    },
    {
        id: 8,
        name: "스시도",
        category: "일식",
        rating: 4.8,
        reviewCount: 298,
        distance: "1.8km",
        description: "오마카세 전문점. 일본에서 직접 공수한 신선한 식재료로 만든 초밥이 일품입니다.",
        address: "울산광역시 남구 옥동 123-4",
        phone: "052-8901-2345",
        hours: "화~일 18:00 - 22:00 (월요일 휴무, 예약제)",
        priceRange: "60,000원 - 150,000원",
        images: [
            "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
            "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=800",
            "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800"
        ],
        menu: [
            { name: "오마카세 A코스", price: "80,000원" },
            { name: "오마카세 B코스", price: "120,000원" },
            { name: "프리미엄 오마카세", price: "150,000원" },
            { name: "초밥 모둠", price: "60,000원" }
        ],
        reviews: [
            { 
                author: "조인성", 
                rating: 5, 
                date: "2025-10-20", 
                text: "울산 최고의 오마카세! 셰프님의 정성이 느껴지는 한 끼였습니다."
            },
            { 
                author: "강동원", 
                rating: 5, 
                date: "2025-10-13", 
                text: "예약하기 힘들지만 그만한 가치가 있어요. 강력 추천!"
            }
        ]
    }
];

// 로컬 스토리지 관리
const Storage = {
    getSavedRestaurants() {
        const saved = localStorage.getItem('savedRestaurants');
        return saved ? JSON.parse(saved) : [];
    },
    
    saveRestaurant(id) {
        const saved = this.getSavedRestaurants();
        if (!saved.includes(id)) {
            saved.push(id);
            localStorage.setItem('savedRestaurants', JSON.stringify(saved));
        }
    },
    
    removeSavedRestaurant(id) {
        const saved = this.getSavedRestaurants();
        const filtered = saved.filter(savedId => savedId !== id);
        localStorage.setItem('savedRestaurants', JSON.stringify(filtered));
    },
    
    isRestaurantSaved(id) {
        return this.getSavedRestaurants().includes(id);
    }
};



