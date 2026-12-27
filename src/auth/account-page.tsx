import { useAuth } from './use-auth'

export function AccountPage() {
  const { user, loginWithRedirect, logout } = useAuth()

  if (!user) {
    return (
      <>
        <h1>Account</h1>
        <p>Sign in to see your account.</p>
        <button onClick={() => loginWithRedirect()}>Sign in</button>
      </>
    )
  }

  return (
    <>
      <h1>Hello, {user.name}</h1>
      <p>{user.email}</p>
      {user.role === 'admin' && (
        <section aria-labelledby="team">
          <h2 id="team">Team</h2>
          <p>As an admin you can invite people to Paper &amp; Co.</p>
          <button className="secondary">Invite someone</button>
        </section>
      )}
      <button onClick={() => logout()}>Sign out</button>
    </>
  )
}
