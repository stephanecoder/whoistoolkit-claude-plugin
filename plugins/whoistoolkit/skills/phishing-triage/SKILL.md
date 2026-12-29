---
name: phishing-triage
description: Triage a suspected phishing email or message - checks the sender address, sender domain, every link's domain and the hosting behind them, then says whether it is phishing and what to block. Use when someone pastes an email, headers, a link or a message and asks if it is safe.
argument-hint: <pasted email, headers or links>
---

# Phishing triage

Material to check:

$ARGUMENTS

1. **Extract** from the material: the sender address and the Return-Path / Reply-To if headers are present, every link (show the real target where display text and link differ), and every domain or IP mentioned. List them before calling any tool. Don't open the links.
2. **Sender.** `email_verification` on the sender address (mailbox, catch-all, disposable, the domain's age). A Reply-To on a different domain from the sender is a signal in itself.
3. **Domains.** For each distinct domain (sender domain and link domains), cheapest first:
   - `threat_intel` and `domain_reputation`;
   - `whois_lookup` for the registration date: phishing domains are usually days or weeks old;
   - for a domain that imitates a brand, compare it with the brand's real domain (character swaps, extra words, other TLDs).
   Stop checking further domains once one is clearly malicious; say which you skipped.
4. **Hosting** of the link domains: `dns_lookup` (A) then `threat_intel` on the addresses.
5. **Only if still unclear:** `website_screenshot` of the landing page, to see whether it imitates a login form. Never enter anything on the page.

## Report

- Verdict first: **Phishing**, **Suspicious** or **No signs of phishing**, and why in one sentence.
- A table of each indicator (address, domain, IP), what was found, and the tool.
- What to do: indicators to block (domains, IPs), whether to warn recipients, and whether the impersonated brand's real domain should be checked with a brand sweep.

Say plainly when evidence is missing; "no threat match" is not proof of safety for a domain registered yesterday.
