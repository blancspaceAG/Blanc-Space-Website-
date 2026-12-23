// La vidéo YouTube se charge au clic, à la place de l'image. Sans JS, le lien ouvre YouTube.
export function inlinePlayers() {
  document.querySelectorAll<HTMLAnchorElement>("a[data-yt]").forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const box = document.createElement("div");
    box.className = a.className;
    // Garde l'attribut qui relie l'élément à ses styles Astro
    for (const { name, value } of a.attributes) if (name.startsWith("data-astro")) box.setAttribute(name, value);
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`;
    f.title = a.dataset.title ?? "Film";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.append(f);
    a.replaceWith(box);
    f.focus();
  }));
}
