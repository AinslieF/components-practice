import "./App.css";
import PersonCard from "./components/PersonCard";
import Button from "./components/Button";
import FavoriteColor from "./components/FavoriteColor";

// Imported GIFs
import aliceGif from "./assets/alice.gif";
import bobGif from "./assets/bob.gif";
import minnieGif from "./assets/minnie.gif";

function App() {
  function handleClick() {
    console.log("Button clicked!");
  }

  return (
    <div className="page-wrapper">
      <header>
        <h1>Person Cards + Buttons</h1>
      </header>

      <main>
        <div className="card-row">
          <PersonCard 
            name="Alice Wonderland" 
            age={25} 
            occupation="Explorer" 
            gif={aliceGif} 
            funFact="Loves adventures in magical lands!" 
          />
          <PersonCard 
            name="Bob Builder" 
            age={32} 
            occupation="Construction Worker" 
            gif={bobGif} 
            funFact="Can fix anything with his toolbox!" 
          />
          <PersonCard 
            name="Minnie Mouse" 
            age={21} 
            occupation="Animation Icon" 
            gif={minnieGif} 
            funFact="Always spreading joy and cuteness!" 
          />
        </div>

        <div className="buttons-row">
          <Button text="Click Me!" onClick={handleClick} />
          <Button text="Another Button" onClick={handleClick} />
        </div>

        <div className="favorites">
          <FavoriteColor color="Pink" />
          <FavoriteColor color="Lavender" />
          <FavoriteColor color="Sky Blue" />
        </div>
      </main>
    </div>
  );
}

export default App;
