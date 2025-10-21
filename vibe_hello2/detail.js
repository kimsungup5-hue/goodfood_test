// ========================================
// 상세 페이지 JavaScript
// ========================================

class RestaurantDetail {
    constructor() {
        this.restaurantId = this.getRestaurantId();
        this.restaurant = this.getRestaurantData();
        this.userRating = 0;
        
        if (this.restaurant) {
            this.init();
        } else {
            this.showError();
        }
    }
    
    getRestaurantId() {
        const params = new URLSearchParams(window.location.search);
        return parseInt(params.get('id'));
    }
    
    getRestaurantData() {
        return restaurants.find(r => r.id === this.restaurantId);
    }
    
    init() {
        this.renderRestaurantInfo();
        this.renderImageGallery();
        this.renderMenu();
        this.renderReviews();
        this.updateSaveButton();
        this.attachEventListeners();
    }
    
    attachEventListeners() {
        // 저장 버튼
        const saveBtn = document.getElementById('saveDetailBtn');
        saveBtn.addEventListener('click', () => {
            this.toggleSave();
        });
        
        // 리뷰 작성 모달
        const writeReviewBtn = document.getElementById('writeReviewBtn');
        const reviewModal = document.getElementById('reviewModal');
        const closeReviewModal = document.getElementById('closeReviewModal');
        const submitReviewBtn = document.getElementById('submitReviewBtn');
        
        writeReviewBtn.addEventListener('click', () => {
            reviewModal.classList.add('active');
            this.userRating = 0;
            this.updateStarRating();
        });
        
        closeReviewModal.addEventListener('click', () => {
            reviewModal.classList.remove('active');
        });
        
        reviewModal.addEventListener('click', (e) => {
            if (e.target === reviewModal) {
                reviewModal.classList.remove('active');
            }
        });
        
        // 별점 선택
        const starBtns = document.querySelectorAll('.star-btn');
        starBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                this.userRating = index + 1;
                this.updateStarRating();
            });
            
            btn.addEventListener('mouseenter', () => {
                this.highlightStars(index + 1);
            });
        });
        
        document.getElementById('starRating').addEventListener('mouseleave', () => {
            this.updateStarRating();
        });
        
        // 리뷰 제출
        submitReviewBtn.addEventListener('click', () => {
            this.submitReview();
        });
    }
    
    renderRestaurantInfo() {
        document.getElementById('restaurantName').textContent = this.restaurant.name;
        document.getElementById('restaurantRating').textContent = this.restaurant.rating;
        document.getElementById('categoryTag').textContent = this.restaurant.category;
        document.getElementById('distanceTag').textContent = this.restaurant.distance;
        document.getElementById('description').textContent = this.restaurant.description;
        document.getElementById('address').textContent = this.restaurant.address;
        document.getElementById('phone').textContent = this.restaurant.phone;
        document.getElementById('hours').textContent = this.restaurant.hours;
        document.getElementById('priceRange').textContent = this.restaurant.priceRange;
    }
    
    renderImageGallery() {
        const gallery = document.getElementById('imageGallery');
        gallery.innerHTML = this.restaurant.images.map(image => `
            <img src="${image}" alt="${this.restaurant.name}" class="gallery-image">
        `).join('');
    }
    
    renderMenu() {
        const menuList = document.getElementById('menuList');
        menuList.innerHTML = this.restaurant.menu.map(item => `
            <div class="menu-item">
                <span class="menu-name">${item.name}</span>
                <span class="menu-price">${item.price}</span>
            </div>
        `).join('');
    }
    
    renderReviews() {
        const reviews = this.restaurant.reviews;
        
        // 리뷰 개수
        document.getElementById('reviewCount').textContent = `(${reviews.length})`;
        
        // 평균 평점
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        document.getElementById('avgRating').textContent = avgRating.toFixed(1);
        
        // 평점 분포
        this.renderRatingBars(reviews);
        
        // 리뷰 리스트
        const reviewList = document.getElementById('reviewList');
        
        if (reviews.length === 0) {
            reviewList.innerHTML = '<p class="empty-state">아직 리뷰가 없습니다. 첫 리뷰를 작성해보세요!</p>';
            return;
        }
        
        reviewList.innerHTML = reviews.map(review => `
            <div class="review-item">
                <div class="review-header-info">
                    <span class="reviewer-name">${review.author}</span>
                    <div class="review-rating">
                        ${'⭐'.repeat(review.rating)}
                    </div>
                </div>
                <div class="review-date">${this.formatDate(review.date)}</div>
                <p class="review-text">${review.text}</p>
            </div>
        `).join('');
    }
    
    renderRatingBars(reviews) {
        const ratingCounts = [0, 0, 0, 0, 0];
        reviews.forEach(review => {
            ratingCounts[review.rating - 1]++;
        });
        
        const container = document.getElementById('ratingBars');
        container.innerHTML = [5, 4, 3, 2, 1].map(rating => {
            const count = ratingCounts[rating - 1];
            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            
            return `
                <div class="rating-bar-item">
                    <span class="bar-label">${rating}점</span>
                    <div class="bar-track">
                        <div class="bar-fill" style="width: ${percentage}%"></div>
                    </div>
                    <span class="bar-count">${count}</span>
                </div>
            `;
        }).join('');
    }
    
    updateStarRating() {
        const starBtns = document.querySelectorAll('.star-btn');
        starBtns.forEach((btn, index) => {
            if (index < this.userRating) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    highlightStars(count) {
        const starBtns = document.querySelectorAll('.star-btn');
        starBtns.forEach((btn, index) => {
            if (index < count) {
                btn.style.opacity = '1';
                btn.style.transform = 'scale(1.1)';
            } else {
                btn.style.opacity = '0.3';
                btn.style.transform = 'scale(1)';
            }
        });
    }
    
    submitReview() {
        const reviewText = document.getElementById('reviewText').value.trim();
        
        if (this.userRating === 0) {
            alert('⭐ 평점을 선택해주세요!');
            return;
        }
        
        if (reviewText === '') {
            alert('✏️ 리뷰 내용을 입력해주세요!');
            return;
        }
        
        // 새 리뷰 추가
        const newReview = {
            author: '나',
            rating: this.userRating,
            date: new Date().toISOString().split('T')[0],
            text: reviewText
        };
        
        this.restaurant.reviews.unshift(newReview);
        
        // 평점 업데이트
        const totalRating = this.restaurant.reviews.reduce((sum, r) => sum + r.rating, 0);
        this.restaurant.rating = (totalRating / this.restaurant.reviews.length).toFixed(1);
        this.restaurant.reviewCount = this.restaurant.reviews.length;
        
        // UI 업데이트
        this.renderRestaurantInfo();
        this.renderReviews();
        
        // 모달 닫기
        document.getElementById('reviewModal').classList.remove('active');
        document.getElementById('reviewText').value = '';
        this.userRating = 0;
        
        // 성공 메시지
        this.showToast('✅ 리뷰가 등록되었습니다!');
    }
    
    toggleSave() {
        const saveBtn = document.getElementById('saveDetailBtn');
        const isSaved = Storage.isRestaurantSaved(this.restaurantId);
        
        if (isSaved) {
            Storage.removeSavedRestaurant(this.restaurantId);
            saveBtn.textContent = '🤍';
            saveBtn.classList.remove('saved');
            this.showToast('💔 저장이 취소되었습니다');
        } else {
            Storage.saveRestaurant(this.restaurantId);
            saveBtn.textContent = '❤️';
            saveBtn.classList.add('saved');
            this.showToast('❤️ 맛집이 저장되었습니다!');
        }
    }
    
    updateSaveButton() {
        const saveBtn = document.getElementById('saveDetailBtn');
        const isSaved = Storage.isRestaurantSaved(this.restaurantId);
        
        if (isSaved) {
            saveBtn.textContent = '❤️';
            saveBtn.classList.add('saved');
        } else {
            saveBtn.textContent = '🤍';
            saveBtn.classList.remove('saved');
        }
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return '오늘';
        if (diffDays === 1) return '어제';
        if (diffDays < 7) return `${diffDays}일 전`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 전`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)}개월 전`;
        return `${Math.floor(diffDays / 365)}년 전`;
    }
    
    showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.85);
            color: white;
            padding: 14px 24px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10000;
            animation: slideUpFade 0.3s ease;
            backdrop-filter: blur(10px);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
    
    showError() {
        document.body.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; text-align: center; padding: 20px;">
                <p style="font-size: 64px; margin-bottom: 20px;">😢</p>
                <h1 style="font-size: 24px; margin-bottom: 12px;">맛집을 찾을 수 없습니다</h1>
                <p style="color: var(--text-secondary); margin-bottom: 24px;">존재하지 않는 맛집이거나 삭제되었습니다.</p>
                <button onclick="window.location.href='index.html'" 
                        style="background: var(--primary-color); color: white; border: none; padding: 14px 28px; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer;">
                    홈으로 돌아가기
                </button>
            </div>
        `;
    }
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUpFade {
        from { opacity: 0; transform: translateX(-50%) translateY(20px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    new RestaurantDetail();
});



