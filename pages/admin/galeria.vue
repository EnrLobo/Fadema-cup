<template>
  <div class="max-w-4xl mx-auto p-6 mt-10">
    <h1 class="text-2xl font-bold mb-6">Upload para Galeria</h1>
    <input type="file" @change="handleFileChange" accept="image/*" class="mb-4" />
    <button @click="uploadPhoto" class="bg-blue-600 text-white px-4 py-2 rounded" :disabled="!file">
      Salvar Foto
    </button>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' });
const { $firestore, $storage } = useNuxtApp();
import { collection, addDoc } from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const file = ref(null);

const handleFileChange = (e) => {
  file.value = e.target.files[0];
};

const uploadPhoto = async () => {
  if (!file.value) return;
  try {
    const sRef = storageRef($storage, `gallery/${file.value.name}`);
    const snapshot = await uploadBytes(sRef, file.value);
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    await addDoc(collection($firestore, 'gallery'), {
      url: downloadURL,
      caption: 'FADEMA-CUP Edição',
      uploadedAt: new Date()
    });
    alert('Foto enviada!');
    file.value = null;
  } catch (error) {
    console.error(error);
  }
};
</script>