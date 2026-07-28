# CSS Effects Library - 100+ Interactive Effects

The ultimate collection of **100+ modern CSS effects** with live demonstrations and ready-to-use code snippets.

## 🚀 Live Demo

**Visit the live site:** https://zerotwo-x-hiro.github.io/ideal-invention/

## Features

- **100+ CSS Effects** across 10 different categories
- **Live Demonstrations** - See effects in action before using them
- **Copy-Paste Ready** - Instantly copy CSS code to your clipboard
- **Pure CSS** - No JavaScript required for the effects themselves
- **Responsive Design** - Works on all screen sizes
- **Dark/Light Mode** - Toggle between themes
- **Search & Filter** - Find effects quickly with real-time search
- **Interactive Modals** - View code in full-screen modal
- **Random Effect** - Discover random effects
- **Data-Driven** - Easy to extend with new effects

## Categories

### 1. 🎬 Animations (15 effects)
Smooth and engaging animations that bring elements to life.

### 2. ⚡ Transitions (15 effects)
Smooth state changes that enhance user interactions.

### 3. 🖱️ Hover Effects (15 effects)
Interactive effects triggered on hover.

### 4. 🎲 3D Effects (10 effects)
Create depth and perspective with 3D transformations.

### 5. 📝 Text Effects (15 effects)
Creative typography effects for your text content.

### 6. 🔄 Loading Effects (10 effects)
Animated loading indicators and spinners.

### 7. 🖐️ Button Effects (10 effects)
Stylish and interactive button effects.

### 8. 💳 Card Effects (10 effects)
Beautiful card hover and transition effects.

### 9. 🎨 Background Effects (10 effects)
Dynamic and animated background effects.

### 10. ⬜ Border Effects (10 effects)
Creative border animations and styles.

## Usage

### Online Demo
Simply visit: https://zerotwo-x-hiro.github.io/ideal-invention/

### Using Effects in Your Project

1. **Browse** the library to find an effect you like
2. **Click "View Code"** to see the CSS in a modal
3. **Click "Copy"** to copy the code to your clipboard
4. **Paste** the CSS into your stylesheet
5. **Apply** the class to your HTML elements

### Example

```html
<!-- Add to your HTML -->
<div class="bounce">
    <i class="fas fa-heart"></i>
    <span>Click Me!</span>
</div>

<!-- Add to your CSS -->
.bounce {
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-30px);
    }
    60% {
        transform: translateY(-15px);
    }
}
```

## Project Structure

```
.
├── index.html              # Main HTML file
├── css/
│   ├── styles.css          # Main styles and layout
│   └── effects.css         # All effect-specific CSS
├── js/
│   ├── app.js              # Main application logic
│   └── effects-data.js     # 100+ effect definitions
├── .nojekyll               # Prevent Jekyll processing
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Pages deployment
├── README.md               # This file
└── LICENSE                 # MIT License
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Customization

### Adding New Effects

1. Add your effect definition to `js/effects-data.js`:

```javascript
{
    id: 'your-effect-id',
    category: 'animations', // or any category
    name: 'Your Effect Name',
    icon: 'fa-icon-name',
    preview: 'box', // or 'text', 'loading', 'button', 'card', 'bg', 'border', '3d'
    code: '.your-class { /* your CSS */ }'
}
```

2. Add the corresponding CSS to `css/effects.css`

3. The library will automatically render it

### Theming

The library uses CSS variables for easy theming:

```css
:root {
    --primary: #667eea;
    --secondary: #764ba2;
    --accent: #f093fb;
    /* ... more variables */
}
```

Override these variables in your own CSS to customize the look.

## Development

### Running Locally

1. Clone or download this repository
2. Open `index.html` in your browser
3. No server required - works with file:// protocol

### Building

No build process required! All files are static and ready to use.

## Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions.

- **Source:** `main` branch, root directory
- **URL:** https://zerotwo-x-hiro.github.io/ideal-invention/
- **Workflow:** `.github/workflows/deploy.yml`

To enable deployment:
1. Go to your repository on GitHub
2. Open **Settings** → **Pages**
3. Select **GitHub Actions** as the source
4. Click **Save**

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new effects
- Submit pull requests with new effects
- Improve documentation

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- Icons by [Font Awesome](https://fontawesome.com/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Inspired by various CSS libraries and tutorials

---

**Enjoy creating amazing CSS effects!** ✨
