/**
 * Single source of truth for every Brave Syntax UI registry component.
 *
 * Adding a component?
 *   1. Create `registry/brave/<name>.tsx`
 *   2. Create `registry/examples/<name>-demo.tsx` (default export)
 *   3. Add an entry below
 *   4. Run `npm run registry:build`
 *
 * The build script turns this file into `registry.json` (consumed by the
 * shadcn CLI), `__registry__/index.tsx` (demo loaders for the docs site) and
 * `app/registry.css` (keyframes used by the components).
 */

export type Category = "backgrounds" | "text" | "buttons" | "cards" | "layout" | "effects";

export const categories: Record<Category, { title: string; description: string }> = {
  backgrounds: { title: "Backgrounds", description: "Patterns, lights and ambient motion for heroes and sections." },
  text: { title: "Text Animations", description: "Headlines and numbers that move with intent." },
  buttons: { title: "Buttons", description: "Call-to-action buttons with a little extra." },
  cards: { title: "Cards", description: "Interactive surfaces that respond to the cursor." },
  layout: { title: "Layout", description: "Grids, marquees and navigation patterns." },
  effects: { title: "Effects", description: "Small animated details that make a page feel alive." },
};

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

type CssRules = Record<string, Record<string, Record<string, string> | string>>;

export interface RegistryEntry {
  name: string;
  title: string;
  description: string;
  category: Category;
  /** npm packages the component needs (besides react). */
  dependencies?: string[];
  props?: PropDoc[];
  /** Tailwind v4 theme variables, e.g. { "--animate-marquee": "..." }. */
  theme?: Record<string, string>;
  /** Raw CSS (keyframes etc.) installed alongside the component. */
  css?: CssRules;
  isNew?: boolean;
  /** Height of the preview canvas on the docs page. */
  previewHeight?: string;
}

export const registry: RegistryEntry[] = [
  // ───────────────────────────── Backgrounds ─────────────────────────────
  {
    name: "aurora-background",
    title: "Aurora Background",
    description: "Slow, shifting bands of colour that make a hero section glow like the northern lights.",
    category: "backgrounds",
    isNew: true,
    theme: { "--animate-aurora": "aurora 60s linear infinite" },
    css: {
      "@keyframes aurora": {
        from: { "background-position": "50% 50%, 50% 50%" },
        to: { "background-position": "350% 50%, 350% 50%" },
      },
    },
    props: [
      { name: "showRadialGradient", type: "boolean", default: "true", description: "Fade the aurora out towards one corner." },
      { name: "colors", type: "string[]", default: "green → purple", description: "Colours used for the aurora bands." },
      { name: "children", type: "ReactNode", description: "Content rendered above the aurora." },
    ],
  },
  {
    name: "grid-pattern",
    title: "Grid Pattern",
    description: "A crisp SVG grid with optional highlighted cells. Perfect behind hero text and feature sections.",
    category: "backgrounds",
    props: [
      { name: "width", type: "number", default: "40", description: "Cell width in px." },
      { name: "height", type: "number", default: "40", description: "Cell height in px." },
      { name: "strokeDasharray", type: "string", default: '"0"', description: "Dash pattern for the lines." },
      { name: "squares", type: "[number, number][]", description: "Cells to fill, as [column, row] pairs." },
    ],
  },
  {
    name: "dot-pattern",
    title: "Dot Pattern",
    description: "A subtle dotted background that fades out from the centre.",
    category: "backgrounds",
    props: [
      { name: "gap", type: "number", default: "18", description: "Distance between dots in px." },
      { name: "radius", type: "number", default: "1", description: "Dot radius in px." },
      { name: "fade", type: "boolean", default: "true", description: "Radially fade the pattern." },
    ],
  },
  {
    name: "meteors",
    title: "Meteors",
    description: "Shooting stars streaking across a card or section.",
    category: "backgrounds",
    theme: { "--animate-meteor": "meteor 5s linear infinite" },
    css: {
      "@keyframes meteor": {
        "0%": { transform: "rotate(var(--angle)) translateX(0)", opacity: "1" },
        "70%": { opacity: "1" },
        "100%": { transform: "rotate(var(--angle)) translateX(-600px)", opacity: "0" },
      },
    },
    props: [
      { name: "count", type: "number", default: "20", description: "Number of meteors." },
      { name: "angle", type: "number", default: "215", description: "Direction of travel in degrees." },
    ],
  },
  {
    name: "retro-grid",
    title: "Retro Grid",
    description: "An endless synthwave floor scrolling towards the horizon.",
    category: "backgrounds",
    theme: { "--animate-retro-grid": "retro-grid 15s linear infinite" },
    css: {
      "@keyframes retro-grid": {
        "0%": { transform: "translateY(-50%)" },
        "100%": { transform: "translateY(0)" },
      },
    },
    props: [
      { name: "angle", type: "number", default: "65", description: "Perspective tilt in degrees." },
      { name: "cellSize", type: "number", default: "60", description: "Grid cell size in px." },
      { name: "lineColor", type: "string", description: "Line colour. Defaults to the foreground at 25%." },
    ],
  },
  {
    name: "particles",
    title: "Particles",
    description: "A lightweight canvas particle field that gently drifts and parts around the cursor.",
    category: "backgrounds",
    isNew: true,
    props: [
      { name: "quantity", type: "number", default: "80", description: "Number of particles." },
      { name: "repel", type: "number", default: "60", description: "Cursor repel strength. 0 disables it." },
      { name: "color", type: "string", default: "currentColor", description: "Particle colour." },
      { name: "size", type: "number", default: "1.2", description: "Base particle size in px." },
      { name: "speed", type: "number", default: "0.25", description: "Drift speed multiplier." },
    ],
  },
  {
    name: "spotlight",
    title: "Spotlight",
    description: "A soft stage-light beam that sweeps into view to draw attention to a headline.",
    category: "backgrounds",
    theme: { "--animate-spotlight": "spotlight 2s ease 0.5s 1 forwards" },
    css: {
      "@keyframes spotlight": {
        "0%": { opacity: "0", translate: "-20% -30%" },
        "100%": { opacity: "1", translate: "0 0" },
      },
    },
    props: [
      { name: "color", type: "string", default: '"rgb(255 255 255 / 0.22)"', description: "Colour of the beam." },
      { name: "angle", type: "number", default: "-35", description: "Beam rotation in degrees." },
    ],
  },

  // ───────────────────────────── Text ─────────────────────────────
  {
    name: "shimmer-text",
    title: "Shimmer Text",
    description: "A highlight that sweeps across muted text — great for loading states and AI responses.",
    category: "text",
    theme: { "--animate-shimmer-text": "shimmer-text 2.5s linear infinite" },
    css: {
      "@keyframes shimmer-text": {
        "0%": { "background-position": "100% center, 0 0" },
        "100%": { "background-position": "0% center, 0 0" },
      },
    },
    props: [
      { name: "as", type: "ElementType", default: '"span"', description: "Element to render." },
      { name: "duration", type: "number", default: "2.5", description: "Seconds per sweep." },
      { name: "spread", type: "number", default: "80", description: "Width of the highlight in px." },
    ],
  },
  {
    name: "blur-reveal-text",
    title: "Blur Reveal Text",
    description: "Words fade in from a blur, one after another, when scrolled into view.",
    category: "text",
    dependencies: ["motion"],
    props: [
      { name: "text", type: "string", description: "Text to animate." },
      { name: "by", type: '"word" | "char"', default: '"word"', description: "Animate words or characters." },
      { name: "stagger", type: "number", default: "0.06", description: "Delay between segments in seconds." },
      { name: "as", type: "ElementType", default: '"p"', description: "Element to render." },
      { name: "once", type: "boolean", default: "true", description: "Only animate the first time it enters the viewport." },
    ],
  },
  {
    name: "number-ticker",
    title: "Number Ticker",
    description: "Counts up to a number with a spring when it scrolls into view.",
    category: "text",
    dependencies: ["motion"],
    props: [
      { name: "value", type: "number", description: "Target value." },
      { name: "from", type: "number", default: "0", description: "Starting value." },
      { name: "delay", type: "number", default: "0", description: "Delay before counting, in seconds." },
      { name: "decimalPlaces", type: "number", default: "0", description: "Fixed number of decimals." },
      { name: "locale", type: "string", default: '"en-US"', description: "Locale used to format the number." },
    ],
  },
  {
    name: "word-rotate",
    title: "Word Rotate",
    description: "Cycles through a list of words with a smooth vertical blur transition.",
    category: "text",
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words to cycle through." },
      { name: "interval", type: "number", default: "2200", description: "Milliseconds each word is shown." },
    ],
  },
  {
    name: "gradient-text",
    title: "Gradient Text",
    description: "Text filled with an animated, looping colour gradient.",
    category: "text",
    theme: { "--animate-gradient-x": "gradient-x 6s linear infinite" },
    css: {
      "@keyframes gradient-x": {
        "0%": { "background-position": "0% 50%" },
        "100%": { "background-position": "150% 50%" },
      },
    },
    props: [
      { name: "colors", type: "string[]", default: "green → rose", description: "Gradient colours." },
      { name: "duration", type: "number", default: "6", description: "Seconds per loop. 0 disables the animation." },
      { name: "as", type: "ElementType", default: '"span"', description: "Element to render." },
    ],
  },
  {
    name: "typing-text",
    title: "Typing Text",
    description: "A typewriter that types, pauses and deletes a list of phrases.",
    category: "text",
    theme: { "--animate-caret": "caret 1s steps(2, start) infinite" },
    css: { "@keyframes caret": { to: { visibility: "hidden" } } },
    props: [
      { name: "text", type: "string | string[]", description: "Phrase or phrases to type." },
      { name: "speed", type: "number", default: "60", description: "Milliseconds per typed character." },
      { name: "deleteSpeed", type: "number", default: "30", description: "Milliseconds per deleted character." },
      { name: "pause", type: "number", default: "1400", description: "Pause after a phrase, in ms." },
      { name: "loop", type: "boolean", default: "true", description: "Loop through the phrases." },
      { name: "showCursor", type: "boolean", default: "true", description: "Render a blinking caret." },
    ],
  },

  // ───────────────────────────── Buttons ─────────────────────────────
  {
    name: "shimmer-button",
    title: "Shimmer Button",
    description: "A dark pill button with a light that orbits its border.",
    category: "buttons",
    theme: { "--animate-spin-slow": "spin 3s linear infinite" },
    props: [
      { name: "shimmerColor", type: "string", default: '"#ffffff"', description: "Colour of the travelling light." },
      { name: "background", type: "string", default: '"rgb(9 9 11)"', description: "Button background." },
      { name: "duration", type: "number", default: "3", description: "Seconds per lap." },
      { name: "radius", type: "string", default: '"9999px"', description: "Corner radius." },
    ],
  },
  {
    name: "magnetic-button",
    title: "Magnetic Button",
    description: "A button that is pulled towards the cursor with a springy feel.",
    category: "buttons",
    dependencies: ["motion"],
    props: [{ name: "strength", type: "number", default: "0.35", description: "How far the button follows the cursor, 0–1." }],
  },

  // ───────────────────────────── Cards ─────────────────────────────
  {
    name: "tilt-card",
    title: "3D Tilt Card",
    description: "A card that tilts in 3D towards the cursor, with an optional glare.",
    category: "cards",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "maxTilt", type: "number", default: "12", description: "Maximum tilt in degrees." },
      { name: "glare", type: "boolean", default: "true", description: "Show a moving glare highlight." },
    ],
  },
  {
    name: "spotlight-card",
    title: "Spotlight Card",
    description: "A card lit from within by a soft light that follows the cursor — the border lights up too.",
    category: "cards",
    props: [
      { name: "spotlightColor", type: "string", default: '"rgb(34 197 94 / 0.18)"', description: "Colour of the light." },
      { name: "size", type: "number", default: "320", description: "Radius of the light in px." },
    ],
  },
  {
    name: "border-beam",
    title: "Border Beam",
    description: "A beam of light that travels around the border of any container.",
    category: "cards",
    theme: { "--animate-spin-slow": "spin 3s linear infinite" },
    props: [
      { name: "duration", type: "number", default: "6", description: "Seconds per lap." },
      { name: "delay", type: "number", default: "0", description: "Start offset in seconds." },
      { name: "borderWidth", type: "number", default: "1.5", description: "Beam thickness in px." },
      { name: "colorFrom", type: "string", default: '"#22c55e"', description: "Tail colour." },
      { name: "colorTo", type: "string", default: '"#06b6d4"', description: "Head colour." },
      { name: "reverse", type: "boolean", default: "false", description: "Travel anti-clockwise." },
    ],
  },
  {
    name: "bento-grid",
    title: "Bento Grid",
    description: "A responsive bento layout for showcasing product features.",
    category: "cards",
    previewHeight: "auto",
    props: [
      { name: "name", type: "string", description: "BentoCard title." },
      { name: "description", type: "string", description: "BentoCard body text." },
      { name: "background", type: "ReactNode", description: "Visual shown at the top of the card." },
      { name: "icon", type: "ComponentType", description: "Icon component." },
      { name: "href", type: "string", description: "Link revealed on hover." },
      { name: "cta", type: "string", default: '"Learn more"', description: "Link text." },
    ],
  },

  // ───────────────────────────── Layout ─────────────────────────────
  {
    name: "marquee",
    title: "Marquee",
    description: "An infinite scrolling row (or column) for logos, testimonials and tweets.",
    category: "layout",
    theme: {
      "--animate-marquee-x": "marquee-x var(--duration) linear infinite",
      "--animate-marquee-y": "marquee-y var(--duration) linear infinite",
    },
    css: {
      "@keyframes marquee-x": {
        from: { transform: "translateX(0)" },
        to: { transform: "translateX(calc(-100% - var(--gap)))" },
      },
      "@keyframes marquee-y": {
        from: { transform: "translateY(0)" },
        to: { transform: "translateY(calc(-100% - var(--gap)))" },
      },
    },
    props: [
      { name: "vertical", type: "boolean", default: "false", description: "Scroll vertically." },
      { name: "reverse", type: "boolean", default: "false", description: "Scroll in the opposite direction." },
      { name: "pauseOnHover", type: "boolean", default: "true", description: "Pause while hovered." },
      { name: "duration", type: "number", default: "40", description: "Seconds per loop." },
      { name: "gap", type: "string", default: '"1rem"', description: "Gap between items." },
      { name: "repeat", type: "number", default: "4", description: "Copies of the children." },
      { name: "fade", type: "boolean", default: "true", description: "Fade the edges." },
    ],
  },
  {
    name: "dock",
    title: "Dock",
    description: "A macOS-style dock where icons magnify as the cursor passes over them.",
    category: "layout",
    dependencies: ["motion"],
    props: [
      { name: "size", type: "number", default: "40", description: "Resting icon size in px." },
      { name: "magnification", type: "number", default: "64", description: "Icon size under the cursor." },
      { name: "distance", type: "number", default: "140", description: "Range of the magnification in px." },
    ],
  },
  {
    name: "animated-tabs",
    title: "Animated Tabs",
    description: "Accessible tabs with a pill that glides to the selected tab.",
    category: "layout",
    dependencies: ["motion"],
    props: [
      { name: "tabs", type: "{ id, label, content? }[]", description: "Tabs to render." },
      { name: "defaultValue", type: "string", description: "Initially selected tab (uncontrolled)." },
      { name: "value", type: "string", description: "Selected tab (controlled)." },
      { name: "onValueChange", type: "(id: string) => void", description: "Called when the selection changes." },
      { name: "label", type: "string", default: '"Tabs"', description: "Accessible name of the tab list." },
    ],
  },

  // ───────────────────────────── Effects ─────────────────────────────
  {
    name: "orbiting-circles",
    title: "Orbiting Circles",
    description: "Icons orbiting around a centre point — ideal for integrations sections.",
    category: "effects",
    theme: { "--animate-orbit": "orbit 20s linear infinite" },
    css: {
      "@keyframes orbit": {
        "0%": { transform: "rotate(var(--start)) translateY(var(--radius)) rotate(calc(var(--start) * -1))" },
        "100%": {
          transform:
            "rotate(calc(var(--start) + 360deg)) translateY(var(--radius)) rotate(calc((var(--start) + 360deg) * -1))",
        },
      },
    },
    props: [
      { name: "radius", type: "number", default: "120", description: "Orbit radius in px." },
      { name: "duration", type: "number", default: "20", description: "Seconds per orbit." },
      { name: "reverse", type: "boolean", default: "false", description: "Orbit anti-clockwise." },
      { name: "iconSize", type: "number", default: "36", description: "Size of each item in px." },
      { name: "path", type: "boolean", default: "true", description: "Draw the orbit path." },
    ],
  },
  {
    name: "animated-list",
    title: "Animated List",
    description: "Items pop in one by one, newest on top — like a live notification feed.",
    category: "effects",
    dependencies: ["motion"],
    props: [
      { name: "delay", type: "number", default: "1200", description: "Milliseconds between items." },
      { name: "loop", type: "boolean", default: "true", description: "Start over after the last item." },
    ],
  },
  {
    name: "animated-terminal",
    title: "Animated Terminal",
    description: "A terminal window that types out commands and prints their output.",
    category: "effects",
    isNew: true,
    theme: { "--animate-caret": "caret 1s steps(2, start) infinite" },
    css: { "@keyframes caret": { to: { visibility: "hidden" } } },
    props: [
      { name: "lines", type: "TerminalLine[]", description: "Commands and output lines to play." },
      { name: "title", type: "string", default: '"bash"', description: "Window title." },
      { name: "typeSpeed", type: "number", default: "40", description: "Milliseconds per typed character." },
      { name: "lineDelay", type: "number", default: "450", description: "Pause between lines in ms." },
      { name: "loop", type: "boolean", default: "false", description: "Replay after the last line." },
    ],
  },
  // ───────────────────────────── v1.1 additions ─────────────────────────────
  {
    name: "wavy-background",
    title: "Wavy Background",
    description: "Layered, flowing sine waves drawn on a canvas behind your content.",
    category: "backgrounds",
    isNew: true,
    props: [
      { name: "colors", type: "string[]", description: "Wave colours, back to front." },
      { name: "waveWidth", type: "number", default: "48", description: "Stroke width of each wave." },
      { name: "blur", type: "number", default: "10", description: "Blur in px." },
      { name: "speed", type: '"slow" | "fast"', default: '"slow"', description: "Flow speed." },
      { name: "opacity", type: "number", default: "0.5", description: "Wave opacity." },
    ],
  },
  {
    name: "lamp-effect",
    title: "Lamp Effect",
    description: "A glowing light bar that switches on above your headline as it scrolls into view.",
    category: "backgrounds",
    dependencies: ["motion"],
    isNew: true,
    props: [{ name: "color", type: "string", default: '"#34d399"', description: "Colour of the light." }],
  },
  {
    name: "mesh-gradient",
    title: "Mesh Gradient",
    description: "Soft, slowly drifting colour blobs with optional film grain. Pure CSS.",
    category: "backgrounds",
    isNew: true,
    theme: { "--animate-mesh": "mesh 18s ease-in-out infinite" },
    css: {
      "@keyframes mesh": {
        "0%, 100%": { transform: "translate(0, 0) scale(1)" },
        "33%": { transform: "translate(8%, 10%) scale(1.1)" },
        "66%": { transform: "translate(-6%, 4%) scale(0.95)" },
      },
    },
    props: [
      { name: "colors", type: "[string, string, string, string]", description: "Blob colours." },
      { name: "duration", type: "number", default: "18", description: "Seconds per drift cycle." },
      { name: "grain", type: "boolean", default: "true", description: "Overlay a noise texture." },
    ],
  },
  {
    name: "ripple-background",
    title: "Ripple Background",
    description: "Concentric rings pulsing out from the centre, perfect behind a logo or CTA.",
    category: "backgrounds",
    theme: { "--animate-ripple-ring": "ripple-ring 3.4s ease infinite" },
    css: {
      "@keyframes ripple-ring": {
        "0%, 100%": { transform: "scale(1)" },
        "50%": { transform: "scale(0.92)" },
      },
    },
    props: [
      { name: "baseSize", type: "number", default: "180", description: "Innermost ring size in px." },
      { name: "rings", type: "number", default: "8", description: "Number of rings." },
    ],
  },
  {
    name: "text-scramble",
    title: "Text Scramble",
    description: "A hacker-style decode effect that resolves random glyphs into your text.",
    category: "text",
    isNew: true,
    props: [
      { name: "text", type: "string", description: "Final text." },
      { name: "duration", type: "number", default: "900", description: "Decode duration in ms." },
      { name: "characters", type: "string", description: "Glyphs used while scrambling." },
      { name: "scrambleOnHover", type: "boolean", default: "true", description: "Replay on hover." },
    ],
  },
  {
    name: "sparkles-text",
    title: "Sparkles Text",
    description: "Twinkling stars that dance around a word you want to celebrate.",
    category: "text",
    theme: { "--animate-sparkle": "sparkle 1.6s ease-in-out infinite" },
    css: {
      "@keyframes sparkle": {
        "0%, 100%": { opacity: "0", transform: "scale(0) rotate(0deg)" },
        "50%": { opacity: "1", transform: "scale(1) rotate(90deg)" },
      },
    },
    props: [
      { name: "count", type: "number", default: "8", description: "Sparkles visible at once." },
      { name: "colors", type: "[string, string]", description: "Two sparkle colours." },
    ],
  },
  {
    name: "scroll-text-reveal",
    title: "Scroll Text Reveal",
    description: "Words light up one by one as the paragraph scrolls through the viewport.",
    category: "text",
    dependencies: ["motion"],
    props: [{ name: "text", type: "string", description: "Paragraph to reveal." }],
  },
  {
    name: "rainbow-button",
    title: "Rainbow Button",
    description: "A bold button with an animated rainbow border and a soft glow underneath.",
    category: "buttons",
    isNew: true,
    theme: { "--animate-rainbow": "rainbow 3s linear infinite" },
    css: {
      "@keyframes rainbow": {
        "0%": { "background-position": "0%" },
        "100%": { "background-position": "200%" },
      },
    },
    props: [{ name: "href", type: "string", description: "Render as a link." }],
  },
  {
    name: "ripple-button",
    title: "Ripple Button",
    description: "A tactile button that ripples out from wherever you click.",
    category: "buttons",
    theme: { "--animate-ripple": "ripple 600ms ease-out forwards" },
    css: {
      "@keyframes ripple": {
        from: { transform: "scale(0)", opacity: "1" },
        to: { transform: "scale(1)", opacity: "0" },
      },
    },
    props: [
      { name: "rippleColor", type: "string", description: "Ripple colour." },
      { name: "duration", type: "number", default: "600", description: "Ripple duration in ms." },
    ],
  },
  {
    name: "confetti-button",
    title: "Confetti Button",
    description: "Celebrate a success with a burst of confetti. Canvas-based, zero dependencies.",
    category: "buttons",
    isNew: true,
    props: [
      { name: "particleCount", type: "number", default: "80", description: "Pieces per burst." },
      { name: "colors", type: "string[]", description: "Confetti colours." },
    ],
  },
  {
    name: "flip-card",
    title: "Flip Card",
    description: "A 3D card that flips on hover, click or Enter to reveal its back side.",
    category: "cards",
    props: [
      { name: "front", type: "ReactNode", description: "Front face." },
      { name: "back", type: "ReactNode", description: "Back face." },
      { name: "flipOnHover", type: "boolean", default: "true", description: "Also flip on hover." },
      { name: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Flip axis." },
    ],
  },
  {
    name: "card-stack",
    title: "Card Stack",
    description: "A deck of cards that shuffles the front card to the back — great for updates and quotes.",
    category: "cards",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "items", type: "{ id, content }[]", description: "Cards in the deck." },
      { name: "interval", type: "number", default: "3500", description: "Autoplay interval in ms. 0 disables it." },
      { name: "offset", type: "number", default: "12", description: "Vertical offset per card." },
      { name: "scaleFactor", type: "number", default: "0.06", description: "Scale step per card." },
    ],
  },
  {
    name: "focus-cards",
    title: "Focus Cards",
    description: "Hover one card and the rest blur and dim, putting it in the spotlight.",
    category: "cards",
    props: [{ name: "cards", type: "{ title, src?, background?, href? }[]", description: "Cards to show." }],
  },
  {
    name: "compare-slider",
    title: "Compare Slider",
    description: "Drag or use arrow keys to compare two layers — before/after, light/dark, old/new.",
    category: "effects",
    isNew: true,
    props: [
      { name: "before", type: "ReactNode", description: "Left layer." },
      { name: "after", type: "ReactNode", description: "Right layer." },
      { name: "defaultValue", type: "number", default: "50", description: "Initial position, 0–100." },
      { name: "label", type: "string", default: '"Comparison position"', description: "Accessible name of the handle." },
    ],
  },
  {
    name: "animated-beam",
    title: "Animated Beam",
    description: "Light pulses travelling along curved paths between elements — show how things connect.",
    category: "effects",
    isNew: true,
    previewHeight: "24rem",
    props: [
      { name: "containerRef", type: "RefObject", description: "Positioned parent." },
      { name: "fromRef", type: "RefObject", description: "Start element." },
      { name: "toRef", type: "RefObject", description: "End element." },
      { name: "curvature", type: "number", default: "0", description: "Bend in px." },
      { name: "duration", type: "number", default: "3", description: "Seconds per pulse." },
      { name: "delay", type: "number", default: "0", description: "Start delay." },
      { name: "reverse", type: "boolean", default: "false", description: "Travel backwards." },
    ],
  },
  {
    name: "glow-input",
    title: "Glow Input",
    description: "An input whose border lights up around the cursor and glows on focus.",
    category: "effects",
    props: [{ name: "glowColor", type: "string", default: '"#34d399"', description: "Glow colour." }],
  },
  {
    name: "floating-navbar",
    title: "Floating Navbar",
    description: "A pill navbar that hides on scroll down and slides back in when scrolling up.",
    category: "layout",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ name, href, icon? }[]", description: "Links." },
      { name: "action", type: "ReactNode", description: "Right-hand element, e.g. a CTA." },
      { name: "alwaysVisible", type: "boolean", default: "false", description: "Never hide." },
    ],
  },
  {
    name: "scroll-timeline",
    title: "Scroll Timeline",
    description: "A vertical timeline whose gradient line fills in as you scroll.",
    category: "layout",
    dependencies: ["motion"],
    previewHeight: "auto",
    props: [{ name: "entries", type: "{ title, label?, content }[]", description: "Timeline entries." }],
  },
  // ───────────────────────────── v1.2 additions ─────────────────────────────
  {
    name: "flickering-grid",
    title: "Flickering Grid",
    description: "A canvas grid of tiny squares that randomly flicker — a subtle, techy texture.",
    category: "backgrounds",
    isNew: true,
    props: [
      { name: "squareSize", type: "number", default: "4", description: "Square size in px." },
      { name: "gap", type: "number", default: "6", description: "Gap between squares." },
      { name: "flickerChance", type: "number", default: "0.3", description: "Change probability per second." },
      { name: "color", type: "string", default: '"currentColor"', description: "Square colour." },
      { name: "maxOpacity", type: "number", default: "0.3", description: "Maximum opacity." },
    ],
  },
  {
    name: "starfield",
    title: "Starfield",
    description: "Stars flying towards the viewer — a warp-speed hero background on canvas.",
    category: "backgrounds",
    isNew: true,
    props: [
      { name: "count", type: "number", default: "400", description: "Number of stars." },
      { name: "speed", type: "number", default: "1", description: "Speed multiplier." },
      { name: "color", type: "string", default: '"#ffffff"', description: "Star colour." },
    ],
  },
  {
    name: "beams-background",
    title: "Beams Background",
    description: "Thin beams of light falling down vertical grid lines. Pure CSS.",
    category: "backgrounds",
    theme: { "--animate-beam-drop": "beam-drop 5s linear infinite" },
    css: {
      "@keyframes beam-drop": {
        from: { transform: "translateY(-100%)", opacity: "0" },
        "10%": { opacity: "1" },
        to: { transform: "translateY(400%)", opacity: "0" },
      },
    },
    props: [
      { name: "beams", type: "number", default: "10", description: "Number of beams." },
      { name: "color", type: "string", default: '"#34d399"', description: "Beam colour." },
    ],
  },
  {
    name: "letter-pull-up",
    title: "Letter Pull Up",
    description: "Letters spring up into place one after another when scrolled into view.",
    category: "text",
    dependencies: ["motion"],
    props: [
      { name: "text", type: "string", description: "Text to animate." },
      { name: "stagger", type: "number", default: "0.035", description: "Seconds between letters." },
      { name: "delay", type: "number", default: "0", description: "Start delay." },
    ],
  },
  {
    name: "text-highlight",
    title: "Text Highlight",
    description: "A marker stroke that sweeps across a phrase when it scrolls into view.",
    category: "text",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "variant", type: '"highlight" | "underline"', default: '"highlight"', description: "Marker style." },
      { name: "color", type: "string", description: "Marker colour." },
      { name: "delay", type: "number", default: "0.2", description: "Start delay." },
    ],
  },
  {
    name: "morphing-text",
    title: "Morphing Text",
    description: "Words melt into each other with a blur cross-fade.",
    category: "text",
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words to cycle." },
      { name: "interval", type: "number", default: "2200", description: "Milliseconds per word." },
    ],
  },
  {
    name: "shiny-button",
    title: "Shiny Button",
    description: "A clean button with a glint of light that sweeps across it.",
    category: "buttons",
    theme: { "--animate-shiny": "shiny 2.8s ease-in-out infinite" },
    css: {
      "@keyframes shiny": {
        "0%": { transform: "translateX(0) skewX(-12deg)" },
        "60%, 100%": { transform: "translateX(450%) skewX(-12deg)" },
      },
    },
    props: [{ name: "href", type: "string", description: "Render as a link." }],
  },
  {
    name: "pulsating-button",
    title: "Pulsating Button",
    description: "A button that gently pulses to draw attention to a single primary action.",
    category: "buttons",
    theme: { "--animate-pulse-ring": "pulse-ring 1.8s ease-out infinite" },
    css: {
      "@keyframes pulse-ring": {
        "0%": { "box-shadow": "0 0 0 0 var(--pulse)" },
        "100%": { "box-shadow": "0 0 0 14px transparent" },
      },
    },
    props: [{ name: "pulseColor", type: "string", default: '"#34d399"', description: "Pulse colour." }],
  },
  {
    name: "expandable-cards",
    title: "Expandable Cards",
    description: "A row of panels — the active one expands to reveal its story.",
    category: "cards",
    isNew: true,
    props: [
      { name: "cards", type: "{ title, description?, background, icon? }[]", description: "Panels." },
      { name: "defaultIndex", type: "number", default: "0", description: "Initially open panel." },
    ],
  },
  {
    name: "gradient-border-card",
    title: "Gradient Border Card",
    description: "A card with a conic-gradient border that slowly rotates around it.",
    category: "cards",
    theme: { "--animate-spin-border": "spin-border 6s linear infinite" },
    css: { "@keyframes spin-border": { to: { rotate: "360deg" } } },
    props: [
      { name: "colors", type: "string[]", description: "Gradient colours." },
      { name: "duration", type: "number", default: "6", description: "Seconds per rotation." },
      { name: "borderWidth", type: "number", default: "1.5", description: "Border width in px." },
    ],
  },
  {
    name: "scroll-progress",
    title: "Scroll Progress",
    description: "A thin gradient bar at the top of the page that fills as the reader scrolls.",
    category: "effects",
    dependencies: ["motion"],
    props: [{ name: "className", type: "string", description: "Override colour, height or position." }],
  },
  {
    name: "circular-progress",
    title: "Circular Progress",
    description: "A gradient ring that animates to its value when scrolled into view.",
    category: "effects",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "value", type: "number", description: "Current value." },
      { name: "max", type: "number", default: "100", description: "Maximum value." },
      { name: "size", type: "number", default: "140", description: "Diameter in px." },
      { name: "strokeWidth", type: "number", default: "10", description: "Ring thickness." },
      { name: "label", type: "string", default: '"Progress"', description: "Accessible label." },
      { name: "colors", type: "[string, string]", description: "Gradient colours." },
    ],
  },
  {
    name: "animated-accordion",
    title: "Animated Accordion",
    description: "An accessible accordion with smooth height animation and a rotating plus icon.",
    category: "layout",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ title, content }[]", description: "Panels." },
      { name: "multiple", type: "boolean", default: "false", description: "Allow several open panels." },
      { name: "defaultOpen", type: "number[]", default: "[0]", description: "Initially open panels." },
    ],
  },
  {
    name: "sticky-scroll-reveal",
    title: "Sticky Scroll Reveal",
    description: "Text scrolls on one side while a sticky panel swaps visuals to match.",
    category: "layout",
    dependencies: ["motion"],
    isNew: true,
    previewHeight: "auto",
    props: [{ name: "items", type: "{ title, description, visual }[]", description: "Sections." }],
  },
];

export function getEntry(name: string) {
  return registry.find((r) => r.name === name);
}

// ───────────────────────────── Blocks ─────────────────────────────
// Full page sections. Source lives in `registry/blocks/<name>.tsx` (default export).

export interface BlockEntry {
  name: string;
  title: string;
  description: string;
  kind:
    | "Navigation" | "Hero" | "Features" | "Pricing" | "Social proof" | "FAQ" | "CTA" | "Footer" | "Contact"
    | "Process" | "Stats" | "Team" | "Blog" | "Newsletter" | "Auth" | "Error";
  dependencies?: string[];
  /** Height of the preview iframe. */
  height: number;
  isNew?: boolean;
}

export const blocks: BlockEntry[] = [
  { name: "navbar-header", title: "Navbar", kind: "Navigation", height: 420, isNew: true, description: "Responsive header with dropdown menus on desktop and a slide-down menu on mobile." },
  { name: "hero-studio", title: "Studio Hero", kind: "Hero", height: 720, isNew: true, description: "Agency hero with trust points and a browser mock — the layout we use for client sites at Brave Syntax." },
  { name: "hero-saas", title: "SaaS Hero", kind: "Hero", height: 860, description: "Centered product hero with email capture and an app window." },
  { name: "features-bento", title: "Features Bento", kind: "Features", height: 640, description: "Six-tile feature grid with hover gradients." },
  { name: "waitlist-hero", title: "Waitlist Hero", kind: "Hero", height: 600, isNew: true, description: "Launch waitlist with an inline success state and dotted glow background." },
  { name: "feature-tabs", title: "Feature Tabs", kind: "Features", height: 640, isNew: true, description: "Vertical tabs with a big visual panel that changes with the selection." },
  { name: "process-steps", title: "Process Steps", kind: "Process", height: 520, isNew: true, description: "Four clear steps from discovery to launch, connected by a line." },
  { name: "stats-section", title: "Stats Band", kind: "Stats", height: 340, description: "Four big numbers in a bordered band." },
  { name: "pricing-toggle", title: "Pricing with Toggle", kind: "Pricing", height: 820, description: "Three tiers with a monthly / yearly switch and a highlighted plan." },
  { name: "testimonials-grid", title: "Testimonials Wall", kind: "Social proof", height: 760, description: "Masonry testimonial wall (placeholder copy — use real, permitted quotes)." },
  { name: "logo-cloud", title: "Logo Cloud", kind: "Social proof", height: 240, description: "Infinitely scrolling strip of customer logos." },
  { name: "team-grid", title: "Team Grid", kind: "Team", height: 760, isNew: true, description: "Team section with gradient avatars — swap in real photos." },
  { name: "blog-grid", title: "Blog Grid", kind: "Blog", height: 900, isNew: true, description: "Featured article plus a grid of recent posts." },
  { name: "faq-section", title: "FAQ", kind: "FAQ", height: 560, description: "Two-column FAQ on native <details>, works without JavaScript." },
  { name: "cta-section", title: "Gradient CTA", kind: "CTA", height: 480, description: "Bold dark call-to-action panel with glowing blobs." },
  { name: "newsletter-section", title: "Newsletter", kind: "Newsletter", height: 480, isNew: true, description: "Newsletter sign-up panel with a privacy note." },
  { name: "contact-section", title: "Contact", kind: "Contact", height: 720, description: "Contact form with an info column." },
  { name: "sign-in-form", title: "Sign In", kind: "Auth", height: 720, isNew: true, description: "Split-screen sign-in with social buttons and a password visibility toggle." },
  { name: "not-found-section", title: "404 Page", kind: "Error", height: 600, isNew: true, description: "Friendly not-found page with search and helpful links." },
  { name: "footer-section", title: "Footer", kind: "Footer", height: 420, description: "Multi-column footer with newsletter form." },
];

export const getBlock = (name: string) => blocks.find((b) => b.name === name);
