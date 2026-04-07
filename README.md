# ADVENTURE - Travel & Tourism Website

A modern, responsive travel and tourism website built with React.js. This project showcases a complete frontend implementation inspired by professional adventure travel websites.

## 🚀 Features

- **Modern Navigation Bar** with smooth scrolling and active section highlighting
- **Hero Section** with stunning background imagery and call-to-action
- **Events Section** displaying upcoming travel events with interactive cards
- **Explore Section** with inspiring travel content and overlay effects
- **Tours Section** showcasing destinations in a grid layout
- **🆕 Travel Packages Section** with comprehensive all-inclusive deals
- **About Section** with company information and statistics
- **Contact Section** with functional form and contact information
- **Responsive Design** that works on all devices
- **Dark Theme** with pink (#ff0066) accent colors
- **Hover Effects** and smooth transitions throughout

### 🆕 Travel Packages Feature

Our new travel packages section offers comprehensive all-inclusive deals with a **professional light-themed interface**:

- **Round-trip flights** with major airlines
- **Hotel accommodations** (4-5 star rated)
- **Daily meals** (breakfast, dinner, or all-inclusive)
- **Airport transfers** and transportation
- **City tours** and guided excursions
- **Travel insurance** for peace of mind
- **Professional guides** and local expertise

#### Available Destinations:
1. **Kerala** - Epic Kerala - Mega Price Drop Sale (4N/5D) - ₹12,999
2. **Goa** - All-Inclusive 4N Holiday (4N/5D) - ₹15,999
3. **Andaman** - Andaman Bliss - Special Offer (5N/6D) - ₹18,999
4. **Kashmir** - Kashmir Paradise - Winter Special (6N/7D) - ₹21,999

#### Professional Features:
- **Advanced Search Bar**: From/To/Date selection with city dropdowns
- **Comprehensive Filters**: Duration, flights, budget, hotels, cities, themes
- **Category Tabs**: All Packages (231), Andaman (28), Kerala (17), Goa (38), Kashmir (40)
- **Package Cards**: Professional layout with pricing, inclusions, and "More Options" badges
- **Sponsored Ads**: Promotional banner sections
- **Customer Support**: Live Chat and Get a Callback options
- **Light Theme**: Clean, professional interface matching industry standards

Each package includes:
- Detailed flight information (airline, class, stops)
- Hotel details with ratings and duration
- Complete daily itinerary
- Cost breakdown and savings
- Direct booking functionality

**Theme Design**: The packages page uses a professional light theme while maintaining the dark theme for other sections of the website.

## 🛠 Tech Stack

- **Frontend**: React.js 18.2.0
- **Styling**: Pure CSS (no frameworks)
- **Build Tool**: Create React App (react-scripts)
- **Icons**: Unicode symbols and emojis
- **Images**: Unsplash placeholder images

## 📁 Project Structure

```
travel-tourism-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Contact.js
│   │   ├── Contact.css
│   │   ├── Events.js
│   │   ├── Events.css
│   │   ├── Explore.js
│   │   ├── Explore.css
│   │   ├── Footer.js
│   │   ├── Footer.css
│   │   ├── Hero.js
│   │   ├── Hero.css
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── Tours.js
│   │   └── Tours.css
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation

1. **Clone or download the project** to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd travel-tourism-website
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm start
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## 🎨 Design Features

### Color Scheme
- **Background**: Black (#000)
- **Primary Accent**: Pink (#ff0066)
- **Text**: White (#fff) with variations (#ccc, #999)

### Interactive Elements
- **Navigation**: Smooth scrolling between sections
- **Buttons**: Hover effects with elevation and color transitions
- **Cards**: Scale and shadow effects on hover
- **Forms**: Focus states with color transitions
- **Images**: Overlay effects and zoom on hover

### Responsive Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: < 480px

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #ff0066;
  --background-color: #000;
  --text-color: #fff;
}
```

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `App.js`
3. Add the section ID to the navigation in `Navbar.js`

### Updating Images
Replace the Unsplash URLs in the components with your own image URLs or local imports.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Educational Purpose

This project is designed as a learning resource for 2nd-year Computer Science Engineering students studying web programming. It demonstrates:

- React functional components
- Component-based architecture
- CSS Grid and Flexbox layouts
- Responsive web design
- Form handling in React
- State management with hooks
- Smooth scrolling and animations
- Modern CSS techniques

## 🚀 Deployment

To build for production:
```bash
npm run build
```

The build files will be created in the `build/` directory, ready for deployment to any static hosting service.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ for educational purposes**
