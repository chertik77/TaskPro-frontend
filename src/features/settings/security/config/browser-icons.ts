import type { ElementType } from 'react'

import {
  Bing,
  BraveBrowser,
  Chrome,
  Chromium,
  Duckduckgo,
  Ecosia,
  FirefoxBrowser,
  Ladybird,
  MicrosoftEdge,
  Opera,
  Safari,
  SamsungBrowser,
  Vivaldi
} from '@thesvg/react'
import { BrowserName } from 'ua-parser-js/enums'

type BrowserNameValue = (typeof BrowserName)[keyof typeof BrowserName]

export const BROWSER_ICONS: Partial<Record<BrowserNameValue, ElementType>> = {
  [BrowserName.CHROME]: Chrome,
  [BrowserName.CHROME_MOBILE]: Chrome,
  [BrowserName.SAFARI]: Safari,
  [BrowserName.SAFARI_MOBILE]: Safari,
  [BrowserName.FIREFOX]: FirefoxBrowser,
  [BrowserName.FIREFOX_MOBILE]: FirefoxBrowser,
  [BrowserName.EDGE]: MicrosoftEdge,
  [BrowserName.BRAVE]: BraveBrowser,
  [BrowserName.OPERA]: Opera,
  [BrowserName.BING]: Bing,
  [BrowserName.VIVALDI]: Vivaldi,
  [BrowserName.DUCKDUCKGO]: Duckduckgo,
  [BrowserName.CHROMIUM]: Chromium,
  [BrowserName.ECOSIA]: Ecosia,
  [BrowserName.SAMSUNG]: SamsungBrowser,
  [BrowserName.LADYBIRD]: Ladybird
}
