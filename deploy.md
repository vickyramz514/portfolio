# Deployment Instructions

## Option 1: Netlify Drag & Drop (Recommended)

1. **Build your project** (already done):
   ```bash
   npm run build
   ```

2. **Go to Netlify**:
   - Visit: https://app.netlify.com/
   - Sign up/Login with GitHub

3. **Deploy**:
   - Drag and drop the `build` folder from your project to the Netlify dashboard
   - Your site will be deployed instantly!

4. **Custom Domain** (Optional):
   - Go to Site Settings > Domain Management
   - Add your custom domain

## Option 2: GitHub Integration

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to Netlify > New site from Git
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `build`

## Option 3: Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

## Option 4: GitHub Pages

1. **Add homepage to package.json**:
   ```json
   "homepage": "https://yourusername.github.io/portfolio"
   ```

2. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add scripts to package.json**:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## Your Portfolio URL

Once deployed, your portfolio will be available at:
- Netlify: `https://your-site-name.netlify.app`
- Vercel: `https://your-project.vercel.app`
- GitHub Pages: `https://yourusername.github.io/portfolio`

## Customization After Deployment

Remember to update:
- Social media links with your actual profiles
- Contact information
- Project links
- Profile image

