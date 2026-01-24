import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'
import SearchForm from '@/components/SearchForm.vue'
import ResultsList from '@/components/ResultsList.vue'
import { vuetify } from '../../vitest.setup'

vi.mock('@/assets/journeys.json', () => ({
  default: [
    {
      departure_station: 'London',
      arrival_station: 'Manchester',
      departure_at: '2026-01-24T10:00:00',
      changeovers: 0,
    },
    {
      departure_station: 'London',
      arrival_station: 'Manchester',
      departure_at: '2026-01-24T12:00:00',
      changeovers: 1,
    },
    {
      departure_station: 'Leeds',
      arrival_station: 'London',
      departure_at: '2026-01-25T09:00:00',
      changeovers: 0,
    },
  ],
}))

vi.mock('@/assets/train.jpg', () => ({ default: 'test-file-stub' }))

vi.mock('@/components/SearchForm.vue', () => ({
  default: {
    name: 'SearchForm',
    template: '<div class="mock-search-form"></div>',
    emits: ['submit'],
  },
}))
vi.mock('@/components/ResultsList.vue', () => ({
  default: {
    name: 'ResultsList',
    template: '<div class="mock-results-list"></div>',
    props: ['journeys'],
  },
}))

describe('App.vue', () => {
  const mountApp = () =>
    mount(App, {
      global: { plugins: [vuetify] },
    })

  it('shows welcome message and hides results initially', () => {
    const wrapper = mountApp()

    expect(wrapper.text()).toContain('Welcome to the Train Journey Planner!')
    expect(wrapper.findComponent(ResultsList).exists()).toBe(false)
  })

  it('switches to ResultsList when a search is performed', async () => {
    const wrapper = mountApp()

    await wrapper.findComponent(SearchForm).vm.$emit('submit', {
      from: 'London',
      to: 'Manchester',
      departureAt: '',
      noChangeovers: false,
    })

    expect(wrapper.findComponent(ResultsList).exists()).toBe(true)
    expect(wrapper.text()).not.toContain('Welcome to the Train Journey Planner!')
  })

  it('filters journeys correctly by station and changeovers', async () => {
    const wrapper = mountApp()

    await wrapper.findComponent(SearchForm).vm.$emit('submit', {
      from: 'London',
      to: 'Manchester',
      departureAt: '',
      noChangeovers: true,
    })

    const results = wrapper.findComponent(ResultsList)
    const filteredJourneys = results.props('journeys')

    expect(filteredJourneys).toHaveLength(1)
    expect(filteredJourneys[0].changeovers).toBe(0)
  })

  it('filters journeys by date correctly', async () => {
    const wrapper = mountApp()

    await wrapper.findComponent(SearchForm).vm.$emit('submit', {
      from: '',
      to: '',
      departureAt: '2026-01-24',
      noChangeovers: false,
    })

    const filteredJourneys = wrapper.findComponent(ResultsList).props('journeys')

    expect(filteredJourneys).toHaveLength(2)
  })
})
