/* ejemplo get image como servicio
export const getImageFact = async (threeFirstWords) => {
  const CAT_ENDPOINT_FACT_IMAGE = `https://cataas.com/cat/says/${threeFirstWords}?size=50&color=red&json=true`;
  const res = await fetch(CAT_ENDPOINT_FACT_IMAGE);
  const data = await res.json();
  return data.url;
};
*/