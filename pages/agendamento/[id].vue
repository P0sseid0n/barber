<script setup lang="ts">
import services from '~/services'

const route = useRoute()
const dayjs = useDayjs()

const showSubMenu = ref(false)
const subMenuStep = ref(1)

const phoneNumber = ref('')
const verifyCode = ref<string[]>([])

const payload = ref({
	clientName: '',
	phoneNumber: '',
	booked: '',
	id: '',
})

function handleUnlock() {
	subMenuStep.value++
	// if (subMenuStep.value === 1) {
	// 	services.schedule
	// 		.verifyNumber(payload.value.id, '+55' + phoneNumber.value)
	// 		.then(() => {
	// 			console.log('Código enviado com sucesso')
	// 			subMenuStep.value = 2
	// 		})
	// 		.catch(() => {
	// 			console.log('Erro ao enviar código')
	// 		})
	// } else {
	// 	services.schedule
	// 		.checkCode(payload.value.id, '+55' + phoneNumber.value, verifyCode.value.join(''))
	// 		.then(() => {
	// 			console.log('Código verificado com sucesso')
	// 		})
	// 		.catch(() => {
	// 			console.log('Erro ao verificar código')
	// 		})
	// }
}

function hasToken() {
	return !!localStorage.getItem('barber-token')
}

const editingDate = ref(false)

const isCurrentDate = computed(() => dayjs(date.value).isSame(new Date(), 'day'))

type Schedules = {
	[key: string]: boolean
}

const date = ref(new Date())
const scheduleChosen = ref('')
const schedulesUnavailable = ref<string[]>([])

function getSchedules() {
	const schedules = ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00']

	const formattedSchedules: Schedules = {}

	schedules.forEach(schedule => {
		formattedSchedules[schedule] = !schedulesUnavailable.value.includes(schedule)
	})

	return formattedSchedules
}

function prevDate() {
	if (isCurrentDate.value) return

	date.value = dayjs(date.value).subtract(1, 'day').toDate()
}

function nextDate() {
	date.value = dayjs(date.value).add(1, 'day').toDate()
}

const dateFormatted = computed(() => {
	return {
		prev: isCurrentDate.value ? '' : dayjs(date.value).subtract(1, 'day').format('DD/MM'),
		current: dayjs(date.value).format('DD/MM'),
		next: dayjs(date.value).add(1, 'day').format('DD/MM'),
	}
})

function editSchedule() {
	const booked = dayjs(date.value)
		.set('hour', Number(scheduleChosen.value.split(':')[0]))
		.set('minute', Number(scheduleChosen.value.split(':')[1]))
		.format('DD/MM/YYYY HH:mm:ss')

	services.schedule
		.edit({ id: payload.value.id, booked })
		.then(() => {
			console.log('Agendamento editado com sucesso')
		})
		.catch(() => {
			console.log('Erro ao editar agendamento')
		})
}

function getScheduleHours() {
	const day = dayjs(date.value).date()
	const month = dayjs(date.value).month() + 1
	const year = dayjs(date.value).year()

	services.schedule
		.getHours(day, month, year)
		.then(response => {
			schedulesUnavailable.value = response.map(date => {
				const [hour, minute] = date.split(':').map(s => s.padStart(2, '0'))

				return `${hour}:${minute}`
			})
		})
		.catch(error => {
			console.error(error)
		})
}

onMounted(() => {
	console.log(route.params.id)

	function checkUUID(uuid: string) {
		return uuid.match(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
	}

	if (checkUUID(route.params.id as string)) {
		services.schedule.getById(route.params.id as string).then(response => {
			payload.value = response
		})
	}
})

watch(date, () => {
	getScheduleHours()
})
</script>

<template>
	<div id="Agendamento" class="bg-gray-50 h-screen w-screen flex flex-col gap-8 items-center justify-center font-sans p-12">
		<UCard class="p-8 w-full max-w-xl">
			<h1 class="text-4xl text-center font-sans font-bold">Agendamento</h1>

			<div class="grid grid-cols-2">
				<div>
					<p>Cliente:</p>
					<p class="text-lg">
						{{ payload.clientName }}
					</p>
				</div>
				<div>
					<p>Data e Horário:</p>
					<p class="font-semibold text-lg">
						{{ dayjs(payload.booked).format('DD/MM/YYYY HH:mm') }}
					</p>
				</div>
			</div>
			<div v-if="editingDate">
				<h5 class="text-center text-lg mt-8 mb-4">Escolha um horário</h5>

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
						v-for="(available, time) in getSchedules()"
						class="relative h-16 w-full rounded-md border mb-4"
						:class="{ 'opacity-50': !available }"
					>
						<input
							type="radio"
							:value="time"
							:id="'schedule' + time"
							class="absolute top-1/2 left-1/4 translate-y-[-50%]"
							required
							v-model="scheduleChosen"
							:disabled="!available"
						/>
						<label
							:for="'schedule' + time"
							class="text-lg h-full w-full flex justify-center items-center"
							:class="{ 'cursor-pointer': available }"
						>
							{{ time }}
						</label>
					</div>
				</div>
				<div>
					<UButton class="mt-4" size="xl" type="button" color="neutral" block @click="editSchedule">Agendar</UButton>

					<UButton class="mt-4" size="xl" color="neutral" variant="ghost" type="button" block @click="editingDate = false"
						>Voltar</UButton
					>
				</div>
			</div>
			<div v-else class="mt-12">
				<template v-if="hasToken()">
					<UButton class="mt-8" size="xl" type="button" color="neutral" block @click="editingDate = true"> Alterar data </UButton>

					<UButton class="mt-4" size="xl" color="error" type="button" block> Desmarcar agendamento </UButton>
				</template>
				<UButton v-else class="mt-4" size="xl" color="neutral" variant="ghost" block @click="showSubMenu = !showSubMenu">
					Ver detalhes
				</UButton>

				<form v-if="showSubMenu" class="mt-8">
					<template v-if="subMenuStep === 1">
						<UFormField class="mb-8" label="Telefone" size="xl">
							<UInput
								placeholder="Digite seu número de telefone"
								variant="subtle"
								:ui="{ root: 'w-full' }"
								v-model="phoneNumber"
							/>
						</UFormField>
					</template>
					<template v-else-if="subMenuStep === 2">
						<p class="text-center mb-8 text-base">Código de confirmação enviado para o número de telefone</p>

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

					<UButton class="mt-10" size="xl" type="button" color="neutral" block @click="handleUnlock">Desbloquear</UButton>
				</form>
			</div>
		</UCard>
	</div>
</template>

<style></style>
