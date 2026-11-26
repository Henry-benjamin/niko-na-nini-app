// TheMealDB's public test key is intended for learning and development.
const API_BASE = "https://www.themealdb.com/api/json/v1/1";
const state = { ingredients: [], ingredientCatalogue: [], recipes: [] };
const $ = (id) => document.getElementById(id);

function setStatus(message, type = "") {
  $("status").textContent = message;
  $("status").className = `status ${type}`.trim();
}

async function apiGet(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json();
}

function normalize(value) {
  return value.toLowerCase().trim().replace(/\s+/g, "_");
}

function displayName(value) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

async function loadIngredients() {
  try {
    const data = await apiGet(`${API_BASE}/list.php?i=list`);
    state.ingredientCatalogue = (data.meals || [])
      .map((item) => item.strIngredient)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    $("ingredientOptions").innerHTML = state.ingredientCatalogue
      .map((name) => `<option value="${escapeHtml(name)}"></option>`)
      .join("");

    // These common Kenyan kitchen ingredients are selected from the API catalogue.
    const preferred = [
      "Rice",
      "Chicken",
      "Beef",
      "Tomato",
      "Onion",
      "Potato",
      "Egg",
      "Garlic",
      "Carrot",
      "Beans",
    ];
    const available = preferred.filter((name) =>
      state.ingredientCatalogue.some(
        (item) => item.toLowerCase() === name.toLowerCase(),
      ),
    );
    $("suggestions").innerHTML = available
      .map(
        (name) =>
          `<button class="chip" type="button" data-ingredient="${escapeHtml(name)}">+ ${escapeHtml(name)}</button>`,
      )
      .join("");
    $("suggestions")
      .querySelectorAll("button")
      .forEach((button) => {
        button.addEventListener("click", () =>
          addIngredient(button.dataset.ingredient),
        );
      });
    setStatus(
      `Connected. Loaded ${state.ingredientCatalogue.length} ingredients from TheMealDB.`,
      "success",
    );
  } catch (error) {
    $("suggestions").innerHTML =
      '<span class="help">Ingredient suggestions could not load. You can still type ingredients manually.</span>';
    setStatus(
      "Could not connect to the recipe API. Check your internet connection and refresh the page.",
      "error",
    );
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function addIngredient(rawValue) {
  const value = rawValue
    .trim()
    .replace(/[,;]+$/g, "")
    .trim();
  if (!value) return;
  const exists = state.ingredients.some(
    (item) => normalize(item) === normalize(value),
  );
  if (exists) {
    setStatus(`${displayName(value)} is already in your list.`);
  } else {
    state.ingredients.push(value);
    renderSelectedIngredients();
    setStatus(
      `${displayName(value)} added. Add another ingredient or find recipes.`,
      "success",
    );
  }
  $("ingredientInput").value = "";
}

function renderSelectedIngredients() {
  const container = $("selectedIngredients");
  if (!state.ingredients.length) {
    container.innerHTML =
      '<span class="help">No ingredients selected yet.</span>';
    return;
  }
  container.innerHTML = state.ingredients
    .map(
      (ingredient, index) =>
        `<span class="selected-chip">${escapeHtml(displayName(ingredient))}<button type="button" data-index="${index}" aria-label="Remove ${escapeHtml(ingredient)}">×</button></span>`,
    )
    .join("");
  container.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.ingredients.splice(Number(button.dataset.index), 1);
      renderSelectedIngredients();
    });
  });
}

function extractIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) list.push({ name, measure: measure || "" });
  }
  return list;
}

async function findRecipes() {
  if (!state.ingredients.length) {
    setStatus("Please add at least one ingredient first.", "error");
    $("ingredientInput").focus();
    return;
  }

  const button = $("findButton");
  button.disabled = true;
  button.textContent = "Searching…";
  $("results").innerHTML =
    '<div class="empty">Searching recipe database…</div>';
  $("resultCount").textContent = "Checking recipes for your ingredients…";

  try {
    // The free V1 API filters one ingredient per request. We combine the
    // returned meal IDs and rank them locally by how many ingredients match.
    const responses = await Promise.all(
      state.ingredients.map(async (ingredient) => {
        const url = `${API_BASE}/filter.php?i=${encodeURIComponent(normalize(ingredient))}`;
        const data = await apiGet(url);
        return { ingredient, meals: data.meals || [] };
      }),
    );

    const matches = new Map();
    responses.forEach(({ ingredient, meals }) => {
      meals.forEach((meal) => {
        if (!matches.has(meal.idMeal))
          matches.set(meal.idMeal, { ...meal, matchedIngredients: [] });
        matches.get(meal.idMeal).matchedIngredients.push(ingredient);
      });
    });

    const ranked = [...matches.values()]
      .sort(
        (a, b) =>
          b.matchedIngredients.length - a.matchedIngredients.length ||
          a.strMeal.localeCompare(b.strMeal),
      )
      .slice(0, 12);

    if (!ranked.length) {
      state.recipes = [];
      renderRecipes();
      setStatus(
        "No recipes were found for those ingredients. Try a different ingredient or spelling.",
        "error",
      );
      return;
    }

    // Filter endpoint returns summary data. Fetch each selected meal's full
    // details to obtain its ingredients, measurements and instructions.
    const detailed = await Promise.all(
      ranked.map(async (meal) => {
        try {
          const data = await apiGet(
            `${API_BASE}/lookup.php?i=${encodeURIComponent(meal.idMeal)}`,
          );
          return data.meals?.[0] || meal;
        } catch {
          return meal;
        }
      }),
    );

    state.recipes = detailed
      .map((meal) => {
        const ingredients = extractIngredients(meal);
        const selected = state.ingredients.map(normalize);
        const matched = ingredients.filter((item) =>
          selected.some(
            (term) =>
              normalize(item.name) === term ||
              normalize(item.name).includes(term) ||
              term.includes(normalize(item.name)),
          ),
        );
        const missing = ingredients.filter((item) => !matched.includes(item));
        return { ...meal, ingredients, matched, missing };
      })
      .sort((a, b) => b.matched.length - a.matched.length);

    renderRecipes();
    setStatus(
      `Found ${state.recipes.length} recipes. Results are ranked by the number of ingredients you have.`,
      "success",
    );
  } catch (error) {
    $("results").innerHTML =
      '<div class="empty">We could not retrieve recipes right now. Please check your internet connection and try again.</div>';
    $("resultCount").textContent = "Recipe search unavailable.";
    setStatus(
      "The recipe API request failed. Please try again in a moment.",
      "error",
    );
  } finally {
    button.disabled = false;
    button.textContent = "Find recipes";
  }
}

function renderRecipes() {
  $("resultCount").textContent =
    `${state.recipes.length} recipe${state.recipes.length === 1 ? "" : "s"} found`;
  const container = $("results");
  if (!state.recipes.length) {
    container.innerHTML =
      '<div class="empty">No matching recipes to display. Try adding another ingredient.</div>';
    return;
  }
  container.innerHTML = state.recipes
    .map((meal, index) => {
      const total = meal.ingredients.length;
      const matched = meal.matched.length;
      const missingText = meal.missing
        .slice(0, 2)
        .map((item) => item.name)
        .join(", ");
      return `<article class="card" role="button" tabindex="0" data-index="${index}" aria-label="View ${escapeHtml(meal.strMeal)} recipe">
          <img src="${escapeHtml(meal.strMealThumb || "")}" alt="${escapeHtml(meal.strMeal)}" loading="lazy" onerror="this.style.display='none'">
          <div class="card-body"><h3>${escapeHtml(meal.strMeal)}</h3>
            <p class="meta">${escapeHtml(meal.strArea || "International")} cuisine${meal.strCategory ? ` · ${escapeHtml(meal.strCategory)}` : ""}</p>
            <span class="badge">You have ${matched}/${total} ingredients</span>
            ${meal.missing.length ? `<span class="badge missing">Missing: ${escapeHtml(missingText)}${meal.missing.length > 2 ? "…" : ""}</span>` : '<span class="badge">All listed ingredients available</span>'}
          </div></article>`;
    })
    .join("");
  container.querySelectorAll(".card").forEach((card) => {
    const open = () => openRecipe(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function openRecipe(index) {
  const meal = state.recipes[index];
  if (!meal) return;
  const ingredients = meal.ingredients.length
    ? meal.ingredients
        .map(
          (item) =>
            `<li>${escapeHtml(item.measure)} ${escapeHtml(item.name)}</li>`,
        )
        .join("")
    : "<li>Ingredient details are not available for this recipe.</li>";
  const instructions = (
    meal.strInstructions ||
    "Cooking instructions are not available for this recipe."
  )
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const steps =
    instructions.length > 1
      ? instructions
      : (meal.strInstructions || "").split(/(?<=[.!?])\s+/).filter(Boolean);
  $("modalContent").innerHTML = `
        <button class="close-x" type="button" aria-label="Close recipe">×</button>
        ${meal.strMealThumb ? `<img src="${escapeHtml(meal.strMealThumb)}" alt="${escapeHtml(meal.strMeal)}">` : ""}
        <h2 id="modalTitle">${escapeHtml(meal.strMeal)}</h2>
        <p>${escapeHtml(meal.strArea || "Cuisine not specified")} cuisine${meal.strCategory ? ` · ${escapeHtml(meal.strCategory)}` : ""}</p>
        <h3>Ingredients</h3><ul>${ingredients}</ul>
        <h3>Cooking instructions</h3><ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        ${meal.strSource ? `<p><a href="${escapeHtml(meal.strSource)}" target="_blank" rel="noopener">View original recipe source</a></p>` : ""}
        <div class="modal-actions"><button class="close-button" type="button">Close recipe</button></div>`;
  $("modal").classList.add("open");
  $("modalContent")
    .querySelectorAll(".close-x,.close-button")
    .forEach((button) => button.addEventListener("click", closeModal));
}

function closeModal() {
  $("modal").classList.remove("open");
}

$("addButton").addEventListener("click", () =>
  addIngredient($("ingredientInput").value),
);
$("ingredientInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addIngredient($("ingredientInput").value);
  }
  if (event.key === ",") {
    event.preventDefault();
    addIngredient($("ingredientInput").value);
  }
});
$("findButton").addEventListener("click", findRecipes);
$("clearButton").addEventListener("click", () => {
  state.ingredients = [];
  state.recipes = [];
  renderSelectedIngredients();
  renderRecipes();
  setStatus("Your ingredient list has been cleared.");
});
$("modal").addEventListener("click", (event) => {
  if (event.target === $("modal")) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

loadIngredients();
