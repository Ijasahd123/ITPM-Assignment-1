const { test, expect } = require('@playwright/test');

test.describe('Chat Sinhala Transliteration - Assignment 1 Negative Tests', () => {

  // ==========================================
  // TEST CASE 1: Question Forms
  // ==========================================
  test('Neg 0001: System fails to correctly convert question form', async ({ page }) => {
    // 1. Navigate to the chat translator application
    await page.goto('https://www.pixelssuite.com/chat-translator');
    
    // Wait for the page to load completely
    await page.waitForLoadState('networkidle');

    // 2. Define the input and the exact CORRECT Sinhala you expect (from your Excel sheet)
    const singlishInput = 'oyata kohomada?';
    const exactCorrectSinhala = 'ඔයාට කොහොමද?'; 

    // 3. Locate the input text area and type the Singlish phrase
    // Note: 'textarea' usually targets the main typing box.
    await page.locator('textarea').first().fill(singlishInput);

    // Wait a brief moment for the application to process the text
    await page.waitForTimeout(1500); 

    // 4. Retrieve the actual generated Sinhala output from the screen
    // Note: Assuming the output appears in a secondary box or right next to it. 
    // You may need to inspect the element and replace 'textarea' with the specific ID if this grabs the wrong text.
    const actualOutput = await page.locator('textarea').nth(1).inputValue(); 
    
    // If the output isn't an input box, it might be text content:
    // const actualOutput = await page.locator('.output-class').textContent();

    // 5. Assertion: Because this is a NEGATIVE test, we EXPECT the system to FAIL.
    // Therefore, the actual output should NOT strictly equal the exact correct Sinhala.
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });


  // ==========================================
  // TEST CASE 2: Command Forms
  // ==========================================
  test('Neg 0002: System fails to correctly convert command form', async ({ page }) => {
    await page.goto('https://www.pixelssuite.com/chat-translator');
    await page.waitForLoadState('networkidle');

    // Add your data from Excel here
    const singlishInput = 'Amma kiwwa, wahama enna kiyala.';
    const exactCorrectSinhala = 'අම්මා කිව්වා, වහාම එන්න කියලා.'; 

    await page.locator('textarea').first().fill(singlishInput);
    await page.waitForTimeout(1500); 

    const actualOutput = await page.locator('textarea').nth(1).inputValue(); 
    
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });


  // ==========================================
  // TEST CASE 3: Greetings
  // ==========================================
  test('Neg 0003: System fails to correctly convert greeting', async ({ page }) => {
    await page.goto('https://www.pixelssuite.com/chat-translator');
    await page.waitForLoadState('networkidle');

    // Add your data from Excel here
    const singlishInput = 'Ayubovan! Obawa sadarayen apage hotalayata piliganimu!';
    const exactCorrectSinhala = 'ආයුබෝවන්! ඔබව සාදරයෙන් අපගේ හෝටලයට පිළිගනිමු!'; 

    await page.locator('textarea').first().fill(singlishInput);
    await page.waitForTimeout(1500); 

    const actualOutput = await page.locator('textarea').nth(1).inputValue(); 
    
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });


});

  // ==========================================
  // TEST CASE 4: Neg 0004 - Medium input
  // ==========================================
  test('Neg 0004: System fails to correctly convert medium input', async ({ page }) => {
    await page.goto('https://www.pixelssuite.com/chat-translator');
    await page.waitForLoadState('networkidle');

    const singlishInput = 'boru nokara eththa kiypn mta me welawe';
    const exactCorrectSinhala = 'මටරු නොකර ඇත්ත කියන්න මට මේ වෙලාවේ';

    await page.locator('textarea').first().fill(singlishInput);
    await page.waitForTimeout(1500);

    const actualOutput = await page.locator('textarea').nth(1).inputValue();
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });

  // ==========================================
  // TEST CASE 5: Neg 0005 - Short blessing
  // ==========================================
  test('Neg 0005: System fails to correctly convert short blessing', async ({ page }) => {
    await page.goto('https://www.pixelssuite.com/chat-translator');
    await page.waitForLoadState('networkidle');

    const singlishInput = 'suba udesanak wewa bs';
    const exactCorrectSinhala = 'සුභ උදෑසනක් වෙවා බ්ස්';

    await page.locator('textarea').first().fill(singlishInput);
    await page.waitForTimeout(1500);

    const actualOutput = await page.locator('textarea').nth(1).inputValue();
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });

  // ==========================================
  // TEST CASE 6: Neg 0006 - Short phrase
  // ==========================================
  test('Neg 0006: System fails to correctly convert short phrase', async ({ page }) => {
    await page.goto('https://www.pixelssuite.com/chat-translator');
    await page.waitForLoadState('networkidle');

    const singlishInput = 'gd mmg machn';
    const exactCorrectSinhala = 'ගුඩ් මමග් මචන්';

    await page.locator('textarea').first().fill(singlishInput);
    await page.waitForTimeout(1500);

    const actualOutput = await page.locator('textarea').nth(1).inputValue();
    expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
  });

    // ==========================================
    // TEST CASE 7: Neg 0007 - Medium help request
    // ==========================================
    test('Neg 0007: System fails to correctly convert medium help request', async ({ page }) => {
      await page.goto('https://www.pixelssuite.com/chat-translator');
      await page.waitForLoadState('networkidle');

      const singlishInput = 'ane machn mata udauwak karannakoooooo';
      const exactCorrectSinhala = 'අනේ මචං මට උදව්වක් කරන්නකෝ..';

      await page.locator('textarea').first().fill(singlishInput);
      await page.waitForTimeout(1500);

      const actualOutput = await page.locator('textarea').nth(1).inputValue();
      expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
    });

    // ==========================================
    // TEST CASE 8: Neg 0008 - Medium polite request
    // ==========================================
    test('Neg 0008: System fails to correctly convert medium polite request', async ({ page }) => {
      await page.goto('https://www.pixelssuite.com/chat-translator');
      await page.waitForLoadState('networkidle');

      const singlishInput = 'plss poddik inna man enkam balagena';
      const exactCorrectSinhala = 'පිස් පොඩ්ඩික් ඉන්න මං එනකම් බලගෙන';

      await page.locator('textarea').first().fill(singlishInput);
      await page.waitForTimeout(1500);

      const actualOutput = await page.locator('textarea').nth(1).inputValue();
      expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
    });

    // ==========================================
    // TEST CASE 9: Neg 0009 - Short thanks
    // ==========================================
    test('Neg 0009: System fails to correctly convert short thanks', async ({ page }) => {
      await page.goto('https://www.pixelssuite.com/chat-translator');
      await page.waitForLoadState('networkidle');

      const singlishInput = 'bohoma stuti maame';
      const exactCorrectSinhala = 'බොහොම ස්තුති මාමේ';

      await page.locator('textarea').first().fill(singlishInput);
      await page.waitForTimeout(1500);

      const actualOutput = await page.locator('textarea').nth(1).inputValue();
      expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
    });

    // ==========================================
    // TEST CASE 10: Neg 0010 - Short question
    // ==========================================
    test('Neg 0010: System fails to correctly convert short question', async ({ page }) => {
      await page.goto('https://www.pixelssuite.com/chat-translator');
      await page.waitForLoadState('networkidle');

      const singlishInput = 'aioo oka mokda kollo';
      const exactCorrectSinhala = 'අයියෝ ඔක මොකද්ද කොල්ලෝ';

      await page.locator('textarea').first().fill(singlishInput);
      await page.waitForTimeout(1500);

      const actualOutput = await page.locator('textarea').nth(1).inputValue();
      expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
    });

    // ==========================================
    // TEST CASE 11: Neg 0011 - Short statement
    // ==========================================
    test('Neg 0011: System fails to correctly convert short statement', async ({ page }) => {
      await page.goto('https://www.pixelssuite.com/chat-translator');
      await page.waitForLoadState('networkidle');

      const singlishInput = 'hari hari ek wthri gnne';
      const exactCorrectSinhala = 'හරි හරි එක විතරයි ගන්නේ';

      await page.locator('textarea').first().fill(singlishInput);
      await page.waitForTimeout(1500);

      const actualOutput = await page.locator('textarea').nth(1).inputValue();
      expect(actualOutput.trim()).not.toBe(exactCorrectSinhala);
    });