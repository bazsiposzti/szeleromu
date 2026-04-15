import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useSzeleromuStore = defineStore('szeleromu', () => {
  const megyek = ref([])
  const helyszinek = ref([])
  const tornyok = ref([])

  const kivalasztottMegyeId = ref(null)

  // 2. feladat
  const szurtHelyszinek = computed(() => {
    if (!kivalasztottMegyeId.value) return []
    return helyszinek.value.filter(h => Number(h.megyeid) === Number(kivalasztottMegyeId.value))
  })

  // 3. feladat
  const statisztika = computed(() => {
    let osszDarab = 0
    let osszTeljesitmeny = 0

    szurtHelyszinek.value.forEach(hely => {
      const helyiTornyok = tornyok.value.filter(t => Number(t.helyszinid) === Number(hely.id))
      helyiTornyok.forEach(t => {
        osszDarab += Number(t.darab)
        osszTeljesitmeny += (Number(t.darab) * Number(t.teljesitmeny))
      })
    })

    return {
      db: osszDarab,
      kw: osszTeljesitmeny,
      mw: (osszTeljesitmeny / 1000).toFixed(2)
    }
  })

  // 4. feladat
  const kivalasztottToronyId = ref(null)

  function selectTorony(id) {
    kivalasztottToronyId.value = Number(id)
  }

  const kivalasztottTorony = computed(() => {
    if (!kivalasztottToronyId.value) return null
    const torony = tornyok.value.find(t => Number(t.id) === Number(kivalasztottToronyId.value))
    if (!torony) return null
    const helyszin = helyszinek.value.find(h => Number(h.id) === Number(torony.helyszinid))
    const megye = helyszin ? megyek.value.find(m => Number(m.id) === Number(helyszin.megyeid)) : null
    return { ...torony, helyszin, megye }
  })

  function getHelyszinTornyok(helyszinId) {
    return tornyok.value.filter(t => Number(t.helyszinid) === Number(helyszinId))
  }

  return {
    megyek,
    helyszinek,
    tornyok,
    kivalasztottMegyeId,
    szurtHelyszinek,
    statisztika,
    kivalasztottToronyId,
    kivalasztottTorony,
    selectTorony,
    getHelyszinTornyok
  }
})
