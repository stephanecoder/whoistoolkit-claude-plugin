---
name: investigate-domain
description: Full profile of one domain with a verdict - who registered it and when, where it is hosted, its certificates, technologies, reputation and threat matches. Use when asked whether a domain is legitimate, suspicious or malicious, or to "look into", "profile" or "investigate" a domain.
argument-hint: <domain>
---

# Investigate a domain

Target: $ARGUMENTS

Work through the WhoisToolkit tools in this order. Each call costs credits, so don't repeat a call whose answer you already have, and stop early if the picture is already clear.

1. **Registration.** `whois_lookup` for the current record, then `whois_history` with `count_only` (free) and, if there is more than one record, `whois_history` for the changes. Note: registration date (age), registrar, recent registrar or owner changes, privacy service, status codes such as `clientHold` or `serverHold`.
2. **Reputation and threats.** `domain_reputation` (score with its signals) and `threat_intel` for the domain.
3. **Hosting.** `dns_lookup` for A, MX and NS. For each A address: `threat_intel`, and `vpn_detection` if hosting type matters. `reverse_ip` on the main address only when shared hosting with known-bad neighbours would change the verdict.
4. **Certificates.** `ssl_certificates`: issuer, validity dates, names on the certificate. A certificate issued days ago for a domain impersonating a brand is a strong signal. `subdomains` when the domain's footprint matters.
5. **The site itself** (only if the steps above leave doubt): `website_technologies` and `website_categories`; `website_screenshot` to see whether it imitates a login page or brand.

## Signals to weigh

- Strong: threat_intel match on the domain or its IP; registered in the last 30 days and imitating a known brand; hold status codes; certificate names that include another brand.
- Moderate: privacy-protected registrant on a young domain, cheap TLD, hosting shared with flagged domains, mail servers set up without a website.
- Weak alone: privacy service on an old domain (common and legitimate), a single dated record.

## Report

Lead with the verdict in one line: **Likely legitimate**, **Suspicious** or **Likely malicious**, with your confidence. Then a short evidence table (signal, finding, which tool), then what you didn't check and why. Give dates as YYYY-MM-DD and say how old the domain is in days or years.

WHOIS records can contain personal data. Quote registrant details only as far as the question needs them.
