export default defineEventHandler(async (event) => {
  // Pega o parâmetro "search" da URL (ex: /api/teams?search=Real)
  const query = getQuery(event);
  const name = query.search as string;

  if (!name || name.length < 3) return [];

  // Acessa as variáveis de ambiente privadas que configuramos no nuxt.config.ts
  const config = useRuntimeConfig();

  try {
    const data: any = await $fetch('https://api-football-v1.p.rapidapi.com/v3/teams', {
      params: { search: name },
      headers: {
        'x-rapidapi-key': config.rapidApiKey,
        'x-rapidapi-host': 'api-football-v1.p.rapidapi.com'
      }
    });

    // Retorna apenas o que importa para o front-end
    return data.response.map((item: any) => ({
      name: item.team.name,
      logo: item.team.logo
    }));
  } catch (error) {
    console.error('Erro ao buscar times:', error);
    return [];
  }
});