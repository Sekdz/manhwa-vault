const S3_BASE = "https://" + "s3.twcstorage.ru/sekdz/";

function makeArt(title, c1, c2, w, h) {
  var canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  var ctx = canvas.getContext('2d');
  var grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, c1); grad.addColorStop(1, c2);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = 'bold ' + Math.round(w / 14) + 'px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(title, w / 2, h / 2);
  return canvas.toDataURL('image/png');
}

const APP_DATA = {
  teamName: "SEKDZ TEAM",
  logo: makeArt("ST", "#1d4ed8", "#0f172a", 120, 120),
  vipCode: "SEKDZVIP",
  payLinks: {
    boosty: "",
    vk: "https://" + "https://vk.com"
  },
  titles: [
    {
      id: "t1",
      title: "Операция: Настоящая любовь",
      desc: "Перевод команды SEKDZ TEAM. Новые главы выходят регулярно!",
      cover: S3_BASE + "images/GA6OxbZa0AAutyy_upscayl_2x_digital-art-4x.png",
      banner: S3_BASE + "images/GA6OxbZa0AAutyy_upscayl_2x_digital-art-4x.png",
      chapters: [
        { id: "dl_Za4Lf7s3", num: "1", name: "Глава 1", views: 366, thanks: 41, vip: false, folder: "ch1/", count: 53, ext: "png" },
        { id: "ch_vip_2", num: "2", name: "Глава 2", views: 220, thanks: 19, vip: true, pages: [makeArt("VIP Глава 2 — Стр. 1", "#1e3a8a", "#090e1a", 720, 1050)] }
      ]
    }
  ]
};


