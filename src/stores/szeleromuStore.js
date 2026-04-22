import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useSzeleromuStore = defineStore('szeleromu', () => {
  const megyek = ref([])
  const helyszinek = ref([])
  const tornyok = ref([])

  const kivalasztottMegyeId = ref(null)

  // 2. feladat
  //adott megyéhez tartozó helyszínek
  const szurtHelyszinek = computed(() => {
    if (!kivalasztottMegyeId.value) return []
    return helyszinek.value.filter(h => Number(h.megyeid) === Number(kivalasztottMegyeId.value))
  })

  // 3. feladat
  const statisztika = computed(() => {
    let osszDarab = 0
    let osszTeljesitmeny = 0
    //szűrthelyszínekhez tartozó tornyok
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
    // Megkeressük a tornyot az ID alapján
    const torony = tornyok.value.find(t => Number(t.id) === Number(kivalasztottToronyId.value))
    if (!torony) return null
    // A torony helyszinid-je alapján megkeressük a helyszínt
    const helyszin = helyszinek.value.find(h => Number(h.id) === Number(torony.helyszinid))
    // A helyszín megyeid-je alapján megkeressük a megyét
    const megye = helyszin ? megyek.value.find(m => Number(m.id) === Number(helyszin.megyeid)) : null
    // Visszaadjuk a torony összes eredeti adatát (...torony),
    // plusz a helyszin és megye objektumokat egybecsomagolva
    return { ...torony, helyszin, megye }
  })

  function getHelyszinTornyok(helyszinId) {
    //visszaadja egy adott helyszínhez tartozó összes tornyot.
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
