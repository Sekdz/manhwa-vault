const S3_BASE = "https://" + "s3.twcstorage.ru/sekdz/";

function makeArt(title, c1, c2, w, h) {
  var c = document.createElement("canvas");
  c.width = w; c.height = h;
  var ctx = c.getContext("2d");
  var g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.font = "bold " + Math.round(w / 14) + "px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(title, w / 2, h / 2);
  return c.toDataURL("image/png");
}

const APP_DATA = {
  teamName: "SEKDZ TEAM",
  logo: makeArt("ST", "#1d4ed8", "#0f172a", 120, 120),
  vipCode: "SEKDZVIP",
  payLinks: {
    boosty: "https://boosty.to" + "/sekdz",
    vk: "https://vk.ru" + "/sekdz?w=donut_payment-215212114"
  },
  titles: []
};
