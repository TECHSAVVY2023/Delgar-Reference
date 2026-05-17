export default defineNuxtRouteMiddleware((to) => {
  if (process.server) return

  if (!to.path.startsWith('/admin')) return

  const token = localStorage.getItem('auth_token')
  if (!token) {
    return navigateTo(process.env.DELGAR_AUTH_ORIGIN?.replace('/api/auth', '') || 'http://localhost:3000')
  }

  const decodeBase64Url = (value: string) => {
    let base64 = value.replace(/-/g, '+').replace(/_/g, '/')
    const pad = 4 - (base64.length % 4)
    if (pad > 0 && pad < 4) base64 += '='.repeat(pad)
    return atob(base64)
  }

  const parseJwtPayload = (jwt: string) => {
    const parts = jwt.split('.')
    if (parts.length !== 3) return null

    const rawPayload = decodeBase64Url(parts[1] ?? '')
    try {
      const jsonPayload = decodeURIComponent(
        rawPayload
          .split('')
          .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
          .join(''),
      )
      return JSON.parse(jsonPayload)
    } catch {
      return null
    }
  }

  const payload = parseJwtPayload(token)
  if (!payload || (payload.usertype !== 'Admin' && payload.usertype !== 'Staff')) {
    return navigateTo(process.env.DELGAR_AUTH_ORIGIN?.replace('/api/auth', '') || 'http://localhost:3000')
  }
})