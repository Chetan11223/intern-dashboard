# Intern Dashboard

A simple and modern intern dashboard built with Node.js, Express, and vanilla HTML/CSS/JavaScript. This application demonstrates basic full-stack integration with a clean, approachable design.

## Features

### Frontend
- **Modern UI Design**: Clean, responsive interface with smooth animations
- **Authentication**: Dummy login/signup system (no real authentication required)
- **Dashboard**: Overview with key metrics and statistics
- **Leaderboard**: Ranking system showing top performers
- **Rewards System**: Badges and achievements display
- **Referral Code**: Copy-to-clipboard functionality
- **Responsive Design**: Works on desktop and mobile devices

### Backend
- **REST API**: Simple Express server with multiple endpoints
- **Dummy Data**: Static data for demonstration purposes
- **CORS Enabled**: Cross-origin requests supported
- **Easy Testing**: All endpoints testable via Postman or browser

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome
- **Fonts**: Inter (Google Fonts)

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open your browser and go to `http://localhost:3000`
   - The application will load automatically

## API Endpoints

The backend provides the following REST API endpoints:

### Base URL: `http://localhost:3000/api`

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/test` | GET | Test endpoint to verify API is working | JSON with available endpoints |
| `/intern` | GET | Get intern user data | User information (name, referral code, donations) |
| `/donations` | GET | Get total donations raised | Total donation amount |
| `/leaderboard` | GET | Get leaderboard data | Array of users with rankings |
| `/rewards` | GET | Get rewards/achievements data | Array of available rewards |

### Example API Responses

**GET /api/intern**
```json
{
  "name": "John Doe",
  "referralCode": "johndoe2025",
  "donationsRaised": 1250,
  "email": "john.doe@example.com",
  "joinDate": "2024-01-15"
}
```

**GET /api/leaderboard**
```json
[
  {
    "name": "Sarah Johnson",
    "donations": 2500,
    "referralCode": "sarah2025"
  },
  {
    "name": "Mike Chen",
    "donations": 2100,
    "referralCode": "mike2025"
  }
]
```

**GET /api/rewards**
```json
[
  {
    "id": 1,
    "name": "Bronze Badge",
    "description": "Raise $500",
    "unlocked": true,
    "icon": "🥉"
  }
]
```

## Testing with Postman

1. **Test API Connection**
   - Method: GET
   - URL: `http://localhost:3000/api/test`

2. **Get Intern Data**
   - Method: GET
   - URL: `http://localhost:3000/api/intern`

3. **Get Leaderboard**
   - Method: GET
   - URL: `http://localhost:3000/api/leaderboard`

4. **Get Rewards**
   - Method: GET
   - URL: `http://localhost:3000/api/rewards`

## Usage Guide

### Login/Signup
- **Login**: Enter any email and password to access the dashboard
- **Signup**: Create a new account with name, email, and password
- **Demo Mode**: The application accepts any credentials for demonstration

### Dashboard Features
- **Stats Overview**: View total donations, referrals, rewards, and ranking
- **Referral Code**: Copy your unique referral code to clipboard
- **Quick Actions**: Access common features (demo buttons)
- **Navigation**: Switch between Dashboard, Leaderboard, and Rewards

### Leaderboard
- **Rankings**: See how you compare to other interns
- **Filters**: Switch between different time periods (demo)
- **Visual Indicators**: Gold, silver, bronze medals for top 3

### Rewards System
- **Badges**: View unlocked and locked achievements
- **Progress Tracking**: See what you've accomplished
- **Visual Feedback**: Clear indication of locked/unlocked status

## File Structure

```
assignment/
├── server.js              # Express server and API endpoints
├── package.json           # Node.js dependencies and scripts
├── README.md             # This file
└── public/               # Frontend files
    ├── index.html        # Main HTML file
    ├── styles.css        # CSS styles
    └── script.js         # JavaScript functionality
```

## Customization

### Modifying Data
- Edit the dummy data in `server.js` to change user information, leaderboard, or rewards
- Update the `internData`, `leaderboardData`, and `rewardsData` objects

### Styling Changes
- Modify `public/styles.css` to change colors, layout, or animations
- The design uses CSS custom properties for easy theming

### Adding Features
- New API endpoints can be added to `server.js`
- Frontend functionality can be extended in `public/script.js`

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the port in `server.js` (line 6)
   - Or kill the process using the port

2. **CORS errors**
   - The server includes CORS middleware
   - Ensure you're accessing via `http://localhost:3000`

3. **API not responding**
   - Check if the server is running
   - Verify the API base URL in `script.js`

### Development Tips

- Use `npm run dev` for development with auto-restart
- Check browser console for JavaScript errors
- Use browser dev tools to inspect network requests

## Future Enhancements

Potential improvements for a production version:
- Real authentication system
- Database integration (MongoDB, PostgreSQL)
- Real-time updates
- File upload functionality
- Email notifications
- Admin panel
- Analytics dashboard

## License

This project is created for educational purposes and demonstration. 