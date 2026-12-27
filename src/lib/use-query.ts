import { useEffect, useState } from 'react'

import { http } from './http'

type Result<T> = { key: string; data?: T; failed?: boolean }

/** Loads `path` from the API, and again when the path changes or `reload` is called. */
export function useQuery<T>(path: string) {
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState<Result<T>>()
  const key = `${path}#${version}`

  useEffect(() => {
    const controller = new AbortController()
    http.get<T>(path, controller.signal).then(
      (data) => setResult({ key, data }),
      () => {
        if (!controller.signal.aborted) setResult({ key, failed: true })
      },
    )
    return () => controller.abort()
  }, [path, key])

  const current = result?.key === key ? result : undefined
  return {
    data: current?.data,
    failed: current?.failed ?? false,
    loading: !current,
    reload: () => setVersion((previous) => previous + 1),
  }
}
