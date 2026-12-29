# WhoisToolkit for Claude Code

A Claude Code plugin marketplace with one plugin, `whoistoolkit`: domain, DNS, IP, email and threat
investigation backed by the [WhoisToolkit](https://whoistoolkit.com) API.

## What the plugin adds

- **The WhoisToolkit tools** through the hosted MCP server (`https://api.whoistoolkit.com/mcp`): WHOIS and its
  history, reverse WHOIS, DNS, certificates, subdomains, IP data, email verification, threat indicators,
  website screenshots and technologies, and saved monitors.
- **Investigation playbooks** (skills), started by asking naturally or by name:
  `/whoistoolkit:investigate-domain`, `/whoistoolkit:phishing-triage`, `/whoistoolkit:brand-protection`,
  `/whoistoolkit:registrant-pivot`, `/whoistoolkit:attack-surface`.
- **An `osint-investigator` agent** that runs longer investigations without filling the main conversation.
- **Credit care**: the playbooks and the agent ask you before large lookups and before creating a monitor
  (monitors are charged daily).

Lookups are charged to your WhoisToolkit account's credits at standard API prices.

## Install

```sh
claude plugin marketplace add stephanecoder/whoistoolkit-claude-plugin
claude plugin install whoistoolkit@whoistoolkit
```

The first time a WhoisToolkit tool is needed, Claude Code asks you to sign in (or run `/mcp` and pick
`whoistoolkit`). You sign in to your WhoisToolkit dashboard and approve the connection; it gets its own API key,
listed on your API keys page as "Claude Code (connected app)", and revoking that key disconnects it.

Need an account? Get in touch at [whoistoolkit.com/contact](https://whoistoolkit.com/contact).

## Links

- Documentation: https://whoistoolkit.com/docs#ai-assistants
- Privacy policy: https://whoistoolkit.com/privacy
- Support: hello@whoistoolkit.com

## License

MIT, see [LICENSE](LICENSE).
