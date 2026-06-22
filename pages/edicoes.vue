<template>
  <div class="max-w-7xl mx-auto p-6">
    <h1 class="text-4xl font-bold mb-8 text-white">Edições Passadas</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="edicao in editions" :key="edicao.id" 
           class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-xl">
        <div class="p-6 bg-gradient-to-r from-blue-600 to-indigo-700">
          <h2 class="text-2xl font-bold text-white">Edição {{ edicao.year }}</h2>
          <p class="text-blue-100">Sede: {{ edicao.host }}</p>
        </div>
        
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between border-b border-gray-800 pb-2">
            <span class="text-gray-400">Estádio da Final:</span>
            <span class="text-white font-medium">{{ edicao.stadium }}</span>
          </div>

          <div class="space-y-3">
            <h3 class="text-sm font-semibold uppercase text-gray-500 tracking-wider">Top 4</h3>
            <div v-for="player in edicao.top4" :key="player.rank" 
                 :class="['flex items-center p-2 rounded-lg', player.rank === 1 ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-gray-800/50']">
              <span class="w-8 font-bold text-xl" :class="player.rank === 1 ? 'text-yellow-500' : 'text-gray-400'">
                {{ player.rank }}º
              </span>
              <img :src="player.teamLogo" class="w-8 h-8 object-contain mx-3" />
              <div>
                <p class="text-white font-bold leading-tight">{{ player.playerName }}</p>
                <p class="text-gray-400 text-xs">{{ player.teamName }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { $firestore } = useNuxtApp();
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

const editions = ref([]);

onMounted(async () => {
  const q = query(collection($firestore, 'editions'), orderBy('year', 'desc'));
  const querySnapshot = await getDocs(q);
  editions.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});
</script>