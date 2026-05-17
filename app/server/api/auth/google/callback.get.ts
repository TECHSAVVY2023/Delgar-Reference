export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const apiBase = typeof config.public.apiBase === 'string' ? config.public.apiBase.replace(/\/$/, '') : 'http://localhost:8000/api'
  const query = getQuery(event) as Record<string, string | string[]>
  const params = new URLSearchParams()
  for (const key in query) {
    const value = query[key]
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v))
    } else if (value !== undefined) {
      params.append(key, value)
    }
  }
  const queryString = params.toString()
  return sendRedirect(event, `${apiBase}/auth/callback${queryString ? `?${queryString}` : ''}`, 302)
})
