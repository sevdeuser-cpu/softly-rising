// L16 direction per narration segment (pop-art comic engine engine/format_redflag.html).
// poses [[word|sec|'>sec', 1-6]] · shot wide|char|close|prop|center · cuts [[when, shot]] · prop {t: card|quote|chat|bars|versus|match, ...} propAt/propTo
// cap = lower-third key phrase (capAt) · react [sign, text, when] · meter n
export const RANK = { sagittarius: 12, gemini: 11, aries: 10, leo: 9, libra: 8, capricorn: 7, aquarius: 6, virgo: 5, cancer: 4, taurus: 3, pisces: 2, scorpio: 1 };
export const RAISED = {};
export default {
  // ---- #10 Aries ----
  ar1: { shot: 'char', poses: [[0, 3]], prop: { t: 'quote', text: "I'm not mad. I'm just… done talking about it." } },
  ar2: { shot: 'prop', poses: [[0, 1]], prop: { t: 'match' }, propTo: '>1', cuts: [['walks', 'close']], cap: 'starts the fire, skips the smoke', capAt: 'starts' },
  ar3: { shot: 'prop', poses: [[0, 2], ['lose', 5]], prop: { t: 'bars', title: 'Aries speed', rows: [['anger', .95, 'anger'], ['decide', .8, 'decide'], ['interest', .7, 'lose']] }, react: ['leo', 'Relatable.', 'chase'] },
  ar4: { shot: 'char', poses: [[0, 3], ['win', 4]], prop: { t: 'versus', sides: [['Love', 'wait', 'love'], ['Aries', 'win', 'aries']] }, propAt: 'love', cuts: [['love', 'prop']] },
  ar5: { shot: 'prop', poses: [[0, 4]], meter: 5 },
  ar6: { shot: 'close', poses: [[0, 6]], cap: 'hesitate = left behind', capAt: 'hesitate' },
  ar7: { shot: 'char', poses: [[0, 6], ['slow', 1]], prop: { t: 'chat', title: 'Aries', msgs: [['<', 'can we slow down?', 0], ['>', '…', 'slow'], ['>', 'ok. slowing down.', 'they']] } },
};
