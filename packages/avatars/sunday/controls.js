// The builder embeds this script after the Sunday module in the offline file.
const $ = (selector) => document.querySelector(selector);
const groups = {
  style: ["style", "fringe", "hat", "hatColor", "pose"],
  face: ["eyes", "eyeColor", "mouth", "cheeks", "skin"],
  outfit: ["outfit", "top", "glasses", "frame", "glassesColor", "earrings"],
  palette: ["hair", "highlights", "dye", "background"],
};
const clothingNames = ["朱红", "明黄", "松绿", "天蓝", "鸢尾", "藏青", "奶油", "莓粉"];
const labels = {
  fringe: ["刘海", "斜分", "空气刘海", "齐刘海", "中分"],
  dye: ["染法", "发束挑染", "内层染", "内层与发束"],
  frame: ["框型", "经典框", "细框"],
  eyeColor: ["瞳色", "墨黑", "海蓝", "榛棕", "松绿", "琥珀", "紫罗兰", "玫瑰", "灰蓝"],

  style: [
    "发型",
    "齐刘海波波头",
    "齐切 Bob Cut",
    "卷发",
    "发髻",
    "双丸子",
    "侧分",
    "波浪",
    "双辫",
    "耳机",
    "短发",
  ],
  hat: ["帽子", "无", "贝雷帽", "棒球帽", "针织帽"],
  hatColor: [
    "帽色",
    "跟随衣服颜色",
    ...clothingNames,
    "墨黑",
    "午夜蓝",
    "珊瑚橘",
    "酒红",
    "焦糖",
    "鼠尾草绿",
  ],
  glasses: ["眼镜", "无", "圆框", "方框"],
  glassesColor: [
    "镜色",
    "曜黑",
    "蜂蜜棕",
    "金色",
    "银色",
    "蔷薇粉",
    "酒红",
    "松绿",
    "藏蓝",
  ],
  highlights: [
    "挑染",
    "无挑染",
    "蜜糖金",
    "珍珠白",
    "樱花粉",
    "樱红",
    "薰衣草紫",
    "晴空蓝",
    "薄荷绿",
  ],
  outfit: ["服装", "高领毛衣", "连帽卫衣", "圆领衫", "Polo 衫"],
  pose: ["姿态", "向左", "向右", "正面", "微侧", "歪头"],
  eyes: ["眼睛", "睁眼", "笑眼", "眨眼"],
  mouth: ["嘴型", "微笑", "张嘴", "抿嘴", "小胡子"],
  cheeks: ["脸颊", "无", "雀斑", "腮红"],
  earrings: ["耳饰", "无", "金豆", "珍珠"],
  skin: ["肤色", "瓷白", "蜜桃", "浅杏", "蜂蜜", "赭石", "可可", "深棕", "象牙白"],
  hair: [
    "发色",
    "墨黑",
    "咖啡",
    "栗棕",
    "姜橘",
    "麦金",
    "银白",
    "梅紫",
    "深海",
    "霜白",
    "樱粉",
  ],
  top: ["衣服", ...clothingNames, "雪白", "墨黑"],
  background: ["背景", "奶黄", "杏橙", "蔷薇", "丁香", "晴空", "薄荷", "青柠", "燕麦"],
};
let seed = "stvlynn",
  overrides = {},
  tab = "style",
  gallery = ["stvlynn", "知禾", "蓝山", "初夏", "小雨", "南瓜", "青希", "薄茶"];
let messageTimer;
function notify(text) {
  $("#message").textContent = text;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => ($("#message").textContent = ""), 3000);
}
// A dependent option is inactive until the corresponding part is worn.
// Keep saved overrides intact when it is hidden, just like earrings.
function unavailable(key, t) {
  if (key === "fringe" && t.style !== "bobCut") return "仅齐切 Bob";
  if (key === "dye" && (t.style !== "bobCut" || t.highlights === "none"))
    return "需 Bob 和挑染";
  if (key === "frame" && t.glasses === "none") return "未戴眼镜";
  if (key === "earrings" && hidesEars(t.style)) return "造型遮挡";
}
function edit(key, value) {
  if (value === undefined) delete overrides[key];
  else overrides[key] = value;
  refresh(true);
}
function controls(traits) {
  const focus = document.activeElement.id;
  const rows = groups[tab].map((key) => {
    const row = $("#row").content.firstElementChild.cloneNode(true);
    const [title, ...names] = labels[key];
    const values = options[key],
      active = values.indexOf(traits[key]);
    const label = row.querySelector("label");
    label.textContent = title;
    const lock = row.querySelector(".lock");
    const locked = Object.hasOwn(overrides, key);
    lock.id = "lock-" + key;
    lock.title = (locked ? "解锁" : "锁定") + title;
    lock.setAttribute("aria-label", lock.title);
    lock.setAttribute("aria-pressed", locked);
    lock.onclick = () => edit(key, locked ? undefined : traits[key]);

    const choice = row.querySelector(".choice");
    if (Object.hasOwn(palettes, key)) {
      choice.className = key === "hatColor" ? "dots hat-colors" : "dots";
      if (values.length === 10) choice.classList.add("ten-colors");
      choice.setAttribute("role", "group");
      choice.setAttribute("aria-label", title);
      choice.replaceChildren(
        ...values.map((value, i) => {
          const dot = document.createElement("button");
          dot.id = key + "-" + value;
          dot.title = names[i];
          dot.setAttribute("aria-label", names[i]);
          const addFrame = key === "glassesColor" && traits.glasses === "none";
          const addHat = key === "hatColor" && traits.hat === "none";
          if (key === "hatColor" && value === "match") dot.textContent = "随衣";
          dot.setAttribute("aria-pressed", !addFrame && !addHat && active === i);
          const color = palettes[key][value];
          if (color) dot.style.setProperty("--tone", "#" + color);
          dot.onclick = () => {
            if (addFrame) overrides.glasses = "round";
            if (addHat) overrides.hat = "beret";
            edit(key, value);
          };
          return dot;
        }),
      );
    } else {
      const select = choice.querySelector("select");
      label.htmlFor = select.id = key;
      values.forEach((value, i) => select.add(new Option(names[i], value)));
      select.value = traits[key];
      select.onchange = () => edit(key, select.value);
      choice.querySelectorAll("button").forEach((button, i) => {
        button.id = key + "-" + i;
        button.setAttribute("aria-label", (i ? "下一个" : "上一个") + title);
        button.onclick = () =>
          edit(key, values[(active + (i ? 1 : -1) + values.length) % values.length]);
      });
      const reason = unavailable(key, traits);
      if (reason) {
        select.add(new Option(reason, "hidden"));
        select.value = "hidden";
        row.querySelectorAll("button,select").forEach((el) => (el.disabled = true));
        lock.disabled = !locked;
      }
    }
    return row;
  });
  $("#controls").replaceChildren(...rows);
  const help = {
    style: "选齐切 Bob 可调刘海。点帽色戴上贝雷帽。",
    outfit: "点镜色即可试戴。选好眼镜后可以切换框型。",
    palette: "齐切 Bob 可选内层染。先选挑染色，再选染法。",
    face: "笑眼会隐藏瞳色，切换回睁眼即可看到。",
  };
  $(".hint").textContent = Object.keys(overrides).length
    ? "随机时保留手动调整的选项，点锁即可解开。"
    : help[tab];
  if (focus && $("#controls").contains(document.getElementById(focus)))
    document.getElementById(focus).focus({ preventScroll: true });
  $("#reset").disabled = !Object.keys(overrides).length;
  $("#shuffle").disabled = Object.keys(overrides).length === Object.keys(options).length;
}

let revision = 0;
function examples() {
  const current = ++revision;
  const tiles = gallery.map((name) => {
    const button = document.createElement("button");
    button.innerHTML = '<span class="picture"><img alt=""></span>';
    button.append(name);
    button.setAttribute("aria-pressed", name === seed);
    button.onclick = () => apply(name);
    return button;
  });
  $("#gallery").replaceChildren(...tiles);
  function next(i) {
    if (i >= tiles.length || current !== revision) return;
    tiles[i].querySelector("img").src = sundayURL(gallery[i], {
      size: 148,
      ...overrides,
    });
    requestAnimationFrame(() => next(i + 1));
  }
  requestAnimationFrame(() => next(0));
}
function refresh(redrawGallery) {
  const traits = sundayTraits(seed, overrides);
  const canvas = $("#main");
  const size = canvas.width;
  const pixels = sundayPixels(seed, { size, ...overrides });
  canvas.getContext("2d").putImageData(new ImageData(pixels, size, size), 0, 0);
  canvas.setAttribute("aria-label", "晴日头像，种子 " + seed);
  const small = document.createElement("canvas");
  small.width = small.height = 96;
  small.getContext("2d").drawImage(canvas, 0, 0, 96, 96);
  const url = small.toDataURL("image/png");
  for (const el of document.querySelectorAll(".scale img")) el.src = url;
  $("#seed").value = seed;
  controls(traits);
  if (redrawGallery) examples();
  else
    document
      .querySelectorAll("#gallery button")
      .forEach((b, i) => b.setAttribute("aria-pressed", gallery[i] === seed));
}
function apply(text) {
  try {
    if (text === seed) return;
    if (isSundayCode(text)) {
      ({ seed, overrides } = parseSundayCode(text));
      refresh(true);
    } else {
      sundayTraits(text);
      seed = text;
      refresh(false);
    }
  } catch {
    $("#seed").value = seed;
    notify("种子或配方无效，请检查后重试");
  }
}
for (const button of document.querySelectorAll(".tabs button")) {
  button.onclick = () => {
    tab = button.value;
    for (const other of button.parentElement.children)
      other.setAttribute("aria-pressed", other === button);
    controls(sundayTraits(seed, overrides));
  };
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  apply($("#seed").value);
};
$("#seed").onchange = (e) => apply(e.target.value);
$("#seed").onpaste = (e) => {
  const code = e.clipboardData.getData("text").trim();
  if (isSundayCode(code)) {
    e.preventDefault();
    apply(code);
  }
};
$("#seed").onfocus = (e) => e.target.select();
$("#reset").onclick = () => {
  overrides = {};
  refresh(true);
};
$("#shuffle").onclick = () => apply(randomSeed());
$("#theme").onclick = (e) =>
  e.currentTarget.setAttribute(
    "aria-pressed",
    document.documentElement.classList.toggle("dark"),
  );
$("#again").onclick = () => {
  const first = "新小大云白青碧绿橙星霜竹雨夏南北春月晚初松山秋暖海雪朝晨杏清桃金";
  const last = "雨晴天岚山石子柚桃叶茶风意海芽月糖花兰霞川雪果橙星光桐禾芝云舟";
  const choose = (s) => s[Math.floor(Math.random() * s.length)];
  const names = new Set();
  while (names.size < 8) names.add(choose(first) + choose(last));
  gallery = [...names];
  examples();
};
$("#copy").onclick = async () => {
  const code = sundayCode(seed, overrides);
  try {
    await navigator.clipboard.writeText(code);
    notify("配方已复制，粘贴到种子栏即可还原");
  } catch {
    $("textarea").value = code;
    $("#recipe").showModal();
    $("textarea").select();
  }
};
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
}
const garmentNames = {
  knit: "高领毛衣 · 立体罗纹",
  hoodie: "连帽卫衣 · 绒面与编织抽绳",
  crew: "圆领衫 · 针织包边",
  polo: "Polo 衫 · 珠地布与斜纹翻领",
};
$(".preview").onclick = () => {
  const canvas = $("#detail canvas");
  const size = canvas.width;
  const pixels = sundayPixels(seed, { size, ...overrides });
  canvas.getContext("2d").putImageData(new ImageData(pixels, size, size), 0, 0);
  $("#garment").textContent = garmentNames[sundayTraits(seed, overrides).outfit];
  $("#detail").showModal();
};
$("#detail canvas").onclick = () => $("#detail").close();
$("#download").onclick = () => {
  const link = document.createElement("a");
  link.download =
    "sunday-" + seed.replace(/[^\p{L}\p{N}_-]/gu, "_").slice(0, 48) + ".png";
  link.href = sundayURL(seed, { size: 768, antialias: true, ...overrides });
  link.click();
};
refresh(true);
