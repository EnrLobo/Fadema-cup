const uploadPhoto = async (file) => {
  const storageRef = ref($storage, `gallery/${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  
  await addDoc(collection($firestore, 'gallery'), {
    url: downloadURL,
    caption: 'Edição...',
    uploadedAt: new Date()
  });
};