export const blessingThemes = {
  '李云蹊': {
    text: '愿将长剑拂天衣，大任将降，何必诉流年',
    mood: '钢蓝冷锋·冷峻刚毅',
    lines: ['愿将长剑拂天衣', '大任将降', '何必诉流年'],
    core: '#dce8ff',
    accent: '#7fb0ff',
    bgCenter: '#2a3f6e',
    bgEdge: '#0c1530',
    star: '#9ab8e8',
    bloomScale: 1
  },
  '郭彦琪': {
    text: '纵使黑夜漫长，亦有星辰引路',
    mood: '深蓝引星·夜空中的暖光',
    lines: ['纵使黑夜漫长', '亦有星辰引路'],
    core: '#cfe0ff',
    accent: '#fff4c0',
    bgCenter: '#1a2a5e',
    bgEdge: '#060c28',
    star: '#7f9fd8',
    bloomScale: 1
  },
  '宋敬敬': {
    text: '愿消三障诸烦恼，愿得智慧真明了',
    mood: '暖金禅意·庄重静谧',
    lines: ['愿消三障诸烦恼', '愿得智慧真明了'],
    core: '#ffe4a0',
    accent: '#fff6dc',
    bgCenter: '#3a2a12',
    bgEdge: '#160f06',
    star: '#c9912e',
    bloomScale: 0.75
  },
  '杨冉': {
    text: '奔赴热爱，不负期待',
    mood: '炽橙赴热·热烈向上',
    lines: ['奔赴热爱', '不负期待'],
    core: '#ffb87a',
    accent: '#ffd9a8',
    bgCenter: '#4a2410',
    bgEdge: '#1c0d04',
    star: '#e8843a',
    bloomScale: 0.75
  },
  '张新宇': {
    text: '欢迎回家',
    mood: '琥珀归家·温暖归途',
    lines: ['欢迎回家'],
    core: '#ffe0a8',
    accent: '#fff2d0',
    bgCenter: '#4a3414',
    bgEdge: '#1e1408',
    star: '#d4a85e',
    bloomScale: 0.75
  },
  '刘思聪': {
    text: '小淘气，输我名字干嘛',
    mood: '俏皮彩蛋·跳脱有趣',
    lines: ['小淘气', '输我名字干嘛'],
    core: '#8affe0',
    accent: '#ff9ec4',
    bgCenter: '#1a3a4a',
    bgEdge: '#08181e',
    star: '#5ad9c0',
    bloomScale: 1
  }
};

export const defaultTheme = {
  text: '你咋这么淘呢，还想要自行车？',
  mood: '默认·神秘星尘',
  lines: ['你咋这么淘呢', '还想要自行车'],
  core: '#cfe4ff',
  accent: '#9ecbff',
  bgCenter: '#1a2a5e',
  bgEdge: '#04081c',
  star: '#7fa8e0',
  bloomScale: 1
};

export function getBlessingTheme(name) {
  return blessingThemes[name] ?? defaultTheme;
}
