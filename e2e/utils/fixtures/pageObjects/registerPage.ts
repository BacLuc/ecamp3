import { expect, Locator, Page } from '@playwright/test'
import { boxedStep } from '@/utils/decorators/boxedStep'

export const registerPageFixture = {
  registerPage: async (
    { page }: { page: Page },
    use: (registerPage: RegisterPage) => Promise<void>
  ) => {
    await use(new RegisterPage(page))
  },
}

export type RegisterPageFixtureType = {
  registerPage: RegisterPage
}

export class RegisterPage {
  constructor(
    _page: Page,
    private readonly _content = _page.locator('.v-card'),
    private readonly _title = _page.locator('h1:has-text("Create an account")'),
    private readonly _inputFields = _page.locator('input')
  ) {}

  @boxedStep
  async loaded() {
    await expect(this._title).toBeVisible()
    await expect(this._inputFields).toHaveCount(8)
    return this
  }

  get locator(): Locator {
    return this._content
  }
}
