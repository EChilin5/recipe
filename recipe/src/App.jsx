import "./App.css";
import image from "./assets/image-omelette.jpeg"

function App() {
  return (
    <div className="main">
      <img className="main-dish-img"src={image} alt="sample dish"/>
      <div>
        <h1>Simple Omelette Recipe</h1>
        An easy and quick dish, perfect for any meal. This classic omelette
        combines beaten eggs cooked to perfection, optionally filled with your
        choice of cheese, vegetables, or meats.
      </div>
      <div className="prep-time">
        <h2 className="prep-time-title">Preparation time</h2>

        <ul>
          <li><span className="text-bold">Total</span>: Approximately 10 minutes</li>
          <li><span className="text-bold">Preparation</span>: 5 minutes</li>
          <li><span className="text-bold">Cooking</span>: 5 minutes</li>
        </ul>
      </div>
      <div>
        <h2 className="ingredient-title">Ingredients</h2>
        <ul>
          <li>2-3 large eggs</li>
          <li>Salt, to taste</li>
          <li>Pepper, to taste</li>
          <li>1 tablespoon of butter or oil</li>
          <li>
            Optional fillings: cheese, diced vegetables, cooked meats, herbs
          </li>
        </ul>
      </div>
      <div>
        <h2 className="instruction-title">Instructions</h2>
        <ol>
          <li>
            <span className="text-bold">Beat the eggs</span> : In a bowl, beat the eggs with a pinch of salt and
            pepper until they are well mixed. You can add a tablespoon of water
            or milk for a fluffier texture.
          </li>

          <li>
           <span className="text-bold">Heat the pan</span> : Place a non-stick frying pan over medium heat and add
            butter or oil.
          </li>

          <li>
           <span className="text-bold">Cook the omelette</span> : Once the butter is melted and bubbling, pour in
            the eggs. Tilt the pan to ensure the eggs evenly coat the surface.
          </li>

          <li>
            <span className="text-bold">Add fillings (optional)</span>: When the eggs begin to set at the edges but
            are still slightly runny in the middle, sprinkle your chosen
            fillings over one half of the omelette.
          </li>

          <li>
            <span className="text-bold">Fold and serve</span>: As the omelette continues to cook, carefully lift
            one edge and fold it over the fillings. Let it cook for another
            minute, then slide it onto a plate.
          </li>

          <li><span className="text-bold">Enjoy</span>: Serve hot, with additional salt and pepper if needed.</li>
        </ol>
      </div>
      <div>
        <h2 className="nutrition-title">Nutrition</h2>
        The table below shows nutritional values per serving without the
        additional fillings.
        <table>
          <tr>
            <th></th>
            <th></th>
          </tr>
          <tr className="th-row">
            <td className="th-col">Calories</td>
            <td className="th-col-right">277kcal</td>
          </tr>
          <tr>
            <td className="th-col">Carbs</td>
            <td className="th-col-right">0g</td>
          </tr>
          <tr>
            <td className="th-col">Protein</td>
            <td className="th-col-right">20g</td>
          </tr>
          <tr>
            <td className="th-col">Fat</td>
            <td className="th-col-right">22g</td>
          </tr>
        </table>
      </div>
      <div class="attribution">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="#">Edgar</a>.
      </div>
    </div>
  );
}

export default App;
