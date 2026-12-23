// Préfixe un chemin avec la base du site (utile si GitHub Pages sert le site
// sous /nom-du-depot/). À utiliser pour tout lien interne et toute image locale.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
