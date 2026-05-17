export default (to: any) => {
  if (typeof window === 'undefined') return

  if (to.query.token) return

  const token = localStorage.getItem('auth_token')
  if (!token) {
    return { path: '/client/landing' }
  }
}
