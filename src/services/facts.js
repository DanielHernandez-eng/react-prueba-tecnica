const CAT_ENDPOINT_RANDOM_FACT = "https://catfact.ninja/fact";

// get fact
export const getRandomFact = async () => {
  const res = await fetch(CAT_ENDPOINT_RANDOM_FACT);
  const data = await res.json();
  return data.fact;
  /*
    .then((res) => {
      if (!res.ok) throw new Error("Error fetching fact"); //dejar pendiente hasta que terminemos la happy path
      return res.json();
    })
    .then((data) => {
      const { fact } = data;
      setFact(fact);
    });
    .catch((err) => {
    dejar pendiente hasta que terminemos la happy path
    entra si hay error con la petición
    entra si hay error con la respuesta
    setFactError(err.message);
    });
  */
};