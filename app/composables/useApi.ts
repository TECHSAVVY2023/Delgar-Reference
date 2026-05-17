export const useApi = () => {
  const config = useRuntimeConfig();
  const baseURL = typeof config.public.apiBase === 'string' ? config.public.apiBase : 'http://localhost:8000/api';
  
  const apiFetch = $fetch.create({
    baseURL,
    credentials: 'include',  // Important for sessions!
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return {
    apiFetch,
    baseURL
  };
};