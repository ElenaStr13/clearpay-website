# ClearPay — Smart Financial Solutions

ClearPay is a responsive multi-page website for a fictional
financial technology (FinTech) platform.

The project was developed as part of my Frontend Developer
Internship at Appverse Technologies.

The main goal of this project is to demonstrate modern frontend
development techniques, responsive design, modular JavaScript,
accessibility, and interactive user interfaces.

## Live Demo

https://elenastr13.github.io/clearpay-website/git

## Website Pages

- **Home** — platform introduction, financial dashboard
  illustration, benefits, and call-to-action sections.
- **Features** — financial tools with interactive category
  filtering.
- **Pricing** — subscription plans, monthly and yearly billing
  options, and an interactive pricing calculator.
- **Contact** — contact information and a form with custom
  client-side validation.

## Key Features

### Responsive Design

- Mobile-friendly layout
- CSS Flexbox and Grid
- Responsive typography and spacing
- Mobile navigation menu

### Interactive Functionality

- Dynamic feature filtering
- Monthly and yearly billing toggle
- Interactive subscription cost calculator
- Subscription plan selection
- Contact form validation
- Custom validation messages
- Demo form submission with success feedback

### Light and Dark Themes

- Theme switching
- CSS custom properties
- Theme preference stored in localStorage
- Consistent styling across all pages

### Animations

- CSS keyframe animations
- Smooth CSS transitions
- Card hover effects
- Hero entrance animations
- Scroll reveal animations using IntersectionObserver
- Reduced motion support

### Accessibility

- Semantic HTML5 elements
- Accessible form labels
- ARIA attributes
- Keyboard navigation
- Visible focus states
- Accessible validation messages
- Reduced motion preferences

### Code Architecture

- Reusable header and footer components
- Dynamic component loading
- Modular JavaScript using ES modules
- CSS design tokens
- Organized stylesheets
- Separation of structure, styling, and functionality

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- CSS Flexbox
- CSS Grid
- CSS Custom Properties
- IntersectionObserver API
- LocalStorage API
- Fetch API
- Git
- GitHub

## Project Structure

```text
clearpay-website/
├── assets/
├── components/
│   ├── header.html
│   └── footer.html
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── forms.css
│   ├── pages.css
│   └── animations.css
├── js/
│   ├── animations.js
│   ├── calculator.js
│   ├── components.js
│   ├── contact.js
│   ├── features.js
│   ├── main.js
│   ├── navigation.js
│   └── theme.js
├── index.html
├── features.html
├── pricing.html
├── contact.html
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser
- Node.js and npm (for running a local HTTP server)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ElenaStr13/clearpay-website.git
   ```

2. Open the project directory:

   ```bash
   cd clearpay-website
   ```

3. Start a local HTTP server:

   ```bash
   npx http-server -p 8080
   ```

4. Open the following address in your browser:

   ```text
   http://localhost:8080
   ```

A local HTTP server is required because the project uses
JavaScript modules and dynamically loads reusable HTML components.

## Learning Outcomes

During this project, I improved my skills in:

- Building responsive multi-page websites
- Creating reusable UI components
- Organizing CSS with design tokens
- Writing modular JavaScript
- Implementing interactive UI functionality
- Creating accessible forms
- Working with browser APIs
- Implementing CSS and JavaScript animations
- Managing project files with Git

## Disclaimer

ClearPay is a fictional educational project created for
frontend development practice.

All financial information, pricing plans, dashboard data,
and contact details are for demonstration purposes only.

The contact form performs client-side validation and does not
send real messages. No real financial transactions are processed.

## Author

**Olena Stratelyuk**

Frontend Developer Intern — Appverse Technologies

GitHub: [ElenaStr13](https://github.com/ElenaStr13)

## Project Status

Frontend implementation completed.
Final testing and deployment in progress.