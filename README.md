# Landify - SaaS Landing Page Builder [![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/Devadi321/landify/graphs/commit-activity)

![Landify Demo](https://placehold.co/1200x600/png?text=Landify+Builder+Preview)
> *Note: Replace the image above with a real screenshot of your builder.*

**Landify** is a powerful "No-Code" editor built with **Next.js 14**, **TypeScript**, and **@dnd-kit**. It demonstrates how to build complex, interactive web applications with drag-and-drop capabilities and code generation mechanics.

## 🚀 Features

*   **Drag & Drop Builder**: Seamlessly drag components from the sidebar to the live canvas.
*   **Live Preview**: "What You See Is What You Get" (WYSIWYG) editing experience.
*   **Export to Code**: Instantly generate production-ready React/Tailwind code for the page you built.
*   **Pre-built Blocks**:
    *   **Hero Sections**: High-conversion headers.
    *   **Feature Grids**: Clean layouts to showcase product value.
    *   **Pricing Tables**: Standard SaaS pricing tiers.
    *   **Call to Action**: High-visibility buttons.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Interactions**: [@dnd-kit/core](https://dndkit.com/) (Best-in-class drag & drop for React)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [Shadcn/UI](https://ui.shadcn.com/)

## 🏃‍♂️ Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/landify.git
    cd landify
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the builder**:
    ```bash
    npm run dev
    ```

4.  **Open your browser**:
    Navigate to [http://localhost:3000](http://localhost:3000) to start building.

## 📘 Detailed Usage Guide

### How it Works
Landify operates on a "Schema-to-UI" approach.
1.  **Selection**: When you drag an item from the sidebar, the app identifies the `type` (e.g., `hero`, `pricing`).
2.  **State Upgrade**: Upon dropping, a new unique ID is generated, and the block is added to the `blocks` state array in `page.tsx`.
3.  **Rendering**: The `<Builder />` component iterates through this array. For each item, it calls a `BlockRenderer` which dynamically imports the correct visual component (e.g., `<HeroBlock />`).
4.  **Export**: When you click "Export", the `generateCode()` function traverses the same state array and constructs a string of valid React code, injecting the necessary props and imports.

### Use Cases

#### 1. Rapid Prototyping
Designers and developers can mock up a landing page in seconds to visualize layout without writing code.

#### 2. Learning Tool for React State
Excellent resource for junior developers to understand:
*   Complex State Management (Arrays of Objects).
*   Drag and Drop interactions (`dnd-kit`).
*   Dynamic Component Rendering.

#### 3. Internal Tooling Base
Companies can fork this to build their own "Page Builders" for marketing teams, allowing non-technical staff to update website content safely.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
