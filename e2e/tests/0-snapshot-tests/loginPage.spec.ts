import { test } from '@/utils/etest'
import { expect } from '@playwright/test'

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open()
})

test('renders login page desktop', async ({ loginPage }) => {
  await loginPage.emailField.fill('averylongemail@long-domain.com')
  await loginPage.passwordField.fill('mysupersecretpassword')

  await expect(loginPage.locator).toHaveScreenshot()
})

test('renders login page mobile', async ({ loginPage, switchToMobileView }) => {
  await switchToMobileView(() => loginPage.loaded())

  await loginPage.emailField.fill('averylongemail@long-domain.com')
  await loginPage.passwordField.fill('mysupersecretpassword')

  await expect(loginPage.locator).toHaveScreenshot()
})
