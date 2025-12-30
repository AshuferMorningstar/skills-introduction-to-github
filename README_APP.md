# Calorie Tracker Web Application

A comprehensive calorie-tracking web application that helps users monitor their daily food intake, calculate BMR/TDEE, track calorie deficits, and visualize their progress towards weight loss goals.

![Calorie Tracker](https://github.com/user-attachments/assets/0a054ea9-75f5-4957-8cc3-e47102da6338)

## Features

### 📊 Complete Calorie Tracking System
- **User Profile Setup**: Enter age, height, weight, gender, and activity level
- **BMR Calculation**: Uses Mifflin-St Jeor equation for accurate basal metabolic rate
- **TDEE Calculation**: Total Daily Energy Expenditure based on activity level
- **Customizable Goals**: Set your daily calorie deficit target

### 🍽️ Food Logging
- Log food items with gram measurements
- Automatic calorie calculation based on calories per 100g
- Built-in nutrition data for common foods
- Date-based logging with ability to view any historical day
- Edit and delete logged foods
- Real-time daily summary showing:
  - Total calories consumed
  - Calorie deficit
  - Remaining calories for the day

### 📈 Statistics & Trends
- **Daily View**: Visual breakdown of calories by food item with percentages
- **Weekly Summary**: 
  - Days logged count
  - Total and average daily calories
  - Average daily deficit
  - Estimated weekly weight loss
  - Bar chart showing daily calorie intake vs. target
- **Monthly Summary**:
  - 30-day statistics
  - Calorie deficit trend chart
  - Estimated weight loss projection
  - Projected weight after 30 days

### 💪 Motivation System
- Random daily motivational messages to keep you inspired
- Congratulatory messages when hitting calorie goals
- Achievement notifications for maintaining healthy deficits

### 💾 Data Persistence
- All data stored locally in browser (localStorage)
- Profile settings persist across sessions
- Complete food log history maintained
- No server required - works completely offline

## How to Use

### 1. Set Up Your Profile
1. Open `index.html` in a web browser
2. Fill in your personal information:
   - Age (years)
   - Gender
   - Height (cm)
   - Weight (kg)
   - Activity Level (from sedentary to extra active)
   - Daily Calorie Deficit Goal (recommended: 500 cal)
3. Click "Calculate & Save Profile"
4. View your calculated BMR, TDEE, and target daily intake

### 2. Log Your Food
1. Navigate to the "Log Food" section
2. Select the date (defaults to today)
3. Enter food details:
   - Food name
   - Amount in grams
   - Calories per 100g (or use "Fetch Nutrition Info" for common foods)
4. Click "Add Food"
5. View your daily summary and remaining calories

### 3. Track Your Progress
1. Navigate to the "Stats" section
2. View different time periods:
   - **Daily**: See your calorie breakdown by food
   - **Weekly**: Review 7-day trends and estimated weight loss
   - **Monthly**: Analyze 30-day patterns and long-term projections

## Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Application logic and data management
- **LocalStorage API**: Client-side data persistence

### Calculations

**BMR (Basal Metabolic Rate)** - Mifflin-St Jeor Equation:
- Male: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5
- Female: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161

**TDEE (Total Daily Energy Expenditure)**:
- TDEE = BMR × Activity Multiplier
- Activity multipliers: 1.2 (sedentary) to 1.9 (extra active)

**Weight Loss Calculation**:
- 7,700 calories deficit ≈ 1 kg weight loss
- Based on scientific research for sustainable weight loss

### Built-in Nutrition Database
Common foods included with calories per 100g:
- Chicken breast (165), Rice (130), Broccoli (34)
- Banana (89), Apple (52), Salmon (208)
- Egg (155), Bread (265), Milk (42)
- And more...

## Features Breakdown

### Profile Management
✅ Age, height, weight, gender input
✅ Activity level selection (5 levels)
✅ BMR calculation using Mifflin-St Jeor equation
✅ TDEE calculation with activity multiplier
✅ Customizable daily deficit goal
✅ Data persistence in localStorage

### Food Logging
✅ Food name and gram input
✅ Calorie calculation from grams and calories/100g
✅ Date selector for any day
✅ Real-time daily summaries
✅ Food list with delete functionality
✅ Mock nutrition API integration

### Statistics & Visualization
✅ Daily calorie breakdown with percentages
✅ Weekly summary with 7-day trends
✅ Monthly summary with 30-day analysis
✅ Calorie deficit tracking
✅ Weight loss estimation
✅ Interactive CSS-based charts

### User Experience
✅ Motivational messages (randomized daily)
✅ Congratulatory messages for achievements
✅ Responsive design for mobile and desktop
✅ Modern gradient UI with smooth animations
✅ Bottom navigation for easy access
✅ Tab-based statistics view

## Browser Compatibility
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Opera

## Installation

No installation required! Simply:
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start tracking your calories!

## File Structure
```
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── app.js              # Application logic and functionality
├── README_APP.md       # This documentation
└── .gitignore         # Git ignore rules
```

## Privacy & Security
- All data is stored locally in your browser
- No data is sent to external servers
- No account or login required
- Clear browser data to reset the app

## Future Enhancements (Potential)
- Integration with real nutrition APIs (Edamam, USDA FoodData Central)
- Export data to CSV/PDF
- Meal planning features
- Water intake tracking
- Exercise logging
- Social features and challenges
- Progressive Web App (PWA) capabilities
- Multi-language support

## Support
For issues or questions, please open an issue in the repository.

## License
MIT License - Feel free to use and modify for your needs.

---

**Remember**: This is a tool to help track your nutrition. Always consult with healthcare professionals before starting any diet or weight loss program. The calculations provided are estimates based on general formulas and may not be accurate for everyone.

🥗 Happy tracking and stay healthy! 💪
