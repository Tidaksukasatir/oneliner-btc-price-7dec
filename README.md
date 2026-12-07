# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Tidaksukasatir/oneliner-btc-price-7dec/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Tidaksukasatir/oneliner-btc-price-7dec/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) bounty on [make.fun](https://make.fun).

## The entry

`main.ts` writes one short text to `/output/entry.txt`: exactly one exact
Bitcoin price in USD for the Binance BTC/USDT daily close on 7 December 2026,
plus one sentence of concrete reasoning behind that number.

> Bitcoin closes 7 December at $46,318, as the rebound from the 5 December $41,334 low stalls under the $47,000 round-number resistance, with hourly closes capped near $46,700 and dip-buyers taking profit into the close.

## Why this call

Built on 7 December 2026 (~04:50 WIB) from live prices: BTC was trading
~$46,570, rebounding from the 5 December low of $41,334 after a sharp
sell-off from ~$59,900 on 30 November. Recent hourly closes ($46,050–$46,747)
were consolidating just under the $47,000 round-number resistance, capped
near $46,700. The close is called inside that consolidation band, just
below the cap.

## Run

```sh
node main.ts   # Node 22+, writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
