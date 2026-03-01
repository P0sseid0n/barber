export default {
	verifyNumber(phoneNumber: string) {
		return useApi('/verification', {
			method: 'POST',
			body: { phoneNumber },
		})
	},

	checkCode(phoneNumber: string, codeValidation: string) {
		return useApi('/verification', {
			method: 'PUT',
			body: { phoneNumber, codeValidation },
		})
	},
}
