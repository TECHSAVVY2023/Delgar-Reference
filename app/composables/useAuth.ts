type AuthUser = {
  id?: string
  name?: string
  email?: string
  image?: string
  usertype?: string
}

const decodeBase64Url = (value: string) => {
  let base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const pad = 4 - (base64.length % 4)
  if (pad > 0 && pad < 4) base64 += '='.repeat(pad)
  return atob(base64)
}

const parseJwtPayload = (jwt: string): AuthUser | null => {
  const parts = jwt.split('.')
  if (parts.length !== 3) return null

  const payloadPart = parts[1] ?? ''
  try {
    const rawPayload = decodeBase64Url(payloadPart)
    const jsonPayload = decodeURIComponent(
      rawPayload
        .split('')
        .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join(''),
    )
    const payload = JSON.parse(jsonPayload)
    return {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      image: payload.picture || payload.image,
      usertype: payload.usertype,
    }
  } catch (err) {
    console.error('Failed to parse JWT payload:', err)
    return null
  }
}

export const useAuth = () => {
  const user = useState<AuthUser | null>('auth_user', () => null)
  const token = useState<string | null>('auth_token', () => null)

  const isLoggedIn = computed(() => !!token.value)

  const hydrateFromStorage = () => {
    if (!process.client) return
    try {
      const storedToken = localStorage.getItem('auth_token')
      const storedUser = localStorage.getItem('auth_user')
      if (storedToken) token.value = storedToken
      if (storedUser) user.value = JSON.parse(storedUser)
    } catch (err) {
      console.warn('Unable to read auth from localStorage', err)
    }
  }

  const init = () => {
    if (!process.client) return
    hydrateFromStorage()

    // Check for token in URL query (after SSO redirect)
    const route = useRoute()
    if (route.query.token) {
      const tokenValue = Array.isArray(route.query.token) ? route.query.token[0] : route.query.token
      if (tokenValue) {
        setAuth(tokenValue)
        // Clean up URL by removing the token from the query string
        const url = new URL(window.location.href)
        url.searchParams.delete('token')
        window.history.replaceState({}, '', url.pathname + url.search)
      }
    }
  }

  const setAuth = (jwt: string) => {
    if (!process.client) return
    const userData = parseJwtPayload(jwt)
    if (!userData) {
      console.error('Invalid JWT provided to setAuth()')
      return
    }

    try {
      localStorage.setItem('auth_token', jwt)
      localStorage.setItem('auth_user', JSON.stringify(userData))
      token.value = jwt
      user.value = userData
    } catch (err) {
      console.error('Failed to save auth state to localStorage', err)
    }
  }

  const clearAuth = () => {
    if (process.client) {
      try {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      } catch (err) {
        console.warn('Failed to clear auth storage', err)
      }
    }
    token.value = null
    user.value = null
  }

  const loginWithGoogle = () => {
    if (!process.client) return
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase
    const origin = window.location.origin
    const googleUrl = `${apiBase.replace(/\/$/, '')}/auth/google/?origin=${encodeURIComponent(origin)}`
    window.location.assign(googleUrl)
  }

  const loginWithMicrosoft = () => {
    if (!process.client) return
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase
    const origin = window.location.origin
    const microsoftUrl = `${apiBase.replace(/\/$/, '')}/auth/microsoft/?origin=${encodeURIComponent(origin)}`
    window.location.assign(microsoftUrl)
  }

  const logout = () => {
    clearAuth()
    navigateTo('/client/landing')
  }

  return {
    user,
    token,
    isLoggedIn,
    init,
    setAuth,
    loginWithGoogle,
    loginWithMicrosoft,
    logout,
  }
}
