# Security Policy

## Supported Versions

We release patches for security vulnerabilities in the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of Helio seriously. If you discover a security vulnerability, please follow these steps:

### 1. Do Not Open a Public Issue

Please do not open a public GitHub issue for security vulnerabilities. This helps prevent malicious actors from exploiting the vulnerability before a fix is available.

### 2. Report Privately

Send your vulnerability report to: **support@usegately.com**

Include the following information:
- Description of the vulnerability
- Steps to reproduce the issue
- Potential impact
- Suggested fix (if you have one)
- Your contact information

### 3. Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity
  - Critical: Within 7 days
  - High: Within 14 days
  - Medium: Within 30 days
  - Low: Next release cycle

### 4. Disclosure Policy

- We will acknowledge your report within 48 hours
- We will provide regular updates on our progress
- We will notify you when the vulnerability is fixed
- We will credit you in the security advisory (unless you prefer to remain anonymous)

## Security Best Practices

When using Helio, we recommend:

### For Self-Hosted Deployments

1. **Keep Dependencies Updated**
   ```bash
   npm audit
   npm update
   ```

2. **Use Environment Variables**
   - Never commit `.env` files
   - Use secure secret management
   - Rotate API keys regularly

3. **Secure Your Deployment**
   - Use HTTPS only
   - Enable CORS properly
   - Implement rate limiting
   - Use CSP headers

4. **Monitor Your Instance**
   - Set up error tracking
   - Monitor for unusual activity
   - Keep logs for security audits

### For Content Management

1. **Sanitize User Input**
   - If you allow user-generated content
   - Validate all inputs
   - Use proper escaping

2. **Access Control**
   - Implement proper authentication
   - Use role-based access control
   - Audit access logs

## Known Security Considerations

### Client-Side Search

Helio uses client-side search by default. This means:
- All published content is publicly accessible
- Search index is downloaded to the client
- Not suitable for private/sensitive documentation without authentication

### Content Security

- Content is stored in TypeScript files by default
- Ensure your repository access is properly secured
- Consider using a CMS with access control for sensitive content

## Security Updates

Security updates will be released as patch versions (e.g., 1.0.1) and announced via:
- GitHub Security Advisories
- Release notes
- Email to hosted customers

## Bug Bounty Program

We currently do not have a formal bug bounty program, but we deeply appreciate security researchers who responsibly disclose vulnerabilities. We will:
- Publicly acknowledge your contribution (with your permission)
- Provide swag or credits for hosted services
- Consider monetary rewards for critical vulnerabilities

## Questions?

If you have questions about security that don't involve reporting a vulnerability, please:
- Open a GitHub Discussion
- Email us at support@usegately.com

---

Thank you for helping keep Helio and our community safe!
