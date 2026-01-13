# 🧘 CalmBuddy

**A calm, supportive AI chatbot for students managing stress and overwhelm**

---

## Overview

CalmBuddy is a static web application that provides early, anonymous emotional support for students who may feel stressed or overwhelmed. It offers a gentle interface to access a Botpress AI chatbot, complete with breathing guidance, reassurance, and practical coping strategies in a safe, non-clinical way.

### Key Features

✨ **Always Available** - 24/7 support without appointments  
🤝 **Non-Judgmental** - Anonymous, safe space to share  
💡 **Evidence-Based** - Practical strategies for managing stress  
📱 **Mobile-Friendly** - Works on phones, tablets, and computers  
🔒 **Private & Secure** - No data collection or sharing  
♿ **Accessible** - WCAG 2.1 AA compliant design  

---

## Project Structure

```
CalmBuddy/
├── index.html          # Main HTML page with all sections
├── css/
│   └── styles.css      # Complete responsive styling
├── js/
│   └── app.js          # Modal, focus management, and Botpress integration
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

---

## Design Highlights

### Color Palette (Mental Wellness Focused)
- **Primary Teal** (#4A90A4) - Calm, trustworthy, professional
- **Secondary Sage** (#7BA694) - Grounding, natural, peaceful
- **Accent Lavender** (#C8B8E6) - Soothing, gentle, supportive
- **Cream** (#F5F3F0) & **Charcoal** (#2C2C2C) - High contrast for readability
- **Success Mint** (#A8D5BA) - Positive reinforcement
- **Alert Peach** (#F4A89B) - Gentle alerts, not alarming

### UX Principles
- **Emotional Safety**: Gentle language, warm tone, no clinical jargon
- **Simplicity**: Clear CTAs, minimal cognitive load
- **Accessibility**: Keyboard navigation, screen reader support, ARIA labels
- **Mobile-First**: Touch-friendly buttons (48px minimum), responsive layouts
- **Reassurance**: Crisis resources visible, safety disclaimers prominent

---

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required
- Git (for version control, optional)

### Installation

1. **Clone or Download the Repository**
   ```bash
   git clone <repository-url>
   cd CalmBuddy
   ```

2. **Open with Live Server** (Recommended)
   
   **Option A: VS Code**
   - Install [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
   - Right-click on `index.html` → Select "Open with Live Server"
   - Your browser will open at `http://127.0.0.1:5500`

   **Option B: Python**
   ```bash
   # Python 3.x
   python -m http.server 8000
   # Visit: http://localhost:8000
   ```

   **Option C: Node.js (npm)**
   ```bash
   npx http-server
   # Visit: http://localhost:8080
   ```

   **Option D: Direct File Open**
   - Simply open `index.html` in your browser (limited functionality with file:// protocol)

### Configuration

#### Botpress Integration

The chatbot URL is already embedded in `index.html` (line 170):

```html
<iframe
    id="botpress-iframe"
    src="https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/13/02/20260113020926-9N1Q9X6A.json"
    ...
></iframe>
```

**To use your own Botpress chatbot:**

1. Get your Botpress shareable URL from your Botpress dashboard
2. Replace the `src` attribute in the iframe with your URL
3. Test that the chatbot loads in the modal

---

## Features in Detail

### 🎯 Modal Chat Interface
- Smooth animations (slide-up effect)
- Accessible focus management
- ESC key to close
- Click backdrop to close
- Works on mobile and desktop

### 🧠 Quick Check-In Buttons
Three preset buttons in the "How are you feeling?" section:
- "I'm Stressed" → Opens chat with message
- "I'm Overwhelmed" → Opens chat with message
- "Need a Break" → Opens chat with message

Each button sends a preset message to the Botpress chatbot when clicked.

### ♿ Accessibility Features
- WCAG 2.1 AA compliant
- Keyboard navigation (Tab, Shift+Tab)
- Focus trapping within modal
- ARIA labels and roles
- Screen reader support
- High contrast color options
- Respects `prefers-reduced-motion`
- Dark mode support

### 📱 Responsive Design
- Mobile-first approach
- Breakpoints: 640px, 768px
- Touch-friendly button sizing (48px minimum)
- Adaptive layouts
- Works offline (HTML/CSS/JS only)

---

## Development

### JavaScript Modules

#### Modal Management (`app.js`)
```javascript
openChatModal()      // Opens the chat modal
closeChatModal()     // Closes the chat modal
setupFocusTrap()     // Manages keyboard focus
```

#### Botpress Integration
```javascript
sendMessageToBotpress(message)  // Sends message to chatbot
monitorBotpressLoading()        // Monitors Botpress status
```

#### Event Handlers
```javascript
handleEscapeKey(event)          // Close on ESC
handleBackdropClick(event)      // Close on backdrop click
handleCheckinClick(event)       // Handle Quick Check-In buttons
```

### CSS Structure

**Root Variables** for easy theming:
- `--primary-teal`, `--secondary-sage`, `--accent-lavender`
- `--spacing-*` for consistent spacing
- `--shadow-*` for depth
- `--transition-*` for animations

**Major Sections:**
- Global styles & typography
- Navigation
- Buttons
- Sections (Hero, Features, Check-In, How It Works, Safety, Footer)
- Chat modal
- Responsive design
- Accessibility features

---

## Initial Git Setup & Commit

### Initialize Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: CalmBuddy static website

- Landing page with hero, features, and call-to-action sections
- Botpress chatbot integration with shareable URL
- Quick Check-In buttons for preset messages
- Fully accessible modal interface with focus management
- Mobile-responsive design with wellness color palette
- No backend required - pure HTML/CSS/JavaScript"

# Add remote repository (if using GitHub)
git remote add origin https://github.com/yourusername/CalmBuddy.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Git Workflow

```bash
# Check status
git status

# Stage specific files
git add path/to/file

# Commit changes
git commit -m "Description of changes"

# Push to remote
git push origin main

# Pull latest changes
git pull origin main
```

---

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Performance

- **No dependencies** - Pure HTML, CSS, JavaScript
- **Zero external fonts** - Uses system fonts (faster)
- **Lazy loading support** - Intersection Observer for scroll animations
- **Small bundle** - ~30KB total (HTML + CSS + JS)
- **Fast load time** - No build process needed

### Optimization Tips

1. **Cache HTML/CSS/JS** in browser
2. **Use CDN** for the Botpress iframe
3. **Minify files** for production:
   ```bash
   # CSS minification
   npx csso styles.css -o styles.min.css
   
   # JS minification
   npx uglify-js app.js -o app.min.js
   ```

---

## Troubleshooting

### Botpress Not Loading
- Check browser console for errors
- Verify iframe URL is correct and shareable
- Check CORS settings in Botpress
- Try incognito/private mode

### Modal Not Opening
- Check `app.js` for JavaScript errors
- Verify DOM elements exist in HTML
- Check browser console logs

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check for CSS conflicts
- Verify CSS file is linked correctly

### Accessibility Issues
- Test with keyboard navigation (Tab key)
- Use [WAVE Browser Extension](https://wave.webaim.org/extension/) for accessibility audit
- Test with screen readers (NVDA, JAWS)

---

## Deployment

### Recommended Platforms

**Vercel** (Recommended)
```bash
npm install -g vercel
vercel
```

**Netlify**
- Connect GitHub repo
- Deploy automatically on push

**GitHub Pages**
```bash
# In repository settings, enable GitHub Pages
# Deploy from `main` branch
```

**AWS S3**
```bash
aws s3 sync . s3://your-bucket-name --exclude ".git*"
```

---

## Security Considerations

- ✅ No sensitive data stored locally
- ✅ No form submissions (all client-side)
- ✅ HTTPS recommended for production
- ✅ No third-party trackers
- ✅ Privacy-first by design

---

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Multiple language support
- [ ] Offline capability (Service Worker)
- [ ] User preferences storage (LocalStorage)
- [ ] Analytics integration (privacy-respecting)
- [ ] Additional breathing exercises
- [ ] Guided meditation links
- [ ] Resource library integration

---

## License

This project is open source and available under the MIT License.

---

## Support & Contact

For issues, suggestions, or contributions:
1. Open a GitHub issue
2. Submit a pull request
3. Contact the maintainers

---

## Credits

**Designed & Built** for student mental wellness  
**Color Palette** inspired by mental health best practices  
**Powered by** Botpress AI

---

## Disclaimer

**CalmBuddy is not a replacement for professional mental health care.** If you or someone you know is in crisis:

- **National Suicide Prevention Lifeline**: [988](tel:988) (US)
- **Crisis Text Line**: Text HOME to [741741](sms:741741)
- **International**: [IASP Crisis Resources](https://www.iasp.info/resources/Crisis_Centres/)

Your safety and wellbeing matter. Please seek professional help if needed.

---

**Last Updated**: January 13, 2026  
**Version**: 1.0.0
3. Find the **Botpress Webchat Placeholder** comment (around line 113)
4. Replace the placeholder comment with your Botpress script:

```html
<!-- Example Botpress embed code -->
<script>
  window.botpressWebChat = {
    // Your Botpress configuration here
  }
</script>
```

See [Botpress Documentation](https://botpress.com/) for your specific embed code.

### 4. View Locally

Option A: Simple HTTP Server (Python)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Option B: Node.js HTTP Server
```bash
npx http-server
```

Then open `http://localhost:8000` in your browser.

## How It Works

### Chat Modal
- Click the **💬 Chat** button (fixed on the right side) to open the chat panel
- Press **ESC** or click the backdrop to close
- Modal is fully accessible with focus trap for keyboard users

### Quick Check-In
- Three buttons (Stressed / Overwhelmed / Need a Break) on the landing page
- Clicking one opens the chat modal and sends a preset message to your Botpress chatbot
- Uses Botpress API if available, or prefills the input box as fallback

### Integration Points in `js/app.js`
- `openChatModal()` - Opens the chat modal
- `closeChatModal()` - Closes the modal
- `sendMessageToBotpress(message)` - Sends preset messages to Botpress

## Customization

### Colors & Styling
Edit the CSS variables at the top of `css/styles.css`:

```css
:root {
    --color-primary: #5b9bd5;           /* Main blue */
    --color-secondary: #70ad47;         /* Green accent */
    /* ... more colors ... */
}
```

### Text & Content
Edit `index.html` to customize:
- Hero section text
- Feature descriptions
- How it works steps
- Safety & crisis resources
- Contact information

### Check-In Messages
Modify the `data-message` attribute in `index.html`:

```html
<button class="btn btn-checkin" data-message="Custom message here">
    Custom Button
</button>
```

## Accessibility Features

✓ **ARIA Labels** - All buttons and controls have descriptive labels  
✓ **Keyboard Navigation** - Tab through all interactive elements  
✓ **Focus Trap** - When modal is open, focus stays within the modal  
✓ **ESC to Close** - Press ESC to close the chat modal  
✓ **High Contrast Mode** - Special styles for high contrast preferences  
✓ **Reduced Motion** - Respects `prefers-reduced-motion` system setting  
✓ **Semantic HTML** - Proper heading hierarchy and structure  
✓ **Focus Indicators** - Clear visual focus states for keyboard users  

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Crisis Resources

This site includes links to crisis support services. If you or someone you know is struggling:

- **National Suicide Prevention Lifeline (US)**: 988
- **Crisis Text Line**: Text HOME to 741741
- **International Association for Suicide Prevention**: https://www.iasp.info/resources/Crisis_Centres/

## Development Tips

### Testing Focus Trap
1. Open the chat modal
2. Press Tab repeatedly—focus should loop within the modal
3. Close with ESC—focus returns to the chat button

### Testing Mobile
Use your browser's DevTools:
- Chrome: F12 → Click device toggle (Ctrl+Shift+M)
- Firefox: F12 → Click responsive design mode (Ctrl+Shift+M)

### Debugging Botpress
Check the browser console (F12 → Console) for messages about Botpress status.

## File Sizes

- `index.html` - ~4 KB
- `css/styles.css` - ~15 KB
- `js/app.js` - ~6 KB
- **Total**: ~25 KB (uncompressed)

This is a **zero-backend** static site. No server required—host it anywhere:
- GitHub Pages
- Vercel
- Netlify
- Traditional web hosting
- Local file system

## License

This project is free to use and modify for your own purposes.

## Support & Feedback

Questions about CalmBuddy? Check:
1. **Botpress Documentation** - https://botpress.com/docs
2. **Browser DevTools Console** - Helpful error messages
3. **README above** - Most common questions answered

---

**Remember**: CalmBuddy is a support tool, not a medical service. For crisis situations, always use the resources listed above.

Made with 💙 for student wellbeing.
