/* Interfaces */
import LunarPhaseDates from '../interfaces/LunarPhaseDates';

/* Constants */
import lunarPhaseNamesLibrary from './lunar-phase-names-library';

const {
  newMoon,
  firstQuarterMoon,
  fullMoon,
  thirdQuarterMoon,
  nc72,
  nc73,
  nc74,
  nc75,
  nc76,
  nc77,
  xc71,
  xc72,
  xc73,
  xc74
} = lunarPhaseNamesLibrary.lunarPhases;

const lunarPhaseDates2026: LunarPhaseDates = {
  // Previous year, 2026: third quarter moon was on 12/30/26
  101: nc72,
  102: nc73,
  103: nc74,
  104: nc75,
  105: nc76,
  106: nc77,
  107: newMoon,
  115: firstQuarterMoon,
  122: fullMoon,
  129: thirdQuarterMoon,

  206: newMoon,
  214: firstQuarterMoon,
  220: fullMoon,
  228: thirdQuarterMoon,

  308: newMoon,
  315: firstQuarterMoon,
  322: fullMoon,
  329: thirdQuarterMoon,

  406: newMoon,
  413: firstQuarterMoon,
  420: fullMoon,
  428: thirdQuarterMoon,

  506: newMoon,
  513: firstQuarterMoon,
  520: fullMoon,
  528: thirdQuarterMoon,

  604: newMoon,
  611: firstQuarterMoon,
  618: fullMoon,
  627: thirdQuarterMoon,

  703: newMoon,
  710: firstQuarterMoon,
  718: fullMoon,
  726: thirdQuarterMoon,

  802: newMoon,
  809: firstQuarterMoon,
  817: fullMoon,
  824: thirdQuarterMoon,

  831: newMoon,
  907: firstQuarterMoon,
  915: fullMoon,
  923: thirdQuarterMoon,

  929: newMoon,
  1007: firstQuarterMoon,
  1015: fullMoon,
  1022: thirdQuarterMoon,

  1029: newMoon,
  1106: firstQuarterMoon,
  1113: fullMoon,
  1120: thirdQuarterMoon,

  1127: newMoon,
  1206: firstQuarterMoon,
  1213: fullMoon,
  1220: thirdQuarterMoon,
  1227: newMoon,
  1228: xc71,
  1229: xc72,
  1230: xc73,
  1231: xc74
  // Following year, 2028: first quarter moon will be on 1/4/28
};

export default lunarPhaseDates2026;
