# Confirmation reminder copy

Buttondown can send exactly one reminder to anyone who signs up and does not confirm,
about 24 hours later. It has to be switched on first, in Settings > Subscribing, and it is
off by default. The subject and body below replace Buttondown's generic default; paste them
into the reminder fields on that page.

Keep whatever confirmation-link placeholder Buttondown's own editor inserts. Do not hand-write
a URL: the link is per-subscriber and only Buttondown can generate it.

## Subject

    One click left to finish your convene.md subscription

## Body

    You signed up for convene.md, but the subscription is not live yet. The first email
    asked for a confirming click and it has not arrived, which usually means it went to
    spam rather than that you changed your mind.

    [confirmation link]

    What you are confirming: one email a month, normally six conferences worth planning a
    trip around, with every date checked against the organising society's own page rather
    than an aggregator. Nothing else is ever sent to this address and leaving takes one
    click.

    If you did not sign up, ignore this. Nothing further will be sent.

## Why the copy says "spam"

Naming the likely cause is what makes a reminder work: it tells the reader where to look
instead of asking them to trust a second unexplained email. The confirmation rate where it
can be measured is 58% for November signups and 67% for December, which is the low end of
the normal 60-80% band for double opt-in. Nothing is broken; the reminder is there to
recover the slice that lost the first email.

## The other half

Enabling the reminder only helps people who sign up from now on. The 7 already waiting
(signed up 12 November to 8 December, none older than 28 days) need a one-off catch-up,
either by the "Send a confirmation reminder" automation action or the API's per-subscriber
send-reminder endpoint. They matter because `auditing_mode` is set to `aggressive`, which
is what has been deleting unconfirmed signups at roughly the 30-day mark.
