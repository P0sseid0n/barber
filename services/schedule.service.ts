export default {
	getById(uuid: string) {
		return useApi<{
			clientName: string
			phoneNumber: string
			booked: string
			id: string
		}>(`/schedules/${uuid}`)
	},

	getHours(day: number, month: number, year: number) {
		return useApi<string[]>(`/schedules/availables?day=${day}&month=${month}&year=${year}`)
	},

	create(body: { clientName: string; phoneNumber: string; booked: string }) {
		return useApi<{ id: string }>('/schedules', {
			method: 'POST',
			body,
		})
	},

	edit(payload: { id: string; booked: string }) {
		return useApi(`/schedules`, {
			method: 'PUT',
			body: payload,
			headers: {
				Authorization: `Bearer ${localStorage.getItem('barber-token')}`,
			},
		})
	},

	verifyNumber(uuid: string, phoneNumber: string) {
		return useApi(`/schedules/${uuid}/verifications`, {
			method: 'POST',
			body: { phoneNumber },
		})
	},

	checkCode(uuid: string, phoneNumber: string, codeValidation: string) {
		return useApi(`/schedules/${uuid}/verifications`, {
			method: 'PUT',
			body: { phoneNumber, codeValidation },
		})
	},
}
