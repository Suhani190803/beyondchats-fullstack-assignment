const BASE_URL = "http://localhost:5000";

export const getArticles = async () => {
  const res = await fetch(`${BASE_URL}/articles`);
  const data = await res.json();
  return data; 
};
