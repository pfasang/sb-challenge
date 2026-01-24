<script setup lang="ts">
import { ref, computed } from 'vue'
import SearchForm from '@/components/SearchForm.vue'
import ResultsList from '@/components/ResultsList.vue'
import journeyData from '@/assets/journeys.json'
import trainImage from '@/assets/train.jpg'
import type { SearchFormData } from '@/types'

const searchCriteria = ref({
  from: '',
  to: '',
  departureAt: '',
  noChangeovers: false,
})

const handleSearch = (formData: SearchFormData) => {
  searchCriteria.value = { ...formData }
}

const filteredJourneys = computed(() => {
  return journeyData.filter((journey) => {
    if (searchCriteria.value.noChangeovers && journey.changeovers !== 0) {
      return false
    }

    if (searchCriteria.value.from && journey.departure_station !== searchCriteria.value.from) {
      return false
    }

    if (searchCriteria.value.to && journey.arrival_station !== searchCriteria.value.to) {
      return false
    }

    if (searchCriteria.value.departureAt) {
      const searchDate = new Date(searchCriteria.value.departureAt)
      const journeyDate = new Date(journey.departure_at)

      if (
        searchDate.getFullYear() !== journeyDate.getFullYear() ||
        searchDate.getMonth() !== journeyDate.getMonth() ||
        searchDate.getDate() !== journeyDate.getDate()
      ) {
        return false
      }
    }

    return true
  })
})

const hasSearched = computed(() => {
  return (
    searchCriteria.value.from !== '' ||
    searchCriteria.value.to !== '' ||
    searchCriteria.value.departureAt !== ''
  )
})
</script>

<template>
  <v-app>
    <v-main>
      <v-img
        class="bg-green-lighten-1 mb-2 d-flex align-center justify-center"
        :src="trainImage"
        cover
      >
        <SearchForm @submit="handleSearch" />
      </v-img>
      <v-container>
        <div v-if="hasSearched">
          <ResultsList :journeys="filteredJourneys" />
        </div>
        <v-row v-else class="justify-center text-center">
          <v-col cols="10">
            <h1>Welcome to the Train Journey Planner!</h1>
            <p>Use the search form above to find available journeys.</p>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style>
body {
  margin: 0;
  padding: 0;
}
</style>
