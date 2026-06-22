import RecipeCard from  './RecipeCard'
import { useState,useEffect } from 'react'

function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [meals , setMeals] = useState([]);
  const [error , setError] = useState(null);
  const [searched, setSearched] = useState(false);
  async function handleSearch(){
    setSearched(true);
     setError(null);
     if (text.trim() === "") {
    setError("Please enter a recipe name")
    setMeals([]);
    return ;
  }
  setLoading(true);
    try{
          const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${text}`);
          if(!response.ok){
            throw new Error ("Couldn't fetch the data");
          }
        const data = await response.json()
        setMeals(data.meals || []);
    }catch(err){
          setError(err.message);

    }finally{
      setLoading(false);
    }

  }

 return (
  <div className="min-h-screen bg-gray-100 p-8">
    <h1 className="text-4xl font-bold text-center mb-8">
      🍽 Recipe Finder
    </h1>

    <div className="flex justify-center gap-3 mb-8">
      <input
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSearched(false);
        }}
        placeholder="Search recipes..."
        className="w-80 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
      />

      <button
        onClick={handleSearch}
        className="bg-orange-500 text-white px-5 py-3 rounded-lg hover:bg-orange-600"
      >
        🔍
      </button>
    </div>

    {error && (
      <p className="text-center text-red-500 mb-4">{error}</p>
    )}

    {loading && (
      <p className="text-center mb-4">Loading...</p>
    )}

    {searched && !loading && meals.length === 0 && (
      <p className="text-center mb-4">
        No recipes found. Try another search!
      </p>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  </div>
);
}

export default App
