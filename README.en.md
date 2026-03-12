# LiftKit Golden Ratio Example

This is a sample project for LiftKit, a Next.js UI framework that automatically generates UIs based on the golden ratio (φ ≈ 1.618).

## Overview

LiftKit is an open-source UI framework known as "the Next.js UI framework for perfectionists." It automatically calculates all spacing, font sizes, and border radii based on the golden ratio (φ = 1.618...), providing UIs that feel inherently pleasing.

### Key Features

- **Golden Ratio Spacing**: All sizes and spacing derived from the golden ratio
- **Dynamic Color**: Preview and change color themes in real-time
- **Rich Components**: Built-in components like Badge, Button, Card, Input
- **Apache-2.0 License**: Free open-source software for commercial use

## Requirements

- Node.js 18.x or higher
- npm 9.x or higher
- Git

## Installation

### Step 1: Install dependencies

```bash
cd liftkit-golden-ratio-example
npm install
```

### Step 2: Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser to view the sample page.

## Project Structure

```
liftkit-golden-ratio-example/
├── src/
│   ├── app/
│   │   ├── globals.css    # LiftKit CSS variables and styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Main page (demo)
│   └── lib/css/
│       └── index.css      # LiftKit Core CSS
├── package.json
├── tsconfig.json
└── next.config.ts
```

## Demo Contents

This sample project includes the following demos:

1. **Dynamic Color**: 5 color themes (Default, Ocean, Forest, Sunset, Royal) with real-time switching
2. **Golden Ratio Spacing**: Examples of φ⁻³〜φ⁰ spacing
3. **UI Components**: Samples of Card, Button, Input, etc.
4. **Typography Scale**: Golden ratio-based font size examples

## About the Golden Ratio

**The golden ratio (φ = 1.618...)** is a mathematical constant known since ancient Greece as "the most beautiful ratio." It appears throughout nature and historic architecture—in sunflower seed arrangements, shell spirals, the Parthenon—and is considered a ratio that humans intuitively perceive as "beautiful."

LiftKit applies this ratio to all UI spacing, typography, and border radii, enabling developers to create visually refined UIs without writing detailed pixel-adjustment code.

## Next Steps

To use LiftKit in a real project:

1. **For new projects**:
   ```bash
   git clone https://github.com/Chainlift/liftkit-template.git
   cd liftkit-template
   npm install
   npm run dev
   ```

2. **To add to an existing Next.js project**:
   ```bash
   npm install @chainlift/liftkit --save-dev
   npx liftkit init
   ```

For more information, see:

- [LiftKit Official Website](https://www.chainlift.io/liftkit)
- [GitHub - Chainlift/liftkit](https://github.com/Chainlift/liftkit)
- [LiftKit Installation Document](https://www.chainlift.io/liftkit/install)

## License

Apache-2.0 License - Free open-source software for commercial use

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Organization:** [wakuwaku-lab](https://github.com/wakuwaku-lab)  
**Project:** [liftkit-golden-ratio-example](https://wakuwaku-lab.github.io/liftkit-golden-ratio-example)
