import { test as base } from '@playwright/test'
import { runIdFixture, RunIdFixtureType } from '@/utils/fixtures/runId'
import {
  loginPageFixture,
  LoginPageFixtureType,
} from '@/utils/fixtures/pageObjects/loginPage'
import {
  camplistPageFixture,
  CampListPageFixtureType,
} from '@/utils/fixtures/pageObjects/campListPage'
import {
  profilePageFixture,
  ProfilePageFixtureType,
} from '@/utils/fixtures/pageObjects/profilePage'
import {
  registerPageFixture,
  RegisterPageFixtureType,
} from '@/utils/fixtures/pageObjects/registerPage'
import { campFixture, CampFixtureType } from '@/utils/fixtures/domainObjects/camp'
import {
  clipboardStubFixture,
  ClipboardStubFixtureType,
} from '@/utils/fixtures/clipboardStub'
import {
  switchToMobileFixture,
  SwitchToMobileFixtureType,
} from '@/utils/fixtures/switchToMobileView'

const fixtureObject = {
  ...runIdFixture,
  ...loginPageFixture,
  ...camplistPageFixture,
  ...profilePageFixture,
  ...registerPageFixture,
  ...campFixture,
  ...clipboardStubFixture,
  ...switchToMobileFixture,
}

export const test = base.extend<
  LoginPageFixtureType &
    CampListPageFixtureType &
    ProfilePageFixtureType &
    RegisterPageFixtureType &
    RunIdFixtureType &
    CampFixtureType &
    ClipboardStubFixtureType &
    SwitchToMobileFixtureType
>(fixtureObject)
