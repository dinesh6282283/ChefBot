import { useState } from "react";

export function Main() {
  //let ingredients = ["chicken", "oregano", "tomatoes"];
  let [ingredients, setIngredients] = useState([
    "chicken",
    "lemon",
    "tomatoes",
  ]);
  const ingredientsListItems = ingredients.map((ingredient) => (
    <li key={ingredient}>{ingredient}</li>
  ));
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newIngredient = formData.get("ingredient");
    setIngredients(
      (ingredients) =>
        (ingredients =
          newIngredient.length == 0
            ? ingredients
            : [...ingredients, newIngredient])
    );
  }

  return (
    <main>
      <form className="add-ingredient-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="e.g. pineapple"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      <ul>{ingredientsListItems}</ul>
    </main>
  );
}
