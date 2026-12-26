# Security Policy

This Security Policy applies to all repositories, projects, and services
maintained by **[ORGANIZATION NAME]** unless a specific repository provides its
own `SECURITY.md` file. In that case, the repository-specific policy takes
precedence for that repository.

## Supported Versions

Because this policy covers multiple projects, support windows may vary by
repository. Each project should document its supported versions in its own
`SECURITY.md` or release documentation.

Unless otherwise stated in a repository-specific policy, the latest major
release of a project is supported with security updates.

## Reporting a Vulnerability

We take the security of our projects seriously. If you believe you have found a
security vulnerability in any repository maintained by **[ORGANIZATION NAME]**,
please report it privately.

**Please do not report security vulnerabilities through public GitHub issues,
discussions, pull requests, or other public channels.**

Report vulnerabilities by email to:

**[INSERT SECURITY CONTACT EMAIL]**

You should receive a response within **[INSERT RESPONSE TIME, e.g. 48 hours]**.
If you do not receive a response, please follow up by email to ensure we
received your original message.

Please include the following information in your report:

* The affected repository, project, service, or package
* Type of issue (e.g. buffer overflow, SQL injection, cross-site scripting, etc.)
* Full paths of source file(s) related to the issue
* The location of the affected source code (tag, branch, commit, or direct URL)
* Any special configuration required to reproduce the issue
* Step-by-step instructions to reproduce the issue
* Proof-of-concept or exploit code, if possible
* Impact of the issue, including how an attacker might exploit it

This information will help us triage your report more quickly.

## What to Expect

After you submit a report, we will:

1. Confirm receipt of your report within **[INSERT RESPONSE TIME]**.
2. Investigate the issue and determine its impact and severity.
3. Keep you informed of our progress.
4. Notify you when the vulnerability is fixed and publicly disclosed.

## Disclosure Policy

When we receive a security report, we will assign it to a primary handler. This
person will coordinate the fix and release process, involving the following
steps:

* Confirm the problem and determine the affected projects and versions.
* Audit related code to find any potential similar problems.
* Prepare fixes for all affected releases still under maintenance.
* Release new versions as soon as possible.
* Publish a security advisory when appropriate.

We ask that you do not publicly disclose the vulnerability until we have had a
reasonable amount of time to address it. We will credit you in the security
advisory unless you prefer to remain anonymous.

## Scope

This policy applies to code and assets maintained by **[ORGANIZATION NAME]** in
its official repositories and services. It does not apply to third-party
dependencies or services, which should be reported to their respective
maintainers.

## Safe Harbor

We support safe harbor for security researchers who:

* Make a good faith effort to avoid privacy violations, destruction of data,
  and interruption or degradation of our services.
* Only interact with accounts they own or with explicit permission of the
  account holder.
* Do not exploit a security issue beyond what is necessary to demonstrate it.

We will not pursue legal action against researchers who follow this policy.

## Comments on This Policy

If you have suggestions on how this process could be improved, please submit a
pull request or contact us at **[INSERT SECURITY CONTACT EMAIL]**.