# GitHub Repository Setup Guide

This guide will help you push the Chronicle Builders project to your GitHub repository at https://github.com/Quantum-techlab/EcoHistory.git

## 📋 Prerequisites

- Git installed on your system
- GitHub account with access to the repository
- SSH key or personal access token configured

## 🚀 Step-by-Step Instructions

### 1. Prepare the Repository

Since this is a Replit environment, follow these steps to prepare your code for GitHub:

```bash
# Check if Git is already initialized
git status

# If not initialized, initialize Git
git init

# Add the GitHub repository as remote origin
git remote add origin https://github.com/Quantum-techlab/EcoHistory.git

# Verify remote is added correctly
git remote -v
```

### 2. Stage Your Files

```bash
# Add all project files to staging
git add .

# Or add files selectively
git add README.md
git add package.json
git add client/
git add server/
git add shared/
git add *.md
git add LICENSE
git add .gitignore
```

### 3. Create Initial Commit

```bash
# Create your first commit
git commit -m "Initial commit: Chronicle Builders - Historical community building game

Features:
- Resource management system (wood, stone, food, population)
- Building placement with historical periods
- Hand-drawn aesthetic with Comic Sans MS styling
- Educational content about sustainability
- Tutorial system and progressive gameplay
- Canvas-based 2D game engine
- Express.js backend with PostgreSQL
- React + TypeScript frontend with Zustand state management"
```

### 4. Push to GitHub

```bash
# Push to main branch (or master depending on your default branch)
git push -u origin main

# If the remote repository has a different default branch, use:
# git push -u origin master
```

### 5. Alternative: Force Push (if repository is empty)

If you encounter conflicts because the remote repository isn't empty:

```bash
# Force push to overwrite remote repository
git push -u origin main --force

# WARNING: This will overwrite any existing content in the repository
```

## 🔧 Authentication Setup

### Using Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token with repo permissions
3. Use token as password when prompted

### Using SSH Key

1. Generate SSH key: `ssh-keygen -t rsa -b 4096 -C "your_email@example.com"`
2. Add key to GitHub: Settings → SSH and GPG keys
3. Use SSH URL: `git remote set-url origin git@github.com:Quantum-techlab/EcoHistory.git`

## 📁 Repository Structure

After pushing, your repository will contain:

```
EcoHistory/
├── README.md                    # Project overview and setup
├── CONTRIBUTING.md              # Contribution guidelines
├── DEPLOYMENT.md               # Deployment instructions
├── LICENSE                     # MIT license
├── .gitignore                  # Git ignore patterns
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite build configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── drizzle.config.ts           # Database configuration
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # UI components
│   │   ├── lib/               # Game logic and stores
│   │   ├── styles/            # Hand-drawn CSS styling
│   │   ├── App.tsx            # Main application
│   │   └── main.tsx           # Application entry point
│   ├── public/                # Static assets
│   └── index.html             # HTML template
├── server/                    # Express.js backend
│   ├── index.ts              # Server entry point
│   ├── routes.ts             # API routes
│   ├── storage.ts            # Data storage layer
│   └── vite.ts               # Vite integration
├── shared/                    # Shared TypeScript types
│   └── schema.ts             # Database schema and types
└── replit.md                 # Project configuration and architecture
```

## 🔍 Verification Steps

After pushing, verify your repository:

1. **Visit GitHub Repository**: https://github.com/Quantum-techlab/EcoHistory
2. **Check Files**: Ensure all files are present
3. **Review README**: Confirm it displays properly
4. **Test Clone**: Clone repository in a new location to test

```bash
# Test cloning your repository
git clone https://github.com/Quantum-techlab/EcoHistory.git test-clone
cd test-clone
npm install
npm run dev
```

## 🚨 Troubleshooting

### Permission Denied
- Check SSH key configuration
- Verify repository access permissions
- Use personal access token

### Merge Conflicts
```bash
# Pull remote changes first
git pull origin main

# Resolve conflicts manually
# Then commit and push
git add .
git commit -m "Resolve merge conflicts"
git push origin main
```

### Large Files
- Check .gitignore excludes node_modules/
- Remove large files: `git rm --cached large-file.ext`
- Use Git LFS for large assets if needed

### Authentication Failed
- Verify credentials
- Check repository permissions
- Ensure correct remote URL

## 📝 Next Steps After Pushing

1. **Set up GitHub Pages** (if desired for documentation)
2. **Configure branch protection rules**
3. **Set up CI/CD workflows** (see DEPLOYMENT.md)
4. **Add collaborators** to the repository
5. **Create issues and milestones** for project management

## 🔄 Future Updates

For ongoing development:

```bash
# Make changes to your code
# Stage changes
git add .

# Commit with descriptive message
git commit -m "Add new medieval buildings and sustainable practices"

# Push to GitHub
git push origin main
```

## 🤝 Collaboration Workflow

1. **Create feature branches** for new features
2. **Submit pull requests** for code review
3. **Use issues** to track bugs and enhancements
4. **Tag releases** for version management

---

Your Chronicle Builders project is now ready for collaboration and deployment! 🌱📚