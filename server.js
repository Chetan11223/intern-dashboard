const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Dummy data
const internData = {
  name: "John Doe",
  referralCode: "johndoe2025",
  donationsRaised: 1250,
  email: "john.doe@example.com",
  joinDate: "2024-01-15"
};

const leaderboardData = [
  { name: "Sarah Johnson", donations: 2500, referralCode: "sarah2025" },
  { name: "Mike Chen", donations: 2100, referralCode: "mike2025" },
  { name: "Emily Davis", donations: 1800, referralCode: "emily2025" },
  { name: "Alex Rodriguez", donations: 1600, referralCode: "alex2025" },
  { name: "John Doe", donations: 1250, referralCode: "johndoe2025" },
  { name: "Lisa Wang", donations: 1100, referralCode: "lisa2025" },
  { name: "David Kim", donations: 950, referralCode: "david2025" },
  { name: "Maria Garcia", donations: 800, referralCode: "maria2025" }
];

const rewardsData = [
  { id: 1, name: "Bronze Badge", description: "Raise $500", unlocked: true, icon: "🥉" },
  { id: 2, name: "Silver Badge", description: "Raise $1000", unlocked: true, icon: "🥈" },
  { id: 3, name: "Gold Badge", description: "Raise $2000", unlocked: false, icon: "🥇" },
  { id: 4, name: "Platinum Badge", description: "Raise $5000", unlocked: false, icon: "💎" },
  { id: 5, name: "Referral Master", description: "Get 10 referrals", unlocked: false, icon: "👑" },
  { id: 6, name: "Donation Champion", description: "Top 3 on leaderboard", unlocked: false, icon: "🏆" }
];

// API Routes
app.get('/api/intern', (req, res) => {
  res.json(internData);
});

app.get('/api/donations', (req, res) => {
  res.json({ total: internData.donationsRaised });
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboardData);
});

app.get('/api/rewards', (req, res) => {
  res.json(rewardsData);
});

// Test endpoint for Postman
app.get('/api/test', (req, res) => {
  res.json({
    message: "API is working!",
    endpoints: {
      intern: "/api/intern",
      donations: "/api/donations", 
      leaderboard: "/api/leaderboard",
      rewards: "/api/rewards"
    }
  });
});

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API test endpoint: http://localhost:${PORT}/api/test`);
}); 