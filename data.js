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
  titles: [
    {
      id: "t1",
      title: "Операция: Настоящая любовь",
      desc: "Перевод команды SEKDZ TEAM. Новые главы выходят регулярно!",
      cover: S3_BASE + "images/GA6OxbZa0AAutyy_upscayl_2x_digital-art-4x.png",
      banner: S3_BASE + "images/GA6OxbZa0AAutyy_upscayl_2x_digital-art-4x.png",
      chapters: [
        { id: "dl_Za4Lf7s3", num: "1", name: "Глава 1", thanks: 41, vip: false, folder: "t1/ch1/", count: 53, ext: "png" },
        { id: "ch_vip_155", num: "155", name: "Глава 155 (Ранний доступ)", thanks: 19, vip: true, pages: [makeArt("Глава 155 — Стр. 1", "#1e3a8a", "#090e1a", 720, 1050)] }
      ]
    },
    {
         {
      id: "t2",
      title: "Плачь, а лучше умоляй",
      desc: "Перевод команды SEKDZ TEAM.",
      cover: S3_BASE + "images/F50782rawAAqPSJ.jpg",
      banner: S3_BASE + "images/F50782rawAAqPSJ.jpg",
      chapters: [
        { id: "ch_t2_1", num: "1", name: "Глава 1", thanks: 30, vip: false, folder: "t2/ch1/", prefix: "01_", count: 51, ext: "png" },
        { id: "ch_t3_96", num: "96", name: "Глава 96 (Ранний доступ)", thanks: 24, vip: true, pages: [makeArt("Глава 96 — Стр. 1", "#312e81", "#090e1a", 720, 1050)] }
      ]
    },
    {
      id: "t3",
      title: "Брак со злодеем",
      desc: "Перевод команды SEKDZ TEAM.",
      cover: makeArt("Брак со злодеем", "#1e40af", "#0f172a", 300, 440),
      banner: makeArt("БРАК СО ЗЛОДЕЕМ", "#1e3a8a", "#0f172a", 800, 400),
      chapters: [
        { id: "ch_t2_61", num: "61", name: "Глава 61 (Ранний доступ)", thanks: 12, vip: true, pages: [makeArt("Глава 61 — Стр. 1", "#1e3a8a", "#090e1a", 720, 1050)] }
      ]
    }
  ]
};

