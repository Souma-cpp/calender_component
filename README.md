# Interactive Wall Calendar

A beautifully crafted, widget-style interactive wall calendar built with React and TailwindCSS/vanilla CSS. This project focuses on delivering a premium, highly aesthetic user experience with realistic animations and an editorial design language.

## 🌟 Key Features & Design Choices

1. **True 3D Page-Flip Animation**: 
   - Instead of standard sliding transitions, we implemented a sophisticated **two-layer render tree**. When navigating months, the "old" month physically peels away (using CSS `rotateY` and `preserve-3d`) to reveal the "new" month underneath, mimicking a real physical calendar.
2. **Reliable & Deterministic Imagery**: 
   - We utilized seed-based URLs from `picsum.photos`. This ensures that every month consistently loads a high-quality, unique landscape image without the unreliability of dynamic API fetching or 404 errors.
3. **Graceful Loading States**: 
   - Implemented month-specific CSS gradient fallbacks. While the high-resolution hero images load, users see a beautiful gradient paired with the orange diagonal accent, ensuring the component never looks broken or empty.
4. **Premium "Widget" Aesthetic**: 
   - Adopted a curated **Black + Orange-400** color palette.
   - Removed unnecessary scrollbars, spiral coils, and legends to keep the interface minimal, perfectly centered, and hyper-focused.
   - Used high-end typography (`DM Serif Display` for headers, `Space Grotesk` for data).
5. **Interactive Date Selection & Notes**: 
   - Smooth date range selection with custom pill UI.
   - Notes are automatically persisted to the browser's `localStorage` per date, complete with subtle "✓ Saved" feedback animations.

## 🚀 How to Run Locally

This project is built using **Vite** + **React**. Follow these steps to get it running on your local machine:

1. **Install Dependencies**:
   Make sure you have Node.js installed. In the project root, run:
   ```bash
   npm install
   ```

2. **Start the Development Server**:
   ```bash
   npm run dev
   ```

3. **View the Application**:
   Open your browser and navigate to the URL provided in your terminal (usually `http://localhost:5173`).

---

*Focusing on aesthetics, performance, and attention to detail.*
