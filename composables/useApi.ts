import type { NitroFetchOptions, NitroFetchRequest } from 'nitropack'

export const useApi = function <T>(url: string, options?: NitroFetchOptions<NitroFetchRequest>) {
	const baseURL = useRuntimeConfig().app.baseURL

	return $fetch<T>(url, {
		baseURL,
		...options,
	})
}
