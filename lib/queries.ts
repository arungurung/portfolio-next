import { queryOptions } from '@tanstack/react-query'

export const fetchMetadata = async <T>(
  url: string,
  limit?: number
): Promise<T[] | null> => {
  const params = limit ? `?limit=${limit}` : ''

  const res = await fetch(`${url}${params}`)
  if (!res.ok) throw new Error(`Failed to fetch ${url}`)

  return res.json() as Promise<T[] | null>
}

export const contentOptions = <T>(url: string, limit?: number) => {
  return queryOptions({
    queryKey: [url, limit],
    queryFn: () => fetchMetadata<T>(url, limit),
    staleTime: 1000 * 60 * 5
  })
}
