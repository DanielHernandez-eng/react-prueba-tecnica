// @ts-check
import { test, expect } from '@playwright/test';

// preparamos url
const CAT_PREFIX_URL = 'https://cataas.com';
const LOCALHOST_URL = 'http://localhost:5173/';

//indicamos que vaya a la url de nuestro proyecto
test('app shows random fact and image', async ({ page }) => {
  await page.goto(LOCALHOST_URL);

  //Instrucciones sobre que tiene que hacer (funciona todo con promesas)
  const text = await page.getByRole('paragraph');
  const image = await page.getByRole('img');

  const textContent = await text.textContent();
  const imageSrc = await image.getAttribute('src');

  await expect(textContent?.length).toBeGreaterThan(0);
  await expect(imageSrc?.startsWith(CAT_PREFIX_URL)).toBeTruthy();
  // await expect(imageSrc?.startsWith('hola')).toBeTruthy(); //importante verificar que el test se rompe

  /* 
    recuperar botón y haz clic en el
    verificar que el texto y la imagen no contengan el mismo texto y src que antes del clic
  */
  await page.getByRole('button').click({ button: 'left', force: true });

  await expect(text).not.toHaveText(`${textContent}`);

  await expect(image).not.toHaveAttribute('src', `${imageSrc}`);
});
