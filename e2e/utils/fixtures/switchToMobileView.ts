import { devices, Page } from '@playwright/test'

const mobileDeviceConfig = devices['Galaxy S24']

// The loaded function will return something...this only matches with any type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SwitchToMobile = (waitAfterLoad: () => Promise<any>) => Promise<void>

export type SwitchToMobileFixtureType = {
  switchToMobileView: SwitchToMobile
}

// noinspection JSUnusedGlobalSymbols
export const switchToMobileFixture = {
  switchToMobileView: async (
    { page }: { page: Page },
    use: (a: SwitchToMobile) => Promise<void>
  ) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async function switchToMobileView(waitAfterLoad: () => Promise<any>) {
      await page.setViewportSize(mobileDeviceConfig.viewport)
      await page.reload()
      await waitAfterLoad()
    }

    await use(switchToMobileView)
  },
}
