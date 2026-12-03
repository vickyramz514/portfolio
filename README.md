# Professional Portfolio Website

A modern, responsive portfolio website built with React, featuring beautiful animations, glass morphism effects, and a fantastic user experience.

## 🚀 Features

- **Modern Design**: Clean, professional design with glass morphism effects
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Beautiful animations using Framer Motion
- **Interactive Navigation**: Smooth scrolling navigation with active section highlighting
- **Contact Form**: Functional contact form for easy communication
- **Project Showcase**: Beautiful project cards with hover effects
- **Skills Visualization**: Interactive skill bars with progress indicators
- **Social Integration**: Social media links and professional networking

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks and functional components
- **Framer Motion**: Smooth animations and transitions
- **React Icons**: Beautiful icon library
- **CSS3**: Modern CSS with gradients, animations, and responsive design
- **HTML5**: Semantic HTML structure

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view your portfolio

## 🎨 Customization

### Personal Information
Update the following in `src/App.js`:

- **Name**: Replace "Your Name" with your actual name
- **Title**: Update the job title in the hero section
- **Description**: Customize the hero description
- **About Me**: Update the about section content
- **Contact Information**: Update email, LinkedIn, GitHub, and Twitter links
- **Profile Image**: Replace the profile image URL with your own

### Projects
Update the `projects` array in `src/App.js` with your own projects:

```javascript
const projects = [
  {
    title: 'Your Project Title',
    description: 'Project description',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: 'your-project-image-url',
    github: 'your-github-repo-url',
    live: 'your-live-demo-url'
  }
];
```

### Skills
Update the `skills` array with your skills and proficiency levels:

```javascript
const skills = [
  { name: 'Your Skill', icon: <FaCode />, level: 90 }
];
```

### Colors and Styling
The color scheme can be customized in `src/index.css` and `src/App.css`. The main colors are:
- Primary: `#667eea` (Blue)
- Secondary: `#764ba2` (Purple)
- Accent: `#ffd700` (Gold)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages
1. Add homepage to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/portfolio"
   ```
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
4. Deploy: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing your portfolio, feel free to reach out!

---

**Happy Coding! 🎉**

