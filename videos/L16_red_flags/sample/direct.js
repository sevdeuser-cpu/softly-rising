// L16 direction per narration segment (pop-art comic engine engine/format_redflag.html).
// poses [[when, 1-6]] · shot wide|char|close|prop|center · cuts [[when, shot]] · prop {t: card|quote|chat|bars|versus|match} propAt/propTo
// cap/capAt lower third · react [sign,text,when] or [[...],...] · meter n · door [[when, angle 0 shut..1 open]] (SCENE door)
// burst [[when, 'TEXT', x, y]] · punch [when,...] quick zoom hit · mark [from, to] anger vein
export const RANK = { sagittarius: 12, gemini: 11, aries: 10, leo: 9, libra: 8, capricorn: 7, aquarius: 6, virgo: 5, cancer: 4, taurus: 3, pisces: 2, scorpio: 1 };
export const RAISED = {};
export const SCENE = { aries: 'door' };
export default {
  // ---- #10 Aries: a hallway, a door that slams and slowly opens again ----
  ar1: { shot: 'char', poses: [[0, 3]], door: [[0, .9]], propAt: 'just', prop: { t: 'quote', text: "I'm not mad. I'm just… done talking about it." }, mark: ['mad', '>.3'], punch: ['done'], cuts: [['done', 'close'], ['talking', 'char']] },
  ar2: { shot: 'prop', poses: [[0, 1], ['walks', 2]], door: [['walks', 0]], burst: [['walks', 'SLAM!', 900, 330]], punch: ['walks'], prop: { t: 'match' }, propTo: '>1', cap: 'starts the fire, skips the smoke', capAt: 'starts', kin: [['fire', 'FIRE!', 1460, 190, '#ffd166']] },
  ar3: { shot: 'prop', poses: [[0, 2], ['lose', 5]], punch: ['anger'], prop: { t: 'bars', title: 'Aries speed', rows: [['anger', .95, 'anger'], ['decide', .8, 'decide'], ['interest', .7, 'lose']] }, react: [['gemini', 'Same.', 'decide'], ['leo', 'Relatable.', 'chase']], kin: [['speed', 'SPEED.', 1460, 190, '#ff4f5e']], cuts: [['speed', 'close'], ['anger', 'prop']] },
  ar4: { shot: 'char', poses: [[0, 3], ['win', 4]], prop: { t: 'versus', sides: [['Love', 'wait', 'love'], ['Aries', 'win', 'aries']] }, propAt: 'love', cuts: [['love', 'prop']], react: ['taurus', 'Patience?', 'wait'], burst: [['win', 'WIN!', 1500, 260]] },
  ar5: { shot: 'prop', poses: [[0, 4], ['forgiveness', 1]], meter: 5, punch: ['five'], cuts: [['temper', 'char'], ['list', 'prop']] },
  ar6: { shot: 'close', poses: [[0, 6]], door: [['hesitate', .25]], cap: 'hesitate = left behind', capAt: 'hesitate', kin: [['behind', 'LEFT BEHIND', 1300, 300, '#ffd166']], punch: ['behind'] },
  ar7: { shot: 'char', poses: [[0, 6], ['slow', 1]], door: [['slow', .95]], prop: { t: 'chat', title: 'Aries', msgs: [['<', 'can we slow down?', 0], ['>', '…', 'slow'], ['>', 'ok. slowing down.', 'they']] }, react: ['cancer', 'aww', 'they'], cuts: [['slow', 'close'], ['they', 'char']] },
};
