/* Interfaces */
import LunarCalendarsInformation from '../interfaces/LunarCalendarsInformation';

/* Constants */
import variables from './_variables';
import lunarPhaseDates2023 from './lunar-phases-2023';
import lunarPhaseDates2024 from './lunar-phases-2024';
import lunarPhaseDates2025 from './lunar-phases-2025';
import lunarPhaseDates2026 from './lunar-phases-2026';
import lunarPhaseDates2027 from './lunar-phases-2027';

/* Helpers */
import setIntermediateLunarPhasesDates from '../helpers/set-intermediate-lunar-phases-dates';

const {
  colorTwentyThreeBluePaper,
  colorTwentyFourPlumPaper,
  colorTwentyFiveKellyGreenPaper,
  colorTwentySixSunsetPaper,
  colorTwentySevenVibrantPinkPaper,
} = variables;

const lunarCalendarsInformation: LunarCalendarsInformation = {
  2023: {
    backgroundColor: colorTwentyThreeBluePaper,
    ornaments: ['apey', 'horsey', 'doggy'],
    lunarPhaseDates: setIntermediateLunarPhasesDates(lunarPhaseDates2023, 2023)
  },
  2024: {
    backgroundColor: colorTwentyFourPlumPaper,
    ornaments: ['bunny', 'birdy', 'skunky'],
    lunarPhaseDates: setIntermediateLunarPhasesDates(lunarPhaseDates2024, 2024)
  },
  2025: {
    backgroundColor: colorTwentyFiveKellyGreenPaper,
    ornaments: ['kitty', 'beasty', 'loony'],
    lunarPhaseDates: setIntermediateLunarPhasesDates(lunarPhaseDates2025, 2025)
  },
  2026: {
    backgroundColor: colorTwentySixSunsetPaper,
    ornaments: ['potatoey', 'batty', 'hippoey'],
    lunarPhaseDates: setIntermediateLunarPhasesDates(lunarPhaseDates2026, 2026)
  },
  2027: {
    backgroundColor: colorTwentySevenVibrantPinkPaper,
    ornaments: ['ducky', 'tortoisey', 'lizardy'],
    lunarPhaseDates: setIntermediateLunarPhasesDates(lunarPhaseDates2027, 2027)
  }
};

export default lunarCalendarsInformation;
