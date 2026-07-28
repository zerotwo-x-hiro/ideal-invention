# CSS Effects Library

A comprehensive collection of **50+ modern CSS effects** with interactive online demonstrations and ready-to-use code snippets.

## 🚀 Live Demo

**Visit the live site:** https://zerotwo-x-hiro.github.io/ideal-invention/

## Features

- **50+ CSS Effects** across 6 different categories
- **Live Demonstrations** - See effects in action before using them
- **Copy-Paste Ready** - Instantly copy CSS code to your clipboard
- **Pure CSS** - No JavaScript required for the effects themselves
- **Responsive Design** - Works on all screen sizes
- **Dark/Light Mode** - Toggle between themes
- **Search & Filter** - Find effects quickly
- **Interactive** - Hover, click, and explore effects

## Categories

### 1. 🎬 Animations
Smooth and engaging animations that bring your elements to life.
- Bounce Animation
- Pulse Animation
- Spin Animation
- Fade In Animation
- Slide In Animation
- Shake Animation

### 2. ⚡ Transitions
Smooth state changes that enhance user interactions.
- Color Transition
- Scale Transition
- Rotate Transition
- Shadow Transition
- Border Transition
- Opacity Transition

### 3. 🖱️ Hover Effects
Interactive effects that respond to user hover actions.
- Lift Effect
- Tilt Effect
- Glow Effect
- Ripple Effect
- Flip Effect
- Underline Effect

### 4. 🎲 3D Effects
Create depth and perspective with 3D transformations.
- Card Flip 3D
- 3D Hover Effect
- 3D Button
- 3D Cube
- Perspective Transform
- 3D Floating Effect

### 5. 📝 Text Effects
Creative typography effects to enhance your text content.
- Gradient Text
- Typing Effect
- Neon Text
- 3D Text
- Hover Underline
- Shine Text

### 6. 🔄 Loading Effects
Animated loading indicators and spinners.
- CSS Spinner
- Dot Pulse
- Wave Loading
- Progress Circle
- Bounce Loading
- Rotate Loading

## Usage

### Online Demo
Simply visit: https://zerotwo-x-hiro.github.io/ideal-invention/

### Using Effects in Your Project

1. **Find an effect** you like in the library
2. **Click "View Code"** to see the CSS
3. **Click "Copy"** to copy the code to your clipboard
4. **Paste** the CSS into your stylesheet
5. **Apply** the class to your HTML elements

### Example

```html
<!-- Add to your HTML -->
<div class="bounce-animation">
    <i class="fas fa-heart"></i>
    <span>Click Me!</span>
</div>

<!-- Add to your CSS -->
.bounce-animation {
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
│   ├── effects-data.js     # Effect definitions and code snippets
│   └── code-highlight.js   # Syntax highlighting
├── .nojekyll               # Prevent Jekyll processing
├── README.md               # This file
└── LICENSE                 # MIT License
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

Note: Some advanced CSS features may not work in older browsers.

## Customization

### Adding New Effects

1. Add your effect definition to `js/effects-data.js`
2. Add the corresponding CSS to `css/effects.css`
3. The library will automatically render it

### Theming

The library uses CSS variables for easy theming:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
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
