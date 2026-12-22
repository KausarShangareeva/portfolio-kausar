# 🏡 Kausar Portfolio

**Kausar Portfolio** is a modern, interactive portfolio website built during Technigo’s JavaScript Bootcamp (August 2025). The project showcases my skills, projects, hackathons, and tech stack, demonstrating responsive design, dynamic content, and interactive UI components.

The live project is available on [Netlify](https://kausarshangareeva-portfolio.netlify.app/).

---

## 🔗 Demo

Check it out here: [Kausar Portfolio on Netlify](https://kausarshangareeva-portfolio.netlify.app/)

---

## 📸 Screenshot

## ![Portfolio Screenshot](public/Image/portfolio-screen.png)

## 🚀 Features

- 🧭 **Left menu:** Projects, Hackathons, Certificates, About Me and Volunteering; it becomes a top row on tablets and phones
- 🗂️ **Card grid:** every project, hackathon and event is a card with its own page
- 👋 **About Me:** photos, notes with coloured highlights, and skills
- 📬 **Contacts always visible:** email, WhatsApp, GitHub, Behance, StackOverflow and LinkedIn
- 📱 **Responsive layout** for desktop, tablet and mobile
- 🌟 **Data-driven content:** all text and links come from JSON files

---

## 🧰 Tech Stack / What I Built With

- **React.js** for building modular and reusable components
- **Styled-Components** for styling and media queries
- **JavaScript (ES6+)** for logic, mapping, filtering, and dynamic rendering
- **JSON** files to manage structured data: aboutMe, projectsData, hackathonsData, certificatesData, eventsData, goalsData, skillsData
- **Vite** for fast development and bundling
- **SVG Icons & Lucide** for interactive icons and buttons

---

## 🧠 How It Works

- To add a project, hackathon or event, add an object to its file in `src/data/` and put the image in `public/Image/`. The card and its page appear automatically.
- **My Goals** appears in the menu when `goalsData.json` has at least one goal: `{ "title": "...", "text": "..." }`.
- Pages use simple hash links, for example `#/projects/nexus`, so no router library is needed.

---

## 📂 File Structure

```
src/
├── data/          JSON content
├── Layout/        Header, Sidebar, Contacts, menu
├── Pages/         CollectionPage, DetailPage, AboutPage, GoalsPage
├── Components/    CardGrid, PageIntro, TagList
├── assets/        Button, Tag and Icon components with their SVGs
├── styles/        GlobalStyles
├── useRoute.js
├── App.jsx
└── main.jsx
```

---

## 📝 What I Learned

- Structuring a React project with multiple sections and reusable components
- Creating **responsive layouts** with styled-components and media queries
- Dynamically rendering content from JSON using `.map()`
- Implementing **interactive UI elements** like buttons, tags, and cards
- Handling images and icons for different screen sizes
- Managing props and component state effectively
- Combining frontend design and programming skills to build a full portfolio website

---

## 🔜 Next Steps

- Add filtering and search for projects and blog posts
- Implement dark/light mode toggle
- Add a contact form with email submission
- Optimize images for performance and faster loading
- Expand blog section with categories and pagination

---

## 📄 License

This project is free to use for educational purposes.
