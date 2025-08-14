import os
import google.generativeai as genai
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
import json

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-1.5-flash')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/test_api')
def test_api():
    try:
        api_key = os.getenv('GEMINI_API_KEY')
        if not api_key or api_key == 'your_gemini_api_key_here':
            return '''
            <html>
            <head><title>API Test</title></head>
            <body style="font-family: Arial, sans-serif; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center;">
                <h1>❌ API Test Failed</h1>
                <p>API key not configured. Please add your API key to the .env file.</p>
                <a href="/" style="color: white; text-decoration: underline;">← Back to Recipe Generator</a>
            </body>
            </html>
            '''
        
        # Test the API with a simple prompt
        test_response = model.generate_content("Say 'Hello, Gemini API is working!'")
        return f'''
        <html>
        <head><title>API Test</title></head>
        <body style="font-family: Arial, sans-serif; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center;">
            <h1>✅ API Test Successful!</h1>
            <p><strong>Message:</strong> API is working!</p>
            <p><strong>Response:</strong> {test_response.text}</p>
            <a href="/" style="color: white; text-decoration: underline;">← Back to Recipe Generator</a>
        </body>
        </html>
        '''
    except Exception as e:
        return f'''
        <html>
        <head><title>API Test</title></head>
        <body style="font-family: Arial, sans-serif; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center;">
            <h1>❌ API Test Failed</h1>
            <p><strong>Error:</strong> {str(e)}</p>
            <a href="/" style="color: white; text-decoration: underline;">← Back to Recipe Generator</a>
        </body>
        </html>
        '''

@app.route('/generate_recipe', methods=['POST'])
def generate_recipe():
    try:
        # Check if API key is configured
        api_key = os.getenv('GEMINI_API_KEY')
        if not api_key or api_key == 'your_gemini_api_key_here':
            return jsonify({
                'success': False,
                'error': 'Gemini API key not configured. Please add your API key to the .env file.'
            }), 500
        
        data = request.get_json()
        ingredients = data.get('ingredients', [])
        dietary_preferences = data.get('dietary_preferences', [])
        cuisine_type = data.get('cuisine_type', 'any')
        difficulty = data.get('difficulty', 'medium')
        
        print(f"Generating recipe for ingredients: {ingredients}")
        print(f"Dietary preferences: {dietary_preferences}")
        print(f"Cuisine type: {cuisine_type}")
        print(f"Difficulty: {difficulty}")
        
        # Create prompt for Gemini
        prompt = f"""
        Create a delicious recipe using these ingredients: {', '.join(ingredients)}
        
        Requirements:
        - Dietary preferences: {', '.join(dietary_preferences) if dietary_preferences else 'None specified'}
        - Cuisine type: {cuisine_type}
        - Difficulty level: {difficulty}
        
        Please provide the recipe in the following JSON format:
        {{
            "title": "Recipe Title",
            "description": "Brief description of the dish",
            "ingredients": [
                {{"item": "ingredient name", "amount": "quantity", "unit": "unit of measurement"}}
            ],
            "instructions": [
                "Step 1",
                "Step 2",
                "Step 3"
            ],
            "cooking_time": "X minutes",
            "servings": "X servings",
            "nutrition_info": {{
                "calories": "X per serving",
                "protein": "Xg",
                "carbs": "Xg",
                "fat": "Xg"
            }},
            "tips": "Helpful cooking tips"
        }}
        
        Make sure the recipe is creative, practical, and uses the provided ingredients effectively.
        """
        
        print("Sending request to Gemini API...")
        
        # Generate recipe using Gemini
        response = model.generate_content(prompt)
        
        print(f"Received response from Gemini: {response.text[:200]}...")
        
        # Parse the response
        try:
            # Clean the response text - remove markdown code blocks if present
            cleaned_response = response.text.strip()
            if cleaned_response.startswith('```json'):
                cleaned_response = cleaned_response[7:]  # Remove ```json
            if cleaned_response.endswith('```'):
                cleaned_response = cleaned_response[:-3]  # Remove ```
            
            recipe_data = json.loads(cleaned_response)
            return jsonify({
                'success': True,
                'recipe': recipe_data
            })
        except json.JSONDecodeError as json_error:
            print(f"JSON parsing error: {json_error}")
            print(f"Raw response: {response.text}")
            # If JSON parsing fails, return the raw response
            return jsonify({
                'success': True,
                'recipe': {
                    'title': 'Generated Recipe',
                    'description': 'A delicious recipe created just for you!',
                    'raw_response': response.text
                }
            })
            
    except Exception as e:
        print(f"Error generating recipe: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/get_cooking_tips', methods=['POST'])
def get_cooking_tips():
    try:
        data = request.get_json()
        ingredient = data.get('ingredient', '')
        
        prompt = f"""
        Provide 3 helpful cooking tips for working with {ingredient}.
        Focus on preparation, cooking techniques, and storage advice.
        Keep each tip concise and practical.
        """
        
        response = model.generate_content(prompt)
        
        return jsonify({
            'success': True,
            'tips': response.text
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 