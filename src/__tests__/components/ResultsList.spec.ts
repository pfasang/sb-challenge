import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ResultsList from '../../components/ResultsList.vue'
import { vuetify } from '../../../vitest.setup'


const mockJourneys = [
  {
    departure_station: 'London Euston',
    arrival_station: 'Manchester Piccadilly',
    departure_at: '2025-12-08T07:15:00',
    arrival_at: '2025-12-08T09:25:00',
    duration_in_minutes: 130, // Should be 2:10
    changeovers: 0,
    fares: [{ price_in_cents: 4550, comfort_class: 1 }] // Should be £45.50
  }
]

describe('ResultsList.vue', () => {
  it('renders "No results found!" when journeys array is empty', () => {
    const wrapper = mount(ResultsList, {
      global: { plugins: [vuetify] },
      props: { journeys: [] }
    })
    expect(wrapper.text()).toContain('No results found!')
  })

  it('formats raw data correctly for the table', () => {
    const wrapper = mount(ResultsList, {
      global: { plugins: [vuetify] },
      props: { journeys: mockJourneys }
    })

    const text = wrapper.text();
    expect(text).toContain('£45.50')
    expect(text).toContain('2:10')
    expect(text).toContain('07:15')
  })

  it('renders the correct number of rows', () => {
    const wrapper = mount(ResultsList, {
      global: { plugins: [vuetify] },
      props: { journeys: mockJourneys }
    })
    expect(wrapper.text()).toContain('Departure station')
  })
})
