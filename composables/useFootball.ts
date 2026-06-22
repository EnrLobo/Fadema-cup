export const useFootball = () => {
  const searchTeam = async (name: string) => {
    if (name.length < 3) return [];
    
    try {
      // Chama a nossa própria API interna
      const data = await $fetch('/api/teams', {
        params: { search: name }
      });
      
      return data;
    } catch (error) {
      console.error('Erro no composable:', error);
      return [];
    }
  };

  return { searchTeam };
};