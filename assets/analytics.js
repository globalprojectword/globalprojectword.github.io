/* Cloudflare Web Analytics: copy ONLY the public beacon token from your own site snippet.
   Leave blank until the account and privacy settings are ready. */
(() => {
  const TOKEN = ''; // Erkan: replace the empty string with the public Cloudflare beacon token.
  if (!TOKEN || location.protocol === 'file:') return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({token:TOKEN}));
  document.body.appendChild(s);
})();