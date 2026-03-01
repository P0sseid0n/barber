// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2024-04-03',
	devtools: { enabled: false },

	ssr: false,
	css: ['~/assets/css/main.css'],

	modules: ['dayjs-nuxt', '@nuxt/ui'],

	routeRules: {
		'/agendamento': { ssr: true },
		'/agendamento/:id': { ssr: true },
	},

	ui: {
		colorMode: false,
	},
})
