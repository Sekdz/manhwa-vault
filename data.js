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
  "Портрет гордости",
  "Смерть — единственный конец для злодейки",
  "Удобно и хорошо, потому что ты злодейка?",
  "Я стану хозяйкой этой жизни",
  "Приёмная дочь протагониста",
  "Привилегия попаданки",
  "Как переманить мужа на свою сторону",
  "Роксана: Как защитить старшего брата главной героини",
  "Слёзы на увядшем цветке",
  "Небылица мачехи",
  "В императорском саду живёт собака",
  "Сношения эльфов",
  "Забытое поле",
  "Я стала лидером в жестокой тюрьме",
  "Главная скандалистка вернулась",
  "От герцога мне нужен только ребёнок",
  'Операция "Истинная любовь"',
  "Плачь, а лучше умоляй"
];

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
      chapters: [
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
