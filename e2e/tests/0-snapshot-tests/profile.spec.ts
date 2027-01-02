import { expect } from '@playwright/test'
import { test } from '@/utils/etest'

test.beforeEach(async ({ loginPage, profilePage }) => {
  await loginPage.open()
  await loginPage.loginToCampList()
  await profilePage.goto()
})

test('renders profile page desktop', async ({ profilePage }) => {
  await expect(profilePage.content).toHaveScreenshot()
})

test('renders profile page mobile', async ({ profilePage, switchToMobileView }) => {
  await switchToMobileView(() => profilePage.loaded())

  await expect(profilePage.content).toHaveScreenshot()
})
