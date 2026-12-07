import { HDP_FT, OU_FT, SPREAD, TARGET_TYPE, TOTAL } from '@shared/common/constants'

export const TENNIS_SPORT_ID = 33

export const API_VERSION = '0.1'

export const RECAPTCHA_ACTION_LOGIN = 'loginRecaptcha'

export const RECAPTCHA_TIMEOUT_MS = 60_000

export const RECAPTCHA_V2_TIMEOUT_MS = 180_000

export const INVALID_CAPTCHA = 'INVALID_CAPTCHA'

export const LOGIN_ERROR_MESSAGES: Record<string, string> = {
  AUTH_FAILED: 'Invalid username or password.',
  UPSTREAM_ERROR: 'Invalid username or password.',
  INVALID_CAPTCHA: 'Captcha verification failed. Please try again.'
}

export const KEEP_ALIVE_INTERVAL_MS = 5 * 60_000

export const SESSION_REUSE_MIN_REMAINING_MS = 10 * 60_000

export const PLACE_BET_POLL_INTERVAL_MS = 1_000

export const PLACE_BET_POLL_TIMEOUT_MS = 30_000

export const DEFAULT_CLIENT_VERSION = '8.4.42-rel'

export const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'

export const TENNIS_UNITS = {
  SETS: 'Sets',
  GAMES: 'Games'
} as const

export const MARKET_CONFIGS = [
  {
    units: TENNIS_UNITS.SETS,
    period: 0,
    marketType: 'spread',
    targetType: TARGET_TYPE.SET,
    type: 'HDP',
    typeOdd: SPREAD,
    betType: HDP_FT,
    sides: ['home', 'away']
  },
  {
    units: TENNIS_UNITS.SETS,
    period: 0,
    marketType: 'total',
    targetType: TARGET_TYPE.SET,
    type: 'OU',
    typeOdd: TOTAL,
    betType: OU_FT,
    sides: ['over', 'under']
  },
  {
    units: TENNIS_UNITS.GAMES,
    period: 0,
    marketType: 'spread',
    targetType: TARGET_TYPE.GAME,
    type: 'HDP',
    typeOdd: SPREAD,
    betType: HDP_FT,
    sides: ['home', 'away']
  },
  {
    units: TENNIS_UNITS.GAMES,
    period: 0,
    marketType: 'total',
    targetType: TARGET_TYPE.GAME,
    type: 'OU',
    typeOdd: TOTAL,
    betType: OU_FT,
    sides: ['over', 'under']
  }
] as const

export const PERIOD_BY_TARGET_TYPE: Record<string, number> = {
  [TARGET_TYPE.SET]: 0,
  [TARGET_TYPE.GAME]: 0
}

export const buildHeadersPinnacle = (
  site: { siteUrl: string; apiKey: string; deviceUuid: string; sessionToken?: string },
  account: { customIP?: string | null }
) => ({
  accept: 'application/json',
  'accept-language': 'en-US,en;q=0.9',
  'content-type': 'application/json',
  origin: site.siteUrl,
  referer: `${site.siteUrl}/`,
  'sec-ch-ua': '"Not?A_Brand";v="99", "Chromium";v="130"',
  'sec-ch-ua-mobile': '?0',
  'sec-ch-ua-platform': '"Windows"',
  'sec-fetch-dest': 'empty',
  'sec-fetch-mode': 'cors',
  'sec-fetch-site': 'same-site',
  'user-agent': USER_AGENT,
  'x-api-key': site.apiKey,
  'x-device-uuid': site.deviceUuid,
  ...(site.sessionToken ? { 'x-session': site.sessionToken } : {}),
  ...(account.customIP ? { 'X-Forwarded-For': account.customIP } : {})
})
