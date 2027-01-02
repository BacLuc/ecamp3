import { campFixture, CampFixtureType } from '@/utils/fixtures/domainObjects/camp'
import {
  camplistPageFixture,
  CampListPageFixtureType,
} from '@/utils/fixtures/pageObjects/campListPage'
import {
  clipboardStubFixture,
  ClipboardStubFixtureType,
} from '@/utils/fixtures/clipboardStub'
import {
  loginPageFixture,
  LoginPageFixtureType,
} from '@/utils/fixtures/pageObjects/loginPage'
import {
  profilePageFixture,
  ProfilePageFixtureType,
} from '@/utils/fixtures/pageObjects/profilePage'
import {
  registerPageFixture,
  RegisterPageFixtureType,
} from '@/utils/fixtures/pageObjects/registerPage'
import { runIdFixture, RunIdFixtureType } from '@/utils/fixtures/runId'
import { test as base } from '@playwright/test'
import {
  switchToMobileFixture,
  SwitchToMobileFixtureType,
} from '@/utils/fixtures/switchToMobileView'

const fixtureObject = {
  ...campFixture,
  ...camplistPageFixture,
  ...clipboardStubFixture,
  ...loginPageFixture,
  ...profilePageFixture,
  ...registerPageFixture,
  ...runIdFixture,
  ...switchToMobileFixture,
}

export const test = base.extend<
  CampFixtureType &
    CampListPageFixtureType &
    ClipboardStubFixtureType &
    ProfilePageFixtureType &
    RegisterPageFixtureType &
    RunIdFixtureType &
    SwitchToMobileFixtureType &
    LoginPageFixtureType
>(fixtureObject)
