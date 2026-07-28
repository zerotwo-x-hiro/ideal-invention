// ===== CSS Effects Library - Effects Data =====

const effectsData = {
    animations: [
        {
            id: 'bounce-animation',
            name: 'Bounce Animation',
            description: 'Create a playful bouncing effect for attention-grabbing elements.',
            icon: 'fa-basketball-ball',
            label: 'Bounce',
            code: `.bounce-animation {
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
}`
        },
        {
            id: 'pulse-animation',
            name: 'Pulse Animation',
            description: 'Create a gentle pulsing effect for subtle attention.',
            icon: 'fa-heartbeat',
            label: 'Pulse',
            code: `.pulse-animation {
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.05);
        opacity: 0.8;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}`
        },
        {
            id: 'spin-animation',
            name: 'Spin Animation',
            description: 'Create continuous rotation for loading indicators or decorative elements.',
            icon: 'fa-sync-alt',
            label: 'Spin',
            code: `.spin-animation {
    animation: spin 2s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}`
        },
        {
            id: 'fade-in-animation',
            name: 'Fade In Animation',
            description: 'Smoothly fade in elements on page load or when triggered.',
            icon: 'fa-eye',
            label: 'Fade In',
            code: `.fade-in-animation {
    animation: fadeIn 1s ease-in forwards;
    opacity: 0;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}`
        },
        {
            id: 'slide-in-animation',
            name: 'Slide In Animation',
            description: 'Slide elements in from any direction with smooth motion.',
            icon: 'fa-arrow-right',
            label: 'Slide In',
            code: `.slide-in-animation {
    animation: slideIn 0.5s ease-out forwards;
    opacity: 0;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}`
        },
        {
            id: 'shake-animation',
            name: 'Shake Animation',
            description: 'Create a shaking effect for error states or attention-grabbing.',
            icon: 'fa-exclamation-triangle',
            label: 'Shake',
            code: `.shake-animation {
    animation: shake 0.5s infinite;
}

@keyframes shake {
    0%, 100% {
        transform: translateX(0);
    }
    20%, 60% {
        transform: translateX(-5px);
    }
    40%, 80% {
        transform: translateX(5px);
    }
}`
        }
    ],
    
    transitions: [
        {
            id: 'color-transition',
            name: 'Color Transition',
            description: 'Smooth color changes on hover or focus.',
            icon: 'fa-palette',
            label: 'Color',
            code: `.color-transition {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transition: all 0.3s ease;
}

.color-transition:hover {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    transform: scale(1.05);
}`
        },
        {
            id: 'scale-transition',
            name: 'Scale Transition',
            description: 'Grow or shrink elements smoothly on interaction.',
            icon: 'fa-expand',
            label: 'Scale',
            code: `.scale-transition {
    transition: transform 0.3s ease;
}

.scale-transition:hover {
    transform: scale(1.1);
}`
        },
        {
            id: 'rotate-transition',
            name: 'Rotate Transition',
            description: 'Rotate elements smoothly on hover.',
            icon: 'fa-redo',
            label: 'Rotate',
            code: `.rotate-transition {
    transition: transform 0.3s ease;
}

.rotate-transition:hover {
    transform: rotate(15deg);
}`
        },
        {
            id: 'shadow-transition',
            name: 'Shadow Transition',
            description: 'Add depth with smooth shadow transitions.',
            icon: 'fa-sun',
            label: 'Shadow',
            code: `.shadow-transition {
    transition: box-shadow 0.3s ease;
}

.shadow-transition:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}`
        },
        {
            id: 'border-transition',
            name: 'Border Transition',
            description: 'Smooth border color and width transitions.',
            icon: 'fa-square',
            label: 'Border',
            code: `.border-transition {
    border: 2px solid #667eea;
    transition: all 0.3s ease;
}

.border-transition:hover {
    border: 2px solid #f5576c;
    border-width: 3px;
}`
        },
        {
            id: 'opacity-transition',
            name: 'Opacity Transition',
            description: 'Smooth fade effects for subtle interactions.',
            icon: 'fa-eye-slash',
            label: 'Opacity',
            code: `.opacity-transition {
    opacity: 0.8;
    transition: opacity 0.3s ease;
}

.opacity-transition:hover {
    opacity: 1;
}`
        }
    ],
    
    hoverEffects: [
        {
            id: 'lift-effect',
            name: 'Lift Effect',
            description: 'Elements lift up with shadow on hover.',
            icon: 'fa-arrow-up',
            label: 'Lift',
            code: `.lift-effect {
    transition: all 0.3s ease;
}

.lift-effect:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}`
        },
        {
            id: 'tilt-effect',
            name: 'Tilt Effect',
            description: 'Elements tilt based on cursor position.',
            icon: 'fa-tilt',
            label: 'Tilt',
            code: `.tilt-effect {
    transition: transform 0.3s ease;
}

.tilt-effect:hover {
    transform: rotate(5deg);
}`
        },
        {
            id: 'glow-effect',
            name: 'Glow Effect',
            description: 'Elements emit a soft glow on hover.',
            icon: 'fa-sun',
            label: 'Glow',
            code: `.glow-effect {
    transition: all 0.3s ease;
}

.glow-effect:hover {
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
    transform: scale(1.05);
}`
        },
        {
            id: 'ripple-effect',
            name: 'Ripple Effect',
            description: 'Create ripple waves on click or hover.',
            icon: 'fa-circle',
            label: 'Ripple',
            code: `.ripple-effect {
    position: relative;
    overflow: hidden;
}

.ripple-effect::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
}

.ripple-effect:hover::after {
    width: 200px;
    height: 200px;
}`
        },
        {
            id: 'flip-effect',
            name: 'Flip Effect',
            description: 'Elements flip to reveal content on hover.',
            icon: 'fa-sync',
            label: 'Flip',
            code: `.flip-effect {
    transition: transform 0.6s ease;
    transform-style: preserve-3d;
}

.flip-effect:hover {
    transform: rotateY(180deg);
}`
        },
        {
            id: 'underline-effect',
            name: 'Underline Effect',
            description: 'Animated underline for links and buttons.',
            icon: 'fa-link',
            label: 'Underline',
            code: `.underline-effect {
    position: relative;
    display: inline-block;
}

.underline-effect::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: #667eea;
    transition: width 0.3s ease;
}

.underline-effect:hover::after {
    width: 100%;
}`
        }
    ],
    
    threeDEffects: [
        {
            id: 'card-flip-3d',
            name: 'Card Flip 3D',
            description: 'Complete 3D card flip with front and back faces.',
            icon: 'fa-image',
            label: 'Card Flip',
            is3d: true,
            code: `.card-flip-3d {
    perspective: 1000px;
}

.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.6s;
    transform-style: preserve-3d;
}

.card-flip-3d:hover .card-inner {
    transform: rotateY(180deg);
}

.card-front, .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

.card-back {
    transform: rotateY(180deg);
}`
        },
        {
            id: 'hover-3d',
            name: '3D Hover Effect',
            description: 'Elements tilt in 3D space based on cursor position.',
            icon: 'fa-cube',
            label: '3D Hover',
            code: `.hover-3d {
    transition: transform 0.3s ease;
    transform-style: preserve-3d;
}

.hover-3d:hover {
    transform: translateZ(10px) rotateX(5deg) rotateY(5deg);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}`
        },
        {
            id: 'button-3d',
            name: '3D Button',
            description: 'Create buttons with 3D depth and press effects.',
            icon: 'fa-box',
            label: '3D Button',
            code: `.button-3d {
    background: linear-gradient(145deg, #667eea, #5a6fd8);
    transition: all 0.3s ease;
    transform: translateZ(0);
}

.button-3d:hover {
    background: linear-gradient(145deg, #764ba2, #667eea);
    transform: translateY(-2px) translateZ(5px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.button-3d:active {
    transform: translateY(1px) translateZ(0);
}`
        },
        {
            id: 'cube-3d',
            name: '3D Cube',
            description: 'Create a rotating 3D cube with CSS transforms.',
            icon: 'fa-cube',
            label: '3D Cube',
            is3d: true,
            code: `.cube-3d {
    perspective: 1000px;
}

.cube {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    animation: rotateCube 10s infinite linear;
}

.face {
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid #667eea;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(102, 126, 234, 0.1);
}

.front  { transform: translateZ(50px); }
.back   { transform: translateZ(-50px) rotateY(180deg); }
.right  { transform: translateX(50px) rotateY(90deg); }
.left   { transform: translateX(-50px) rotateY(-90deg); }
.top    { transform: translateY(-50px) rotateX(90deg); }
.bottom { transform: translateY(50px) rotateX(-90deg); }

@keyframes rotateCube {
    from { transform: rotateX(0deg) rotateY(0deg); }
    to { transform: rotateX(360deg) rotateY(360deg); }
}`
        },
        {
            id: 'perspective-3d',
            name: 'Perspective Transform',
            description: 'Create depth with perspective and scale transforms.',
            icon: 'fa-eye',
            label: 'Perspective',
            code: `.perspective-3d {
    transition: transform 0.3s ease;
}

.perspective-3d:hover {
    transform: perspective(500px) scale(1.1) rotateX(5deg);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}`
        },
        {
            id: 'floating-3d',
            name: '3D Floating Effect',
            description: 'Elements appear to float in 3D space.',
            icon: 'fa-float',
            label: 'Floating',
            code: `.floating-3d {
    animation: float 3s ease-in-out infinite;
    transform-style: preserve-3d;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0) translateZ(0);
    }
    50% {
        transform: translateY(-10px) translateZ(10px);
    }
}`
        }
    ],
    
    textEffects: [
        {
            id: 'gradient-text',
            name: 'Gradient Text',
            description: 'Create colorful gradient text effects.',
            icon: 'fa-palette',
            label: 'Gradient',
            isText: true,
            code: `.gradient-text {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
    font-size: 2rem;
}`
        },
        {
            id: 'typing-text',
            name: 'Typing Effect',
            description: 'Simulate typing animation for text.',
            icon: 'fa-keyboard',
            label: 'Typing',
            isText: true,
            code: `.typing-text {
    overflow: hidden;
    border-right: 2px solid #667eea;
    white-space: nowrap;
    animation: typing 3s steps(15) infinite;
}

@keyframes typing {
    from { width: 0; }
    to { width: 100%; }
}`
        },
        {
            id: 'neon-text',
            name: 'Neon Text',
            description: 'Create glowing neon text effects.',
            icon: 'fa-lightbulb',
            label: 'NEON',
            isText: true,
            code: `.neon-text {
    color: #0ff;
    text-shadow: 
        0 0 5px #0ff,
        0 0 10px #0ff,
        0 0 20px #0ff,
        0 0 40px #0ff;
    font-weight: 700;
    animation: neon 1.5s infinite alternate;
}

@keyframes neon {
    from {
        text-shadow: 
            0 0 5px #0ff,
            0 0 10px #0ff;
    }
    to {
        text-shadow: 
            0 0 10px #0ff,
            0 0 20px #0ff,
            0 0 30px #0ff,
            0 0 40px #0ff;
    }
}`
        },
        {
            id: 'text-3d',
            name: '3D Text',
            description: 'Create text with 3D depth using shadows.',
            icon: 'fa-cube',
            label: '3D',
            isText: true,
            code: `.text-3d {
    color: #667eea;
    text-shadow: 
        1px 1px 0 #5a6fd8,
        2px 2px 0 #4d5bc2,
        3px 3px 0 #3f4ba8;
    font-weight: 700;
    font-size: 2.5rem;
}`
        },
        {
            id: 'hover-underline',
            name: 'Hover Underline',
            description: 'Animated underline that grows on hover.',
            icon: 'fa-link',
            label: 'Hover Me',
            isText: true,
            code: `.hover-underline {
    position: relative;
    display: inline-block;
    font-weight: 600;
}

.hover-underline::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    transition: width 0.3s ease;
}

.hover-underline:hover::after {
    width: 100%;
}`
        },
        {
            id: 'shine-text',
            name: 'Shine Text',
            description: 'Create a shining/glittering text effect.',
            icon: 'fa-sun',
            label: 'SHINE',
            isText: true,
            code: `.shine-text {
    background: linear-gradient(90deg, #667eea, #764ba2, #667eea);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shine 3s linear infinite;
    font-weight: 700;
}

@keyframes shine {
    0% { background-position: 0% 50%; }
    100% { background-position: 200% 50%; }
}`
        }
    ],
    
    loadingEffects: [
        {
            id: 'spinner',
            name: 'CSS Spinner',
            description: 'Simple circular loading spinner.',
            icon: 'fa-spinner',
            label: 'Spinner',
            isLoading: true,
            code: `.spinner {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.spinner-circle {
    width: 40px;
    height: 40px;
    border: 4px solid rgba(102, 126, 234, 0.2);
    border-top-color: #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}`
        },
        {
            id: 'dot-pulse',
            name: 'Dot Pulse',
            description: 'Pulsing dots loading animation.',
            icon: 'fa-circle',
            label: 'Dot Pulse',
            isLoading: true,
            code: `.dot-pulse {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
}

.dot {
    width: 12px;
    height: 12px;
    background: #667eea;
    border-radius: 50%;
    animation: dotPulse 1.4s infinite ease-in-out;
}

.dot:nth-child(1) { animation-delay: -0.32s; }
.dot:nth-child(2) { animation-delay: -0.16s; }

@keyframes dotPulse {
    0%, 80%, 100% {
        transform: scale(0);
        opacity: 0.5;
    }
    40% {
        transform: scale(1);
        opacity: 1;
    }
}`
        },
        {
            id: 'wave-loading',
            name: 'Wave Loading',
            description: 'Wave-like loading animation.',
            icon: 'fa-wave-square',
            label: 'Wave',
            isLoading: true,
            code: `.wave-loading {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
}

.wave {
    width: 4px;
    height: 20px;
    background: #667eea;
    border-radius: 2px;
    animation: wave 1s infinite ease-in-out;
}

.wave:nth-child(1) { animation-delay: -0.4s; height: 10px; }
.wave:nth-child(2) { animation-delay: -0.3s; height: 15px; }
.wave:nth-child(3) { animation-delay: -0.2s; height: 20px; }
.wave:nth-child(4) { animation-delay: -0.1s; height: 15px; }
.wave:nth-child(5) { animation-delay: 0s; height: 10px; }

@keyframes wave {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}`
        },
        {
            id: 'progress-circle',
            name: 'Progress Circle',
            description: 'Circular progress indicator.',
            icon: 'fa-circle-notch',
            label: 'Progress',
            isLoading: true,
            code: `.progress-circle {
    width: 60px;
    height: 60px;
}

.progress-ring {
    fill: none;
    stroke: #667eea;
    stroke-width: 4;
    stroke-linecap: round;
    transform: rotate(-90deg);
    transform-origin: 50% 50%;
    animation: progress 2s linear infinite;
    stroke-dasharray: 283;
    stroke-dashoffset: 283;
}

@keyframes progress {
    0% { stroke-dashoffset: 283; }
    100% { stroke-dashoffset: 0; }
}`
        },
        {
            id: 'bounce-loading',
            name: 'Bounce Loading',
            description: 'Bouncing ball loading animation.',
            icon: 'fa-basketball-ball',
            label: 'Bounce',
            isLoading: true,
            code: `.bounce-loading {
    display: flex;
    justify-content: center;
    align-items: center;
}

.bounce-ball {
    width: 20px;
    height: 20px;
    background: #667eea;
    border-radius: 50%;
    animation: bounceLoading 1s infinite;
}

@keyframes bounceLoading {
    0%, 100% {
        transform: translateY(0);
        animation-timing-function: ease-in;
    }
    50% {
        transform: translateY(-30px);
        animation-timing-function: ease-out;
    }
}`
        },
        {
            id: 'rotate-loading',
            name: 'Rotate Loading',
            description: 'Rotating square loading animation.',
            icon: 'fa-sync-alt',
            label: 'Rotate',
            isLoading: true,
            code: `.rotate-loading {
    display: flex;
    justify-content: center;
    align-items: center;
}

.rotate-square {
    width: 30px;
    height: 30px;
    background: #667eea;
    animation: rotateSquare 1.5s infinite;
}

@keyframes rotateSquare {
    0% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(180deg) scale(0.5); }
    100% { transform: rotate(360deg) scale(1); }
}`
        }
    ]
};

// Category configuration
const categories = [
    {
        id: 'animations',
        name: 'Animations',
        icon: 'fa-play-circle',
        description: 'Smooth and engaging animations that bring your elements to life.'
    },
    {
        id: 'transitions',
        name: 'Transitions',
        icon: 'fa-exchange-alt',
        description: 'Smooth state changes that enhance user interactions.'
    },
    {
        id: 'hover-effects',
        name: 'Hover Effects',
        icon: 'fa-mouse-pointer',
        description: 'Interactive effects that respond to user hover actions.'
    },
    {
        id: '3d-effects',
        name: '3D Effects',
        icon: 'fa-cube',
        description: 'Create depth and perspective with 3D transformations.'
    },
    {
        id: 'text-effects',
        name: 'Text Effects',
        icon: 'fa-font',
        description: 'Creative typography effects to enhance your text content.'
    },
    {
        id: 'loading-effects',
        name: 'Loading Effects',
        icon: 'fa-spinner',
        description: 'Animated loading indicators and spinners.'
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { effectsData, categories };
}
