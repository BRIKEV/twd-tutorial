import Sinon from 'sinon'
import { expect, screenDom, twd, userEvent } from 'twd-js'
import { afterEach, beforeEach, describe, it } from 'twd-js/runner'

import type { AcmeUser } from '../auth/acme-auth'
import auth from '../auth/use-auth'

const admin: AcmeUser = { name: 'Ada', email: 'ada@example.com', role: 'admin' }
const member: AcmeUser = { name: 'Grace', email: 'grace@example.com', role: 'member' }

const signInAs = (user: AcmeUser | null) => {
  const session = { user, loginWithRedirect: Sinon.spy(), logout: Sinon.spy() }
  Sinon.stub(auth, 'useAuth').returns(session)
  return session
}

describe('Account', () => {
  beforeEach(() => {
    Sinon.restore()
    twd.clearRequestMockRules()
  })

  // The other test files need the real useAuth back.
  afterEach(() => {
    Sinon.restore()
  })

  it('sends a visitor to the login page', async () => {
    const session = signInAs(null)
    await twd.visit('/account')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Sign in' }))
    expect(session.loginWithRedirect.calledOnce).to.equal(true)
  })

  it('shows the team section to an admin', async () => {
    signInAs(admin)
    await twd.visit('/account')

    twd.should(await screenDom.findByRole('heading', { name: 'Hello, Ada' }), 'be.visible')
    twd.should(await screenDom.findByRole('region', { name: 'Team' }), 'be.visible')
  })

  it('hides the team section from a member', async () => {
    signInAs(member)
    await twd.visit('/account')

    twd.should(await screenDom.findByRole('heading', { name: 'Hello, Grace' }), 'be.visible')
    expect(screenDom.queryByRole('region', { name: 'Team' })).to.equal(null)
  })

  it('signs out', async () => {
    const session = signInAs(member)
    await twd.visit('/account')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Sign out' }))
    expect(session.logout.calledOnce).to.equal(true)
  })
})
