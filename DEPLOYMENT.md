# Deployment Guide for EcoHistory - Chronicle Builders

This guide covers deploying Chronicle Builders to various platforms.

## 🚀 Replit Deployment (Recommended)

### Prerequisites
- Replit account
- Project running successfully in development

### Steps
1. Ensure your project is working in development mode
2. Click the "Deploy" button in Replit
3. Configure deployment settings:
   - **Name**: EcoHistory-Chronicle-Builders
   - **Environment**: Node.js
   - **Build command**: `npm run build`
   - **Start command**: `npm start`

### Environment Variables
Set these in Replit's Secrets tab:
```
DATABASE_URL=your_postgresql_connection_string
NODE_ENV=production
PORT=5000
```

## 🔧 Manual Deployment

### Build for Production
```bash
npm run build
```

### Environment Setup
Create `.env.production`:
```
DATABASE_URL=your_production_database_url
NODE_ENV=production
PORT=5000
```

### Database Setup
1. Create PostgreSQL database
2. Run migrations:
```bash
npm run db:push
```

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/ecohistory
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: ecohistory
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
      
volumes:
  postgres_data:
```

## ☁️ Cloud Platform Deployment

### Vercel
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

### Railway
1. Connect GitHub repository
2. Add PostgreSQL database service
3. Set environment variables
4. Deploy automatically on push

### Heroku
```bash
# Install Heroku CLI
heroku create ecohistory-game
heroku addons:create heroku-postgresql:mini
heroku config:set NODE_ENV=production
git push heroku main
```

## 🗄️ Database Considerations

### PostgreSQL Setup
1. Create database instance
2. Set up connection pooling
3. Configure SSL if required
4. Run initial migrations

### Neon Database (Recommended)
1. Create account at neon.tech
2. Create new project
3. Copy connection string
4. Add to environment variables

## 🔒 Security Checklist

- [ ] Environment variables secured
- [ ] Database connection encrypted
- [ ] API endpoints protected
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Input validation active

## 📊 Monitoring

### Health Checks
Add to your monitoring:
- Database connectivity
- API response times
- Error rates
- Memory usage

### Logging
- Application logs
- Database query logs
- User interaction logs
- Performance metrics

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
      - run: npm test
      - name: Deploy to Replit
        # Add deployment steps
```

## 🚨 Troubleshooting

### Common Issues

**Build Failures**
- Check Node.js version (requires 20+)
- Verify all dependencies installed
- Check TypeScript compilation

**Database Connection**
- Verify connection string format
- Check firewall settings
- Ensure SSL configuration

**Performance Issues**
- Monitor memory usage
- Check database query performance
- Optimize asset loading

### Support
- Check logs for error details
- Monitor resource usage
- Review database performance

## 🔄 Updates and Maintenance

### Regular Tasks
- Update dependencies monthly
- Monitor security vulnerabilities
- Review performance metrics
- Backup database regularly

### Version Management
- Use semantic versioning
- Tag releases in Git
- Maintain changelog
- Test updates in staging

---

For additional support, check the main README or create an issue in the repository.