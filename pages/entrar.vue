<script setup lang="ts">
import services from '~/services'

const step = ref<number>(1)
const phoneNumber = ref('')
const verifyCode = ref<string[]>([])
const loading = ref(false)

function sendNumberCode() {
	loading.value = true

	services.verification
		.verifyNumber('+55' + phoneNumber.value)
		.then(() => {
			step.value = 2
			console.log('Código enviado com sucesso')
		})
		.catch(() => {
			console.log('Erro ao enviar código')
		})
		.finally(() => {
			loading.value = false
		})
}

function sendVerificationCode() {
	services.verification
		.checkCode('+55' + phoneNumber.value, verifyCode.value.join(''))
		.then(() => {
			console.log('Código verificado com sucesso')
		})
		.catch(() => {
			console.log('Erro ao verificar código')
		})
		.finally(() => {
			loading.value = false
		})
}
</script>

<template>
	<div id="Entrar" class="bg-white h-screen w-screen flex items-center justify-center p-4">
		<div class="w-full max-w-xs">
			<h1 class="text-4xl text-center font-sans font-bold">Entrar</h1>

			<form class="mt-16">
				<div class="mb-12">
					<template v-if="step === 1">
						<UFormField label="Número de telefone" size="xl">
							<UInput
								placeholder="Digite seu número de telefone"
								:ui="{ root: 'w-full' }"
								variant="subtle"
								v-model="phoneNumber"
							/>
						</UFormField>
					</template>
					<template v-else-if="step === 2">
						<p class="text-center mb-8 font-medium text-base">Enviamos um código de confirmação para o seu número de telefone</p>

						<UFormField label="Código de confirmação" size="xl">
							<UPinInput
								:length="4"
								color="neutral"
								variant="subtle"
								type="number"
								otp
								:ui="{ root: 'w-full justify-center gap-4' }"
								v-model="verifyCode"
							/>
						</UFormField>
					</template>
				</div>

				<UButton v-if="step === 1" size="xl" type="button" color="neutral" block :loading="loading" @click="sendNumberCode">
					Avançar
				</UButton>
				<UButton
					v-else-if="step === 2"
					size="xl"
					type="button"
					color="neutral"
					block
					:loading="loading"
					@click="sendVerificationCode"
				>
					Entrar
				</UButton>
			</form>
		</div>
	</div>
</template>
