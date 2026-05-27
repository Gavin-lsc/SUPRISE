export const NAME_BLESSINGS = {
  李云蹊: '愿将长剑拂天衣，大任将降，何必诉流年',
  郭彦琪: '纵使黑夜漫长，亦有星辰引路',
  宋敬敬: '愿消三障诸烦恼，愿得智慧真明了',
  杨冉: '奔赴热爱，不负期待',
  张新宇: '欢迎回家',
  刘思聪: '小淘气，输我名字干嘛'
};

export const DEFAULT_BLESSING = '你咋这么淘呢，还想要自行车？';

export function resolveBlessing(rawName) {
  const name = rawName.trim();
  const blessing = NAME_BLESSINGS[name] ?? DEFAULT_BLESSING;
  return { name, blessing, isEasterEgg: name === '刘思聪' };
}
