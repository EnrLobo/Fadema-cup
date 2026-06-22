export const useFootball = () => {
  const config = useRuntimeConfig();

  const searchTeam = async (name: string) => {
    if (name.length < 3) return [];
    
    // Exemplo usando fetch direto (Recomendo criar um proxy em server/api/teams.ts)
    const data = await $fetch('https://api-football-v1.p.rapidapi.com/v3/teams', {
      params: { search: name },
      headers: {
        'X-RapidAPI-Key': 'SUA_CHAVE_AQUI',
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });
    
    return data.response.map(item => ({
      name: item.team.name,
      logo: item.team.logo
    }));
  };

  return { searchTeam };
};