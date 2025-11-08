# Mini Portfolio

A clean, responsive portfolio website showcasing projects and featuring a contact form. Built with HTML, CSS, and JavaScript.

## Features

- **Responsive Navigation Bar**: Mobile-friendly navigation with hamburger menu
- **Hero Section**: Eye-catching introduction with gradient background
- **Projects Section**: Display your work with clean project cards
- **Contact Form**: Fully validated contact form with client-side validation
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Project Structure

```
mini-portfolio/
├── index.html      # Main HTML file
├── styles.css      # All styling and responsive design
├── script.js       # JavaScript for form validation and mobile menu
└── README.md       # Project documentation
```

## How to Run Locally

### Option 1: Direct File Opening

1. **Download the project files**
   - Download or clone this repository to your local machine
   - Ensure all files (`index.html`, `styles.css`, `script.js`) are in the same folder

2. **Open the HTML file**
   - Navigate to the project folder
   - Double-click on `index.html` to open it in your default web browser
   - The portfolio will load and display in your browser

### Option 2: Using a Local Server (Recommended)

For the best experience, especially when testing features, use a local server:

1. **Using Python** (if installed):
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then open `http://localhost:8000` in your browser

2. **Using Node.js** (if installed):
   ```bash
   npx http-server
   ```
   Then open the URL shown in the terminal (usually `http://localhost:8080`)

3. **Using VS Code Live Server**:
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

## How to Publish to GitHub Pages

GitHub Pages allows you to host your portfolio website for free directly from your GitHub repository.

### Prerequisites

- A GitHub account
- Git installed on your computer
- Your project files ready

### Steps to Publish

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com) and sign in
   - Click the "+" icon in the top right corner
   - Select "New repository"
   - Name your repository (e.g., `mini-portfolio` or `my-portfolio`)
   - Choose "Public" (required for free GitHub Pages)
   - **Do NOT** initialize with README, .gitignore, or license (since you already have files)
   - Click "Create repository"

2. **Initialize Git in Your Project Folder**
   - Open terminal/command prompt in your project folder
   - Run the following commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mini Portfolio"
   ```

3. **Connect to GitHub Repository**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` with your GitHub username and `YOUR_REPO_NAME` with your repository name

4. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on "Settings" tab
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

5. **Access Your Live Site**
   - GitHub will provide you with a URL like: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
   - It may take a few minutes for the site to be available
   - Your portfolio is now live!

### Updating Your Site

Whenever you make changes to your portfolio:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Changes will be automatically reflected on your GitHub Pages site within a few minutes.

## Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling and responsive design
- **JavaScript**: Form validation and interactive features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Contact

Feel free to reach out through the contact form on the portfolio website!

