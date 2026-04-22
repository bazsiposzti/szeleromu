<script setup>
import { useRouter } from 'vue-router'
import { useSzeleromuStore } from '@/stores/szeleromuStore'

const store = useSzeleromuStore()
const router = useRouter()

function toronyReszletek(toronyId) {
  store.selectTorony(toronyId)
  router.push({ name: 'toronyReszletek', params: { id: toronyId } })
}
</script>

<template>
  <div v-if="store.kivalasztottMegyeId" class="mt-4">
    <div v-if="store.szurtHelyszinek.length === 0" class="alert alert-warning">
      A kiválasztott megyében nincs telepített szélerőmű
    </div>

    <div v-else>
      <h3 class="h5 mb-3">Helyszínek és tornyok:</h3>
      <!-- szűrthelyszineken végig iterálása -->
      <div
        v-for="hely in store.szurtHelyszinek"
        :key="hely.id"
        class="mb-3"
      >
        
        <div class="fw-semibold text-secondary mb-1 ps-1">
        {{ hely.nev }}
        </div>
        <!-- Helyszínekhez kapcsolódó tornyok listája -->
        <ul class="list-group mb-1">
          <li
            v-for="torony in store.getHelyszinTornyok(hely.id)"
            :key="torony.id"
            class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
            style="cursor: pointer;"
            @click="toronyReszletek(torony.id)"
          >
            <span>
              <span class="badge bg-secondary me-2">#{{ torony.id }}</span>
              {{ torony.darab }} db turbina &nbsp;·&nbsp;
              {{ torony.teljesitmeny }} kW &nbsp;·&nbsp;
              {{ torony.kezdev }}. év
            </span>
            <span class="badge bg-primary rounded-pill">Részletek</span>
          </li>
        </ul>
      </div>

      <div class="card bg-light border-info mt-4">
        <div class="card-body">
          <h4 class="card-title h6">Összesített adatok</h4>
          <p class="card-text mb-1">
            Összesen <strong>{{ store.statisztika.db }}</strong> darab torony.
          </p>
          <p class="card-text">
            Összteljesítmény: <strong>{{ store.statisztika.kw }} kW</strong>
            ({{ store.statisztika.mw }} MW).
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
