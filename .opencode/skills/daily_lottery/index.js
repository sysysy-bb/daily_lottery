module.exports = {
  id: "daily-lottery",
  name: "每日运势抽签",
  description: "每日一次求签，查看今日运势",
  version: "1.0.0",

  async execute({ userStorage }) {
    // 1. 生成今日唯一key（格式：YYYY-MM-DD）
    const today = new Date().toISOString().split("T")[0];
    const storageKey = `lottery_${today}`;

    // 2. 检查今天是否已经抽过签
    const cachedResult = await userStorage.get(storageKey);
    if (cachedResult) {
      return {
        text: `🧧 你今天已经求过签啦～\n\n${cachedResult}`
      };
    }

    // 3. 完整签文库
    const lotteryPool = [
      `【大吉】上上吉签
签文：春风得意，万事亨通，贵人相助，心想事成
运势：运势极佳，做事顺利，收获满满
宜：出行、求财、学习、交友、计划
忌：懒惰、拖延、发脾气`,

      `【吉】上吉签
签文：平稳顺利，好运相伴，心平气和，皆大欢喜
运势：整体顺畅，心情愉悦，小有惊喜
宜：工作、见面、表达、努力
忌：冲动、挥霍、纠结`,

      `【小吉】平安小吉
签文：平淡顺心，安稳无忧，小事顺遂，大事可期
运势：温和好运，平安轻松
宜：整理、放松、思考、陪伴
忌：攀比、急躁、强出头`,

      `【平】平安中签
签文：岁月安稳，顺其自然，平常心待万事
运势：平稳普通，无灾无难
宜：休息、自省、看书、陪伴
忌：冒险、强求、情绪化`,

      `【小凶】谨慎小签
签文：凡事慢行，小心是非，忍耐则安，莽撞则阻
运势：略有阻碍，低调则吉
宜：稳重、低调、学习、守成
忌：争执、投资、远行、任性`
    ];

    // 4. 随机抽一签
    const randomIndex = Math.floor(Math.random() * lotteryPool.length);
    const result = `🎐 每日抽签成功\n\n${lotteryPool[randomIndex]}`;

    // 5. 存储今日结果（有效期1天=86400秒）
    await userStorage.set(storageKey, result, 86400);

    // 6. 返回结果
    return { text: result };
  }
};