<script setup>
import { onMounted } from 'vue';
import Megyevalaszto from '@/components/Megyevalaszto.vue';
import HelyszinLista from '@/components/HelyszinLista.vue';

</script>

<template>
  <main class="container py-5">
    <h1 class="text-center mb-5 text-primary">Szélerőmű Park Kezelő</h1>
    
    <div class="row justify-content-center">
      <div class="col-12 col-md-5 col-lg-3">
        
        <Megyevalaszto/>
        <HelyszinLista/>
        </div>
    </div>
  </main>
</template>