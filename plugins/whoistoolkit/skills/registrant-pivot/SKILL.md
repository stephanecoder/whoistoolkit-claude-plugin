---
name: registrant-pivot
description: Pivot from one domain, email, organization, name server or IP to the wider set of domains run by the same actor, and map how they connect. Use for threat actor infrastructure mapping, finding related domains, or "what else do they own".
argument-hint: <domain | email | organization | name server | IP>
---

# Registrant pivot

Starting point: $ARGUMENTS

The aim is a map of related infrastructure with the evidence for each link. Pivots can fan out fast and every lookup costs credits: go one hop at a time, and ask before any step that would check more than about 25 domains.

1. **Collect pivot points from the starting point.**
   - A domain: `whois_lookup` and `whois_history` (registrant email and organization, including values from before privacy was turned on: `domain_info` shows the last real value of redacted fields), `dns_lookup` (name servers, mail servers, addresses).
   - An IP: `reverse_ip`, `ip_netblocks`.
   - An email, organization or name server: go straight to step 2.
2. **Pivot**, strongest links first:
   - registrant email: `reverse_whois` with `email` (strong: one person or group);
   - registrant organization: `reverse_whois` with `org`, or `registrant_alert` for prefixes (medium: names collide);
   - name server: `domains_on_nameserver` (strong only for a private name server; useless for big providers such as Cloudflare or registrar defaults: skip those);
   - mail server: `domains_on_mailserver` (same caveat);
   - IP: `reverse_ip` (weak on shared hosting).
3. **Check the cluster.** `bulk_whois` for registration dates and registrars, `threat_intel` on the most connected domains. Registration in bursts on the same day, at the same registrar, is a strong sign of one actor.

## Report

- How many related domains, grouped by the link that connects them, strongest link first.
- A small table per group: domain, registered, registrar, link (email / org / NS / IP), threat match.
- A one-line text diagram of the main connections, such as `email x -> 14 domains -> ns1.private.example -> 3 more`.
- Which pivots you skipped as too generic, and the credits the next hop would cost.

Registrant data is personal data in many cases: use it for the investigation, don't repeat it beyond what the user needs.
