---
name: brand-protection
description: Sweep for lookalike and impersonating domains of a brand - finds newly registered domains containing the brand, checks which are live, hosted, emailing or flagged, ranks them by risk and offers to set up monitoring. Use for brand protection, typosquatting, lookalike or impersonation checks.
argument-hint: <brand term> [official domain]
---

# Brand protection sweep

Brand (and official domain, if given): $ARGUMENTS

1. **Scope.** Take the brand term (3+ characters) and the official domain. If the official domain isn't given, ask for it or confirm your guess: everything else is compared against it.
2. **Find candidates.** `brand_alert` for new domains containing the term, and `domain_discovery` with the term plus common variants (missing or doubled letters, `rn` for `m`, `0` for `o`, the term with words like login, secure, support, pay). Keep the list to the 50 most relevant; say how many there were in total.
3. **Triage cheaply first.** For each candidate: `domain_reputation` and `threat_intel`. Use `bulk_whois` (up to 100 domains in one call) for registration dates and registrars instead of one lookup at a time.
4. **Look closer at the top 10** by risk: `dns_lookup` (A and MX: an MX record means the domain can send or receive mail in the brand's name), `ssl_certificates`, and `website_screenshot` for any that look like they imitate the brand.

## Risk ranking

High: live site imitating the brand, threat match, or certificate naming the brand. Medium: MX records, registered in the last 30 days, parked but configured for mail. Low: parked with no DNS, or clearly unrelated use of the word.

## Report

A ranked table: domain, registered (date), registrar, live site / mail / certificate, risk, and the reason. Then recommended actions (takedown requests via the registrar's abuse contact, blocking, defensive registrations).

Finally, offer to watch for new ones with `create_monitor` (type brand), which costs credits each day. Create it only after the user says yes.
