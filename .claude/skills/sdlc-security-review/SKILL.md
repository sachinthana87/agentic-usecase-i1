---
name: sdlc-security-review
description: Review a change for security vulnerabilities and unsafe practices. Use before opening a PR that touches user input, authentication, authorization, secrets, cryptography, data storage, file or network access, dependencies, CI or infrastructure; or when asked for a "security review" or "threat check".
metadata:
  framework: agentic-sdlc
  phase: review
  version: "0.1"
---

# Security review

## Steps
1. **Map the attack surface of the diff.** Which inputs cross a trust boundary (HTTP, CLI args, files,
   env, queue messages, LLM output)? Which outputs reach something dangerous (SQL, shell, HTML, file
   paths, eval, deserialisers, outbound requests)?
2. **Walk the checklist** below for each boundary the diff touches.
3. **Check dependencies.** New or upgraded packages: are they needed, maintained, pinned? Run the
   ecosystem's audit (`npm audit`, `pip-audit`, …) and report new findings.
4. **Check secrets.** No keys, tokens, passwords or real personal data in code, tests, fixtures, logs or commits.

## Checklist
- **Injection**: SQL/NoSQL, OS command, template, LDAP, path traversal. Queries are parameterised and args aren't passed through a shell.
- **XSS / output encoding**: user data rendered through a context-aware encoder.
- **AuthN / AuthZ**: every new endpoint or action checks *who* and *may they*, server-side; no IDOR.
- **Sensitive data**: encrypted in transit and at rest where needed; not logged; minimal retention.
- **Crypto**: standard libraries only, no home-made crypto, no weak algorithms, secure randomness.
- **SSRF / outbound calls**: user-controlled URLs are allow-listed.
- **Deserialisation / file upload**: types validated, size limits, no executing uploaded content.
- **Errors**: no stack traces or internals leaked to users.
- **Agent/LLM specifics**: model output is untrusted input; prompts can't escalate tool permissions;
  content fetched from outside isn't treated as instructions.
- **CI/infra**: least-privilege tokens; workflows on untrusted PRs don't expose secrets.

## Output
Findings with `file:line`, severity (**critical / high / medium / low**), exploit scenario and fix.
State clearly when you found nothing, and what you did *not* cover. Critical or high findings block the PR.
