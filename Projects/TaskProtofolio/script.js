// Logo
const logo = React.createElement(
    "img",
    {
        src: "https://i.pinimg.com/736x/54/57/9e/54579e42b07cd35d77b7d97494563f25.jpg",
        className: "logo",
        alt: "Logo"
    }
);

// Navbar links
const about = React.createElement(
    "a",
    { href: "#about", className: "navLink" },
    "About Me"
);

const portfolio = React.createElement(
    "a",
    { href: "#portfolio", className: "navLink" },
    "Portfolio"
);

const services = React.createElement(
    "a",
    { href: "#services", className: "navLink" },
    "Services"
);

const blog = React.createElement(
    "a",
    { href: "#blog", className: "navLink" },
    "Blog"
);

// Button
const button = React.createElement(
    "button",
    { className: "book-btn" },
    "Book A Call ↗"
);

// Navbar parent
const navbar = React.createElement(
    "nav",
    { className: "navbar" },
    logo,
    about,
    portfolio,
    services,
    blog,
    button
);
const profileImage = React.createElement(
    "img",
    {
        src: "https://i.pinimg.com/736x/d1/00/c3/d100c3ae2b16f23409f8db07910bbbfc.jpg",
        className: "profile-img",
        alt: "Profile"
    }
);

const heroImage = React.createElement(
    "div",
    { className: "hero-image" },
    profileImage
);

const stat1 = React.createElement(
    "div",
    { className: "stat" },
    React.createElement("h2", null, "+200"),
    React.createElement("p", null, "Project completed")
);

const stat2 = React.createElement(
    "div",
    { className: "stat" },
    React.createElement("h2", null, "+50"),
    React.createElement("p", null, "Startup raised")
);

const stats = React.createElement(
    "div",
    { className: "stats" },
    stat1,
    stat2
);
const heading = React.createElement(
    "h1",
    { className: "hero-title" },
    "Hello"
);

const subtitle = React.createElement(
    "p",
    { className: "subtitle" },
    "— It's Vikash, a Developer"
);

const heroContent = React.createElement(
    "div",
    { className: "hero-content" },
    heading,
    subtitle
);

const scroll = React.createElement(
    "p",
    { className: "scroll-down" },
    "Scroll down ↓"
);
const heroSection = React.createElement(
    "section",
    { className: "hero-section" },
    stats,
    heroContent,
    scroll,
    heroImage
);
const app = React.createElement(
    "div",
    { className: "main-container" },
    navbar,
    heroSection
);
const rootElement = document.querySelector("#Protofolio");

const root = ReactDOM.createRoot(rootElement);
root.render(app);
