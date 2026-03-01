<script setup lang="ts">
import services from '~/services'

const step = ref<1 | 2 | 3>(1)

const CODE_LENGTH = 4

const payload = ref({
	clientName: '',
	phoneNumber: '',
	booked: '',
})
const verifyCode = ref<string[]>([])

const date = ref(new Date())
const schedules = ref<{
	[key: string]: {
		available: boolean
	}
}>({
	'13:00': {
		available: true,
	},
	'13:30': {
		available: true,
	},
	'14:00': {
		available: true,
	},
	'14:30': {
		available: true,
	},
	'15:00': {
		available: true,
	},
	'15:30': {
		available: true,
	},
	'16:00': {
		available: true,
	},
})
const scheduleChosen = ref('')

const dayjs = useDayjs()

function getScheduleHours() {
	const day = dayjs(date.value).date()
	const month = dayjs(date.value).month() + 1
	const year = dayjs(date.value).year()

	services.schedule
		.getHours(day, month, year)
		.then(response => {
			Object.keys(schedules.value).forEach(key => {
				schedules.value[key] = {
					available: true,
				}
			})

			response.forEach(date => {
				const [hour, minute] = date.split(':').map(s => s.padStart(2, '0'))

				schedules.value[`${hour}:${minute}`] = {
					available: false,
				}
			})
		})
		.catch(error => {
			console.error(error)
		})
}

const isCurrentDate = computed(() => dayjs(date.value).isSame(new Date(), 'day'))

const dateFormatted = computed(() => {
	return {
		prev: isCurrentDate.value ? '' : dayjs(date.value).subtract(1, 'day').format('DD/MM'),
		current: dayjs(date.value).format('DD/MM'),
		next: dayjs(date.value).add(1, 'day').format('DD/MM'),
	}
})

function nextStep() {
	step.value++
	// if (step.value === 1) {
	// 	if (!payload.value.clientName.trim() || !payload.value.phoneNumber) {
	// 		alert('Preencha todos os campos')
	// 		return
	// 	}

	// 	services.verification
	// 		.verifyNumber('+55' + payload.value.phoneNumber)
	// 		.then(() => {
	// 			console.log('Código enviado com sucesso')
	// 			step.value = 2
	// 		})
	// 		.catch(() => {
	// 			console.log('Erro ao enviar código')
	// 		})

	// 	step.value++
	// } else if (step.value === 2) {
	// 	const verifyCode = validationInputs.value!.map(input => input.value).join('')

	// 	services.verification
	// 		.checkCode('+55' + payload.value.phoneNumber, verifyCode)
	// 		.then(() => {
	// 			console.log('Código verificado com sucesso')
	// 			step.value = 3
	// 		})
	// 		.catch(() => {
	// 			console.log('Erro ao verificar código')
	// 			alert('Código inválido')
	// 		})
	// } else if (step.value === 3) {
	// 	console.log('Agendamento realizado com sucesso')
	// 	console.log(payload.value)
	// 	console.log(scheduleChosen.value)
	// 	console.log(date.value)

	// 	payload.value.booked = dayjs(date.value)
	// 		.set('hour', Number(scheduleChosen.value.split(':')[0]))
	// 		.set('minute', Number(scheduleChosen.value.split(':')[1]))
	// 		.format('DD/MM/YYYY HH:mm:ss')

	// 	services.schedule.create({ ...payload.value, phoneNumber: '+55' + payload.value.phoneNumber }).then(payload => {
	// 		navigateTo(`/agendamento/${payload.id}`)
	// 	})
	// }
}

function prevDate() {
	if (isCurrentDate.value) return

	date.value = dayjs(date.value).subtract(1, 'day').toDate()
}

function nextDate() {
	date.value = dayjs(date.value).add(1, 'day').toDate()
}

function loadDateSchedules() {
	console.log(`Buscando horários disponíveis para o dia ${dayjs(date.value).format('DD/MM')}`)
}

watch(date, () => {
	loadDateSchedules()
	getScheduleHours()
})
</script>

<template>
	<div id="Agendamento" class="bg-gray-50 h-screen w-screen flex items-center justify-center">
		<UCard class="p-8 w-full max-w-xl">
			<h1 class="text-4xl text-center font-sans font-bold">Agendamento</h1>

			<div class="bg-neutral-200 h-[1px] rounded mt-6 mb-16"></div>

			<form>
				<template v-if="step === 1">
					<UFormField class="mb-8" label="Nome" size="xl">
						<UInput placeholder="Digite seu nome" variant="subtle" :ui="{ root: 'w-full' }" v-model="payload.clientName" />
					</UFormField>

					<UFormField class="mb-8" label="Telefone" size="xl">
						<UInput
							placeholder="Digite seu número de telefone"
							variant="subtle"
							:ui="{ root: 'w-full' }"
							v-model="payload.phoneNumber"
						/>
					</UFormField>
				</template>
				<template v-else-if="step === 2">
					<p class="text-center mb-8 text-base">Enviamos um código de confirmação para o seu número de telefone</p>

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

					<UButton class="mt-12 mb-2" size="xl" type="button" color="neutral" variant="ghost" block> Reenviar código </UButton>
				</template>
				<template v-else-if="step === 3">
					<div class="flex flex-row w-full">
						<UButton type="button" color="neutral" variant="ghost" @click="prevDate">
							<UIcon name="akar-icons-chevron-left" class="size-10" />
						</UButton>
						<div class="grid grid-cols-3 w-full text-center items-center">
							<p>{{ dateFormatted.prev }}</p>
							<p class="text-2xl font-medium">{{ dateFormatted.current }}</p>
							<p>{{ dateFormatted.next }}</p>
						</div>
						<UButton type="button" color="neutral" variant="ghost" @click="nextDate">
							<UIcon name="akar-icons-chevron-right" class="size-10" />
						</UButton>
					</div>
					<div class="max-h-80 overflow-y-auto my-4 px-8">
						<div
							v-for="(schedule, time) in schedules"
							class="relative h-16 w-full rounded-md border mb-4"
							:class="{ 'opacity-50': !schedule.available }"
						>
							<input
								type="radio"
								:value="time"
								:id="'schedule' + time"
								class="absolute top-1/2 left-1/4 translate-y-[-50%]"
								required
								v-model="scheduleChosen"
								:disabled="!schedule.available"
							/>
							<label
								:for="'schedule' + time"
								class="text-lg h-full w-full flex justify-center items-center"
								:class="{ 'cursor-pointer': schedule.available }"
							>
								{{ time }}
							</label>
						</div>
					</div>
				</template>

				<UButton class="mt-6" size="xl" type="button" color="neutral" block @click="nextStep">
					{{ step >= 3 ? 'Agendar' : 'Próximo' }}
				</UButton>
			</form>
		</UCard>
	</div>
</template>

<style></style>
