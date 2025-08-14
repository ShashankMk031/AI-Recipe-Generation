// Global variables
let ingredients = [];
let currentRecipe = null;

// DOM elements
const ingredientInput = document.getElementById('ingredientInput');
const addIngredientBtn = document.getElementById('addIngredient');
const ingredientsList = document.getElementById('ingredientsList');
const recipeForm = document.getElementById('recipeForm');
const recipeResult = document.getElementById('recipeResult');
const recipeContent = document.getElementById('recipeContent');
const loadingSpinner = document.getElementById('loadingSpinner');
const newRecipeBtn = document.getElementById('newRecipe');
const tipsModal = document.getElementById('tipsModal');
const tipsContent = document.getElementById('tipsContent');
const closeModalBtn = document.getElementById('closeModal');

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    addIngredientBtn.addEventListener('click', addIngredient);
    ingredientInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addIngredient();
        }
    });
    
    recipeForm.addEventListener('submit', generateRecipe);
    newRecipeBtn.addEventListener('click', showForm);
    closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    tipsModal.addEventListener('click', function(e) {
        if (e.target === tipsModal) {
            closeModal();
        }
    });
});

// Add ingredient to the list
function addIngredient() {
    const ingredient = ingredientInput.value.trim().toLowerCase();
    
    if (ingredient && !ingredients.includes(ingredient)) {
        ingredients.push(ingredient);
        updateIngredientsList();
        ingredientInput.value = '';
        ingredientInput.focus();
    }
}

// Remove ingredient from the list
function removeIngredient(ingredient) {
    ingredients = ingredients.filter(item => item !== ingredient);
    updateIngredientsList();
}

// Update the ingredients list display
function updateIngredientsList() {
    ingredientsList.innerHTML = '';
    
    ingredients.forEach(ingredient => {
        const tag = document.createElement('div');
        tag.className = 'ingredient-tag';
        tag.innerHTML = `
            <span>${ingredient}</span>
            <button onclick="removeIngredient('${ingredient}')" title="Remove ingredient">
                <i class="fas fa-times"></i>
            </button>
        `;
        ingredientsList.appendChild(tag);
    });
}

// Get selected dietary preferences
function getDietaryPreferences() {
    const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// Show loading spinner
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    recipeResult.classList.add('hidden');
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

// Show recipe form
function showForm() {
    recipeResult.classList.add('hidden');
    loadingSpinner.classList.add('hidden');
    recipeForm.reset();
    ingredients = [];
    updateIngredientsList();
}

// Generate recipe using Gemini API
async function generateRecipe(e) {
    e.preventDefault();
    
    if (ingredients.length === 0) {
        alert('Please add at least one ingredient!');
        return;
    }
    
    showLoading();
    
    const dietaryPreferences = getDietaryPreferences();
    const cuisineType = document.getElementById('cuisineType').value;
    const difficulty = document.getElementById('difficulty').value;
    
    const requestData = {
        ingredients: ingredients,
        dietary_preferences: dietaryPreferences,
        cuisine_type: cuisineType,
        difficulty: difficulty
    };
    
    try {
        const response = await fetch('/generate_recipe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentRecipe = data.recipe;
            displayRecipe(data.recipe);
        } else {
            throw new Error(data.error || 'Failed to generate recipe');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error generating recipe. Please try again.');
    } finally {
        hideLoading();
    }
}

// Display the generated recipe
function displayRecipe(recipe) {
    recipeContent.innerHTML = '';
    
    // Recipe header
    const header = document.createElement('div');
    header.className = 'recipe-header';
    header.innerHTML = `
        <h1 class="recipe-title">${recipe.title || 'Generated Recipe'}</h1>
        <p class="recipe-description">${recipe.description || 'A delicious recipe created just for you!'}</p>
    `;
    recipeContent.appendChild(header);
    
    // Recipe info cards
    if (recipe.cooking_time || recipe.servings) {
        const infoSection = document.createElement('div');
        infoSection.className = 'recipe-info';
        
        if (recipe.cooking_time) {
            const timeCard = document.createElement('div');
            timeCard.className = 'info-card';
            timeCard.innerHTML = `
                <h4><i class="fas fa-clock"></i> Cooking Time</h4>
                <p>${recipe.cooking_time}</p>
            `;
            infoSection.appendChild(timeCard);
        }
        
        if (recipe.servings) {
            const servingsCard = document.createElement('div');
            servingsCard.className = 'info-card';
            servingsCard.innerHTML = `
                <h4><i class="fas fa-users"></i> Servings</h4>
                <p>${recipe.servings}</p>
            `;
            infoSection.appendChild(servingsCard);
        }
        
        recipeContent.appendChild(infoSection);
    }
    
    // Ingredients section
    if (recipe.ingredients && recipe.ingredients.length > 0) {
        const ingredientsSection = document.createElement('div');
        ingredientsSection.className = 'recipe-section';
        ingredientsSection.innerHTML = `
            <h3><i class="fas fa-list"></i> Ingredients</h3>
            <div class="ingredients-list-recipe">
                ${recipe.ingredients.map(ingredient => `
                    <div class="ingredient-item">
                        <span class="ingredient-name">${ingredient.item || ingredient}</span>
                        <span class="ingredient-amount">${ingredient.amount ? `${ingredient.amount} ${ingredient.unit || ''}` : ''}</span>
                    </div>
                `).join('')}
            </div>
        `;
        recipeContent.appendChild(ingredientsSection);
    }
    
    // Instructions section
    if (recipe.instructions && recipe.instructions.length > 0) {
        const instructionsSection = document.createElement('div');
        instructionsSection.className = 'recipe-section';
        instructionsSection.innerHTML = `
            <h3><i class="fas fa-tasks"></i> Instructions</h3>
            <ol class="instructions-list">
                ${recipe.instructions.map(instruction => `
                    <li>${instruction}</li>
                `).join('')}
            </ol>
        `;
        recipeContent.appendChild(instructionsSection);
    }
    
    // Nutrition information
    if (recipe.nutrition_info) {
        const nutritionSection = document.createElement('div');
        nutritionSection.className = 'recipe-section';
        nutritionSection.innerHTML = `
            <h3><i class="fas fa-chart-pie"></i> Nutrition Information</h3>
            <div class="nutrition-grid">
                ${Object.entries(recipe.nutrition_info).map(([key, value]) => `
                    <div class="nutrition-item">
                        <div class="nutrition-value">${value}</div>
                        <div class="nutrition-label">${key.replace('_', ' ')}</div>
                    </div>
                `).join('')}
            </div>
        `;
        recipeContent.appendChild(nutritionSection);
    }
    
    // Cooking tips
    if (recipe.tips) {
        const tipsSection = document.createElement('div');
        tipsSection.className = 'recipe-tips';
        tipsSection.innerHTML = `
            <h4><i class="fas fa-lightbulb"></i> Cooking Tips</h4>
            <p>${recipe.tips}</p>
        `;
        recipeContent.appendChild(tipsSection);
    }
    
    // Raw response fallback
    if (recipe.raw_response) {
        const rawSection = document.createElement('div');
        rawSection.className = 'recipe-section';
        rawSection.innerHTML = `
            <h3><i class="fas fa-file-text"></i> Recipe Details</h3>
            <div style="white-space: pre-wrap; line-height: 1.6;">${recipe.raw_response}</div>
        `;
        recipeContent.appendChild(rawSection);
    }
    
    // Show the result
    recipeResult.classList.remove('hidden');
}

// Get cooking tips for an ingredient
async function getCookingTips(ingredient) {
    try {
        const response = await fetch('/get_cooking_tips', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ingredient: ingredient })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showTipsModal(ingredient, data.tips);
        } else {
            throw new Error(data.error || 'Failed to get cooking tips');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error getting cooking tips. Please try again.');
    }
}

// Show tips modal
function showTipsModal(ingredient, tips) {
    tipsContent.innerHTML = `
        <h4>Cooking Tips for ${ingredient.charAt(0).toUpperCase() + ingredient.slice(1)}</h4>
        <div style="white-space: pre-wrap; line-height: 1.6;">${tips}</div>
    `;
    tipsModal.classList.remove('hidden');
}

// Close tips modal
function closeModal() {
    tipsModal.classList.add('hidden');
}

// Add some sample ingredients for demonstration
function addSampleIngredients() {
    const sampleIngredients = ['chicken', 'rice', 'tomatoes', 'onions', 'garlic'];
    sampleIngredients.forEach(ingredient => {
        if (!ingredients.includes(ingredient)) {
            ingredients.push(ingredient);
        }
    });
    updateIngredientsList();
}

// Add click handlers for ingredient tips (optional feature)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('ingredient-name')) {
        const ingredient = e.target.textContent;
        getCookingTips(ingredient);
    }
});

// Add some helpful features
function addHelpfulFeatures() {
    // Add a "Quick Start" button
    const quickStartBtn = document.createElement('button');
    quickStartBtn.className = 'btn btn-secondary';
    quickStartBtn.style.marginTop = '10px';
    quickStartBtn.innerHTML = '<i class="fas fa-rocket"></i> Quick Start (Sample Ingredients)';
    quickStartBtn.onclick = addSampleIngredients;
    
    const formSection = document.querySelector('.ingredients-input');
    formSection.appendChild(quickStartBtn);
}

// Initialize helpful features
document.addEventListener('DOMContentLoaded', function() {
    addHelpfulFeatures();
}); 