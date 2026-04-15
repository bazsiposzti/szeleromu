<script setup>
import { RouterView } from 'vue-router'
import axios from 'axios';
import { useSzeleromuStore } from './stores/szeleromuStore';
import { onMounted } from 'vue';
const store = useSzeleromuStore()

onMounted(async () => {
  const [megyeResp, helyszinResp, toronyResp] = await Promise.all([
    axios.get('http://localhost:3000/megye'),
    axios.get('http://localhost:3000/helyszin'),
    axios.get('http://localhost:3000/torony')
  ]);

  store.megyek = megyeResp.data;
  store.helyszinek = helyszinResp.data;
  store.tornyok = toronyResp.data;


})
</script>

<template>
  

      <div class="container">
          <RouterView />
      </div>

</template>
