# Submissions through the site's own form

Every submission the "Add a conference" form has received, and what happened to it. The
form posts to Formspree, which emails `ckeithw@gmail.com` with the subject
`New conference submission — convene.md`.

**A thread in the inbox means not yet triaged. Archived means dealt with and logged here.**
That is the whole state machine; there is no separate ignore file, because the volume is a
few a month and a mill event never needs remembering twice now that the form screens hosts.

## The record

| Submitted | Conference | Source | Outcome |
| --- | --- | --- | --- |
| 2026-07-09 | TEST SUBMISSION, "Testville, Testland" | owner, from `localhost:5173` | ignored, wiring test |
| 2026-09-16 | 5th Intl Conference on Natural Products, Medicinal Plants and Traditional Medicine, Dubai | longdom.com, via memeetings.com | declined: mill, and not physician CME |
| 2026-09-17 | World Summit on Surgery and Pain Medicine, "Chiba" | longdom.com, via memeetings.com | declined: mill. Listed Chiba as the city and Tokyo in its own blurb |
| 2026-10-02 | GCPR 2027, Barcelona | irisscientificgroup.com | declined: mill. Submitted twice, 17 seconds apart |
| 2026-10-10 | ISET, "International Society of Endovascular Therapy", "Miami" | hmpglobalevents.com, submitted anonymously | **ADDED 2026-12-10.** Genuine. Actually the International *Symposium*, in Miami *Beach*, 18-21 Jan 2027 |
| 2026-11-27 | 2nd Gynecology World Conference 2027, Singapore | pgconferences.com | declined: mill |
| 2026-11-27 | 7th Neurology World Conference 2027, Miami | pgconferences.com | declined: mill. Submitted twice in the same minute |
| 2026-11-27 | 4th Alzheimer's and Dementia World Conference 2027, Bangkok | pgconferences.com | declined: mill |
| 2026-12-09 | 6th Addiction World Conference 2027, Miami | pgconferences.com | declined: mill |
| 2026-12-15 | 17th World Congress on Endometriosis, Istanbul | wce2027.com, via an Istanbul PCO | **ADDED same day.** Genuine: the World Endometriosis Society's own congress. Country given as "Türkiye"; filed as "Turkey", the spelling this dataset already uses |

**12 submissions, 10 distinct events, across 8 inbox threads.** Nine of the twelve came from
conference mills, one was the owner's own test, and two were real conferences.

The second real one, WCE 2027, arrived on 2026-12-15 and was verified, added and archived
the same morning, because the Monday routine now has a step that looks. The first one took
two months. That is the whole value of the fifth step, demonstrated on its first run.

It also passed the host screen correctly rather than by luck: wce2027.com and the submitting
PCO are not mills, so nothing blocked it. No false positive.

## What that one cost

ISET was submitted on 10 October and read on 10 December. It starts 18 January 2027. A
genuine, well-known vascular meeting sat unread for two months because it arrived in a pile
that was nine-tenths noise, and it was five weeks from starting when it was finally found.
That is the reason the form now screens hosts at submit, and the reason this check is a step
in the Monday routine rather than something to notice eventually.

Two details in that submission were wrong, which is why a submission is a lead and never a
record: it named the "International Society" (it is the Symposium) and the city as Miami
(it is Miami Beach, a separate city in this dataset with its own coordinates and hub).

## Note on the Miami dates

The Addiction and Neurology "World Conference" submissions both claim 13-15 September 2027
in Miami. One operator selling one event as several is the clearest mill tell in this log,
and worth remembering if a new domain shows up with familiar dates.

## 2026-12-21 — none

`in:inbox subject:"New conference submission"` returned nothing. The inbox is
the state machine, so an empty result means every submission to date has been
triaged, not that the check was skipped.
