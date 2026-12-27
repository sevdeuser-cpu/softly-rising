// L16 direction per narration segment. poses: [[word|seconds, pose 1-6]], shot: wide|mid|close|left|right|side,
// cuts: [[word|seconds, shot]], quote: 'line|line', obj: key in OBJ (objFor s), react: [sign, text, word|seconds], meter: score
export const RANK = { sagittarius: 12, gemini: 11, aries: 10, leo: 9, libra: 8, capricorn: 7, aquarius: 6, virgo: 5, cancer: 4, taurus: 3, pisces: 2, scorpio: 1 };
export const SCORE = { sagittarius: 3, gemini: 4, aries: 5, leo: 5, libra: 6, capricorn: 6, aquarius: 7, virgo: 7, cancer: 8, taurus: 8, pisces: 9, scorpio: 10 };
export const RAISED = {};
export default {
  // ---- #10 Aries (opens with a quote) ----
  ar1: { shot: 'mid', poses: [[0, 3]], quote: "“I'm not mad.|I'm just… done talking about it.”" },
  ar2: { shot: 'left', poses: [[0, 1]], obj: 'match', objFor: 7.5, cuts: [['walks', 'side']] },
  ar3: { shot: 'mid', poses: [[0, 2], ['lose', 5]], cuts: [['anger', 'close'], ['lose', 'right']], react: ['leo', 'Relatable.', 'chase'] },
  ar4: { shot: 'left', poses: [[0, 3], ['win', 4]], cuts: [['love', 'close']] },
  ar5: { shot: 'far', poses: [[0, 4]], meter: 5 },
  ar6: { shot: 'close', poses: [[0, 6]] },
  ar7: { shot: 'mid', poses: [[0, 6], ['slow', 1]], cuts: [['slow', 'right']] },
};
