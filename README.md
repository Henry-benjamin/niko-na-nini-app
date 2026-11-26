# 🍲 Niko Na Nini?

## Turning Everyday Ingredients into Meal Possibilities

**What do you have in your kitchen? Let's find out what you can cook!**

Niko Na Nini? is a recipe discovery web application that helps people find meals they can prepare using ingredients they already have at home. Instead of struggling to decide what to cook or buying more food without checking what is available, users can enter their ingredients and discover possible recipes.

The idea is simple: **start with what you have, discover what you can make, and make better use of your food.**

---

## 1. The Problem We Are Solving

Deciding what to cook is an everyday challenge for many people.

People may have ingredients in their kitchens but struggle to turn them into a meal. Others spend extra money buying ingredients they might not need, while food already available at home goes unused and may eventually be wasted.

This creates several challenges:

- **Meal-planning difficulties:** People are not always sure what meals they can prepare with the ingredients available.
- **Unnecessary spending:** People may buy additional food without first exploring what they already have.
- **Food waste:** Ingredients can go unused because people do not know how to incorporate them into meals.
- **Limited meal inspiration:** Repeatedly preparing the same meals can make it difficult to discover new cooking ideas.

The problem is not always a lack of food. Sometimes, it is a lack of ideas about what to prepare with the food already available.

## 2. Our Solution

Niko Na Nini? provides a simple way to turn available kitchen ingredients into meal ideas.

Users enter the ingredients they have, and the application searches for matching recipes using recipe information from TheMealDB API.

The application is designed to help users:

- Discover possible meals from available ingredients.
- Explore recipes they may not have considered.
- Check recipe ingredients before deciding what to prepare.
- View recipe information and food images when available.
- Make more informed meal-planning decisions.

Our goal is to make deciding what to cook easier, more accessible, and more practical.

## 3. How It Works

The application follows a simple process:

1. **Enter ingredients:** The user types ingredients available in their kitchen, such as chicken, rice, onions, tomatoes, garlic, or potatoes.
2. **Add ingredients:** The user adds multiple ingredients to create a list.
3. **Find recipes:** The application sends requests to TheMealDB API to search for relevant recipes.
4. **Explore suggestions:** Available recipe results are displayed for the user to explore.
5. **Make a decision:** The user reviews the available recipe information and chooses what to prepare.

### Example

**Ingredients entered:**

`Chicken, Onion, Tomato, Garlic`

**Possible recipe discovery:**

The application searches for recipes that use these ingredients and presents matching results available through the recipe API.

The actual results depend on the API catalogue and its availability.

## 4. Key Features

| Feature                      | Description                                                                |
| ---------------------------- | -------------------------------------------------------------------------- |
| Ingredient input             | Users can enter ingredients they already have.                             |
| Multiple ingredients         | Users can add several ingredients to one search.                           |
| Quick ingredient suggestions | Helps users enter ingredients more conveniently when the API is available. |
| Recipe discovery             | Searches for recipes using entered ingredients.                            |
| Recipe images                | Displays food images provided by the recipe API when available.            |
| Recipe information           | Allows users to explore information returned for available recipes.        |
| Clear ingredients            | Users can clear their ingredient list and start another search.            |

## 5. Why Niko Na Nini? Matters

This project is more than a recipe search application. It explores how technology can address an everyday problem.

**For households:** It can make meal planning easier by helping people explore what they can prepare with ingredients they already have.

**For people managing a budget:** It encourages users to consider available ingredients before deciding what else to buy.

**For food-waste awareness:** It promotes making better use of ingredients that might otherwise remain unused.

**For everyday cooking:** It introduces users to different meal ideas and makes recipe discovery more convenient.

The project focuses on a practical question that many people ask every day:

**Niko na nini jikoni, na naweza kupika nini nacho?**

## 6. Technology Stack

The application uses the following technologies:

- **HTML5:** Provides the structure of the application.
- **CSS3:** Handles the visual design, layout, and responsiveness.
- **JavaScript:** Manages ingredient input, application logic, API requests, and displaying recipe results.
- **TheMealDB API:** Provides recipe information, ingredients, instructions, and food images where available.

### API Integration

TheMealDB is used as the external recipe data source.

`API documentation: https://www.themealdb.com/api.php`

The current learning prototype uses TheMealDB's free test key. Recipe availability depends on the API catalogue and internet connectivity.

## 7. Getting Started

You can run the application locally on your computer.

### Requirements

- A computer with an internet connection.
- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension for Visual Studio Code (recommended).

### Installation

#### **Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository link.

#### **Step 2: Open the project**

Open the downloaded project folder in Visual Studio Code.

#### **Step 3: Run the application**

Open the main HTML file using the Live Server extension.

### **Step 4: Start exploring**

Enter ingredients into the application and click **Find Recipes** to discover available recipe suggestions.

Note: An internet connection is required for API-powered ingredient suggestions and recipe searches.

## 8. Current Limitations

This project is currently a learning prototype, and there are areas that need further development.

- Recipe results depend on TheMealDB's available catalogue.
- Some traditional Kenyan meals may not be available through the external API.
- Recipe suggestions require an active internet connection.
- Reliable local food prices are not currently provided by the API.
- The current prototype does not yet provide a comprehensive Kenyan recipe database.

These limitations provide opportunities for future development.

## 9. Future Improvements

Our long-term vision is to develop Niko Na Nini? into a more locally relevant and intelligent meal-planning platform.

Planned improvements include:

- **More Kenyan recipes:** Introduce locally relevant meals such as Githeri, Mukimo, Ugali with Sukuma Wiki, Chapati, and other traditional dishes through a curated recipe collection.
- **Better ingredient matching:** Improve the matching system to prioritize recipes based on how many ingredients users already have.
- **Missing ingredient identification:** Clearly show which ingredients users may need to complete a recipe.
- **Local cost estimates:** Explore ways to provide realistic ingredient price estimates using reliable local price information.
- **Dietary preferences:** Support food preferences and dietary requirements.
- **Recipe saving:** Allow users to save their favourite recipes.
- **Improved mobile experience:** Make the application easy to use on smartphones and other devices.
- **Offline support:** Explore ways to make saved recipes accessible without an internet connection.

These improvements will help make the application more useful to households, particularly within the Kenyan context.

## 10. Project Vision

Our vision is to make meal discovery easier for everyone by connecting the food people already have with the meals they can prepare.

We believe simple technology can make everyday decisions easier. By starting with ingredients that are already available, Niko Na Nini? aims to encourage smarter meal planning, reduce avoidable food waste, and inspire people to explore new meals.

## 11. Project Status

**Status:** Initial working prototype / Under Development

This project is being developed as part of the Power Learn Project (PLP) Software Engineering learning journey.

It is an ongoing project, and the application will continue to improve through testing, user feedback, and the implementation of new features.

## 12. Feedback and Contributions

Feedback is important in improving this project.

Suggestions, ideas, and constructive feedback are welcome, particularly from people who experience challenges with meal planning and food management.

---

### Niko Na Nini?

**You already have the ingredients. Let's discover the possibilities.** 🍲
