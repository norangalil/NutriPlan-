
let  categoriesgrid = document.getElementById('categories-grid');
let allRecipesSection = document.getElementById('all-recipes-section');
let recipesgrid = document.getElementById('recipes-grid');
let recipescount = document.getElementById('recipes-count');
let mealDetails = document.getElementById('meal-details');
let mealcategoriessection = document.getElementById('meal-categories-section');
let searchfiltersSection= document.getElementById('search-filters-section');
let header = document.getElementById('header');
let productSection= document.getElementById('products-section');
let foodlogSection= document.getElementById('foodlog-section');
let productScannerbtn=document.getElementById('productScanner');
let foodlogbtn =document.getElementById('foodlog');
let mealsAndRecipiesBtn = document.getElementById('mealsAndRecipies')
let loggeditemslist = document.getElementById('logged-items-list');
let progressBar = document.getElementById('progressBar');
let searchinputmeal = document.getElementById('search-input');
let egyptianBtn = document.getElementById('egyptianBtn')
let allrecipesbtn = document.getElementById('allrecipesbtn')
let categories  = [];


productScannerbtn.addEventListener('click', function(e){
console.log('productsscanner clicked');
window.location.hash = 'productscanner';
 e.preventDefault();
searchfiltersSection.classList.add('hidden')
mealcategoriessection.classList.add('hidden')
allRecipesSection.classList.add('hidden')
header.classList.add('hidden')
mealDetails.classList.add('hidden')
productSection.classList.remove('hidden')
activateNavSidebar(productScannerbtn);
}
)

foodlogbtn.addEventListener('click', function(e){
 window.location.hash = 'foodlog';
 e.preventDefault();

searchfiltersSection.classList.add('hidden')
mealcategoriessection.classList.add('hidden')
allRecipesSection.classList.add('hidden')
header.classList.add('hidden')
mealDetails.classList.add('hidden')
productSection.classList.add('hidden')
foodlogSection.classList.remove('hidden')
activateNavSidebar(foodlogbtn);

displayLoggedMeals(); 
displayWeeklyOverview()

})

mealsAndRecipiesBtn.addEventListener('click', function(e){
window.location.hash = 'meals';
 e.preventDefault();

searchfiltersSection.classList.remove('hidden')
mealcategoriessection.classList.remove('hidden')
allRecipesSection.classList.remove('hidden')
header.classList.remove('hidden')
mealDetails.classList.add('hidden')
productSection.classList.add('hidden')
foodlogSection.classList.add('hidden')
 activateNavSidebar(mealsAndRecipiesBtn);

})


async function getRecipes (){
let response = await fetch('https://nutriplan-api.vercel.app/api/meals/categories')
let data = await response.json()
categories  = data.results
console.log(data);
console.log(categories);

let  recipenameBox =''

for( let namerecipe of categories  ){
recipenameBox +=`
  <div
          onclick="showMeals('${namerecipe.name}')"
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="Beef"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${namerecipe.name}</h3>
                </div>
              </div>
            </div>
`
}
categoriesgrid.innerHTML = recipenameBox
}

getRecipes()
showMeals('Chicken');

let currentMeals = [];
let nutrition;


function renderMeals(mealsArray){
    currentMeals = mealsArray;
    let recipiecardbox = '';

    for(let i = 0; i < mealsArray.length; i++){

        recipiecardbox += `
            <div
            onclick="displayMealDetails(${i})"
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${mealsArray[i].thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${mealsArray[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealsArray[i].area ? mealsArray[i].area : 'unknown'}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${mealsArray[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${mealsArray[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${mealsArray[i].area ? mealsArray[i].area : 'unknown'}
                  </span>
                </div>
              </div>
            </div>
 
`;
    }

    recipescount.innerHTML =`Showing ${mealsArray.length} recipes`;
    recipesgrid.innerHTML = recipiecardbox;
}



async function showMeals(categoryName){
let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}&page=1&limit=25`)
let specificMeal = await res.json()
console.log(specificMeal.results);
renderMeals(specificMeal.results);
}

let allMeals = [];

async function getAllMeals() {

    let categories = await fetch('https://nutriplan-api.vercel.app/api/meals/categories');

    categories = await categories.json();

    for (let category of categories.results) {

        let res = await fetch(
            `https://nutriplan-api.vercel.app/api/meals/filter?category=${category.name}&page=1&limit=25`
        );

        let data = await res.json();
        allMeals.push(...data.results);
    }
    console.log('all meals:', allMeals);
}

getAllMeals();



searchinputmeal.addEventListener('input', function(){
    if(!allMeals.length) return;
    let searchValue = this.value.toLowerCase();

    currentMeals = allMeals.filter(item =>
        item.name.toLowerCase().includes(searchValue) ||
        item.category.toLowerCase().includes(searchValue) ||
        (item.area &&
         item.area.toLowerCase().includes(searchValue))
    );
renderMeals(currentMeals);
    });


function activateFilter(activeBtn){
    document.querySelectorAll('.filter-btn').forEach(btn => {

   btn.classList.remove(
                'bg-emerald-600',
                'text-white'
            );

            btn.classList.add(
                'bg-gray-100',
                'text-gray-700'
            );
        });

    activeBtn.classList.remove(
        'bg-gray-100',
        'text-gray-700'
    );

    activeBtn.classList.add(
        'bg-emerald-600',
        'text-white'
    );
}

egyptianBtn.addEventListener('click', function(){
    activateFilter(egyptianBtn);
    let egyptianMeals = allMeals.filter(
        item => item.area === 'Egyptian'
    );
    renderMeals(egyptianMeals) 
});

allrecipesbtn.addEventListener('click', function(){
    activateFilter(allrecipesbtn);
    renderMeals(allMeals);
});


async function displayMealDetails(currentIndex){
searchfiltersSection.classList.add('hidden')
mealcategoriessection.classList.add('hidden')
allRecipesSection.classList.add('hidden')
header.classList.add('hidden')
mealDetails.classList.remove('hidden')

let ingredientsBox = "";

for (let item of currentMeals[currentIndex].ingredients) {
  ingredientsBox += `
    <div
      class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
    >
      <input
        type="checkbox"
        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
      />

      <span class="text-gray-700">
        <span class="font-medium text-gray-900">
          ${item.measure}
        </span>
        ${item.ingredient}
      </span>
    </div>
  `;
}

let instructionsBox = "";

for (let i = 0; i < currentMeals[currentIndex].instructions.length; i++) {
  instructionsBox += `
    <div
      class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div
        class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
      >
        ${i + 1}
      </div>

      <p class="text-gray-700 leading-relaxed pt-2">
        ${currentMeals[currentIndex].instructions[i]}
      </p>
    </div>
  `;
}
 nutrition = await getNutrition(currentIndex);

 const youtubeUrl = currentMeals[currentIndex].youtube;
const videoId = youtubeUrl.split("v=")[1];

mealDetails.innerHTML = `

 <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button 
          onclick="backToRecipes()"
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${currentMeals[currentIndex].thumbnail}"
                alt="${currentMeals[currentIndex].name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${currentMeals[currentIndex].category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${currentMeals[currentIndex].area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
${currentMeals[currentIndex].name}             
   </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutrition.data.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutrition.data.perServing.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
            onclick="logMealFunc(${currentIndex})"
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto">
  ${currentMeals[currentIndex].ingredients.length} items
</span>
                  
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${ingredientsBox}
                  </div>
                </div>

              <!-- Instructions -->

<div class="bg-white rounded-2xl shadow-lg p-6">
  <h2
    class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
  >
    <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
    Instructions
  </h2>

  <div class="space-y-4">
    ${instructionsBox}
  </div>
</div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="https://www.youtube.com/embed/${videoId}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600"> ${nutrition.data.perServing.calories} Cal
</p>
                    <p class="text-xs text-gray-500 mt-1">Total:${nutrition.data.totals.calories}
 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
`

}


function backToRecipes(){
searchfiltersSection.classList.remove('hidden')
mealcategoriessection.classList.remove('hidden')
allRecipesSection.classList.remove('hidden')
header.classList.remove('hidden')
mealDetails.classList.add('hidden')
}



async function getNutrition(currentIndex) {
  const ingredients = currentMeals[currentIndex].ingredients.map(
    item => `${item.measure} ${item.ingredient}`
  );
  console.log("ingredients:", ingredients);
  const response = await fetch( "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "HMdh4PcMp3lT3dSk5WVXonXF1p8MPpLWnSS1iGxB"
      },
      body: JSON.stringify({
      ingredients: ingredients
      })
    }
  );
  const data = await response.json();
  console.log("nutrition:", data);
  return data;
}


function getTodayDate() {
    let today = new Date();
    return `${today.getFullYear()}-${
        String(today.getMonth() + 1).padStart(2, '0')
    }-${
        String(today.getDate()).padStart(2, '0')
    }`;   
}

let loggedMeals=[];

function logMealFunc(currentIndex) {
loggedMeals = JSON.parse(localStorage.getItem('loggedmeals')) || [];

 let mealToLog = {
  id: currentMeals[currentIndex].id,
  name: currentMeals[currentIndex].name,
  category: currentMeals[currentIndex].category,
  area: currentMeals[currentIndex].area,
  image: currentMeals[currentIndex].thumbnail,
  servings: nutrition.data.servings,
  calories: nutrition.data.perServing.calories,
  protein: nutrition.data.perServing.protein,
  carbs: nutrition.data.perServing.carbs,
  fat: nutrition.data.perServing.fat,
  fiber: nutrition.data.perServing.fiber,
  sugar: nutrition.data.perServing.sugar,
  time: new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit'
        }),
  date: getTodayDate()
    }
  
  
  
  loggedMeals.push(mealToLog);

  localStorage.setItem('loggedmeals' ,  JSON.stringify(loggedMeals))

  Swal.fire({
    icon: 'success',
    title: 'Meal Logged!',
    html: `
        <p class="text-lg">
            ${mealToLog.name}
            (${mealToLog.servings} serving)
            has been added to your daily log.
        </p>

        <p class="text-2xl font-bold text-green-600 mt-4">
            +${mealToLog.calories} calories
        </p>
    `,
   
});
  
  console.log(mealToLog)
  };



 let today = new Date();

document.getElementById('foodlog-date').innerHTML =
    today.toLocaleDateString(
        'en-US',
        {
            weekday: 'long',
            month: 'short',
            day: 'numeric'
        }
    );


let clearBtn =document.getElementById('clear-foodlog'); 
clearBtn.addEventListener('click', function(){
    loggedMeals = [];
    localStorage.removeItem('loggedmeals');
    displayLoggedMeals();
    displayWeeklyOverview();
});

  function displayLoggedMeals() {
    loggedMeals =
        JSON.parse(
            localStorage.getItem('loggedmeals')
        ) || [];

  document.getElementById('logged-items-title').innerHTML = `Logged Items (${loggedMeals.length})`;
if(loggedMeals.length){
    clearBtn.style.display = 'block';
}else{
    clearBtn.style.display = 'none';
}

    let box = '';

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    for (const item of loggedMeals) {
console.log(item);
        totalCalories += item.calories;
        totalProtein += item.protein;
        totalCarbs += item.carbs;
        totalFat += item.fat;

                box+=`
   <div id="logged-items-list" class="space-y-2">
                <!-- Empty State -->
                
                <div class=" mb-[10px] bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between hover:shadow-md transition-all">

  <!-- Left Side -->
  <div class="flex items-center gap-5">
    
    <!-- Image -->
    <img
      src="${item.image}"
      alt="${item.name}"
      class="w-20 h-20 rounded-2xl object-cover"
    />

    <!-- Info -->
    <div>
      <h3 class="text-xl font-bold text-gray-900">
        ${item.name}
      </h3>

      <div class="flex items-center gap-3 mt-1">
        <span class="text-gray-500 text-md"> ${item.servings} serving</span>

        <span class="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>

        <span class="text-emerald-600 font-medium text-md">
          Recipe
        </span>
      </div>

      <p class="text-gray-400 mt-1 text-lg">
        ${item.time}
      </p>
    </div>
  </div>

  <!-- Right Side -->
  <div class="flex items-center gap-6">

    <!-- Calories -->
    <div class="text-center">
      <h2 class="text-lg font-bold text-emerald-600">
          ${item.calories}
      </h2>
      <p class="text-gray-500">
        kcal
      </p>
    </div>

    <!-- Protein -->
    <div class=" px-4 py-2 rounded-xl">
      <span class="text-gray-500 text-md font-semibold">
        ${item.protein}g P
      </span>
    </div>

    <!-- Carbs -->
    <div class="bg-yellow-50 px-4 py-2 rounded-xl">
      <span class="text-gray-500 text-md font-semibold">
        ${item.carbs}g C
      </span>
    </div>

    <!-- Fat -->
    <div class=" px-4 py-2 rounded-xl">
      <span class="text-gray-500 text-md font-semibold">
        ${item.fat}g F
      </span>
    </div>

    <!-- Delete -->
    <button
      onclick="deleteLoggedMeal(${item.id})"
      class="text-gray-400 hover:text-red-500 transition-colors"
    >
      <i class="fa-solid fa-trash text-md"></i>
    </button>

  </div>
</div>
              </div>

          `
    }

    document.getElementById('calories-total').innerHTML =
        `${totalCalories} / 2000 kcal`;

    document.getElementById('protein-total').innerHTML =
        `${totalProtein} / 50 g`;

    document.getElementById('carbs-total').innerHTML =
        `${totalCarbs} / 250 g`;

    document.getElementById('fat-total').innerHTML =
        `${totalFat} / 65 g`;

let caloriesPercent =
    Math.min((totalCalories / 2000) * 100, 100);

let proteinPercent =
    Math.min((totalProtein / 50) * 100, 100);

let carbsPercent =
    Math.min((totalCarbs / 250) * 100, 100);

let fatPercent =
    Math.min((totalFat / 65) * 100, 100);


document.getElementById('calories-percentage').style.width =
    `${caloriesPercent}%`;

document.getElementById('protein-percentage').style.width =
    `${proteinPercent}%`;

document.getElementById('carbs-percentage').style.width =
    `${carbsPercent}%`;

document.getElementById('fat-percentage').style.width =
    `${fatPercent}%`;

    loggeditemslist.innerHTML =
        loggedMeals.length
            ? box
            : `
 <div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div> 

            `;
}


function deleteLoggedMeal(mealId) {
  // console.log('deleting meal');
  
  loggedMeals = loggedMeals.filter(
    item => String(item.id) !== String(mealId)
);
    localStorage.setItem('loggedmeals', JSON.stringify(loggedMeals));
    displayLoggedMeals();
    displayWeeklyOverview();
} 





function getWeeklyOverview() {
    let weekData = [];
    for(let meal of loggedMeals){
    let found = false;
    for(let day of weekData){
    if(day.date === meal.date){
    day.calories += Number(meal.calories);
  day.items++;
     found = true;
      break;
            }
        }

        if(!found){
            let date = new Date(
                meal.date + 'T12:00:00'
            );
            weekData.push({
                date: meal.date,
                dayName: date.toLocaleDateString(
                    'en-US',
                    { weekday: 'short' }
                ),

                dayNumber: date.getDate(),
                calories: Number(meal.calories),
                items: 1,
                isToday: meal.date === getTodayDate()
            });
        }
    }

    return weekData;
}

function displayWeeklyOverview() {

    let weeklyData = getWeeklyOverview();

    document.getElementById('weekly-chart').innerHTML =
        weeklyData.map(day => `
            <div class="
                rounded-xl
                p-4
                text-center
                ${day.isToday
                    ? 'bg-indigo-100'
                    : 'bg-white border border-gray-100'}
            ">

                <p class="text-gray-500 text-sm">
                    ${day.dayName}
                </p>

                <h2 class="text-3xl font-bold mt-2">
                    ${day.dayNumber}
                </h2>

                <div class="mt-6">
                    <p class="text-3xl font-bold text-green-500">
                        ${day.calories}
                    </p>

                    <p class="text-gray-400 text-sm">
                        kcal
                    </p>
                </div>

                <p class="text-gray-400 text-sm mt-4">
                    ${day.items} item${day.items !== 1 ? 's' : ''}
                </p>

            </div>
        `).join('');
}



let productSearchInput = document.getElementById("product-search-input");
let searchProductBtn = document.getElementById("search-product-btn");
let barcodeInput = document.getElementById("barcode-input");
let lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
let productsGrid =  document.getElementById("products-grid");
let productsCount = document.getElementById("products-count");


class ProductScanner {
    constructor() {

        this.productSearchInput = productSearchInput;
        this.searchProductBtn = searchProductBtn;
        this.barcodeInput =  barcodeInput;
        this.lookupBarcodeBtn = lookupBarcodeBtn;
        this.productsGrid = productsGrid;
        this.productsCount = productsCount;
        this.scannedMeals =
            JSON.parse(  localStorage.getItem(
                    "scannedMeals"
                ) ) || [];
              
        this.displayProducts(
            this.scannedMeals
        );

        this.lookupBarcodeBtn .addEventListener( "click", () => {
        const barcode =  this.barcodeInput.value.trim();
        if (barcode) {
    this.searchByBarcode(barcode);     
   }}
 );
               
        this.searchProductBtn.addEventListener("click", () => {
         const query = this.productSearchInput .value.trim();
        if (query) {
           this.searchProducts(query);
          }}
          );   
    }

   async searchByBarcode(barcode) {
   const response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);  
   const data =await response.json();   
   console.log(data);
   this.addProductToLog(data.result);
    }


   async searchProducts(query) {
        const response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${query}&page=1&limit=24` );
        const data = await response.json();
        console.log(data);
        if (!data.results.length) {
            return;
        }
        this.addProductToLog(
            data.results[0]
        );
}


    addProductToLog(product){

        const exists = this.scannedMeals.some( item => item.barcode === product.barcode );

        if(exists){
            return;
        }

        this.scannedMeals.push(product);
        
        localStorage.setItem("scannedMeals", JSON.stringify(this.scannedMeals)   
        );

        this.displayProducts(this.scannedMeals);
    }


    displayProducts(products){

        this.productsCount.textContent =
        `${products.length} products`;

        let cartona = "";

        products.forEach(product => {
            cartona += `
            <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${product.barcode}"
            >

                <div
                    class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >

                    <img
                        class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <div
                        class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                    >
                        Nutri-Score ${product.nutritionGrade}
                    </div>

                    <div
                        class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    >
                        ${product.novaGroup}
                    </div>

                </div>

                <div class="p-4">

                    <p
                        class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                    >
                        ${product.brand}
                    </p>

                    <h3
                        class="font-bold text-gray-900 mb-2 line-clamp-2"
                    >
                        ${product.name}
                    </h3>

                    <div
                        class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                    >
                        <span>
                            <i class="fa-solid fa-barcode mr-1"></i>
                            ${product.barcode}
                        </span>

                        <span>
                            <i class="fa-solid fa-fire mr-1"></i>
                            ${product.nutrients.calories}
                            kcal
                        </span>
                    </div>

                    <div class="grid grid-cols-4 gap-1 text-center">

                        <div class="bg-emerald-50 rounded p-1.5">
                            <p class="text-xs font-bold text-emerald-700">
                                ${product.nutrients.protein.toFixed(2)}g
                            </p>
                            <p class="text-[10px] text-gray-500">
                                Protein
                            </p>
                        </div>

                        <div class="bg-blue-50 rounded p-1.5">
                            <p class="text-xs font-bold text-blue-700">
                                ${product.nutrients.carbs.toFixed(2)}g
                            </p>
                            <p class="text-[10px] text-gray-500">
                                Carbs
                            </p>
                        </div>

                        <div class="bg-purple-50 rounded p-1.5">
                            <p class="text-xs font-bold text-purple-700">
                                ${product.nutrients.fat.toFixed(2)}g
                            </p>
                            <p class="text-[10px] text-gray-500">
                                Fat
                            </p>
                        </div>

                        <div class="bg-orange-50 rounded p-1.5">
                            <p class="text-xs font-bold text-orange-700">
                                ${product.nutrients.sugar.toFixed(2)}g
                            </p>
                            <p class="text-[10px] text-gray-500">
                                Sugar
                            </p>
                        </div>

                    </div>

                </div>

            </div>
            `;
        });

        this.productsGrid.innerHTML = cartona;

    }
}

const productScanner = new ProductScanner();



function activateNavSidebar(activeBtn){
      document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove(
                'bg-emerald-50',
                'text-emerald-700'
            );
            link.classList.add(
                'text-gray-600'
            );
        });

    let activeLink =activeBtn.querySelector('.nav-link');
    activeLink.classList.remove(
        'text-gray-600'
    );
    activeLink.classList.add(
        'bg-emerald-50',
        'text-emerald-700'
    );
}