# Security Policy

## Supported Versions

We release patches for security vulnerabilities for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Helio seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### Please do NOT:
- Open a public GitHub issue
- Disclose the vulnerability publicly before it has been addressed

### Please DO:
1. Email us at security@usegately.com (or your security email)
2. Include the following information:
   - Type of vulnerability
   - Full paths of source file(s) related to the vulnerability
   - Location of the affected source code (tag/branch/commit or direct URL)
   - Step-by-step instructions to reproduce the issue
   - Proof-of-concept or exploit code (if possible)
   - Impact of the vulnerability

### What to expect:
- We will acknowledge your email within 48 hours
- We will provide a more detailed response within 7 days
- We will work on a fix and release it as soon as possible
- We will credit you in the security advisory (unless you prefer to remain anonymous)

## Security Best Practices

When using Helio:

1. **Keep dependencies updated**: Regularly run `npm audit` and update packages
2. **Environment variables**: Never commit `.env` files or expose API keys
3. **Content validation**: Sanitize user-generated content if you add that feature
4. **HTTPS only**: Always use HTTPS in production
5. **CSP headers**: Configure Content Security Policy headers
6. **Rate limiting**: Implement rate limiting if you add API endpoints

## Known Security Considerations

### Client-Side Search
- Search is client-side and doesn't expose sensitive data
- All content is public by default

### Static Site Generation
- No server-side vulnerabilities in static mode
- Be cautious when adding server-side features

### Third-Party Dependencies
- We regularly audit and update dependencies
- Check `npm audit` output before deploying

## Security Updates

Security updates will be released as patch versions and documented in:
- [CHANGELOG.md](CHANGELOG.md)
- GitHub Security Advisories
- Release notes

Thank you for helping keep Helio and our users safe!
