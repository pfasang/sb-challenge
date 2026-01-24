import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchForm from '@/components/SearchForm.vue'
import { vuetify } from '../../../vitest.setup'

vi.mock('@/assets/journeys.json', () => ({
  default: [
    { departure_station: 'London', arrival_station: 'Manchester' },
    { departure_station: 'Manchester', arrival_station: 'Leeds' },
    { departure_station: 'London', arrival_station: 'Leeds' }
  ]
}))

describe('SearchForm.vue', () => {
  const mountForm = () => mount(SearchForm, {
    global: {
      plugins: [vuetify],
      stubs: {
        VDateInput: {
          template: '<div class="mock-date-input" />',
          props: ['modelValue']
        }
      }
    }
  })

  it('computes unique and sorted stations from journey data', () => {
    const wrapper = mountForm()
    const vm = wrapper.vm

    // Manchester is in the data 3 times, but should only appear once
    // Stations should be sorted alphabetically: Leeds, London, Manchester
    expect(vm.allStations).toHaveLength(3)
    expect(vm.allStations).toEqual(['Leeds', 'London', 'Manchester'])
  })

  it('emits the correct search data on form submit', async () => {
    const wrapper = mountForm()
    const vm = wrapper.vm

    vm.from = 'London'
    vm.to = 'Leeds'
    vm.departureAt = '2026-01-24'
    vm.noChangeovers = true

    await wrapper.find('form').trigger('submit')

    const emitted = wrapper.emitted('submit')
    expect(emitted).toBeTruthy()
    expect(emitted![0][0]).toEqual({
      from: 'London',
      to: 'Leeds',
      departureAt: '2026-01-24',
      noChangeovers: true
    })
  })

  it('initializes with empty values for stations', () => {
    const wrapper = mountForm()
    const vm = wrapper.vm

    expect(vm.from).toBe('')
    expect(vm.to).toBe('')
    expect(vm.noChangeovers).toBe(false)
  })
})
