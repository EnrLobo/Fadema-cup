<template>
  <div class="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
    <h1 class="text-2xl font-bold mb-6">Cadastrar Nova Edição</h1>
    
    <form @submit.prevent="saveEdition" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <input v-model="form.year" type="number" placeholder="Ano da Edição" class="input-style" />
        <input v-model="form.host" type="text" placeholder="Sede (Casa de quem?)" class="input-style" />
        <input v-model="form.stadium" type="text" placeholder="Estádio da Final" class="input-style" />
      </div>

      <div v-for="i in 4" :key="i" class="p-4 border rounded bg-gray-50">
        <h3 class="font-bold mb-2">{{ i }}º Colocado</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input v-model="form.top4[i-1].playerName" placeholder="Nome do Jogador" class="input-style" />
          
          <!-- Busca de Time -->
          <div class="relative">
            <input 
              v-model="searchQueries[i-1]" 
              @input="handleSearch(i-1)"
              placeholder="Buscar Time..." 
              class="input-style"
            />
            <div v-if="searchResults[i-1]?.length" class="absolute z-10 w-full bg-white border rounded shadow-lg max-h-40 overflow-y-auto">
              <div v-for="team in searchResults[i-1]" :key="team.name" 
                   @click="selectTeam(i-1, team)"
                   class="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                <img :src="team.logo" class="w-6 h-6" /> {{ team.name }}
              </div>
            </div>
          </div>

          <div v-if="form.top4[i-1].teamLogo" class="flex items-center gap-2 text-sm italic">
            <img :src="form.top4[i-1].teamLogo" class="w-6 h-6" />
            {{ form.top4[i-1].teamName }}
          </div>
        </div>
      </div>

      <button type="submit" class="w-full py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700">
        Salvar Edição
      </button>
    </form>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' });
const { searchTeam } = useFootball();
const { $firestore } = useNuxtApp();
import { collection, addDoc } from 'firebase/firestore';

const searchQueries = ref(['', '', '', '']);
const searchResults = ref([[], [], [], []]);

const form = ref({
  year: null,
  host: '',
  stadium: '',
  top4: [
    { rank: 1, playerName: '', teamName: '', teamLogo: '' },
    { rank: 2, playerName: '', teamName: '', teamLogo: '' },
    { rank: 3, playerName: '', teamName: '', teamLogo: '' },
    { rank: 4, playerName: '', teamName: '', teamLogo: '' }
  ]
});

const handleSearch = async (index) => {
  if (searchQueries.value[index].length > 2) {
    searchResults.value[index] = await searchTeam(searchQueries.value[index]);
  }
};

const selectTeam = (index, team) => {
  form.value.top4[index].teamName = team.name;
  form.value.top4[index].teamLogo = team.logo;
  searchQueries.value[index] = team.name;
  searchResults.value[index] = [];
};

const saveEdition = async () => {
  try {
    await addDoc(collection($firestore, 'editions'), {
      ...form.value,
      createdAt: new Date()
    });
    alert('Sucesso!');
    // Resetar form...
  } catch (e) {
    console.error(e);
  }
};
</script>

<style scoped>
.input-style { @apply w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none; }
</style>