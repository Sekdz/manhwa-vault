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

const PROJECTS = [
  "Роксана: Как защитить старшего брата главной героини",
  "Удобно и хорошо, потому что ты злодейка?",
  "Забытое поле",
  "Приёмная дочь протагониста",
  "Как переманить мужа на свою сторону",
  "Я стану хозяйкой этой жизни",
  "Слёзы на увядшем цветке",
  "Плачь, а лучше умоляй",
  "От герцога мне нужен только ребёнок",
  "Главная скандалистка вернулась",
  "Небылица мачехи",
  "Привилегия попаданки",
  "Цветы - лишь приманка",
  "Под дубом",
  "Операция Истинная любовь",
  "В императорском саду живёт собака",
  "Портрет гордости",
  "Брак со злодеем",
  "Высшее Общество"
];

const REAL_CHAPTERS = {
  t6: [
    { id: "t6_ch246", num: "246", name: "Глава 246", vip: false, folder: "t6/ch246/", count: 83, ext: "jpg", pad: 0 }
  ],
  t17: [
    { id: "t17_ch28", num: "28", name: "Глава 28", vip: false, folder: "t17/ch28/", count: 47, ext: "jpg", pad: 0 }
  ]
};

const APP_DATA = {
  teamName: "SEKDZ TEAM",
  logo: makeArt("ST", "#1d4ed8", "#0f172a", 120, 120),
  vipCode: "SEKDZVIP",
  payLinks: {
    boosty: "https://boosty.to" + "/sekdz",
    vk: "https://vk.ru" + "/sekdz?w=donut_payment-215212114"
  },
  titles: PROJECTS.map((title, i) => {
    const id = "t" + (i + 1);
    return {
      id,
      title,
      desc: "Перевод команды SEKDZ TEAM.",
      cover: S3_BASE + id + "/cover.png",
      banner: S3_BASE + id + "/cover.png",
      chapters: REAL_CHAPTERS[id] || [
        {
          id: id + "_ch1",
          num: "1",
          name: "Глава 1",
          thanks: 0,
          vip: false,
          folder: id + "/ch1/",
          count: 1,
          ext: "png"
        }
      ]
    };
  })
};
