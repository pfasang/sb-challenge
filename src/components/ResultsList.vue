<script setup lang="ts">
import { computed } from 'vue'
import type { Journey } from '@/types'

const props = defineProps<{
  journeys: Journey[]
}>()

const headers = [
  { title: 'Departure station', key: 'departure_station', sortable: false },
  { title: 'Arrival station', key: 'arrival_station', sortable: false },
  { title: 'Departure time', key: 'departure_at' },
  { title: 'Arrival time', key: 'arrival_at', sortable: false },
  { title: 'Duration', key: 'duration' },
  { title: 'Changeovers', key: 'changeovers', sortable: false },
  { title: 'Price', key: 'price' },
]

const formatPrice = (priceInCents: number): string => {
  return `£${(priceInCents / 100).toFixed(2)}`
}

const formatDuration = (durationInMinutes: number): string => {
  const hours = Math.floor(durationInMinutes / 60)
  const minutes = durationInMinutes % 60
  return `${hours}:${minutes.toString().padStart(2, '0')}`
}

const formatTime = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

const items = computed(() => {
  return props.journeys.map((journey) => ({
    ...journey,
    price: journey.fares[0].price_in_cents,
    duration: journey.duration_in_minutes,

    departure_at_formatted: formatTime(journey.departure_at),
    arrival_at_formatted: formatTime(journey.arrival_at),
    duration_formatted: formatDuration(journey.duration_in_minutes),
    price_formatted: formatPrice(journey.fares[0].price_in_cents),
  }))
})
</script>

<template>
  <h2 class="text-center mb-2">Journey Results</h2>
  <v-data-table
    v-if="items.length > 0"
    :headers="headers"
    :items="items"
    :sort-by="[{ key: 'departure_at', order: 'asc' }]"
    class="elevation-1"
  >
    <template #[`item.departure_at`]="{ item }">
      {{ item.departure_at_formatted }}
    </template>

    <template #[`item.arrival_at`]="{ item }">
      {{ item.arrival_at_formatted }}
    </template>

    <template #[`item.duration`]="{ item }">
      {{ item.duration_formatted }}
    </template>

    <template #[`item.price`]="{ item }">
      {{ item.price_formatted }}
    </template>
  </v-data-table>
  <p v-else class="text-center">No results found!</p>
</template>

<style scoped></style>
