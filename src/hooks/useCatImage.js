import { useState, useEffect } from "react";

// asi se crea un custom hook
// diferencia entre una función es que en la función no podemos utilizar otros hooks de react
export function useCatImage({ fact }) {
  const [imageUrl, setImageUrl] = useState();
  // get image when fact changes
  useEffect(() => {
    if (!fact) return; // si no hay fact, no hacemos nada. esto depende de la inicialización del estado fact
    const threeFirstWords = fact.split(" ", 3).join(" "); // [0] el numero 3 indica el limite de elementos que va a recuperar en el array
    // const firstWord = fact.split(" ")[0]; alternativa con split y recuperar posición 0
    //si pidieran las 3 primeras palabras: const firstThreeWords = fact.split(" ").slice(0, 3).join(" ");

    fetch(
      `https://cataas.com/cat/says/${threeFirstWords}?size=50&color=red&json=true`
    )
      .then((res) => res.json())
      .then((response) => {
        const { url } = response;
        setImageUrl(url);
      });

    // getImageFact(threeFirstWords).then((newImageFact) =>
    //   setImageUrl(newImageFact)
    // ); alternativa haciendo uso de images como servicio
  }, [fact]);
  return { imageUrl };
} // caja negra que no necesitamos entender, solo saber que retorna { imageUrl: 'https://...' }