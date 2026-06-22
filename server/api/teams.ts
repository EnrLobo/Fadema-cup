export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const name = query.search;

  if (!name || name.length < 3) return [];

  const config = useRuntimeConfig();

  try {
    const data: any = await $fetch('https://api-football-v1.p.rapidapi.com/v3/teams', {
      params: { search: name },
      headers: {
        'X-RapidAPI-Key': config.rapidApiKey, // Puxa do .env
        'X-RapidAPI-Host': 'api-football-v1.p.rapidapi.com'
      }
    });

    return data.response.map((item: any) => ({
      name: item.team.name,
      logo: item.team.logo
    }));
  } catch (error) {
    return [];
  }
});