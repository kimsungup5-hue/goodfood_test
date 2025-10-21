// ========================================
// 메인 페이지 JavaScript
// ========================================

class RestaurantApp {
    constructor() {
        this.restaurants = restaurants;
        this.filteredRestaurants = [...restaurants];
        this.currentCategory = 'all';
        this.currentSort = 'rating';
        this.searchQuery = '';
        
        this.init();
    }
    
    init() {
        this.renderRestaurants();
        this.updateSavedCount();
        this.attachEventListeners();
    }
    
    attachEventListeners() {
        // 검색
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.filterRestaurants();
        });
        
        // 카테고리 필터
        const chips = document.querySelectorAll('.chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                this.currentCategory = chip.dataset.category;
                this.filterRestaurants();
            });
        });
        
        // 정렬
        const sortBtns = document.querySelectorAll('.sort-btn');
        sortBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sortBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentSort = btn.dataset.sort;
                this.sortRestaurants();
            });
        });
        
        // 저장된 맛집 모달
        const savedBtn = document.getElementById('savedBtn');
        const savedModal = document.getElementById('savedModal');
        const closeModal = document.getElementById('closeModal');
        
        savedBtn.addEventListener('click', () => {
            this.showSavedRestaurants();
            savedModal.classList.add('active');
        });
        
        closeModal.addEventListener('click', () => {
            savedModal.classList.remove('active');
        });
        
        savedModal.addEventListener('click', (e) => {
            if (e.target === savedModal) {
                savedModal.classList.remove('active');
            }
        });
    }
    
    filterRestaurants() {
        this.filteredRestaurants = this.restaurants.filter(restaurant => {
            const categoryMatch = this.currentCategory === 'all' || 
                                restaurant.category === this.currentCategory;
            const searchMatch = restaurant.name.toLowerCase().includes(this.searchQuery) ||
                              restaurant.description.toLowerCase().includes(this.searchQuery) ||
                              restaurant.category.toLowerCase().includes(this.searchQuery);
            
            return categoryMatch && searchMatch;
        });
        
        this.sortRestaurants();
    }
    
    sortRestaurants() {
        switch(this.currentSort) {
            case 'rating':
                this.filteredRestaurants.sort((a, b) => b.rating - a.rating);
                break;
            case 'reviews':
                this.filteredRestaurants.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
            case 'distance':
                this.filteredRestaurants.sort((a, b) => {
                    const distA = parseFloat(a.distance);
                    const distB = parseFloat(b.distance);
                    return distA - distB;
                });
                break;
        }
        
        this.renderRestaurants();
    }
    
    renderRestaurants() {
        const container = document.getElementById('restaurantList');
        
        if (this.filteredRestaurants.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1; padding: 60px 20px; text-align: center;">
                    <p style="font-size: 48px; margin-bottom: 16px;">🔍</p>
                    <p style="font-size: 18px; color: var(--text-secondary);">검색 결과가 없습니다</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.filteredRestaurants.map(restaurant => {
            const isSaved = Storage.isRestaurantSaved(restaurant.id);
            return `
                <article class="restaurant-card" data-id="${restaurant.id}">
                    <img src="${restaurant.images[0]}" alt="${restaurant.name}" class="card-image">
                    <div class="card-content">
                        <div class="card-header">
                            <div>
                                <h3 class="card-title">${restaurant.name}</h3>
                                <span class="card-category">${restaurant.category}</span>
                            </div>
                            <button class="save-btn ${isSaved ? 'saved' : ''}" 
                                    data-id="${restaurant.id}" 
                                    aria-label="저장하기">
                                ${isSaved ? '❤️' : '🤍'}
                            </button>
                        </div>
                        <p class="card-description">${restaurant.description}</p>
                        <div class="card-footer">
                            <div>
                                <div class="rating">
                                    <span>⭐</span>
                                    <span>${restaurant.rating}</span>
                                </div>
                                <div class="reviews">리뷰 ${restaurant.reviewCount}</div>
                            </div>
                            <div class="distance">
                                <span>📍</span>
                                <span>${restaurant.distance}</span>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
        
        // 카드 클릭 이벤트
        container.querySelectorAll('.restaurant-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('save-btn')) {
                    const id = card.dataset.id;
                    window.location.href = `detail.html?id=${id}`;
                }
            });
        });
        
        // 저장 버튼 이벤트
        container.querySelectorAll('.save-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                this.toggleSave(id, btn);
            });
        });
    }
    
    toggleSave(id, btnElement) {
        const isSaved = Storage.isRestaurantSaved(id);
        
        if (isSaved) {
            Storage.removeSavedRestaurant(id);
            btnElement.textContent = '🤍';
            btnElement.classList.remove('saved');
        } else {
            Storage.saveRestaurant(id);
            btnElement.textContent = '❤️';
            btnElement.classList.add('saved');
        }
        
        this.updateSavedCount();
    }
    
    updateSavedCount() {
        const count = Storage.getSavedRestaurants().length;
        document.querySelector('.saved-count').textContent = count;
    }
    
    showSavedRestaurants() {
        const savedIds = Storage.getSavedRestaurants();
        const savedRestaurants = this.restaurants.filter(r => savedIds.includes(r.id));
        const container = document.getElementById('savedList');
        
        if (savedRestaurants.length === 0) {
            container.innerHTML = '<p class="empty-state">아직 저장된 맛집이 없습니다</p>';
            return;
        }
        
        container.innerHTML = savedRestaurants.map(restaurant => `
            <div class="saved-item" onclick="window.location.href='detail.html?id=${restaurant.id}'">
                <img src="${restaurant.images[0]}" alt="${restaurant.name}" class="saved-item-image">
                <div class="saved-item-info">
                    <div class="saved-item-name">${restaurant.name}</div>
                    <div class="saved-item-category">${restaurant.category}</div>
                    <div class="saved-item-rating">⭐ ${restaurant.rating} · 리뷰 ${restaurant.reviewCount}</div>
                </div>
            </div>
        `).join('');
    }
}

// 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    new RestaurantApp();
});



