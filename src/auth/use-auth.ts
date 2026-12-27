import { useAcmeAuth } from './acme-auth'

const useAuth = () => useAcmeAuth()

// An object, so that the tests can replace useAuth. A named export cannot be replaced.
export default { useAuth }
