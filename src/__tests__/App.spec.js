import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import HomeView from '../views/HomeView.vue'
import { useSzeleromuStore } from '../stores/szeleromuStore'

describe('Veszprém megye teszt', () => {

  //kiindulópont, nem befolyásolják a tesztet egymást
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('helyesen számolja Veszprém megye adatait (ID: 14)', async () => {
    const store = useSzeleromuStore()
    //homeview betöltése
    const wrapper = mount(HomeView)

    // Tesztadatok betöltése
    store.helyszinek = [
      { id: 1, nev: "Várpalota", megyeid: 14 },
      { id: 8, nev: "Szápár", megyeid: 14 },
      { id: 15, nev: "Csetény", megyeid: 14 },
      { id: 27, nev: "Pápakovácsi", megyeid: 14 }
    ]
    store.tornyok = [
      { id: 1, darab: 1, teljesitmeny: 250,  helyszinid: 1 },
      { id: 8, darab: 1, teljesitmeny: 1800, helyszinid: 8 },
      { id: 15, darab: 2, teljesitmeny: 2000, helyszinid: 15 },
      { id: 29, darab: 1, teljesitmeny: 2000, helyszinid: 27 }
    ]

    // Megye kiválasztása
    store.kivalasztottMegyeId = 14
    //változás esetén frissül
    await wrapper.vm.$nextTick()

    // Ellenőrzés
    const text = wrapper.text()
    expect(text).toContain('5 darab torony')
    expect(text).toContain('8050 kW') 
    expect(text).toContain('8.05 MW')
  })
})