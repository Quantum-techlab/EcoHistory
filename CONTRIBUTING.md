# Contributing to EcoHistory - Chronicle Builders

Thank you for your interest in contributing to Chronicle Builders! This project aims to teach sustainability through historical community building, and we welcome contributions that further this educational mission.

## 🎯 Project Goals

- Create an engaging educational experience about historical sustainability practices
- Teach resource management and environmental responsibility
- Maintain a beautiful hand-drawn aesthetic that feels warm and approachable
- Provide historically accurate information while making learning fun

## 🚀 Getting Started

### Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/EcoHistory.git`
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`
5. Open http://localhost:5000

### Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # UI components (game UI, menus, panels)
│   │   │   ├── game/     # Game-specific components
│   │   │   └── ui/       # Reusable UI components
│   │   ├── lib/          # Game logic and utilities
│   │   │   ├── game/     # Core game mechanics
│   │   │   └── stores/   # Zustand state management
│   │   └── styles/       # CSS (hand-drawn aesthetic)
├── server/               # Express.js backend
├── shared/               # Shared types and schemas
└── docs/                 # Documentation
```

## 💡 How to Contribute

### 1. Types of Contributions

**Educational Content**
- Add new historical periods
- Expand sustainable practices information
- Improve historical accuracy
- Add achievement goals

**Game Features**
- New building types
- Enhanced resource mechanics
- Tutorial improvements
- UI/UX enhancements

**Technical Improvements**
- Performance optimizations
- Bug fixes
- Code quality improvements
- Testing

### 2. Historical Content Guidelines

When adding historical content:
- **Accuracy First**: Verify information with reputable sources
- **Educational Value**: Focus on teaching sustainability lessons
- **Age Appropriate**: Content suitable for ages 10+
- **Balanced Perspective**: Include diverse cultures and practices

### 3. Code Style Guidelines

**TypeScript/React**
- Use TypeScript for all new code
- Follow existing naming conventions
- Components should be functional with hooks
- Use Zustand for state management

**Styling**
- Maintain hand-drawn aesthetic
- Use CSS custom properties for colors
- Keep the earth-tone color palette
- Add subtle animations for charm

**Game Logic**
- Keep resource calculations balanced
- Ensure buildings have meaningful trade-offs
- Maintain historical period restrictions
- Focus on educational value

### 4. Hand-Drawn Aesthetic Guidelines

Our visual style should feel:
- **Warm and Organic**: Slightly rotated elements, natural curves
- **Educational**: Like an illustrated history book
- **Approachable**: Friendly colors and Comic Sans font
- **Sustainable**: Earth tones reflecting environmental themes

## 🎨 Design Principles

### Color Palette
```css
--earth-brown: #8B4513;     /* Primary text and borders */
--warm-brown: #A0522D;      /* Secondary text */
--forest-green: #228B22;    /* Success and nature */
--grass-green: #90EE90;     /* Backgrounds */
--stone-gray: #696969;      /* Neutral elements */
--warm-beige: #F5F5DC;      /* Card backgrounds */
--sunset-orange: #FF8C00;   /* Accents */
--sky-blue: #87CEEB;        /* Sky elements */
--paper-white: #FFFEF7;     /* Main backgrounds */
```

### Typography
- Primary font: Comic Sans MS (hand-drawn feel)
- Fallbacks: Brush Script MT, cursive, sans-serif
- Use font weights and sizes to create hierarchy

## 🧪 Testing

### Manual Testing Checklist
- [ ] Game loads without errors
- [ ] Tutorial flows correctly
- [ ] Building placement works
- [ ] Resource calculations are accurate
- [ ] Hand-drawn aesthetic is maintained
- [ ] Responsive design works on mobile

### Automated Testing
- Run `npm test` before submitting
- Add tests for new game mechanics
- Ensure TypeScript compilation passes

## 📝 Submission Guidelines

### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Follow coding standards
   - Add appropriate tests
   - Update documentation

3. **Commit Messages**
   ```
   feat: add Stone Age agricultural buildings
   fix: resolve resource calculation bug
   docs: update historical period information
   style: improve hand-drawn button animations
   ```

4. **Pull Request**
   - Clear title and description
   - Reference any related issues
   - Include screenshots for UI changes
   - Explain educational value of additions

### Review Criteria

Your PR will be reviewed for:
- **Educational Value**: Does it enhance learning?
- **Historical Accuracy**: Is information verified?
- **Code Quality**: Follows project standards?
- **Visual Consistency**: Maintains hand-drawn aesthetic?
- **Performance**: No negative impact on game performance?

## 🏆 Recognition

Contributors will be recognized in:
- README credits section
- In-game credits screen
- Special contributor achievements

## 🤝 Community Guidelines

- Be respectful and constructive in discussions
- Focus on educational value and sustainability themes
- Help newcomers learn about both coding and history
- Share knowledge about sustainable practices

## 📚 Resources

### Historical Research
- Encyclopedia Britannica
- Smithsonian Institution
- National Geographic Education
- Local museums and cultural institutions

### Sustainability Education
- EPA Environmental Education
- UN Sustainable Development Goals
- National Science Foundation
- Environmental organizations

### Game Development
- React Documentation
- Canvas API Reference
- Game Design Patterns
- Accessibility Guidelines

## 🐛 Reporting Issues

When reporting bugs:
1. Check existing issues first
2. Provide clear reproduction steps
3. Include browser/device information
4. Attach screenshots if relevant
5. Describe expected vs actual behavior

## 💬 Getting Help

- Create an issue with the "question" label
- Join our community discussions
- Check existing documentation
- Review similar historical games for inspiration

## 📄 License

By contributing, you agree that your contributions will be licensed under the same MIT License as the project.

---

Thank you for helping make history education more engaging and sustainable! 🌱📚