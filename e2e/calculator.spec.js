import { test, expect } from '@playwright/test';

test.describe('Калькулятор', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/calculator.html');
  });

  async function getDisplay(page) {
    return page.locator('#display');
  }

  async function clickButton(page, label) {
    await page.getByRole('button', { name: label, exact: true }).click();
  }

  test('отображает начальное значение 0', async ({ page }) => {
    const display = await getDisplay(page);
    await expect(display).toHaveText('0');
  });

  test('вводит однозначное число через кнопки', async ({ page }) => {
    await clickButton(page, '5');
    await expect(await getDisplay(page)).toHaveText('5');
  });

  test('вводит многозначное число через кнопки', async ({ page }) => {
    await clickButton(page, '1');
    await clickButton(page, '2');
    await clickButton(page, '3');
    await expect(await getDisplay(page)).toHaveText('123');
  });

  test('вводит десятичное число', async ({ page }) => {
    await clickButton(page, '3');
    await clickButton(page, '.');
    await clickButton(page, '1');
    await clickButton(page, '4');
    await expect(await getDisplay(page)).toHaveText('3.14');
  });

  test('складывает два числа и показывает результат', async ({ page }) => {
    await clickButton(page, '2');
    await clickButton(page, '+');
    await clickButton(page, '3');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('5');
  });

  test('вычитает два числа и показывает результат', async ({ page }) => {
    await clickButton(page, '1');
    await clickButton(page, '0');
    await clickButton(page, '-');
    await clickButton(page, '4');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('6');
  });

  test('умножает два числа и показывает результат', async ({ page }) => {
    await clickButton(page, '6');
    await clickButton(page, '×');
    await clickButton(page, '7');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('42');
  });

  test('делит два числа и показывает результат', async ({ page }) => {
    await clickButton(page, '1');
    await clickButton(page, '5');
    await clickButton(page, '/');
    await clickButton(page, '3');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('5');
  });

  test('выполняет выражение с несколькими операциями', async ({ page }) => {
    await clickButton(page, '2');
    await clickButton(page, '+');
    await clickButton(page, '3');
    await clickButton(page, '×');
    await clickButton(page, '4');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('14');
  });

  test('показывает ошибку при делении на ноль', async ({ page }) => {
    await clickButton(page, '8');
    await clickButton(page, '/');
    await clickButton(page, '0');
    await clickButton(page, '=');

    await expect(await getDisplay(page)).toHaveText('Ошибка');
  });

  test('сбрасывает дисплей кнопкой C', async ({ page }) => {
    await clickButton(page, '9');
    await clickButton(page, '9');
    await clickButton(page, 'C');

    await expect(await getDisplay(page)).toHaveText('0');
  });

  test('удаляет последний символ кнопкой ⌫', async ({ page }) => {
    await clickButton(page, '1');
    await clickButton(page, '2');
    await clickButton(page, '3');
    await clickButton(page, '⌫');

    await expect(await getDisplay(page)).toHaveText('12');
  });

  test('позволяет ввести новое выражение после вычисления', async ({ page }) => {
    await clickButton(page, '5');
    await clickButton(page, '+');
    await clickButton(page, '5');
    await clickButton(page, '=');
    await expect(await getDisplay(page)).toHaveText('10');

    await clickButton(page, '3');
    await expect(await getDisplay(page)).toHaveText('3');
  });
});
