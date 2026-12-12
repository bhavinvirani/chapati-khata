# Set the price per chapati from the app

## Why

The seller changes the price now and then. Today the price is `DEFAULT_PRICE`
in `src/config.ts`, so changing it means editing code (or `npm run config`)
and redeploying. The group wants to change it themselves, from inside the app.

## What it does

- One price for the whole group, changed from a **Settings** sheet. Every
  phone sees the new price right away (realtime, like everything else).
- It only affects adds made **after** the change. Every add already stores its
  own `rate`, so nothing logged before — paid week or not — is re-priced.
- The date an add is for does not matter. Price goes 0.50 → 0.60 on Monday;
  on Wednesday someone back-fills last Friday: Friday gets 0.60, the price now.
- `50x0.75` in the add box still overrides it for one add.
- The add form always shows the current price, so nobody adds at an old price
  without seeing it. Previously the line disappeared after a day's first add.
- Each change is in the log: "changed the price per chapati", "$0.50 → $0.60".
- Anyone who can sign in can change it, as with adding people today.

### Non-goals

- No price history with effective dates. A back-filled day takes the current
  price, by the group's choice.
- No bulk re-pricing of existing entries.

## Approaches considered

1. **A one-row `settings` table in Supabase** _(chosen)_. Shared by every
   device, realtime, logged, and constrained (`price > 0`) in the database
   itself.
2. **Per-phone storage (localStorage).** Rejected: phones would disagree on
   the price, which is exactly the bug this feature is meant to remove.
3. **Price history with start dates.** Rejected by the group: a back-filled
   day should take the current price.

## Design calls

- **Where "Settings" lives.** There was no Settings screen, and the header is
  already full on a phone. The People button becomes a gear-icon **Settings**
  button. The sheet shows, in order: price, this device's notifications, and
  people. That sheet already held the notification switch, which was never a
  people setting.
- **Table shape.** `public.settings(id boolean primary key default true check (id), price numeric(10,4) not null check (price > 0), updated_at timestamptz)`.
  The boolean key allows only one row. `price` uses the same type as
  `entries.rate`. Same "authed all" policy and grants as the other tables, and
  added to the realtime publication.
- **Before anyone sets a price.** The table starts empty, and the app falls
  back to `DEFAULT_PRICE` in `src/config.ts`. So `npm run setup` still picks a
  sensible starting price, and an existing install behaves exactly as before
  until someone saves a price. `npm run config`'s help text now says so.
- **Editing an old entry never re-prices it.** In the edit sheet, a bare
  number keeps that entry's own rate. Re-pricing an entry means typing
  `6x0.6` explicitly. Otherwise, editing an unpaid 0.50 entry after the
  change would quietly turn it into a 0.60 one.
- **Input.** Up to 4 decimals (the column's precision), greater than 0 and
  less than 1,000,000. Saving the same price again is a no-op: no write, no
  log row.
- **Two saves at once.** The last save wins, and each is logged with the
  price its phone was showing. For a group this size, that is enough.
- **Notifications.** The push trigger fires only on `create` and `paid`, so a
  price change sends nothing.
- **Backup export.** The current price is included in the JSON backup.
