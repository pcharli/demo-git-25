export const globalVariables = {
  API_URL: 'http://127.0.0.1:8000/api',
}

export function getToken() {
  const cookies = document.cookie
  const values = cookies.split(';')
  let token
  values.forEach((value) => {
    if (value.includes('authToken')) {
      token = value.split('=').pop()
    }
  })
  console.log(token)
  return token
}
