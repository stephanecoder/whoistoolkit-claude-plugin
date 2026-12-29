---
name: attack-surface
description: Map an organization's external attack surface from its main domain - related domains, subdomains, IP ranges, certificates, mail setup and exposed technologies, with the findings worth fixing. Use for attack surface discovery, external footprint, asset inventory or pre-engagement recon on an organization the user is authorized to assess.
argument-hint: <main domain> [organization name]
---

# External attack surface

Organization: $ARGUMENTS

Only map organizations the user owns or is authorized to assess; if that isn't clear from the conversation, ask before starting.

1. **Anchor.** `whois_lookup` and `domain_info` on the main domain for the registrant organization and email.
2. **Related domains.** `reverse_whois` by the registrant organization and by the email (exclude privacy-service values: they match millions of unrelated domains). Confirm doubtful ones by registrar and name servers matching the main domain.
3. **Subdomains.** `subdomains` for the main domain and the most important related ones. Flag names that suggest exposure: `dev`, `staging`, `test`, `admin`, `vpn`, `jenkins`, `git`, `old`, `backup`.
4. **Addresses and networks.** `dns_lookup` (A) for the main domain and the flagged subdomains; `ip_netblocks` on each distinct address to see which are the organization's own ranges and which are cloud or hosting providers.
5. **Mail.** `dns_lookup` for MX and TXT on the main domain: is there SPF, and does a `_dmarc` TXT record exist (look up `_dmarc.<domain>`)? Missing or `p=none` DMARC lets others send mail in the organization's name.
6. **Certificates and technologies.** `ssl_certificates` for expiry and issuer on the main sites; `website_technologies` on the main site and flagged subdomains (outdated software versions are findings).

## Report

- An inventory: domains, subdomains (with the flagged ones marked), IP addresses with their owner, mail servers.
- Findings, most serious first, each with evidence and a fix: exposed admin or staging hosts, missing DMARC, certificates expiring within 30 days, outdated software, domains about to expire (from `whois_lookup`).
- Offer domain monitors (`create_monitor`, type domain, daily credits) for the main domains, created only after the user agrees.
