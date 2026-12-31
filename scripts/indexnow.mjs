// Signale à Bing (protocole IndexNow) les adresses du sitemap en ligne : `npm run indexnow`, après une mise en ligne.
// La clé est publique par principe : elle prouve seulement que le site est le nôtre.
const HOST = "www.biographedelphinedelapeyriere.fr";
const KEY = "f49fd11a922beee114f5ce3eaaf2884a";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap illisible : ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
if (urlList.length === 0) throw new Error("Sitemap vide : rien à signaler");

const response = await fetch("https://www.bing.com/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
if (!response.ok) throw new Error(`Bing a refusé : ${response.status} ${await response.text()}`);
console.log(`${urlList.length} adresses signalées à Bing (réponse ${response.status}).`);
