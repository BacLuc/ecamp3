import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test('renders register page', async ({ loginPage, page }) => {
  await loginPage.open()
  const registerPage = await loginPage.goToRegister()

  await page.screenshot()
  await expect(registerPage.locator).toHaveScreenshot()
})
