
(() => {
  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.setAttribute("data-cf-beacon", JSON.stringify({
    token: "e68539990db0462192aaada58266f515"
  }));
  document.body.appendChild(beacon);
})();
