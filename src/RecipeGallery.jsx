import './RecipeGallery.css'

const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    ingredients: ["Pasta", "Eggs", "Parmesan Cheese", "Bacon", "Black Pepper"],
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Chicken Stir Fry",
    ingredients: ["Chicken Breast", "Broccoli", "Soy Sauce", "Garlic", "Ginger", "Rice"],
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Caesar Salad",
    ingredients: ["Romaine Lettuce", "Croutons", "Parmesan", "Caesar Dressing", "Lemon"],
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Margherita Pizza",
    ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Fresh Basil", "Olive Oil"],
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Beef Tacos",
    ingredients: ["Ground Beef", "Taco Shells", "Lettuce", "Tomato", "Cheddar Cheese", "Salsa"],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    title: "Chocolate Lava Cake",
    ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour"],
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop"
  }
]

function RecipeGallery() {
  return (
    <section className="recipe-gallery">
      <h2 className="gallery-title">Recipe Gallery</h2>
      <div className="gallery-grid">
        {recipes.map((recipe) => (
          <article key={recipe.id} className="recipe-card">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="recipe-image"
            />
            <div className="recipe-content">
              <h3 className="recipe-title">{recipe.title}</h3>
              <h4 className="ingredients-heading">Ingredients</h4>
              <ul className="ingredients-list">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RecipeGallery
