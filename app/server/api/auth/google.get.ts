export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const apiBase = typeof config.public.apiBase === 'string' ? config.public.apiBase.replace(/\/$/, '') : 'http://localhost:8000/api'
  return sendRedirect(event, `${apiBase}/auth/`, 302)
})
