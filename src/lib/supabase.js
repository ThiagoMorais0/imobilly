import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Helper para obter URL pública de arquivo no storage
export function getStorageUrl(bucket, path) {
  if (!path) return null
  if (path.startsWith('http')) return path // Já é uma URL completa
  
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data?.publicUrl || null
}

// Helper para upload de arquivo
export async function uploadFile(bucket, path, file) {
  console.log(`Iniciando upload: bucket=${bucket}, path=${path}, size=${file.size}`)
  
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true
      })

    if (error) {
      console.error('Erro no upload:', error)
      throw error
    }
    
    console.log('Upload concluído:', data)
    return getStorageUrl(bucket, data.path)
  } catch (err) {
    console.error('Exceção no upload:', err)
    throw err
  }
}

// Helper para deletar arquivo
export async function deleteFile(bucket, path) {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([path])

  if (error) throw error
  return true
}

// Helper para listar arquivos
export async function listFiles(bucket, folder = '') {
  const { data, error } = await supabase.storage
    .from(bucket)
    .list(folder)

  if (error) throw error
  return data
}

export default supabase
