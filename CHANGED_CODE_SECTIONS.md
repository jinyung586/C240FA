# CalmBuddy - Changed Code Sections

## 1. HTML Changes (index.html)

### Hero Section Enhancement
```html
<section class="hero" id="home">
    <div class="container">
        <div class="hero-content">
            <h1>Welcome to CalmBuddy</h1>
            <p class="hero-subtitle">Your personal AI companion for managing stress and overwhelm</p>
            <p class="hero-description">
                Student life can feel overwhelming. CalmBuddy is here to listen, support, and help you find calm moments whenever you need them—24/7, anonymously, and without judgment.
            </p>
            <button class="btn btn-primary btn-large" id="hero-cta-btn" aria-label="Chat with CalmBuddy">
                💬 Chat with CalmBuddy
            </button>
        </div>
        <div class="hero-graphic">
            <div class="breathing-circle"></div>
        </div>
    </div>
</section>
```

### Quick Check-In Section Update
```html
<section class="quick-checkin" id="quick-checkin">
    <div class="container">
        <h2>How are you feeling right now?</h2>
        <p class="checkin-subtitle">Take 10 seconds to check in. We'll help you find calm.</p>
        <div class="checkin-buttons">
            <button class="btn btn-checkin" data-message="I'm feeling stressed" aria-label="Tell CalmBuddy you're feeling stressed">
                😰 I'm Stressed
            </button>
            <button class="btn btn-checkin" data-message="I feel overwhelmed" aria-label="Tell CalmBuddy you're feeling overwhelmed">
                😵 I'm Overwhelmed
            </button>
            <button class="btn btn-checkin" data-message="I need a short break" aria-label="Tell CalmBuddy you need a break">
                🛌 Need a Break
            </button>
        </div>
    </div>
</section>
```

### Modal Structure
```html
<!-- Chat Modal -->
<div class="chat-modal" id="chat-modal" role="dialog" aria-labelledby="chat-modal-title" aria-modal="true" hidden>
    <div class="chat-modal-content">
        <div class="chat-modal-header">
            <h2 id="chat-modal-title">CalmBuddy Chat</h2>
            <button class="chat-modal-close" id="chat-modal-close" aria-label="Close chat">✕</button>
        </div>
        <div class="chat-modal-body">
            <!-- Botpress Webchat Embed -->
            <iframe
                id="botpress-iframe"
                src="https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/13/02/20260113020926-9N1Q9X6A.json"
                style="width: 100%; height: 100%; border: none; border-radius: 8px;"
                title="CalmBuddy Chatbot - Your personal support assistant"
                allow="microphone; camera"
            ></iframe>
        </div>
    </div>
</div>
```

---

## 2. CSS Changes (styles.css)

### Root Variables
```css
:root {
    /* Primary Colors - Mental Wellness Palette */
    --primary-teal: #4A90A4;
    --secondary-sage: #7BA694;
    --accent-lavender: #C8B8E6;
    --success-mint: #A8D5BA;
    --alert-peach: #F4A89B;
    
    /* Neutral Colors */
    --bg-cream: #F5F3F0;
    --text-charcoal: #2C2C2C;
    --text-muted: #6B6B6B;
    --border-light: #E8E6E3;
    --white: #FFFFFF;
    
    /* Spacing */
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --spacing-xl: 3rem;
    --spacing-2xl: 4rem;
    
    /* Accessibility */
    --focus-outline: 3px solid var(--accent-lavender);
    --focus-offset: 2px;
}
```

### Breathing Circle Animation
```css
.breathing-circle {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent-lavender), var(--secondary-sage));
    animation: breathe 6s ease-in-out infinite;
    box-shadow: 0 0 40px rgba(200, 184, 230, 0.4);
}

@keyframes breathe {
    0%, 100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.1);
        opacity: 0.8;
    }
}
```

### Quick Check-In Styling
```css
.quick-checkin {
    padding: var(--spacing-2xl) var(--spacing-lg);
    background: linear-gradient(135deg, #F0F5F8 0%, #E8ECF0 100%);
}

.btn-checkin {
    background-color: var(--accent-lavender);
    color: var(--text-charcoal);
    flex: 1;
    min-width: 150px;
}

.btn-checkin:hover {
    background-color: #B5A5D9;
    transform: translateY(-2px);
}

.btn-checkin:active {
    background-color: #A893CC;
}
```

### Chat Modal Styling
```css
.chat-modal {
    position: fixed;
    bottom: var(--spacing-lg);
    right: var(--spacing-lg);
    width: 400px;
    height: 600px;
    background-color: var(--white);
    border-radius: 12px;
    box-shadow: var(--shadow-lg);
    z-index: 200;
    display: flex;
    flex-direction: column;
    animation: slideUp var(--transition-normal);
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.chat-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-md);
    background: linear-gradient(135deg, var(--primary-teal), var(--secondary-sage));
    color: var(--white);
    border-bottom: 2px solid var(--accent-lavender);
}
```

### Dark Mode Support
```css
@media (prefers-color-scheme: dark) {
    :root {
        --bg-cream: #1A1A1A;
        --text-charcoal: #F0F0F0;
        --text-muted: #B0B0B0;
        --border-light: #333333;
        --white: #0A0A0A;
    }
    
    body {
        background-color: #0A0A0A;
    }
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
```

---

## 3. JavaScript Changes (app.js)

### State Management
```javascript
const appState = {
    modalOpen: false,
    focusTrapActive: false,
    lastFocusedElement: null,
};
```

### Enhanced Modal Functions
```javascript
function openChatModal() {
    if (appState.modalOpen) return;
    
    appState.modalOpen = true;
    appState.lastFocusedElement = document.activeElement;
    
    chatModal.removeAttribute('hidden');
    modalBackdrop.removeAttribute('hidden');
    chatButton.setAttribute('aria-expanded', 'true');
    
    document.body.style.overflow = 'hidden';
    chatModalClose.focus();
    setupFocusTrap();
    
    console.log('CalmBuddy chat opened');
}

function closeChatModal() {
    if (!appState.modalOpen) return;
    
    appState.modalOpen = false;
    appState.focusTrapActive = false;
    
    chatModal.setAttribute('hidden', '');
    modalBackdrop.setAttribute('hidden', '');
    chatButton.setAttribute('aria-expanded', 'false');
    
    document.body.style.overflow = '';
    
    if (appState.lastFocusedElement && typeof appState.lastFocusedElement.focus === 'function') {
        appState.lastFocusedElement.focus();
    } else {
        chatButton.focus();
    }
    
    console.log('CalmBuddy chat closed');
}
```

### Focus Trap Implementation
```javascript
function setupFocusTrap() {
    if (appState.focusTrapActive) return;
    
    appState.focusTrapActive = true;
    
    const handleTabKey = (event) => {
        if (event.key !== 'Tab') return;
        
        const focusableElements = chatModal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;
        
        if (event.shiftKey) {
            if (activeElement === firstElement) {
                lastElement.focus();
                event.preventDefault();
            }
        } else {
            if (activeElement === lastElement) {
                firstElement.focus();
                event.preventDefault();
            }
        }
    };
    
    chatModal.addEventListener('keydown', handleTabKey);
    chatModal._focusTrapHandler = handleTabKey;
}
```

### Enhanced Quick Check-In Handler
```javascript
function handleCheckinClick(event) {
    const button = event.currentTarget;
    const message = button.getAttribute('data-message');
    
    if (!message) {
        console.warn('Check-in button missing data-message attribute');
        return;
    }
    
    if (!appState.modalOpen) {
        openChatModal();
    }
    
    setTimeout(() => {
        sendMessageToBotpress(message);
    }, 350);
    
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}
```

### Botpress Integration
```javascript
function sendMessageToBotpress(message) {
    console.log('Sending message to Botpress:', message);
    
    if (window.botpressWebChat) {
        if (typeof window.botpressWebChat.sendMessage === 'function') {
            window.botpressWebChat.sendMessage(message);
        } else if (typeof window.botpressWebChat.setMessage === 'function') {
            window.botpressWebChat.setMessage(message);
        }
    } else {
        window.botpressMessageQueue = window.botpressMessageQueue || [];
        window.botpressMessageQueue.push(message);
    }
}
```

### Feature Card Animation
```javascript
function animateFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 80);
    });
}
```

### Smooth Scrolling
```javascript
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href.includes('chat') || href.includes('modal')) {
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
```

### Botpress Loading Monitoring
```javascript
function monitorBotpressLoading() {
    const maxChecks = 60;
    let checks = 0;
    
    const checkInterval = setInterval(() => {
        checks++;
        
        if (window.botpressWebChat) {
            console.log('✓ Botpress Webchat loaded successfully');
            clearInterval(checkInterval);
            
            if (window.botpressMessageQueue && window.botpressMessageQueue.length > 0) {
                const messages = window.botpressMessageQueue;
                window.botpressMessageQueue = [];
                messages.forEach(msg => sendMessageToBotpress(msg));
            }
        } else if (checks >= maxChecks) {
            console.warn('⚠ Botpress did not load within timeout period');
            clearInterval(checkInterval);
        }
    }, 500);
}
```

---

## 4. Documentation Changes

### README.md
- Complete redesign with comprehensive documentation
- Installation instructions (4 methods)
- Design highlights
- Feature documentation
- Development guide
- Git setup & workflow
- Deployment options
- Troubleshooting guide

### .gitignore
- Added IDE files (.vscode, .idea, etc.)
- Added Node/npm files
- Added OS files (macOS, Windows)
- Added build artifacts
- Added environment files
- Added logs and backup files

---

## Summary of Changes

| File | Changes | Lines |
|------|---------|-------|
| index.html | Enhanced structure, accessibility | +50 |
| styles.css | Complete redesign, animations, dark mode | +200 |
| app.js | State management, focus trap, improved functions | +150 |
| README.md | Comprehensive documentation | +250 |
| .gitignore | Expanded rules | +30 |

**Total New Features:**
✨ Mental wellness color palette
✨ Focus trapping for accessibility
✨ Breathing animations
✨ Dark mode support
✨ Reduced motion support
✨ Advanced state management
✨ Message queuing
✨ Screen reader support
✨ Comprehensive documentation

