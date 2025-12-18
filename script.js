// DOM Elements
const themeToggle = document.getElementById('theme-icon');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('back-to-top');
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo');
const todoList = document.getElementById('todo-list');
const todoFilters = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed');
const clearAllBtn = document.getElementById('clear-all');
const totalTasksEl = document.getElementById('total-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const pendingTasksEl = document.getElementById('pending-tasks');
const productsGrid = document.getElementById('products-grid');
const categoryFilters = document.querySelectorAll('.filter-option');
const priceSlider = document.getElementById('price-slider');
const currentPriceEl = document.getElementById('current-price');
const starRating = document.querySelectorAll('.rating-stars .star');
const sortSelect = document.getElementById('sort-by');
const productsCountEl = document.getElementById('products-count');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const typingText = document.querySelector('.typing-text');

// Variables
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';
let products = [];
let filteredProducts = [];
let currentMaxPrice = 500;
let selectedCategories = ['electronics', 'clothing', 'books', 'home'];
let minRating = 3;
let currentSort = 'default';
let isDarkTheme = true;

// Typing animation text
const typingWords = ['Full Stack Developer', 'UI/UX Designer', 'Digital Creator', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initNavigation();
    initBackToTop();
    initTodoList();
    initProducts();
    initContactForm();
    initParticles();
    startTypingAnimation();
    
    updateTodoStats();
    renderTodos();
});

// Theme Toggle
function initTheme() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.classList.remove('fa-moon');
        themeToggle.classList.add('fa-sun');
        isDarkTheme = false;
    }
    
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    if (isDarkTheme) {
        // Switch to light theme
        document.body.classList.add('light-theme');
        themeToggle.classList.remove('fa-moon');
        themeToggle.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
        isDarkTheme = false;
    } else {
        // Switch to dark theme
        document.body.classList.remove('light-theme');
        themeToggle.classList.remove('fa-sun');
        themeToggle.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
        isDarkTheme = true;
    }
}

// Navigation
function initNavigation() {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Highlight active section on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Back to Top Button
function initBackToTop() {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Particles Background
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            opacity: ${Math.random() * 0.5 + 0.1};
            animation: float ${duration}s ease-in-out ${delay}s infinite;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translate(0, 0); }
            25% { transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px); }
            50% { transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px); }
            75% { transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px); }
        }
    `;
    document.head.appendChild(style);
}

// Typing Animation
function startTypingAnimation() {
    const currentWord = typingWords[wordIndex];
    
    if (!isDeleting && charIndex < currentWord.length) {
        // Typing forward
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(startTypingAnimation, 100);
    } else if (isDeleting && charIndex > 0) {
        // Deleting
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(startTypingAnimation, 50);
    } else {
        // Switch between typing and deleting
        isDeleting = !isDeleting;
        
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % typingWords.length;
        }
        
        setTimeout(startTypingAnimation, 1200);
    }
}

// To-Do List Functions
function initTodoList() {
    // Add todo
    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addTodo();
    });
    
    // Filter todos
    todoFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Update active filter button
            todoFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            // Set current filter
            currentFilter = this.getAttribute('data-filter');
            
            // Render filtered todos
            renderTodos();
        });
    });
    
    // Clear completed todos
    clearCompletedBtn.addEventListener('click', clearCompletedTodos);
    
    // Clear all todos
    clearAllBtn.addEventListener('click', clearAllTodos);
}

function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        showNotification('Please enter a task', 'error');
        return;
    }
    
    // Create new todo
    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to todos array
    todos.push(todo);
    
    // Save to localStorage
    saveTodos();
    
    // Clear input
    todoInput.value = '';
    
    // Update UI
    renderTodos();
    updateTodoStats();
    
    // Show notification
    showNotification('Task added successfully!', 'success');
}

function toggleTodo(id) {
    // Find todo by id
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex !== -1) {
        // Toggle completion status
        todos[todoIndex].completed = !todos[todoIndex].completed;
        
        // Save to localStorage
        saveTodos();
        
        // Update UI
        renderTodos();
        updateTodoStats();
    }
}

function deleteTodo(id) {
    // Filter out todo with given id
    todos = todos.filter(todo => todo.id !== id);
    
    // Save to localStorage
    saveTodos();
    
    // Update UI
    renderTodos();
    updateTodoStats();
    
    // Show notification
    showNotification('Task deleted', 'success');
}

function clearCompletedTodos() {
    // Keep only pending todos
    todos = todos.filter(todo => !todo.completed);
    
    // Save to localStorage
    saveTodos();
    
    // Update UI
    renderTodos();
    updateTodoStats();
    
    // Show notification
    showNotification('Completed tasks cleared', 'success');
}

function clearAllTodos() {
    // Confirm before clearing all
    if (todos.length === 0) {
        showNotification('No tasks to clear', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to delete all tasks?')) {
        // Clear all todos
        todos = [];
        
        // Save to localStorage
        saveTodos();
        
        // Update UI
        renderTodos();
        updateTodoStats();
        
        // Show notification
        showNotification('All tasks cleared', 'success');
    }
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    // Clear current list
    todoList.innerHTML = '';
    
    // Filter todos based on current filter
    let filteredTodos = [];
    
    switch(currentFilter) {
        case 'completed':
            filteredTodos = todos.filter(todo => todo.completed);
            break;
        case 'pending':
            filteredTodos = todos.filter(todo => !todo.completed);
            break;
        default:
            filteredTodos = todos;
    }
    
    // If no todos, show empty state
    if (filteredTodos.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <div class="empty-icon">
                <i class="fas fa-clipboard-list"></i>
            </div>
            <h3>${currentFilter === 'all' ? 'No tasks yet' : 
                currentFilter === 'completed' ? 'No completed tasks' : 
                'No pending tasks'}</h3>
            <p>${currentFilter === 'all' ? 'Add a new task to get started!' : 
                'Try changing your filter'}</p>
        `;
        todoList.appendChild(emptyState);
        return;
    }
    
    // Render todos
    filteredTodos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        todoItem.innerHTML = `
            <div class="todo-checkbox">
                <input type="checkbox" id="todo-${todo.id}" ${todo.completed ? 'checked' : ''}>
                <label for="todo-${todo.id}" class="checkmark"></label>
            </div>
            <div class="todo-text">${todo.text}</div>
            <button class="delete-todo" data-id="${todo.id}">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        
        todoList.appendChild(todoItem);
        
        // Add event listeners
        const checkbox = todoItem.querySelector(`#todo-${todo.id}`);
        checkbox.addEventListener('change', () => toggleTodo(todo.id));
        
        const deleteBtn = todoItem.querySelector('.delete-todo');
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
    });
}

function updateTodoStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    
    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
}

// Products Functions
function initProducts() {
    // Generate sample products
    generateProducts();
    
    // Setup filter event listeners
    setupProductFilters();
    
    // Initial render
    filterAndRenderProducts();
}

function generateProducts() {
    // Sample product data
    const sampleProducts = [
        { id: 1, name: 'Wireless Bluetooth Headphones', category: 'electronics', price: 89.99, rating: 4.5, description: 'Noise cancelling over-ear headphones with 30hr battery life.' },
        { id: 2, name: 'Smart Fitness Watch', category: 'electronics', price: 199.99, rating: 4.3, description: 'Track heart rate, sleep, and workouts with GPS.' },
        { id: 3, name: 'Gaming Laptop', category: 'electronics', price: 1299.99, rating: 4.7, description: 'High performance laptop with RTX 4070 and 32GB RAM.' },
        { id: 4, name: 'Wireless Charging Pad', category: 'electronics', price: 29.99, rating: 4.0, description: 'Fast charging pad compatible with all Qi devices.' },
        { id: 5, name: 'Men\'s Casual Shirt', category: 'clothing', price: 34.99, rating: 4.2, description: 'Comfortable cotton shirt perfect for casual wear.' },
        { id: 6, name: 'Women\'s Running Shoes', category: 'clothing', price: 79.99, rating: 4.6, description: 'Lightweight running shoes with cushioning technology.' },
        { id: 7, name: 'Winter Jacket', category: 'clothing', price: 129.99, rating: 4.4, description: 'Waterproof jacket with thermal insulation.' },
        { id: 8, name: 'Designer Handbag', category: 'clothing', price: 199.99, rating: 4.5, description: 'Genuine leather handbag with multiple compartments.' },
        { id: 9, name: 'JavaScript: The Definitive Guide', category: 'books', price: 49.99, rating: 4.8, description: 'Comprehensive guide to JavaScript programming.' },
        { id: 10, name: 'The Psychology of Money', category: 'books', price: 24.99, rating: 4.7, description: 'Timeless lessons on wealth, greed, and happiness.' },
        { id: 11, name: 'Cookbook: Healthy Recipes', category: 'books', price: 29.99, rating: 4.3, description: 'Over 100 healthy and delicious recipes.' },
        { id: 12, name: 'Productivity Habits', category: 'books', price: 19.99, rating: 4.5, description: 'Master your time and achieve more every day.' },
        { id: 13, name: 'Air Fryer', category: 'home', price: 89.99, rating: 4.4, description: 'Digital air fryer with multiple cooking functions.' },
        { id: 14, name: 'Robot Vacuum Cleaner', category: 'home', price: 299.99, rating: 4.2, description: 'Smart vacuum with mapping and app control.' },
        { id: 15, name: 'Memory Foam Pillow', category: 'home', price: 39.99, rating: 4.6, description: 'Ergonomic pillow for neck and back support.' },
        { id: 16, name: 'Electric Kettle', category: 'home', price: 34.99, rating: 4.1, description: 'Stainless steel kettle with temperature control.' }
    ];
    
    products = sampleProducts;
    filteredProducts = [...products];
}

function setupProductFilters() {
    // Category filter change
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            if (category === 'all') {
                // Toggle all categories
                const isActive = this.classList.contains('active');
                categoryFilters.forEach(f => {
                    f.classList.toggle('active', !isActive);
                });
                
                if (!isActive) {
                    selectedCategories = ['electronics', 'clothing', 'books', 'home'];
                } else {
                    selectedCategories = [];
                }
            } else {
                // Toggle individual category
                this.classList.toggle('active');
                
                if (this.classList.contains('active')) {
                    if (!selectedCategories.includes(category)) {
                        selectedCategories.push(category);
                    }
                } else {
                    selectedCategories = selectedCategories.filter(c => c !== category);
                }
                
                // Update "All" checkbox
                const allCheckbox = document.querySelector('.filter-option[data-category="all"]');
                if (selectedCategories.length === 4) {
                    allCheckbox.classList.add('active');
                } else {
                    allCheckbox.classList.remove('active');
                }
            }
            
            filterAndRenderProducts();
        });
    });
    
    // Price slider
    priceSlider.addEventListener('input', function() {
        currentMaxPrice = parseInt(this.value);
        currentPriceEl.textContent = `$${currentMaxPrice}`;
        filterAndRenderProducts();
    });
    
    // Star rating filter
    starRating.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            minRating = rating;
            
            // Update star display
            starRating.forEach(s => {
                const starValue = parseInt(s.getAttribute('data-rating'));
                if (starValue <= rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            
            // Update rating text
            document.querySelector('.rating-text').textContent = `${rating} stars & above`;
            
            filterAndRenderProducts();
        });
    });
    
    // Sort select
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        sortAndRenderProducts();
    });
}

function filterAndRenderProducts() {
    // Filter products
    filteredProducts = products.filter(product => {
        // Check category
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        // Check price
        if (product.price > currentMaxPrice) {
            return false;
        }
        
        // Check rating
        if (product.rating < minRating) {
            return false;
        }
        
        return true;
    });
    
    // Sort products
    sortAndRenderProducts();
}

function sortAndRenderProducts() {
    // Sort products based on current sort option
    let sortedProducts = [...filteredProducts];
    
    switch(currentSort) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Default sorting (by id)
            sortedProducts.sort((a, b) => a.id - b.id);
    }
    
    // Render products
    renderProducts(sortedProducts);
}

function renderProducts(productsToRender) {
    // Clear products grid
    productsGrid.innerHTML = '';
    
    // Update products count
    productsCountEl.textContent = `Showing ${productsToRender.length} products`;
    
    // If no products match the filter
    if (productsToRender.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.style.gridColumn = '1 / -1';
        emptyState.innerHTML = `
            <div class="empty-icon">
                <i class="fas fa-search"></i>
            </div>
            <h3>No products found</h3>
            <p>Try adjusting your filters to see more results.</p>
        `;
        productsGrid.appendChild(emptyState);
        return;
    }
    
    // Render each product
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Determine category icon
        let categoryIcon = 'fas fa-box';
        
        switch(product.category) {
            case 'electronics':
                categoryIcon = 'fas fa-laptop';
                break;
            case 'clothing':
                categoryIcon = 'fas fa-tshirt';
                break;
            case 'books':
                categoryIcon = 'fas fa-book';
                break;
            case 'home':
                categoryIcon = 'fas fa-home';
                break;
        }
        
        // Generate star rating HTML
        let starsHtml = '';
        const fullStars = Math.floor(product.rating);
        const hasHalfStar = product.rating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHtml += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                starsHtml += '<i class="fas fa-star-half-alt"></i>';
            } else {
                starsHtml += '<i class="far fa-star"></i>';
            }
        }
        
        productCard.innerHTML = `
            <div class="product-image">
                <i class="${categoryIcon}"></i>
            </div>
            <div class="product-content">
                <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">
                        ${starsHtml}
                        <span>${product.rating.toFixed(1)}</span>
                    </div>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Contact Form Functions
function initContactForm() {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate form
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate sending message
        showFormMessage('Sending your message...', 'info');
        
        setTimeout(() => {
            // Show success message
            showFormMessage(`Thank you, ${name}! Your message has been sent successfully. I'll respond within 24 hours.`, 'success');
            
            // Reset form
            contactForm.reset();
            
            // Log the form data (in real app, this would be sent to a server)
            console.log('Contact form submitted:', { name, email, phone, subject, message });
            console.log(`In a real application, this data would be sent to a backend server`);
            console.log(`An email would be sent to you at ${email} with a confirmation`);
            console.log(`And an email notification would be sent to the portfolio owner`);
            
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `message ${type}`;
    
    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = 'message';
    }, 5000);
}

// Notification System
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles for notification
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 30px;
            right: 30px;
            padding: 18px 25px;
            background-color: ${type === 'success' ? 'rgba(0, 255, 157, 0.1)' : 
                            type === 'error' ? 'rgba(255, 71, 87, 0.1)' : 
                            'rgba(0, 217, 255, 0.1)'};
            color: ${type === 'success' ? 'var(--success-color)' : 
                   type === 'error' ? 'var(--danger-color)' : 
                   'var(--primary-color)'};
            border: 1px solid ${type === 'success' ? 'rgba(0, 255, 157, 0.2)' : 
                            type === 'error' ? 'rgba(255, 71, 87, 0.2)' : 
                            'rgba(0, 217, 255, 0.2)'};
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            z-index: 10000;
            box-shadow: var(--shadow);
            animation: slideIn 0.3s ease-out;
            max-width: 400px;
            backdrop-filter: blur(10px);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: inherit;
            cursor: pointer;
            font-size: 1rem;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    
    // Check if style already exists
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Add close button event
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 4000);
}