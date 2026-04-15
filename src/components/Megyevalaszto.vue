<script setup>
import { useSzeleromuStore } from '@/stores/szeleromuStore';

const store = useSzeleromuStore();

</script>

<template>
    <div class="mb-4">
        <label for="megyeSelect" class="form-label fw-bold" >Válassz megyét:</label>

        <select 
        id="megyeSelect"
        class="form-select border-primary"
        v-model="store.kivalasztottMegyeId">
        
        <option :value="null" disabled>
            Kérlek, válassz egy megyét...
        </option>

        <option v-for="megye in store.megyek" :key="megye.id" :value="megye.id">{{ megye.nev }} ({{ megye.regio }})
        </option>
        </select>
    </div>
</template>