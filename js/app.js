/**
 * CalmBuddy - Chat Application
 * Handles modal interactions and Botpress webchat integration
 * Features: Modal management, focus trapping, Quick Check-In, accessibility
 */

// ===========================
// DOM Element Selection
// ===========================

const chatButton = document.getElementById('chat-button');
const chatModal = document.getElementById('chat-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const chatModalClose = document.getElementById('chat-modal-close');
const heroCTABtn = document.getElementById('hero-cta-btn');
const checkinButtons = document.querySelectorAll('.btn-checkin');
const botpressIframe = document.getElementById('botpress-iframe');

// ===========================
// State Management
// ===========================

const appState = {
    modalOpen: false,
    focusTrapActive: false,
    lastFocusedElement: null,
};

// ===========================
// Chat Modal Functions
// ===========================

/**
 * Open the chat modal with proper focus management
 * @function openChatModal
 */
function openChatModal() {
    // Prevent redundant opens
    if (appState.modalOpen) return;
    
    appState.modalOpen = true;
    appState.lastFocusedElement = document.activeElement;
    
    // Show modal elements
    chatModal.removeAttribute('hidden');
    modalBackdrop.removeAttribute('hidden');
    chatButton.setAttribute('aria-expanded', 'true');
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Set focus to close button for keyboard accessibility
    chatModalClose.focus();
    
    // Setup focus trap
    setupFocusTrap();
    
    // Log for debugging
    console.log('CalmBuddy chat opened');
}

/**
 * Close the chat modal with focus restoration
 * @function closeChatModal
 */
function closeChatModal() {
    if (!appState.modalOpen) return;
    
    appState.modalOpen = false;
    appState.focusTrapActive = false;
    
    // Hide modal elements
    chatModal.setAttribute('hidden', '');
    modalBackdrop.setAttribute('hidden', '');
    chatButton.setAttribute('aria-expanded', 'false');
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Return focus to the element that opened the modal
    if (appState.lastFocusedElement && typeof appState.lastFocusedElement.focus === 'function') {
        appState.lastFocusedElement.focus();
    } else {
        chatButton.focus();
    }
    
    console.log('CalmBuddy chat closed');
}

/**
 * Handle ESC key press to close modal
 * @function handleEscapeKey
 */
function handleEscapeKey(event) {
    if ((event.key === 'Escape' || event.keyCode === 27) && appState.modalOpen) {
        event.preventDefault();
        closeChatModal();
    }
}

/**
 * Handle backdrop click to close modal
 * @function handleBackdropClick
 */
function handleBackdropClick(event) {
    if (event.target === modalBackdrop && appState.modalOpen) {
        closeChatModal();
    }
}

// ===========================
// Focus Trap Implementation
// ===========================

/**
 * Trap focus within the modal for keyboard accessibility
 * @function setupFocusTrap
 */
function setupFocusTrap() {
    if (appState.focusTrapActive) return;
    
    appState.focusTrapActive = true;
    
    const handleTabKey = (event) => {
        if (event.key !== 'Tab') return;
        
        // Get all focusable elements within the modal
        const focusableElements = chatModal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;
        
        if (event.shiftKey) {
            // Shift + Tab - move focus backward
            if (activeElement === firstElement) {
                lastElement.focus();
                event.preventDefault();
            }
        } else {
            // Tab - move focus forward
            if (activeElement === lastElement) {
                firstElement.focus();
                event.preventDefault();
            }
        }
    };
    
    // Add focus trap listener
    chatModal.addEventListener('keydown', handleTabKey);
    
    // Store handler for later cleanup
    chatModal._focusTrapHandler = handleTabKey;
}

/**
 * Remove focus trap when modal closes
 * @function removeFocusTrap
 */
function removeFocusTrap() {
    if (chatModal._focusTrapHandler) {
        chatModal.removeEventListener('keydown', chatModal._focusTrapHandler);
        chatModal._focusTrapHandler = null;
    }
}

// ===========================
// Botpress Integration
// ===========================

/**
 * Send a message to the Botpress chatbot
 * Attempts to use Botpress API to send the message to the chatbot
 * @function sendMessageToBotpress
 * @param {string} message - The message to send
 */
function sendMessageToBotpress(message) {
    console.log('Sending message to Botpress:', message);
    
    // Check if Botpress is available
    if (window.botpressWebChat) {
        if (typeof window.botpressWebChat.sendMessage === 'function') {
            // Use Botpress sendMessage API if available
            window.botpressWebChat.sendMessage(message);
            console.log('Message sent via Botpress API');
        } else if (typeof window.botpressWebChat.setMessage === 'function') {
            // Fallback: prefill the message input
            window.botpressWebChat.setMessage(message);
            console.log('Message prefilled in Botpress input');
        } else {
            console.warn('Botpress API methods not available yet');
        }
    } else {
        console.warn('Botpress not loaded. Message queued:', message);
        // Queue message for later when Botpress loads
        window.botpressMessageQueue = window.botpressMessageQueue || [];
        window.botpressMessageQueue.push(message);
    }
}

/**
 * Handle Quick Check-In button clicks
 * Opens modal and sends preset message to chatbot
 * @function handleCheckinClick
 * @param {Event} event - Click event from check-in button
 */
function handleCheckinClick(event) {
    const button = event.currentTarget;
    const message = button.getAttribute('data-message');
    
    if (!message) {
        console.warn('Check-in button missing data-message attribute');
        return;
    }
    
    // Open chat modal if not already open
    if (!appState.modalOpen) {
        openChatModal();
    }
    
    // Send message after modal is fully visible
    setTimeout(() => {
        sendMessageToBotpress(message);
    }, 350);
    
    // Visual feedback on button
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// ===========================
// Event Listeners Registration
// ===========================

// Chat button
chatButton.addEventListener('click', openChatModal);

// Modal close button
chatModalClose.addEventListener('click', closeChatModal);

// Modal backdrop (clicking outside modal)
modalBackdrop.addEventListener('click', handleBackdropClick);

// Hero CTA button
heroCTABtn.addEventListener('click', openChatModal);

// Quick Check-In buttons
checkinButtons.forEach(button => {
    button.addEventListener('click', handleCheckinClick);
});

// Keyboard events
document.addEventListener('keydown', handleEscapeKey);

// Modal close cleanup
chatModal.addEventListener('hidden', removeFocusTrap);

// ===========================
// Page Load & Initialization
// ===========================

/**
 * Initialize page animations and features on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🧘 CalmBuddy initializing...');
    
    // Animate feature cards on load
    animateFeatureCards();
    
    // Setup smooth scrolling
    setupSmoothScrolling();
    
    // Check for Botpress
    monitorBotpressLoading();
    
    console.log('✓ CalmBuddy initialized successfully');
});

/**
 * Animate feature cards with staggered entrance effect
 */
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

/**
 * Setup smooth scrolling for navigation links
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's a modal control or empty hash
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

/**
 * Monitor Botpress loading status
 */
function monitorBotpressLoading() {
    const maxChecks = 60; // 30 seconds with 500ms interval
    let checks = 0;
    
    const checkInterval = setInterval(() => {
        checks++;
        
        if (window.botpressWebChat) {
            console.log('✓ Botpress Webchat loaded successfully');
            clearInterval(checkInterval);
            
            // Process queued messages if any
            if (window.botpressMessageQueue && window.botpressMessageQueue.length > 0) {
                console.log('Processing queued messages...');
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

// ===========================
// Intersection Observer for Scroll Effects
// ===========================

/**
 * Observe elements entering viewport for animations
 */
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all steps and cards
    document.querySelectorAll('.step, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize intersection observer when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupIntersectionObserver);
} else {
    setupIntersectionObserver();
}

// ===========================
// Accessibility Features
// ===========================

/**
 * Announce state changes to screen readers
 */
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => announcement.remove(), 1000);
}

// Announce modal state changes
const originalOpenModal = openChatModal;
const originalCloseModal = closeChatModal;

openChatModal = function() {
    originalOpenModal();
    announceToScreenReader('CalmBuddy chat window opened');
};

closeChatModal = function() {
    originalCloseModal();
    announceToScreenReader('CalmBuddy chat window closed');
};

// ===========================
// Performance & Debug
// ===========================

console.log('✓ CalmBuddy JavaScript loaded');
console.log('Modal state:', appState);

