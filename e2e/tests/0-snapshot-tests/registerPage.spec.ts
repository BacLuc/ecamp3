import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test('renders register page', async ({ loginPage }) => {
  await loginPage.open()
  const registerPage = await loginPage.goToRegister()

  await expect(registerPage.locator).toHaveScreenshot()
})
