// Application State
let userProfile = null;
let foodLogs = {};
let currentDate = new Date().toISOString().split('T')[0];

// Motivational Messages
const motivationalMessages = [
    "💪 Stay strong! Every calorie counts towards your goals!",
    "🌟 You're doing amazing! Keep up the great work!",
    "🎯 Focus on progress, not perfection!",
    "🔥 Your consistency is your superpower!",
    "✨ Small steps lead to big changes!",
    "💎 You're worth the effort!",
    "🚀 Keep pushing forward, you've got this!",
    "🌈 Every day is a new opportunity!",
    "⚡ Your determination is inspiring!",
    "🏆 Success is the sum of small efforts repeated daily!"
];

const congratulatoryMessages = [
    "🎉 Fantastic! You've hit your calorie goal today!",
    "🌟 Outstanding! You're on track for your weight loss!",
    "🏆 Amazing work! You've maintained a great deficit!",
    "💪 Incredible! Your consistency is paying off!",
    "✨ Well done! You're crushing your goals!",
    "🎯 Perfect! You've stayed within your target!",
    "🔥 Excellent! Your dedication is showing results!",
    "👏 Bravo! You're making excellent progress!"
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    displayMotivationalMessage();
    setupEventListeners();
    setTodayDate();
});

function setupEventListeners() {
    document.getElementById('profileForm').addEventListener('submit', handleProfileSubmit);
    document.getElementById('foodForm').addEventListener('submit', handleFoodSubmit);
    document.getElementById('logDate').value = currentDate;
}

function setTodayDate() {
    document.getElementById('currentDate').textContent = formatDate(currentDate);
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// Display Random Motivational Message
function displayMotivationalMessage() {
    const message = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    document.getElementById('motivationalMessage').textContent = message;
}

// Profile Management
function handleProfileSubmit(e) {
    e.preventDefault();
    
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activityLevel = parseFloat(document.getElementById('activity').value);
    const goalDeficit = parseInt(document.getElementById('goalDeficit').value);
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    
    // Calculate TDEE
    const tdee = bmr * activityLevel;
    
    // Calculate target intake
    const targetIntake = tdee - goalDeficit;
    
    userProfile = {
        age,
        gender,
        height,
        weight,
        activityLevel,
        goalDeficit,
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetIntake: Math.round(targetIntake)
    };
    
    saveUserProfile();
    displayProfileResults();
    showSection('food');
}

function displayProfileResults() {
    document.getElementById('bmrResult').textContent = userProfile.bmr;
    document.getElementById('tdeeResult').textContent = userProfile.tdee;
    document.getElementById('targetIntake').textContent = userProfile.targetIntake;
    document.getElementById('profileResults').classList.remove('hidden');
}

function saveUserProfile() {
    localStorage.setItem('calorieTrackerProfile', JSON.stringify(userProfile));
}

function loadUserProfile() {
    const saved = localStorage.getItem('calorieTrackerProfile');
    if (saved) {
        userProfile = JSON.parse(saved);
        populateProfileForm();
        displayProfileResults();
        showSection('food');
    } else {
        showSection('profile');
    }
    loadFoodLogs();
}

function populateProfileForm() {
    document.getElementById('age').value = userProfile.age;
    document.getElementById('gender').value = userProfile.gender;
    document.getElementById('height').value = userProfile.height;
    document.getElementById('weight').value = userProfile.weight;
    document.getElementById('activity').value = userProfile.activityLevel;
    document.getElementById('goalDeficit').value = userProfile.goalDeficit;
}

// Food Logging
function handleFoodSubmit(e) {
    e.preventDefault();
    
    const foodName = document.getElementById('foodName').value;
    const grams = parseFloat(document.getElementById('foodGrams').value);
    const caloriesPer100g = parseFloat(document.getElementById('caloriesPer100g').value);
    
    const totalCalories = (grams / 100) * caloriesPer100g;
    
    const foodEntry = {
        id: Date.now(),
        name: foodName,
        grams: grams,
        caloriesPer100g: caloriesPer100g,
        totalCalories: Math.round(totalCalories),
        date: currentDate
    };
    
    addFoodToLog(foodEntry);
    document.getElementById('foodForm').reset();
    updateDailySummary();
    checkForCongratulations();
}

function addFoodToLog(foodEntry) {
    if (!foodLogs[currentDate]) {
        foodLogs[currentDate] = [];
    }
    foodLogs[currentDate].push(foodEntry);
    saveFoodLogs();
    displayFoodList();
}

function saveFoodLogs() {
    localStorage.setItem('calorieTrackerLogs', JSON.stringify(foodLogs));
}

function loadFoodLogs() {
    const saved = localStorage.getItem('calorieTrackerLogs');
    if (saved) {
        foodLogs = JSON.parse(saved);
    }
    displayFoodList();
    updateDailySummary();
}

function loadDailyLog() {
    const dateInput = document.getElementById('logDate');
    if (dateInput.value) {
        currentDate = dateInput.value;
    } else {
        // Set to today if empty
        dateInput.value = new Date().toISOString().split('T')[0];
        currentDate = dateInput.value;
    }
    setTodayDate();
    displayFoodList();
    updateDailySummary();
}

function displayFoodList() {
    const foodItems = document.getElementById('foodItems');
    const todayLogs = foodLogs[currentDate] || [];
    
    if (todayLogs.length === 0) {
        foodItems.innerHTML = '<p style="text-align: center; color: #666;">No foods logged yet.</p>';
        return;
    }
    
    foodItems.innerHTML = todayLogs.map(food => `
        <div class="food-item">
            <div class="food-info">
                <div class="food-name">${food.name}</div>
                <div class="food-details">
                    ${food.grams}g • ${food.caloriesPer100g} cal/100g • ${food.totalCalories} total calories
                </div>
            </div>
            <button class="btn btn-danger" onclick="deleteFood(${food.id})">Delete</button>
        </div>
    `).join('');
}

function deleteFood(foodId) {
    if (!foodLogs[currentDate]) return;
    
    foodLogs[currentDate] = foodLogs[currentDate].filter(food => food.id !== foodId);
    saveFoodLogs();
    displayFoodList();
    updateDailySummary();
}

function updateDailySummary() {
    if (!userProfile) return;
    
    const todayLogs = foodLogs[currentDate] || [];
    const totalCalories = todayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
    const deficit = userProfile.tdee - totalCalories;
    const remaining = userProfile.targetIntake - totalCalories;
    
    document.getElementById('totalCalories').textContent = totalCalories;
    document.getElementById('dailyDeficit').textContent = deficit > 0 ? deficit : 0;
    document.getElementById('remainingCalories').textContent = remaining > 0 ? remaining : 0;
}

function checkForCongratulations() {
    if (!userProfile) return;
    
    const todayLogs = foodLogs[currentDate] || [];
    const totalCalories = todayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
    const deficit = userProfile.tdee - totalCalories;
    
    const congratsElement = document.getElementById('congratsMessage');
    
    if (deficit >= userProfile.goalDeficit && deficit <= userProfile.goalDeficit + 200) {
        const message = congratulatoryMessages[Math.floor(Math.random() * congratulatoryMessages.length)];
        congratsElement.textContent = message;
        congratsElement.classList.remove('hidden');
    } else if (totalCalories > userProfile.tdee) {
        congratsElement.textContent = "⚠️ You've exceeded your TDEE today. Don't worry, tomorrow is a new day!";
        congratsElement.classList.remove('hidden');
    } else {
        congratsElement.classList.add('hidden');
    }
}

// Nutrition API Integration (Using Edamam API)
async function fetchNutritionData() {
    const foodName = document.getElementById('foodName').value;
    if (!foodName) {
        alert('Please enter a food name first.');
        return;
    }
    
    // Using a demo/free nutrition API approach
    // For production, you would use: https://api.edamam.com/api/nutrition-data
    // This is a simplified mock implementation
    
    // Mock data for common foods
    const mockNutritionData = {
        'chicken breast': 165,
        'rice': 130,
        'broccoli': 34,
        'banana': 89,
        'apple': 52,
        'salmon': 208,
        'egg': 155,
        'bread': 265,
        'milk': 42,
        'yogurt': 59,
        'pasta': 131,
        'beef': 250,
        'cheese': 402,
        'potato': 77,
        'tomato': 18,
        'carrot': 41,
        'spinach': 23,
        'orange': 47,
        'oatmeal': 389,
        'almonds': 579
    };
    
    const normalizedFood = foodName.toLowerCase().trim();
    let calories = mockNutritionData[normalizedFood];
    
    if (!calories) {
        // Try to find partial match
        for (const [key, value] of Object.entries(mockNutritionData)) {
            if (normalizedFood.includes(key) || key.includes(normalizedFood)) {
                calories = value;
                break;
            }
        }
    }
    
    if (calories) {
        document.getElementById('caloriesPer100g').value = calories;
        alert(`Found nutrition data! ${calories} calories per 100g`);
    } else {
        alert('Nutrition data not found in database. Please enter manually.\n\nFor real API integration, you can use:\n- Edamam API\n- USDA FoodData Central\n- Nutritionix API');
    }
}

// Statistics and Charts
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    document.getElementById(`${tabName}Tab`).classList.remove('hidden');
    event.target.classList.add('active');
    
    // Update charts
    if (tabName === 'daily') {
        updateDailyChart();
    } else if (tabName === 'weekly') {
        updateWeeklySummary();
        updateWeeklyChart();
    } else if (tabName === 'monthly') {
        updateMonthlySummary();
        updateMonthlyChart();
        updateWeightLossPrediction();
    }
}

function updateDailyChart() {
    const container = document.getElementById('dailyChart');
    const todayLogs = foodLogs[currentDate] || [];
    
    if (todayLogs.length === 0) {
        container.innerHTML = '<div class="chart-empty">📊 No food data for today. Start logging to see your breakdown!</div>';
        return;
    }
    
    const totalCalories = todayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
    
    container.innerHTML = '<div class="pie-chart">' + 
        todayLogs.map(food => {
            const percentage = ((food.totalCalories / totalCalories) * 100).toFixed(1);
            return `
                <div class="pie-item">
                    <div class="pie-item-name">${food.name}</div>
                    <div class="pie-item-value">${food.totalCalories} cal</div>
                    <div class="pie-item-percentage">${percentage}% of total</div>
                </div>
            `;
        }).join('') +
    '</div>';
}

function updateWeeklySummary() {
    const today = new Date(currentDate);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    let totalCalories = 0;
    let totalDeficit = 0;
    let daysLogged = 0;
    
    for (let d = new Date(weekAgo); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = foodLogs[dateStr] || [];
        if (dayLogs.length > 0) {
            const dayTotal = dayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
            totalCalories += dayTotal;
            totalDeficit += (userProfile.tdee - dayTotal);
            daysLogged++;
        }
    }
    
    const avgCalories = daysLogged > 0 ? Math.round(totalCalories / daysLogged) : 0;
    const avgDeficit = daysLogged > 0 ? Math.round(totalDeficit / daysLogged) : 0;
    const estimatedWeightLoss = (totalDeficit / 7700).toFixed(2); // 7700 cal = 1 kg
    
    document.getElementById('weeklySummary').innerHTML = `
        <p><strong>Days Logged:</strong> ${daysLogged} / 7</p>
        <p><strong>Total Calories:</strong> ${totalCalories}</p>
        <p><strong>Average Daily Calories:</strong> ${avgCalories}</p>
        <p><strong>Average Daily Deficit:</strong> ${avgDeficit}</p>
        <p><strong>Estimated Weight Loss:</strong> ${estimatedWeightLoss} kg</p>
    `;
}

function updateWeeklyChart() {
    const container = document.getElementById('weeklyChart');
    const today = new Date(currentDate);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const labels = [];
    const caloriesData = [];
    const targetIntake = userProfile ? userProfile.targetIntake : 2000;
    let maxCalories = targetIntake;
    
    for (let d = new Date(weekAgo); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = foodLogs[dateStr] || [];
        const dayTotal = dayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
        
        labels.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
        caloriesData.push(dayTotal);
        if (dayTotal > maxCalories) maxCalories = dayTotal;
    }
    
    if (caloriesData.every(val => val === 0)) {
        container.innerHTML = '<div class="chart-empty">📊 No data for the past week. Start logging to see trends!</div>';
        return;
    }
    
    container.innerHTML = caloriesData.map((calories, index) => {
        const height = (calories / maxCalories) * 250;
        const isAboveTarget = calories > targetIntake;
        return `
            <div class="bar-item">
                <div class="bar" style="height: ${height}px; background: ${isAboveTarget ? 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}">
                    <div class="bar-value">${calories}</div>
                </div>
                <div class="bar-label">${labels[index]}</div>
            </div>
        `;
    }).join('');
}

function updateMonthlySummary() {
    const today = new Date(currentDate);
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    let totalCalories = 0;
    let totalDeficit = 0;
    let daysLogged = 0;
    
    for (let d = new Date(monthAgo); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = foodLogs[dateStr] || [];
        if (dayLogs.length > 0) {
            const dayTotal = dayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
            totalCalories += dayTotal;
            totalDeficit += (userProfile.tdee - dayTotal);
            daysLogged++;
        }
    }
    
    const avgCalories = daysLogged > 0 ? Math.round(totalCalories / daysLogged) : 0;
    const avgDeficit = daysLogged > 0 ? Math.round(totalDeficit / daysLogged) : 0;
    const estimatedWeightLoss = (totalDeficit / 7700).toFixed(2);
    
    document.getElementById('monthlySummary').innerHTML = `
        <p><strong>Days Logged:</strong> ${daysLogged} / 30</p>
        <p><strong>Total Calories:</strong> ${totalCalories}</p>
        <p><strong>Average Daily Calories:</strong> ${avgCalories}</p>
        <p><strong>Average Daily Deficit:</strong> ${avgDeficit}</p>
        <p><strong>Total Deficit:</strong> ${Math.round(totalDeficit)}</p>
    `;
}

function updateMonthlyChart() {
    const container = document.getElementById('monthlyChart');
    const today = new Date(currentDate);
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    const labels = [];
    const deficitData = [];
    let maxDeficit = 500;
    
    for (let d = new Date(monthAgo); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = foodLogs[dateStr] || [];
        const dayTotal = dayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
        const deficit = userProfile ? userProfile.tdee - dayTotal : 0;
        
        labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        deficitData.push(deficit > 0 ? deficit : 0);
        if (deficit > maxDeficit) maxDeficit = deficit;
    }
    
    if (deficitData.every(val => val === 0)) {
        container.innerHTML = '<div class="chart-empty">📊 No data for the past month. Start logging to track your progress!</div>';
        return;
    }
    
    // Show every 3rd day to avoid overcrowding
    container.innerHTML = deficitData.map((deficit, index) => {
        if (index % 3 !== 0) return '';
        const height = (deficit / maxDeficit) * 200;
        return `
            <div class="bar-item">
                <div class="bar" style="height: ${height}px">
                    <div class="bar-value">${deficit}</div>
                </div>
                <div class="bar-label">${labels[index]}</div>
            </div>
        `;
    }).join('');
}

function updateWeightLossPrediction() {
    if (!userProfile) return;
    
    const today = new Date(currentDate);
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);
    
    let totalDeficit = 0;
    
    for (let d = new Date(monthAgo); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = foodLogs[dateStr] || [];
        const dayTotal = dayLogs.reduce((sum, food) => sum + food.totalCalories, 0);
        totalDeficit += (userProfile.tdee - dayTotal);
    }
    
    const weightLoss = (totalDeficit / 7700).toFixed(2); // 7700 cal = 1 kg
    const projectedWeight = (userProfile.weight - parseFloat(weightLoss)).toFixed(1);
    
    document.getElementById('weightLossPrediction').innerHTML = `
        Based on the last 30 days:<br>
        <strong>Estimated Weight Loss:</strong> ${weightLoss} kg<br>
        <strong>Current Weight:</strong> ${userProfile.weight} kg<br>
        <strong>Projected Weight:</strong> ${projectedWeight} kg<br>
        <small>(Assuming 7,700 calories = 1 kg of body weight)</small>
    `;
}

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    document.getElementById(`${sectionName}Section`).classList.remove('hidden');
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event?.target?.classList?.add('active');
    
    // Load data for the section
    if (sectionName === 'stats') {
        showTab('daily');
    } else if (sectionName === 'food') {
        // Ensure date is set when showing food section
        const dateInput = document.getElementById('logDate');
        if (!dateInput.value) {
            dateInput.value = new Date().toISOString().split('T')[0];
            currentDate = dateInput.value;
        }
        loadDailyLog();
    }
}
