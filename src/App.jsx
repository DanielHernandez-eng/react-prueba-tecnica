import "./App.css";
import { useCatImage } from "./hooks/useCatImage.js";
import { useCatFact } from "./hooks/useCatFact.js";
import { Otro } from "./components/otro.jsx";
// import { getImageFact } from "./services/images.js";

export function App() {
  const { fact, refreshFact } = useCatFact();
  const { imageUrl } = useCatImage({ fact }); //<-- no puede estar dentro de una condición. siempre se debe llamar dentro del cuerpo de nuestro componente
  //se envía el fact envuelto en un objeto para que en un futuro sea mas fácil añadir más propiedades al custom hook
  //evitar nombres en custom hooks que indiquen explícitamente la tarea que realizan.
  // const [factError, setFactError] = useState();

  const handleClick = async () => {
    refreshFact();
  };

  return (
    <main>
      <h1>App de gatitos</h1>
      {/* <section> */}
      <button onClick={handleClick}>Get new fact</button>
      {fact && <p>{fact}</p>} {/* renderizado condicional */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`Image extracted from the first three words of: ${fact}`} //<-- colocar una descripción acorde a la imagen para dar una buena impresión que comprender el atributo alt
        />
      )}
      {/* </section> */}
      {/* <Otro /> */}
    </main>
  );
}
