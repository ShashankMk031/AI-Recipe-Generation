# AI Recipe Generator - Powered by Google Gemini

A beautiful, interactive web application that generates personalized recipes using Google's Gemini AI. Simply input your available ingredients, dietary preferences, and cooking preferences to get creative, delicious recipes tailored just for you!

## Features

- **Smart Recipe Generation**: Uses Gemini AI to create unique recipes from your ingredients
- **Dietary Preferences**: Support for vegetarian, vegan, gluten-free, dairy-free, low-carb, and keto diets
- **Cuisine Selection**: Choose from various cuisines (Italian, Mexican, Indian, Chinese, etc.)
- **Difficulty Levels**: Easy, medium, and hard cooking difficulty options
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Interactive Ingredients**: Add/remove ingredients with a clean tag-based interface
- **Nutrition Information**: Get detailed nutritional facts for each recipe
- **Cooking Tips**: AI-powered cooking tips and advice
- **Mobile Responsive**: Works perfectly on all devices

## Quick Start

### Prerequisites

- Python 3.7 or higher
- A Google Gemini API key

### Installation

1. **Clone or download this project**
   ```bash
   git clone <repository-url>
   cd "Gemini API"
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Get your Gemini API key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

4. **Set up environment variables**
   ```bash
   # Create a .env file
   cp env_example.txt .env
   
   # Edit .env and add your API key
   GEMINI_API_KEY=your_actual_api_key_here
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open your browser**
   - Navigate to `http://localhost:5000`
   - Start generating recipes!

## How to Use

1. **Add Ingredients**: Type ingredients you have available and click "Add" or press Enter
2. **Select Preferences**: Choose your dietary restrictions and preferences
3. **Choose Settings**: Select cuisine type and difficulty level
4. **Generate Recipe**: Click "Generate Recipe" and watch the AI create your perfect dish!
5. **Get Tips**: Click on ingredient names to get cooking tips

## Project Structure

```
Gemini API/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── env_example.txt        # Environment variables template
├── README.md             # This file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── css/
    │   └── style.css     # Beautiful CSS styles
    └── js/
        └── script.js     # Interactive JavaScript
```

## API Endpoints

- `GET /` - Main application page
- `POST /generate_recipe` - Generate a recipe using Gemini AI
- `POST /get_cooking_tips` - Get cooking tips for specific ingredients

## Features in Detail

### Recipe Generation
The app uses structured prompts to generate recipes that include:
- Recipe title and description
- Detailed ingredient list with quantities
- Step-by-step cooking instructions
- Cooking time and serving size
- Nutritional information
- Helpful cooking tips

### User Interface
- **Modern Design**: Clean, gradient-based design with smooth animations
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects, loading animations, and smooth transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation

### AI Integration
- **Structured Output**: Recipes are formatted as JSON for consistent display
- **Error Handling**: Graceful fallbacks if AI response parsing fails
- **Context Awareness**: AI considers dietary restrictions and preferences
- **Creative Recipes**: Each generation is unique and creative

## Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
For production deployment, consider using:
- **Gunicorn**: `gunicorn -w 4 -b 0.0.0.0:5000 app:app`
- **Docker**: Create a Dockerfile for containerized deployment
- **Cloud Platforms**: Deploy to Heroku, Railway, or Google Cloud Platform

## Security Notes

- Keep your API key secure and never commit it to version control
- Use environment variables for sensitive configuration
- Consider rate limiting for production deployments

## Contributing

Feel free to contribute to this project! Some ideas:
- Add more cuisine types
- Implement recipe saving functionality
- Add image generation for recipes
- Create a recipe rating system
- Add ingredient substitution suggestions

## License

This project is open source and available under the MIT License.

## Acknowledgments

- **Google Gemini AI** for providing the powerful AI capabilities
- **Flask** for the web framework
- **Font Awesome** for the beautiful icons
- **Inter Font** for the typography

## Troubleshooting

### Common Issues

1. **API Key Error**: Make sure your `.env` file contains the correct API key
2. **Import Errors**: Ensure all dependencies are installed with `pip install -r requirements.txt`
3. **Port Already in Use**: Change the port in `app.py` or kill the process using the port

### Getting Help

If you encounter any issues:
1. Check the browser console for JavaScript errors
2. Check the Flask application logs for Python errors
3. Verify your API key is valid and has proper permissions

---

**Happy Cooking!**

*Built with love using Google Gemini AI* 