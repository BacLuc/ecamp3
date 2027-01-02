import { expect } from '@playwright/test'
import { test } from '@/utils/etest'
import { RegisterPage } from '@/utils/fixtures/pageObjects/registerPage'

let registerPage: RegisterPage

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open()
  registerPage = await loginPage.goToRegister()
})

test('renders register page desktop', async () => {
  await expect(registerPage.locator).toHaveScreenshot()
})

test('renders register page mobile', async ({ switchToMobileView }) => {
  await switchToMobileView(() => registerPage.loaded())

  await expect(registerPage.locator).toHaveScreenshot()
})
