<script setup lang="ts">
import type { Konyv } from '@/types/konyv'
import KonyvElem from './KonyvElem.vue'

// TODO 4: deklaráld a konyvek propot (típusa: Konyv[])

// TODO 5: deklaráld a visszahozta eseményt (paramétere: a könyv id-ja, number)
</script>

<template>
  <ul class="lista">
    <!-- TODO 6: a konyvek tömb minden eleméhez jelenjen meg egy KonyvElem (v-for, :key).
                 Add át neki a könyvet, és a visszahozta eseményét küldd tovább a szülőnek! -->
    <KonyvElem />
  </ul>

  <!-- Szorgalmi: ha a lista üres, jelenjen meg ez a szöveg (különben ne) -->
  <p class="ures">Minden könyvet visszahoztál! 🎉</p>
</template>

<style scoped>
.lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ures {
  text-align: center;
  color: #6b6b6b;
  font-style: italic;
}
</style>
