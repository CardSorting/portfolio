# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio/link aggregation site for "bozoeggs" - a simple, static website designed as a linktree-style page with social media and platform links.

## Architecture

**Static Site Structure:**
- `index.html` - Main page with profile section and social links
- `style.css` - Complete styling with dark theme, animations, and responsive design
- `script.js` - Interactive features including animations, ripple effects, and accessibility enhancements

**Key Features:**
- Responsive design optimized for mobile devices
- Intersection Observer API for scroll animations
- Click ripple effects with dynamic CSS injection
- Accessibility features (keyboard navigation, focus states)
- Performance optimizations for low-end devices
- Parallax scrolling effect on avatar
- Username copy functionality (double-click username)

## Deployment

**GitHub Pages Deployment:**
- Automated via GitHub Actions workflow at `.github/workflows/deploy.yml`
- Triggers on pushes to main branch
- Simple static file deployment (no build process required)

## Development Commands

This is a static HTML/CSS/JS website with no build tools or package managers. Development is straightforward:

**Local Development:**
- Serve files with any local server (e.g., `python -m http.server`, `npx serve`, or open `index.html` directly)
- No build process, compilation, or dependencies required

**Testing:**
- Manual testing in browsers
- Check responsiveness across different screen sizes
- Verify animations and interactive features work correctly

## Code Patterns

**CSS Architecture:**
- Modern CSS with CSS Grid and Flexbox
- CSS custom properties could be added for theme consistency
- Platform-specific styling via classes (`.twitter`, `.github`, `.huggingface`, `.discord`)
- Responsive breakpoints at 480px and 360px

**JavaScript Patterns:**
- DOM manipulation with vanilla JavaScript
- Event delegation for link interactions
- Intersection Observer for performance-optimized animations
- Feature detection for browser capabilities (vibration, clipboard API)
- Dynamic CSS injection for runtime styles

**HTML Structure:**
- Semantic HTML with proper accessibility attributes
- External font loading from Google Fonts (Inter)
- SVG icons embedded inline for performance

## Styling Guidelines

- Maintains consistent dark theme with gradient backgrounds
- Uses Inter font family for clean, modern typography
- Platform colors for social media links (Twitter blue, GitHub white, etc.)
- Backdrop blur effects for glassmorphism aesthetic
- Subtle animations and micro-interactions throughout