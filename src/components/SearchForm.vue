<script setup lang="ts">
import { ref, computed } from 'vue'
import { VDateInput } from 'vuetify/labs/VDateInput'
import journeyData from '@/assets/journeys.json'
import trainImage from '@/assets/train.jpg'
import type { SearchFormData } from '@/types'

const from = ref('')
const to = ref('')
const departureAt = ref('')
const noChangeovers = ref(false)

const allStations = computed(() => {
  const stations = new Set<string>()
  journeyData.forEach((journey) => {
    stations.add(journey.departure_station)
    stations.add(journey.arrival_station)
  })
  return Array.from(stations).sort()
})

const emit = defineEmits<{
  (e: 'submit', data: SearchFormData): void
}>()

const handleSubmit = () => {
  emit('submit', {
    from: from.value,
    to: to.value,
    departureAt: departureAt.value,
    noChangeovers: noChangeovers.value,
  })
}
</script>

<template>
  <div class="position-relative">
    <img :src="trainImage" alt="Background image" class="bg-image" width="1920" />
    <v-row class="d-flex justify-center">
      <v-col cols="12" sm="11" md="6">
        <v-card class="ma-4">
          <v-card-title class="text-center">Search for Connections</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="handleSubmit">
              <v-autocomplete
                v-model="from"
                :items="allStations"
                label="From"
                placeholder="Departure station"
                required
              ></v-autocomplete>
              <v-autocomplete
                v-model="to"
                :items="allStations"
                label="To"
                placeholder="Arrival station"
                required
              ></v-autocomplete>
              <v-date-input
                v-model="departureAt"
                first-day-of-week="1"
                prepend-icon=""
                input-format="DD.MM.yyyy"
                required
              ></v-date-input>
              <v-checkbox v-model="noChangeovers" label="No changeovers"></v-checkbox>
              <v-col cols="12" class="text-center">
                <v-btn type="submit" color="green-lighten-1" class="px-6">Search</v-btn>
              </v-col>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
.bg-image {
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
