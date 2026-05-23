import cloudbase from '@cloudbase/js-sdk'

const app = cloudbase.init({
  env: import.meta.env.VITE_CLOUDBASE_ENV_ID,
  region: import.meta.env.VITE_CLOUDBASE_REGION || 'ap-shanghai',
  accessKey: import.meta.env.VITE_CLOUDBASE_PUBLISH_KEY,
})

// IMPORTANT: must pass { database: 'public' } to use the public schema
export const db = app.rdb({ database: 'public' })
export const auth = app.auth()
export default app

// Get access token for API calls
export async function getAccessToken(): Promise<string | null> {
  try {
    const { data, error } = await auth.getSession()
    if (error || !data) return null
    // v2 nested structure: data.session.access_token
    return data.session?.access_token || null
  } catch {
    return null
  }
}
