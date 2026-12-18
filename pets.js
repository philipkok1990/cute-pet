/**
 * 10种超可爱宠物定义与3阶段进化动态SVG绘制
 * 每种宠物都有：宝宝期 -> 成长期 -> 梦幻究极期
 */

const PET_SPECIES = [
  {
    id: 'bunny',
    name: '草莓兔',
    enName: 'Strawberry Bunny',
    badge: '🍓 甜甜系',
    themeColor: '#ff7eb3',
    bgGradient: 'linear-gradient(135deg, #ffe3ef 0%, #fff6fa 100%)',
    pitch: 660,
    favoriteFood: 'strawberry',
    desc: '软乎乎的小粉兔，最喜欢吃香甜的大草莓！',
    voiceLines: ['呜哇~ 草莓真甜！', '抱抱我嘛~', '蹦蹦跳跳最开心啦！'],
    stages: [
      { stage: 1, title: '奶糖小兔宝', expNeeded: 40, desc: '戴着小围兜的圆滚滚兔宝宝。' },
      { stage: 2, title: '甜心垂耳兔', expNeeded: 100, desc: '耳朵变长啦，头上别着草莓发卡！' },
      { stage: 3, title: '草莓仙子兔', expNeeded: 999, desc: '拥有闪亮小翅膀和草莓皇冠的公主兔！' }
    ]
  },
  {
    id: 'kitty',
    name: '布丁猫',
    enName: 'Pudding Kitty',
    badge: '🍮 软萌系',
    themeColor: '#ffb347',
    bgGradient: 'linear-gradient(135deg, #fff1d6 0%, #fffaf0 100%)',
    pitch: 720,
    favoriteFood: 'cupcake',
    desc: '像焦糖布丁一样香甜的小猫咪，最爱被摸下巴。',
    voiceLines: ['喵呜~ 好舒服呀！', '布丁摇摇晃晃~', '呼噜呼噜~ 喜欢你！'],
    stages: [
      { stage: 1, title: '奶酪小奶喵', expNeeded: 40, desc: '刚学会喵喵叫的嫩黄小猫。' },
      { stage: 2, title: '焦糖铃铛猫', expNeeded: 100, desc: '戴上金色小铃铛，走路叮铃响！' },
      { stage: 3, title: '星空招财喵', expNeeded: 999, desc: '带着星月魔法帽，会带来好运哦！' }
    ]
  },
  {
    id: 'puppy',
    name: '云朵汪',
    enName: 'Cloud Puppy',
    badge: '☁️ 元气系',
    themeColor: '#5cb8ff',
    bgGradient: 'linear-gradient(135deg, #dff2ff 0%, #f5fbff 100%)',
    pitch: 560,
    favoriteFood: 'cookie',
    desc: '像天空云朵一样蓬松的小狗狗，尾巴摇个不停！',
    voiceLines: ['汪汪！一起去玩球！', '我最听话啦！', '摇尾巴转圈圈~'],
    stages: [
      { stage: 1, title: '棉花小奶汪', expNeeded: 40, desc: '白白软软的小狗崽，像一团小云朵。' },
      { stage: 2, title: '彩虹领结汪', expNeeded: 100, desc: '戴着彩色蝴蝶结，跑起来像风一样！' },
      { stage: 3, title: '天使飞天汪', expNeeded: 999, desc: '背上长出云朵翅膀，能在天上飞哦！' }
    ]
  },
  {
    id: 'chick',
    name: '太阳鸡',
    enName: 'Sunny Chick',
    badge: '🐣 暖阳系',
    themeColor: '#ffc82c',
    bgGradient: 'linear-gradient(135deg, #fff5c8 0%, #fffdf2 100%)',
    pitch: 800,
    favoriteFood: 'apple',
    desc: '每天都元气满满的黄色小鸡，笑起来像小太阳！',
    voiceLines: ['叽叽喳喳！早上好！', '太阳晒得暖洋洋~', '一起跳小鸡舞吧！'],
    stages: [
      { stage: 1, title: '蛋壳小鸡仔', expNeeded: 40, desc: '还穿着一半小蛋壳裤子的可爱宝宝。' },
      { stage: 2, title: '金冠啾啾鸟', expNeeded: 100, desc: '长出蓬松小尾羽，头顶有三根呆毛！' },
      { stage: 3, title: '凤凰小太阳', expNeeded: 999, desc: '展开金色羽毛翅膀，散发温暖光芒！' }
    ]
  },
  {
    id: 'frog',
    name: '泡泡蛙',
    enName: 'Bubble Frog',
    badge: '🫧 爱干净',
    themeColor: '#56d37e',
    bgGradient: 'linear-gradient(135deg, #dcfce7 0%, #f3fff7 100%)',
    pitch: 490,
    favoriteFood: 'milk',
    desc: '喜欢吹彩色泡泡的小青蛙，洗澡时最开心啦！',
    voiceLines: ['呱呱！看我的大泡泡！', '扑通扑通跳进水里~', '洗得亮晶晶！'],
    stages: [
      { stage: 1, title: '露珠小蛙宝', expNeeded: 40, desc: '头顶一片小荷叶，眼睛圆溜溜。' },
      { stage: 2, title: '荷叶合唱蛙', expNeeded: 100, desc: '会唱快乐歌谣的绿衣小青蛙。' },
      { stage: 3, title: '莲花王子蛙', expNeeded: 999, desc: '戴着小金冠，能吹出彩虹魔法泡泡！' }
    ]
  },
  {
    id: 'panda',
    name: '团子熊',
    enName: 'Dango Panda',
    badge: '🐼 憨厚系',
    themeColor: '#7a8899',
    bgGradient: 'linear-gradient(135deg, #eef2f6 0%, #ffffff 100%)',
    pitch: 440,
    favoriteFood: 'carrot',
    desc: '圆滚滚像糯米团子的小熊猫，最喜欢打滚和抱抱！',
    voiceLines: ['嗷呜~ 我想滚一圈！', '竹笋脆脆的真好吃！', '抱紧我不要放手哦~'],
    stages: [
      { stage: 1, title: '芝麻小团子', expNeeded: 40, desc: '像一颗黑白汤圆的小熊猫宝宝。' },
      { stage: 2, title: '竹叶功夫熊', expNeeded: 100, desc: '绑上红丝带，会打可爱的小拳拳！' },
      { stage: 3, title: '月亮竹林仙', expNeeded: 999, desc: '身边飘着发光竹叶和金月亮的守护熊！' }
    ]
  },
  {
    id: 'fox',
    name: '蜜桃狐',
    enName: 'Peach Fox',
    badge: '🍑 机灵系',
    themeColor: '#ff8559',
    bgGradient: 'linear-gradient(135deg, #ffe7dc 0%, #fff8f5 100%)',
    pitch: 620,
    favoriteFood: 'strawberry',
    desc: '大尾巴毛茸茸的橘色小狐狸，最爱和你玩捉迷藏！',
    voiceLines: ['嗷叽~ 找到我啦！', '我的大尾巴暖不暖？', '给你变个小魔术！'],
    stages: [
      { stage: 1, title: '橘子小奶狐', expNeeded: 40, desc: '耳朵尖尖的害羞小狐狸。' },
      { stage: 2, title: '樱花蓬尾狐', expNeeded: 100, desc: '尾巴变成双倍蓬松，别着樱花朵！' },
      { stage: 3, title: '幻彩九尾仙', expNeeded: 999, desc: '拥有三条闪亮尾巴和花环的仙子狐！' }
    ]
  },
  {
    id: 'unicorn',
    name: '糖果独角兽',
    enName: 'Candy Unicorn',
    badge: '🦄 梦幻系',
    themeColor: '#c07bff',
    bgGradient: 'linear-gradient(135deg, #f3e4ff 0%, #fcf7ff 100%)',
    pitch: 700,
    favoriteFood: 'cupcake',
    desc: '拥有彩虹鬃毛的小独角兽，走过的地方会掉星星！',
    voiceLines: ['哒哒哒~ 彩虹出发！', '亮晶晶魔法变变变！', '你是我的好朋友！'],
    stages: [
      { stage: 1, title: '奶糖小马驹', expNeeded: 40, desc: '头上有颗小小粉嫩独角的迷你小马。' },
      { stage: 2, title: '彩虹独角兽', expNeeded: 100, desc: '长出七彩飘逸鬃毛的漂亮独角兽！' },
      { stage: 3, title: '银河星梦兽', expNeeded: 999, desc: '拥有晶莹天马翅膀，闪耀着银河光芒！' }
    ]
  },
  {
    id: 'penguin',
    name: '雪球企鹅',
    enName: 'Snowball Penguin',
    badge: '❄️ 呆萌系',
    themeColor: '#4fa8e8',
    bgGradient: 'linear-gradient(135deg, #dff4ff 0%, #f4fbff 100%)',
    pitch: 640,
    favoriteFood: 'milk',
    desc: '摇摇摆摆走路的小企鹅，肚子滑溜溜像小雪球！',
    voiceLines: ['噗噜噗噜~ 滑冰啦！', '摇摇摆摆真好玩~', '贴贴就不冷啦！'],
    stages: [
      { stage: 1, title: '冰块小企鹅', expNeeded: 40, desc: '毛茸茸灰色绒羽的小企鹅宝宝。' },
      { stage: 2, title: '围巾滑冰鹅', expNeeded: 100, desc: '围上暖呼呼红围巾的滑冰小能手！' },
      { stage: 3, title: '极光企鹅王', expNeeded: 999, desc: '头戴雪花王冠，身边飘着彩色极光！' }
    ]
  },
  {
    id: 'dino',
    name: '抹茶恐龙',
    enName: 'Matcha Dino',
    badge: '🦖 勇敢系',
    themeColor: '#69c964',
    bgGradient: 'linear-gradient(135deg, #e5fad8 0%, #f7fff2 100%)',
    pitch: 420,
    favoriteFood: 'apple',
    desc: '一点也不凶的绿抹茶小恐龙，最喜欢吃脆苹果！',
    voiceLines: ['嘎嗷~ 我超勇敢！', '踩踩踩，大恐龙来咯！', '哇！苹果好好吃！'],
    stages: [
      { stage: 1, title: '抹茶蛋恐龙', expNeeded: 40, desc: '刚破壳出来的迷你小绿龙，背上有小圆刺。' },
      { stage: 2, title: '叶子背刺龙', expNeeded: 100, desc: '背上长出嫩绿小树叶的可爱恐龙！' },
      { stage: 3, title: '星星霸王龙', expNeeded: 999, desc: '戴着星星斗篷，是最温柔的恐龙大王！' }
    ]
  }
];

const FOODS = [
  { id: 'strawberry', name: '大草莓', emoji: '🍓', hunger: 26, happy: 10, exp: 10, color: '#ff5d8f' },
  { id: 'apple', name: '红苹果', emoji: '🍎', hunger: 25, happy: 8, exp: 9, color: '#ff6b6b' },
  { id: 'carrot', name: '脆萝卜', emoji: '🥕', hunger: 24, happy: 8, exp: 9, color: '#ff924c' },
  { id: 'milk', name: '甜牛奶', emoji: '🥛', hunger: 22, happy: 10, exp: 9, color: '#7cc6fe' },
  { id: 'cookie', name: '星星饼干', emoji: '🍪', hunger: 20, happy: 14, exp: 10, color: '#e09f3e' },
  { id: 'cupcake', name: '奶油蛋糕', emoji: '🧁', hunger: 28, happy: 18, exp: 12, color: '#ff85c0' }
];

/**
 * 通用可爱面部表达式 SVG 片段
 * mood: 'normal' | 'happy' | 'eating' | 'blush' | 'sleepy' | 'sad' | 'excited'
 */
function renderFaceSVG(mood, cx = 120, cy = 122, mouthColor = '#e86f88') {
  const stroke = '#483446';
  let eyes = '';
  let mouth = '';
  let cheeks = `
    <ellipse cx="${cx - 32}" cy="${cy + 10}" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.72" />
    <ellipse cx="${cx + 32}" cy="${cy + 10}" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.72" />
  `;

  if (mood === 'blush' || mood === 'happy' || mood === 'excited') {
    cheeks = `
      <ellipse cx="${cx - 33}" cy="${cy + 10}" rx="11" ry="6.5" fill="#ff7aa8" opacity="0.85" />
      <ellipse cx="${cx + 33}" cy="${cy + 10}" rx="11" ry="6.5" fill="#ff7aa8" opacity="0.85" />
      <line x1="${cx - 38}" y1="${cy + 9}" x2="${cx - 34}" y2="${cy + 13}" stroke="#ff5588" stroke-width="2" stroke-linecap="round"/>
      <line x1="${cx - 31}" y1="${cy + 9}" x2="${cx - 27}" y2="${cy + 13}" stroke="#ff5588" stroke-width="2" stroke-linecap="round"/>
      <line x1="${cx + 27}" y1="${cy + 9}" x2="${cx + 31}" y2="${cy + 13}" stroke="#ff5588" stroke-width="2" stroke-linecap="round"/>
      <line x1="${cx + 34}" y1="${cy + 9}" x2="${cx + 38}" y2="${cy + 13}" stroke="#ff5588" stroke-width="2" stroke-linecap="round"/>
    `;
  }

  if (mood === 'happy' || mood === 'blush') {
    eyes = `
      <path d="M ${cx - 30} ${cy - 2} Q ${cx - 22} ${cy - 13} ${cx - 14} ${cy - 2}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
      <path d="M ${cx + 14} ${cy - 2} Q ${cx + 22} ${cy - 13} ${cx + 30} ${cy - 2}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
    `;
    mouth = `
      <path d="M ${cx - 9} ${cy + 9} Q ${cx - 4.5} ${cy + 15} ${cx} ${cy + 9} Q ${cx + 4.5} ${cy + 15} ${cx + 9} ${cy + 9}" fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M ${cx - 5} ${cy + 12} Q ${cx} ${cy + 21} ${cx + 5} ${cy + 12} Z" fill="${mouthColor}"/>
    `;
  } else if (mood === 'excited') {
    eyes = `
      <g class="pet-eye-sparkle">
        <circle cx="${cx - 22}" cy="${cy - 3}" r="8.5" fill="${stroke}"/>
        <circle cx="${cx - 24.5}" cy="${cy - 6}" r="3.4" fill="#ffffff"/>
        <circle cx="${cx - 19}" cy="${cy + 0.5}" r="1.8" fill="#ffffff"/>
        <circle cx="${cx + 22}" cy="${cy - 3}" r="8.5" fill="${stroke}"/>
        <circle cx="${cx + 19.5}" cy="${cy - 6}" r="3.4" fill="#ffffff"/>
        <circle cx="${cx + 25}" cy="${cy + 0.5}" r="1.8" fill="#ffffff"/>
      </g>
    `;
    mouth = `
      <path d="M ${cx - 10} ${cy + 8} Q ${cx} ${cy + 24} ${cx + 10} ${cy + 8} Z" fill="${mouthColor}" stroke="${stroke}" stroke-width="2.5"/>
    `;
  } else if (mood === 'eating') {
    eyes = `
      <path d="M ${cx - 30} ${cy - 3} Q ${cx - 22} ${cy - 11} ${cx - 14} ${cy - 3}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
      <path d="M ${cx + 14} ${cy - 3} Q ${cx + 22} ${cy - 11} ${cx + 30} ${cy - 3}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
    `;
    mouth = `
      <ellipse cx="${cx}" cy="${cy + 13}" rx="8.5" ry="7.5" fill="${mouthColor}" stroke="${stroke}" stroke-width="2.8" class="pet-chewing"/>
    `;
  } else if (mood === 'sleepy') {
    eyes = `
      <path d="M ${cx - 30} ${cy - 3} Q ${cx - 22} ${cy + 3} ${cx - 14} ${cy - 3}" fill="none" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M ${cx + 14} ${cy - 3} Q ${cx + 22} ${cy + 3} ${cx + 30} ${cy - 3}" fill="none" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round"/>
    `;
    mouth = `
      <circle cx="${cx}" cy="${cy + 12}" r="4.2" fill="${mouthColor}" stroke="${stroke}" stroke-width="2.2"/>
    `;
  } else if (mood === 'sad') {
    eyes = `
      <circle cx="${cx - 22}" cy="${cy - 2}" r="7" fill="${stroke}"/>
      <circle cx="${cx - 24}" cy="${cy - 4.5}" r="2.6" fill="#ffffff"/>
      <ellipse cx="${cx - 28}" cy="${cy + 5}" rx="3" ry="4.5" fill="#89d4ff"/>
      <circle cx="${cx + 22}" cy="${cy - 2}" r="7" fill="${stroke}"/>
      <circle cx="${cx + 20}" cy="${cy - 4.5}" r="2.6" fill="#ffffff"/>
      <path d="M ${cx - 30} ${cy - 13} L ${cx - 16} ${cy - 10}" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M ${cx + 30} ${cy - 13} L ${cx + 16} ${cy - 10}" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouth = `
      <path d="M ${cx - 8} ${cy + 15} Q ${cx} ${cy + 8} ${cx + 8} ${cy + 15}" fill="none" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
    `;
  } else {
    // normal with blink animation
    eyes = `
      <g class="pet-eyes-blink">
        <circle cx="${cx - 22}" cy="${cy - 3}" r="7.5" fill="${stroke}"/>
        <circle cx="${cx - 24.5}" cy="${cy - 5.8}" r="2.8" fill="#ffffff"/>
        <circle cx="${cx - 19.5}" cy="${cy - 0.2}" r="1.4" fill="#ffffff"/>
        <circle cx="${cx + 22}" cy="${cy - 3}" r="7.5" fill="${stroke}"/>
        <circle cx="${cx + 19.5}" cy="${cy - 5.8}" r="2.8" fill="#ffffff"/>
        <circle cx="${cx + 24.5}" cy="${cy - 0.2}" r="1.4" fill="#ffffff"/>
      </g>
    `;
    mouth = `
      <path d="M ${cx - 8} ${cy + 9} Q ${cx - 4} ${cy + 15} ${cx} ${cy + 9} Q ${cx + 4} ${cy + 15} ${cx + 8} ${cy + 9}" fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }

  return `${cheeks}${eyes}${mouth}`;
}

/**
 * 3阶进化炫酷背景光环与翅膀/皇冠配件
 */
function renderStageDecor(stage, accentColor) {
  if (stage === 1) return '';
  if (stage === 2) {
    return `
      <g class="stage-aura" opacity="0.75">
        <path d="M 32 62 L 36 52 L 40 62 L 50 66 L 40 70 L 36 80 L 32 70 L 22 66 Z" fill="#ffd84d"/>
        <circle cx="204" cy="68" r="5" fill="${accentColor}" opacity="0.6"/>
        <circle cx="214" cy="84" r="3.5" fill="#ffd84d"/>
      </g>
    `;
  }
  // stage 3: 梦幻翅膀与星光环
  return `
    <g class="stage-aura">
      <circle cx="120" cy="128" r="95" fill="none" stroke="#ffe169" stroke-width="3" stroke-dasharray="8 8" opacity="0.7"/>
      <g class="pet-wings">
        <path d="M 55 125 C 12 90, 10 142, 48 156 C 24 152, 24 176, 58 172 Z" fill="#fff7fe" stroke="#ffb3e6" stroke-width="3"/>
        <path d="M 185 125 C 228 90, 230 142, 192 156 C 216 152, 216 176, 182 172 Z" fill="#fff7fe" stroke="#ffb3e6" stroke-width="3"/>
      </g>
      <path d="M 28 54 L 32 43 L 36 54 L 47 58 L 36 62 L 32 73 L 28 62 L 17 58 Z" fill="#ffd84d"/>
      <path d="M 205 56 L 208 48 L 211 56 L 219 59 L 211 62 L 208 70 L 205 62 L 197 59 Z" fill="#ff9fe5"/>
    </g>
  `;
}

/**
 * 根据宠物ID、阶段(1/2/3)、表情渲染完整可爱SVG
 */
function renderPetSVG(speciesId, stage = 1, mood = 'normal', isDirty = false) {
  const stroke = '#483446';
  const sw = 3.6;
  const scale = stage === 1 ? 0.92 : stage === 2 ? 0.98 : 1.02;
  let body = '';

  switch (speciesId) {
    case 'bunny': {
      const fur = '#ffd6e7';
      const innerEar = '#ff9ec4';
      const ears = stage >= 2
        ? `<ellipse cx="86" cy="56" rx="18" ry="44" transform="rotate(-14 86 56)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
           <ellipse cx="86" cy="58" rx="9" ry="29" transform="rotate(-14 86 58)" fill="${innerEar}"/>
           <ellipse cx="154" cy="56" rx="18" ry="44" transform="rotate(14 154 56)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
           <ellipse cx="154" cy="58" rx="9" ry="29" transform="rotate(14 154 58)" fill="${innerEar}"/>`
        : `<ellipse cx="90" cy="64" rx="15" ry="34" transform="rotate(-10 90 64)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
           <ellipse cx="90" cy="66" rx="8" ry="22" transform="rotate(-10 90 66)" fill="${innerEar}"/>
           <ellipse cx="150" cy="64" rx="15" ry="34" transform="rotate(10 150 64)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
           <ellipse cx="150" cy="66" rx="8" ry="22" transform="rotate(10 150 66)" fill="${innerEar}"/>`;
      const accessory = stage === 1
        ? `<path d="M 92 162 Q 120 185 148 162 Q 134 152 120 156 Q 106 152 92 162 Z" fill="#fff5b8" stroke="${stroke}" stroke-width="2.6"/>`
        : stage === 2
        ? `<g transform="translate(148 64)"><path d="M0 0 C-10 -8 -14 10 0 18 C14 10 10 -8 0 0 Z" fill="#ff4d79" stroke="${stroke}" stroke-width="2.2"/><path d="M-5 -2 L0 -8 L5 -2 Z" fill="#5fd068" stroke="${stroke}" stroke-width="1.8"/></g>`
        : `<g transform="translate(120 52)"><polygon points="-20,10 -14,-8 -5,4 0,-12 5,4 14,-8 20,10" fill="#ffd84d" stroke="${stroke}" stroke-width="2.6"/><circle cx="0" cy="2" r="4.5" fill="#ff4d79"/></g>`;

      body = `
        ${renderStageDecor(stage, '#ff8ec6')}
        <circle cx="174" cy="178" r="14" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}" class="pet-tail"/>
        ${ears}
        <ellipse cx="120" cy="172" rx="46" ry="36" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="175" rx="28" ry="24" fill="#fff3f8"/>
        <ellipse cx="120" cy="118" rx="54" ry="46" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="80" cy="168" rx="11" ry="16" transform="rotate(24 80 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="160" cy="168" rx="11" ry="16" transform="rotate(-24 160 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="98" cy="204" rx="15" ry="10" fill="#fff3f8" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="142" cy="204" rx="15" ry="10" fill="#fff3f8" stroke="${stroke}" stroke-width="${sw}"/>
        ${accessory}
        <ellipse cx="120" cy="126" rx="4.5" ry="3.2" fill="#ff6b9d"/>
        ${renderFaceSVG(mood, 120, 120)}
      `;
      break;
    }

    case 'kitty': {
      const fur = '#ffe399';
      const stripe = '#f2a65a';
      const collar = stage >= 2 ? `<path d="M 86 156 Q 120 168 154 156" fill="none" stroke="#ff5e78" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="166" r="7.5" fill="#ffd84d" stroke="${stroke}" stroke-width="2.4"/>` : '';
      const hat = stage === 3 ? `<g transform="translate(120 55)"><polygon points="-24,14 0,-26 24,14" fill="#8b5cf6" stroke="${stroke}" stroke-width="2.8"/><path d="M-26,14 Q0,22 26,14" fill="none" stroke="#ffd84d" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-2" r="5" fill="#ffd84d"/></g>` : '';
      body = `
        ${renderStageDecor(stage, '#ffb347')}
        <path d="M 162 184 Q 198 166 190 132 Q 186 122 178 130" fill="none" stroke="${fur}" stroke-width="14" stroke-linecap="round" class="pet-tail"/>
        <path d="M 162 184 Q 198 166 190 132 Q 186 122 178 130" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" class="pet-tail"/>
        <polygon points="72,95 66,46 105,74" fill="${fur}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <polygon points="77,86 73,57 98,74" fill="#ffb3c6"/>
        <polygon points="168,95 174,46 135,74" fill="${fur}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <polygon points="163,86 167,57 142,74" fill="#ffb3c6"/>
        <ellipse cx="120" cy="172" rx="44" ry="36" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="175" rx="26" ry="22" fill="#fff8e1"/>
        <ellipse cx="120" cy="116" rx="54" ry="45" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <path d="M 110 73 L 114 86 M 120 71 L 120 88 M 130 73 L 126 86" stroke="${stripe}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="56" y1="120" x2="76" y2="123" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="55" y1="130" x2="76" y2="129" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="184" y1="120" x2="164" y2="123" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="185" y1="130" x2="164" y2="129" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="82" cy="168" rx="10" ry="15" transform="rotate(20 82 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="158" cy="168" rx="10" ry="15" transform="rotate(-20 158 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="98" cy="204" rx="14" ry="9.5" fill="#fff8e1" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="142" cy="204" rx="14" ry="9.5" fill="#fff8e1" stroke="${stroke}" stroke-width="${sw}"/>
        ${collar}
        ${hat}
        <polygon points="116,123 124,123 120,128" fill="#ff7aa8"/>
        ${renderFaceSVG(mood, 120, 118)}
      `;
      break;
    }

    case 'puppy': {
      const fur = '#ffffff';
      const earCol = '#a3d8ff';
      const bowtie = stage >= 2 ? `<g transform="translate(120 162)"><polygon points="-16,-7 0,0 -16,7" fill="#ff758f" stroke="${stroke}" stroke-width="2.2"/><polygon points="16,-7 0,0 16,7" fill="#ff758f" stroke="${stroke}" stroke-width="2.2"/><circle cx="0" cy="0" r="4.5" fill="#ffd84d" stroke="${stroke}" stroke-width="2"/></g>` : '';
      const halo = stage === 3 ? `<ellipse cx="120" cy="54" rx="26" ry="7" fill="none" stroke="#ffd84d" stroke-width="5"/>` : '';
      body = `
        ${renderStageDecor(stage, '#74c6ff')}
        <path d="M 164 176 Q 192 154 185 138" fill="none" stroke="${earCol}" stroke-width="14" stroke-linecap="round" class="pet-tail"/>
        <ellipse cx="66" cy="116" rx="18" ry="30" transform="rotate(18 66 116)" fill="${earCol}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="174" cy="116" rx="18" ry="30" transform="rotate(-18 174 116)" fill="${earCol}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="172" rx="46" ry="35" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="116" rx="54" ry="45" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="82" rx="16" ry="9" fill="#eaf6ff"/>
        <ellipse cx="82" cy="168" rx="11" ry="15" transform="rotate(22 82 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="158" cy="168" rx="11" ry="15" transform="rotate(-22 158 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="97" cy="204" rx="14" ry="9.5" fill="${earCol}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="143" cy="204" rx="14" ry="9.5" fill="${earCol}" stroke="${stroke}" stroke-width="${sw}"/>
        ${bowtie}
        ${halo}
        <ellipse cx="120" cy="123" rx="6.5" ry="4.5" fill="${stroke}"/>
        <ellipse cx="118" cy="121.5" rx="2" ry="1.2" fill="#ffffff"/>
        ${renderFaceSVG(mood, 120, 117)}
      `;
      break;
    }

    case 'chick': {
      const fur = '#ffe45e';
      const beak = '#ff922b';
      const eggShell = stage === 1
        ? `<path d="M 74 168 L 86 154 L 100 168 L 114 152 L 128 168 L 142 154 L 154 168 L 166 156 Q 168 206 120 206 Q 72 206 74 168 Z" fill="#fffdf7" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
        : '';
      const crest = stage === 3
        ? `<polygon points="100,66 108,44 116,60 124,40 132,60 140,48 144,66" fill="#ff922b" stroke="${stroke}" stroke-width="2.6"/>`
        : `<path d="M 118 72 Q 112 52 104 58 M 122 72 Q 124 48 134 55" fill="none" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round"/>`;
      body = `
        ${renderStageDecor(stage, '#ffc82c')}
        ${crest}
        <ellipse cx="70" cy="145" rx="16" ry="24" transform="rotate(28 70 145)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="170" cy="145" rx="16" ry="24" transform="rotate(-28 170 145)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="138" rx="54" ry="58" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="154" rx="34" ry="30" fill="#fff7c2"/>
        ${eggShell}
        <path d="M 96 198 L 90 210 M 96 198 L 98 211 M 96 198 L 105 208" stroke="${beak}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 144 198 L 135 208 M 144 198 L 142 211 M 144 198 L 150 210" stroke="${beak}" stroke-width="4.5" stroke-linecap="round"/>
        ${renderFaceSVG(mood, 120, 118, '#ff7043')}
        <polygon points="111,126 129,126 120,136" fill="${beak}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      `;
      break;
    }

    case 'frog': {
      const green = '#7be495';
      const belly = '#e6ffea';
      const leaf = stage === 1
        ? `<g transform="translate(120 68)"><ellipse cx="0" cy="0" rx="16" ry="8" fill="#43b566" stroke="${stroke}" stroke-width="2.4"/><line x1="0" y1="0" x2="0" y2="12" stroke="${stroke}" stroke-width="2.5"/></g>`
        : stage === 2
        ? `<g transform="translate(120 66)"><path d="M-24,6 Q0,-10 24,6 Q0,14 -24,6 Z" fill="#43b566" stroke="${stroke}" stroke-width="2.4"/></g>`
        : `<g transform="translate(120 60)"><polygon points="-18,10 -12,-6 -4,4 0,-10 4,4 12,-6 18,10" fill="#ffd84d" stroke="${stroke}" stroke-width="2.5"/></g>`;
      body = `
        ${renderStageDecor(stage, '#56d37e')}
        <ellipse cx="120" cy="172" rx="48" ry="34" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="174" rx="34" ry="24" fill="${belly}"/>
        <circle cx="88" cy="84" r="20" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="152" cy="84" r="20" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="120" rx="58" ry="42" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        ${leaf}
        <ellipse cx="78" cy="170" rx="11" ry="15" transform="rotate(24 78 170)" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="162" cy="170" rx="11" ry="15" transform="rotate(-24 162 170)" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="95" cy="204" rx="16" ry="9" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="145" cy="204" rx="16" ry="9" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        ${renderFaceSVG(mood, 120, 108)}
      `;
      break;
    }

    case 'panda': {
      const white = '#ffffff';
      const dark = '#3e3d4d';
      const scarf = stage >= 2 ? `<path d="M 86 154 Q 120 168 154 154" fill="none" stroke="#ff6b6b" stroke-width="8" stroke-linecap="round"/><path d="M 136 160 L 144 182 L 128 178 Z" fill="#ff6b6b" stroke="${stroke}" stroke-width="2.2"/>` : '';
      const moon = stage === 3 ? `<path d="M 182 54 A 16 16 0 1 0 198 74 A 12 12 0 1 1 182 54 Z" fill="#ffd84d" stroke="${stroke}" stroke-width="2.2"/>` : '';
      body = `
        ${renderStageDecor(stage, '#9fb3c8')}
        ${moon}
        <circle cx="78" cy="76" r="18" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="162" cy="76" r="18" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="172" rx="48" ry="36" fill="${white}" stroke="${stroke}" stroke-width="${sw}"/>
        <path d="M 74 166 Q 120 178 166 166 Q 164 152 120 152 Q 76 152 74 166 Z" fill="${dark}"/>
        <ellipse cx="120" cy="116" rx="56" ry="46" fill="${white}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="96" cy="114" rx="15" ry="18" transform="rotate(-18 96 114)" fill="${dark}"/>
        <ellipse cx="144" cy="114" rx="15" ry="18" transform="rotate(18 144 114)" fill="${dark}"/>
        <ellipse cx="78" cy="168" rx="12" ry="17" transform="rotate(24 78 168)" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="162" cy="168" rx="12" ry="17" transform="rotate(-24 162 168)" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="96" cy="204" rx="15" ry="10" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="144" cy="204" rx="15" ry="10" fill="${dark}" stroke="${stroke}" stroke-width="${sw}"/>
        ${scarf}
        <ellipse cx="120" cy="126" rx="6" ry="4" fill="${dark}"/>
        ${renderFaceSVG(mood === 'normal' ? 'excited' : mood, 120, 120)}
      `;
      // Make panda eyes bright on dark eye patches when normal
      if (mood === 'normal') {
        body = body.replace(
          renderFaceSVG('excited', 120, 120),
          `
          <ellipse cx="87" cy="130" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.8"/>
          <ellipse cx="153" cy="130" rx="9" ry="5.5" fill="#ff9ebb" opacity="0.8"/>
          <g class="pet-eyes-blink">
            <circle cx="98" cy="115" r="6.5" fill="#ffffff"/>
            <circle cx="98" cy="115" r="3.5" fill="#2b2b36"/>
            <circle cx="96.5" cy="113" r="1.5" fill="#ffffff"/>
            <circle cx="142" cy="115" r="6.5" fill="#ffffff"/>
            <circle cx="142" cy="115" r="3.5" fill="#2b2b36"/>
            <circle cx="140.5" cy="113" r="1.5" fill="#ffffff"/>
          </g>
          <path d="M 112 130 Q 116 136 120 130 Q 124 136 128 130" fill="none" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          `
        );
      }
      break;
    }

    case 'fox': {
      const fur = '#ff9a62';
      const cream = '#fff4eb';
      const tail = stage === 3
        ? `<g class="pet-tail">
             <path d="M 152 178 Q 214 148 206 108 Q 186 112 174 136 Q 196 154 152 178 Z" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
             <path d="M 152 184 Q 218 178 214 142 Q 194 142 180 162 Z" fill="#ffb899" stroke="${stroke}" stroke-width="${sw}"/>
           </g>`
        : `<path d="M 154 182 Q 212 162 200 120 Q 178 122 166 154 Z" fill="${fur}" stroke="${stroke}" stroke-width="${sw}" class="pet-tail"/>
           <path d="M 190 136 Q 204 128 200 120 Q 188 121 182 130 Z" fill="${cream}"/>`;
      const flower = stage >= 2 ? `<g transform="translate(154 78)"><circle cx="0" cy="-6" r="5" fill="#ffb7d5"/><circle cx="6" cy="0" r="5" fill="#ffb7d5"/><circle cx="0" cy="6" r="5" fill="#ffb7d5"/><circle cx="-6" cy="0" r="5" fill="#ffb7d5"/><circle cx="0" cy="0" r="4" fill="#ffd84d"/></g>` : '';
      body = `
        ${renderStageDecor(stage, '#ff8559')}
        ${tail}
        <polygon points="72,96 64,44 106,74" fill="${fur}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <polygon points="77,86 72,56 98,74" fill="${cream}"/>
        <polygon points="168,96 176,44 134,74" fill="${fur}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
        <polygon points="163,86 168,56 142,74" fill="${cream}"/>
        <ellipse cx="120" cy="172" rx="44" ry="35" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="174" rx="26" ry="25" fill="${cream}"/>
        <ellipse cx="120" cy="118" rx="54" ry="44" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <path d="M 68 124 Q 96 112 120 132 Q 144 112 172 124 Q 168 158 120 160 Q 72 158 68 124 Z" fill="${cream}"/>
        <ellipse cx="82" cy="170" rx="10" ry="15" transform="rotate(20 82 170)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="158" cy="170" rx="10" ry="15" transform="rotate(-20 158 170)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="97" cy="204" rx="14" ry="9" fill="#5e4352" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="143" cy="204" rx="14" ry="9" fill="#5e4352" stroke="${stroke}" stroke-width="${sw}"/>
        ${flower}
        <ellipse cx="120" cy="124" rx="5" ry="3.5" fill="${stroke}"/>
        ${renderFaceSVG(mood, 120, 118)}
      `;
      break;
    }

    case 'unicorn': {
      const fur = '#fff9ff';
      const mane = stage >= 2 ? '#ff8ad4' : '#b892ff';
      body = `
        ${renderStageDecor(stage, '#c07bff')}
        <path d="M 160 176 Q 204 166 196 136 Q 186 134 180 150" fill="none" stroke="#a685ff" stroke-width="14" stroke-linecap="round" class="pet-tail"/>
        <path d="M 160 176 Q 204 166 196 136" fill="none" stroke="#7de2ff" stroke-width="6" stroke-linecap="round" class="pet-tail"/>
        <ellipse cx="82" cy="84" rx="12" ry="22" transform="rotate(-22 82 84)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="158" cy="84" rx="12" ry="22" transform="rotate(22 158 84)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="172" rx="45" ry="35" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="174" rx="26" ry="22" fill="#fce8ff"/>
        <ellipse cx="120" cy="118" rx="53" ry="44" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <path d="M 96 76 Q 108 60 124 72 Q 138 62 146 80 Q 124 88 96 76 Z" fill="${mane}" stroke="${stroke}" stroke-width="2.6"/>
        <polygon points="111,76 120,38 129,76" fill="#ffd84d" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="114" y1="64" x2="126" y2="60" stroke="#ff9f43" stroke-width="2.5"/>
        <line x1="116" y1="54" x2="124" y2="51" stroke="#ff9f43" stroke-width="2.5"/>
        <ellipse cx="82" cy="168" rx="10" ry="15" transform="rotate(20 82 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="158" cy="168" rx="10" ry="15" transform="rotate(-20 158 168)" fill="${fur}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="97" cy="204" rx="14" ry="9" fill="#d8b4fe" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="143" cy="204" rx="14" ry="9" fill="#d8b4fe" stroke="${stroke}" stroke-width="${sw}"/>
        ${renderFaceSVG(mood, 120, 120)}
      `;
      break;
    }

    case 'penguin': {
      const blue = '#76b9f0';
      const scarf = stage >= 2 ? `<path d="M 80 144 Q 120 158 160 144" fill="none" stroke="#ff5e78" stroke-width="9" stroke-linecap="round"/><rect x="134" y="148" width="12" height="24" rx="4" fill="#ff5e78" stroke="${stroke}" stroke-width="2.4"/>` : '';
      const crown = stage === 3 ? `<polygon points="102,68 108,50 116,62 120,46 124,62 132,50 138,68" fill="#a8e6ff" stroke="${stroke}" stroke-width="2.4"/>` : '';
      body = `
        ${renderStageDecor(stage, '#4fa8e8')}
        ${crown}
        <ellipse cx="64" cy="144" rx="15" ry="28" transform="rotate(26 64 144)" fill="${blue}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="176" cy="144" rx="15" ry="28" transform="rotate(-26 176 144)" fill="${blue}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="138" rx="56" ry="62" fill="${blue}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="150" rx="40" ry="44" fill="#ffffff"/>
        <path d="M 80 116 Q 100 92 120 110 Q 140 92 160 116 Q 156 144 120 146 Q 84 144 80 116 Z" fill="#ffffff"/>
        ${scarf}
        <ellipse cx="96" cy="202" rx="16" ry="9" fill="#ffb74d" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="144" cy="202" rx="16" ry="9" fill="#ffb74d" stroke="${stroke}" stroke-width="${sw}"/>
        ${renderFaceSVG(mood, 120, 118, '#ff8a65')}
        <ellipse cx="120" cy="127" rx="10" ry="6" fill="#ffb74d" stroke="${stroke}" stroke-width="2.4"/>
      `;
      break;
    }

    case 'dino': {
      const green = '#94e386';
      const darkGreen = '#57b857';
      const spikes = stage >= 2
        ? `<path d="M 105 70 L 114 52 L 122 68 L 132 50 L 142 70" fill="#70d66b" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`
        : `<circle cx="114" cy="68" r="7" fill="${darkGreen}" stroke="${stroke}" stroke-width="2.4"/><circle cx="128" cy="70" r="6" fill="${darkGreen}" stroke="${stroke}" stroke-width="2.4"/>`;
      const cape = stage === 3 ? `<path d="M 76 156 Q 48 188 66 204 L 174 204 Q 192 188 164 156 Z" fill="#ffd84d" stroke="${stroke}" stroke-width="2.8"/>` : '';
      body = `
        ${renderStageDecor(stage, '#69c964')}
        ${cape}
        <path d="M 158 178 Q 204 176 196 146 Q 178 156 158 164 Z" fill="${green}" stroke="${stroke}" stroke-width="${sw}" class="pet-tail"/>
        ${spikes}
        <ellipse cx="120" cy="172" rx="48" ry="36" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="120" cy="176" rx="30" ry="25" fill="#e9ffcf"/>
        <ellipse cx="120" cy="116" rx="54" ry="44" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="80" cy="128" r="5" fill="${darkGreen}" opacity="0.5"/>
        <circle cx="160" cy="128" r="5" fill="${darkGreen}" opacity="0.5"/>
        <ellipse cx="80" cy="168" rx="11" ry="14" transform="rotate(20 80 168)" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="160" cy="168" rx="11" ry="14" transform="rotate(-20 160 168)" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="96" cy="204" rx="16" ry="10" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        <ellipse cx="144" cy="204" rx="16" ry="10" fill="${green}" stroke="${stroke}" stroke-width="${sw}"/>
        ${renderFaceSVG(mood, 120, 118)}
      `;
      break;
    }
  }

  const dirtOverlay = isDirty
    ? `<g opacity="0.88">
         <circle cx="86" cy="158" r="8" fill="#b08968" opacity="0.65"/>
         <circle cx="152" cy="144" r="6" fill="#b08968" opacity="0.65"/>
         <circle cx="116" cy="182" r="7" fill="#b08968" opacity="0.55"/>
         <path d="M 60 95 Q 54 84 62 74" fill="none" stroke="#a68a64" stroke-width="3" stroke-linecap="round" class="stink-line"/>
         <path d="M 180 95 Q 186 84 178 74" fill="none" stroke="#a68a64" stroke-width="3" stroke-linecap="round" class="stink-line"/>
       </g>`
    : '';

  return `
    <svg viewBox="0 0 240 240" class="pet-svg" aria-hidden="true">
      <ellipse cx="120" cy="214" rx="64" ry="12" fill="#000000" opacity="0.08" class="pet-shadow"/>
      <g transform="translate(120 130) scale(${scale}) translate(-120 -130)" class="pet-body-group">
        ${body}
        ${dirtOverlay}
      </g>
    </svg>
  `;
}
