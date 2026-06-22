export const useFootball = () => {
  const searchTeam = async (name: string) => {
    if (name.length < 3) return [];
    return await $fetch('/api/teams', { params: { search: name } });
  };
  return { searchTeam };
};