import { test, expect } from '@playwright/test';

// Generamos un correo único o estático para la prueba
let randomEmail = `test12345678991010@gmail.com`;

// Usamos test.describe.serial para asegurar que el test de la API corra DESPUÉS de la UI
test.describe.serial('Flujo Híbrido de Usuario', () => {

  test('Flujo hibrido Creacion Usuario', async ({ page }) => {
    // Bloqueo de publicidad y trackers
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (
        url.includes('googleads') ||
        url.includes('doubleclick') ||
        url.includes('pagead2') ||
        url.includes('google-analytics') ||
        url.includes('quantserve') ||
        url.includes('facebook')
      ) {
        route.abort();
      } else {
        route.continue();
      }
    });

    await test.step('Dado que el usuario está en el formulario', async () => {
      await page.goto('https://automationexercise.com/login');
    });
    
    await test.step('Cuando ingresa datos y envía el formulario', async () => {
      await page.getByRole('textbox', { name: 'Name' }).fill('John Doe');
      await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(randomEmail);
      await page.getByRole('button', { name: 'Signup' }).click();
      
      await page.getByRole('radio', { name: 'Mr.' }).check();
      await page.getByRole('textbox', { name: 'Password *' }).fill('Prueba01');
      await page.locator('#days').selectOption('19');
      await page.locator('#months').selectOption('5');
      await page.locator('#years').selectOption('2005');
      await page.getByRole('textbox', { name: 'First name *' }).fill('Reymon Mendez');
      
      // Eliminados los .click() innecesarios antes de los .fill()
      await page.getByRole('textbox', { name: 'Last name *' }).fill('Mendez');
      await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('Direccion prueba');
      await page.getByLabel('Country *').selectOption('United States');
      await page.getByRole('textbox', { name: 'State *' }).fill('MT');
      await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('NY');
      await page.locator('#zipcode').fill('00000');
      await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('852548');
      
      await page.getByRole('button', { name: 'Create Account' }).click();
    }); // <-- Corrección: Aquí faltaba cerrar este test.step

    await test.step('Entonces la cuenta se crea exitosamente', async () => {
      await expect(page.getByText('Account Created!')).toBeVisible();
    });
  });

  test('CA2 - API Validar usuario', async ({ request }) => {
    const response = await request.get(`https://automationexercise.com/api/getUserDetailByEmail?email=${randomEmail}`);
    
    console.log('Status:', response.status());
    expect(response.ok()).toBeTruthy(); 

    const body = await response.json();
    console.log(body);
    console.log("La prueba fue exitosa por que el email es: " + body.user.email);
    
    expect(body.user).toBeDefined();
    expect(body.user.email).toBe(randomEmail);
  });
});