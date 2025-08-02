# Get IT Sooner - Oklahoma MSP Website

A modern, responsive React website for "Get IT Sooner", a Managed Service Provider (MSP) business based in Oklahoma. Built with React 19, Vite, and React Spring for smooth animations.

## 🚀 Features

- **Modern React 19** with Vite for fast development and building
- **React Spring animations** for smooth, engaging user interactions
- **Responsive design** that works perfectly on desktop and mobile
- **Professional MSP content** tailored for Oklahoma businesses
- **Smooth scrolling navigation** with animated sections
- **Contact form** with form validation
- **Service showcase** with animated cards
- **Local Oklahoma branding** and references

## 🛠️ Tech Stack

- **React 19** - Latest React version with modern features
- **Vite** - Fast build tool and development server
- **React Spring** - Physics-based animations library
- **Modern CSS** - Custom styling with CSS Grid and Flexbox
- **Responsive Design** - Mobile-first approach

## 📦 Installation

1. **Clone or download** this project to your local machine

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Navigation header with mobile menu
│   ├── Hero.jsx        # Hero section with animations
│   ├── Services.jsx    # Services showcase with cards
│   ├── About.jsx       # About section with company info
│   ├── Contact.jsx     # Contact form and information
│   └── Footer.jsx      # Footer with links and info
├── App.jsx             # Main app component
├── App.css             # Main stylesheet
├── index.css           # Global styles and resets
└── main.jsx            # App entry point
```

## 🎨 Customization

### Updating Company Information

1. **Company Details**: Edit the content in each component file
2. **Contact Information**: Update phone numbers, email, and address in `Contact.jsx` and `Footer.jsx`
3. **Services**: Modify the services array in `Services.jsx`
4. **Colors**: Update the color scheme in `App.css` (search for `#007bff` to find primary color)

### Adding New Sections

1. Create a new component in the `components/` directory
2. Import and add it to `App.jsx`
3. Add corresponding styles to `App.css`
4. Update navigation links in `Header.jsx` if needed

## 🎭 Animations

The website uses React Spring for animations:

- **Hero section**: Fade-in and slide animations on load
- **Services cards**: Staggered trail animations on scroll
- **About section**: Left/right slide animations
- **Contact form**: Smooth form interactions
- **Header**: Dynamic background and mobile menu animations

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **768px and below**: Tablet and mobile layout
- **480px and below**: Small mobile optimizations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For questions or support regarding this website template, please contact the development team.

---

**Built with ❤️ for Oklahoma businesses**
