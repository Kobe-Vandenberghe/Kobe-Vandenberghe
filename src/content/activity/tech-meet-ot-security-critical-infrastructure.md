---
title: Tech & Meet – OT Security of Critical Infrastructure
summary: Reflections on a Tech & Meet session about industrial cybersecurity, infrastructure attacks, and operational availability.
date: '2026-12-01'
type: event
tags: [Cybersecurity, OT, Infrastructure]
schoolRequired: false
hero:
  src: images/ot-security-polish-energy.jpg
  alt: Nick Foulon presenting the 2025 cyberattack on Polish energy infrastructure.
  caption: Nick Foulon presenting the 2025 cyberattack on Polish energy infrastructure.
---

On 1 December, I attended a Tech & Meet session about the security of operational technology (OT) and critical infrastructure. The evening featured two speakers, Nick Foulon from NVISO Security and Tijl Deneut, who approached the subject through real-world incidents and practical demonstrations.

As a software engineering student, I am more familiar with traditional IT environments than with industrial control systems. This session offered an opportunity to explore a different domain of cybersecurity.

## Security in industrial environments

Nick Foulon presented a case study of the cyberattack on Polish energy infrastructure on 29 December 2025, illustrating the potential consequences of cyberattacks targeting physical infrastructure.

<img src="/images/ot-security-polish-energy.jpg" alt="Nick Foulon presenting the 2025 cyberattack on Polish energy infrastructure." />

Tijl Deneut explored the differences between IT and OT security and demonstrated an attack within a simulated chemical plant environment.

<img src="/images/ot-security-it-ot.jpg" alt="Tijl Deneut explaining the differences between IT and OT security, particularly the importance of operational availability." />

An interesting distinction between IT and OT is the importance of availability. In industrial environments, restarting a system to install a security update can interrupt production. Consequently, older systems and protocols often remain operational for extended periods, even when more secure alternatives are available.

This creates a difficult balance between maintaining operational reliability and implementing adequate security measures.

## Personal reflection

What stood out to me was how basic security oversights, such as unchanged default passwords and insufficient security configurations, can expose critical infrastructure to significant risks.

Cybersecurity is often associated with sophisticated attacks and complex vulnerabilities, yet relatively simple human errors or operational decisions can create serious security weaknesses.

From a software engineering perspective, this reinforces the importance of designing systems with secure defaults. Security should not depend entirely on the person installing or operating a system. Developers should consider how their products will be configured, maintained, and updated throughout their operational lifespan.

Although OT security is not a domain I specifically intend to specialise in, I found it interesting to understand why security practices that seem straightforward in traditional IT can become considerably more complicated in industrial environments.

The session demonstrated that cybersecurity is not only about protecting information but also about ensuring the safe and continuous operation of physical systems.

