function RecipeCard({ meal }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">
          {meal.strMeal}
        </h2>

        <p className="text-gray-500 mt-1">
          {meal.strCategory}
        </p>

        <p className="text-sm text-gray-400 mt-2">
          🌍 {meal.strArea}
        </p>
      </div>
    </div>
  );
}

export default RecipeCard;
