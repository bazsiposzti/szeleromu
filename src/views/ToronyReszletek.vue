<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSzeleromuStore } from '@/stores/szeleromuStore'

const route = useRoute()
const router = useRouter()
const store = useSzeleromuStore()

onMounted(() => {
  store.selectTorony(route.params.id)
})

const torony = computed(() => store.kivalasztottTorony)

const osszesTeljesitmeny = computed(() => {
  if (!torony.value) return 0
  return Number(torony.value.darab) * Number(torony.value.teljesitmeny)
})

function visszaLep() {
  router.push('/')
}
</script>

<template>
  <main class="container py-5">

    <button class="btn btn-outline-secondary mb-4" @click="visszaLep">
      Vissza a listához
    </button>

    
    <div v-if="!torony" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Betöltés...</span>
      </div>
      <p class="mt-3 text-muted">Adatok betöltése...</p>
    </div>

    <div v-else>
      <h1 class="text-center mb-5 text-primary">
        🌬️ Szélerőmű részletes adatok
      </h1>

      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8">

          <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">Helyszín azonosítás</h5>
            </div>
            <div class="card-body">
              <table class="table table-borderless mb-0">
                <tbody>
                  <tr>
                    <th class="w-50 text-muted">Torony azonosító</th>
                    <td><span class="badge bg-primary fs-6">{{ torony.id }}</span></td>
                  </tr>
                  <tr>
                    <th class="text-muted">Helyszín neve</th>
                    <td><strong>{{ torony.helyszin?.nev ?? '–' }}</strong></td>
                  </tr>
                  <tr>
                    <th class="text-muted">Megye</th>
                    <td>{{ torony.megye?.nev ?? '–' }}</td>
                  </tr>
                  <tr>
                    <th class="text-muted">Régió</th>
                    <td>{{ torony.megye?.regio ?? '–' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Műszaki adatok kártya -->
          <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">Műszaki adatok</h5>
            </div>
            <div class="card-body">
              <table class="table table-borderless mb-0">
                <tbody>
                  <tr>
                    <th class="w-50 text-muted">Turbinák száma</th>
                    <td>
                      <span class="badge bg-success fs-6">{{ torony.darab }} db</span>
                    </td>
                  </tr>
                  <tr>
                    <th class="text-muted">Egy turbina teljesítménye</th>
                    <td>{{ torony.teljesitmeny }} kW</td>
                  </tr>
                  <tr>
                    <th class="text-muted">Összteljesítmény</th>
                    <td>
                      <strong>{{ osszesTeljesitmeny }} kW</strong>
                      <span class="text-muted ms-2">({{ (osszesTeljesitmeny / 1000).toFixed(3) }} MW)</span>
                    </td>
                  </tr>
                  <tr>
                    <th class="text-muted">Üzembe helyezés éve</th>
                    <td>{{ torony.kezdev }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Összesítő info kártya -->
          <div class="card border-info border-2 bg-info bg-opacity-10">
            <div class="card-body text-center py-4">
              <h6 class="text-info mb-3 fw-semibold">ÖSSZESÍTŐ</h6>
              <div class="row g-3">
                <div class="col-4">
                  <div class="fs-2 fw-bold text-primary">{{ torony.darab }}</div>
                  <div class="small text-muted">turbina</div>
                </div>
                <div class="col-4">
                  <div class="fs-2 fw-bold text-success">{{ osszesTeljesitmeny }}</div>
                  <div class="small text-muted">kW összesen</div>
                </div>
                <div class="col-4">
                  <div class="fs-2 fw-bold text-warning">{{ torony.kezdev }}</div>
                  <div class="small text-muted">üzembe helyezve</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

  </main>
</template>
