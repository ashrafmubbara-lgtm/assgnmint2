async function getRecipes() {
    try {

        const recipeRef = document.querySelector("#recipeName").value;

        const recipePromise = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeRef}`);

        const data = await recipePromise.json();

        const recipeDivRef = document.querySelector("#recipes");

        // Purane recipes hata do
        recipeDivRef.innerHTML = "";

        if (data.meals === null) {
            recipeDivRef.innerHTML = "<h2>No Recipe Found!</h2>";
            return;
        }

        data.meals.map((ml) => {
            recipeDivRef.innerHTML += `
                <div class="recipe-card">
                    <h2>${ml.strMeal}</h2>
                    <img src="${ml.strMealThumb}" width="200" height="200">
                    <p><b>Category:</b> ${ml.strCategory}</p>
                    <p><b>Area:</b> ${ml.strArea}</p>
                </div>
            `;
        });

    } catch (err) {
        console.log(err);
        alert("Something went wrong!");
    }
}
