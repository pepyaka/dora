---
title: Digital Operational Resilience Strategy
---

## 1\. Introduction

### 1.1. Purpose

This strategy sets out how \[Company Name\] implements its ICT risk management framework. It defines the risk tolerance level, the information security objectives, and the methods used to prevent, withstand, respond to, and recover from ICT-related disruptions.

### 1.2. Scope

This strategy applies to all ICT systems, services, and processes that support \[Company Name\]'s business functions, including those provided by ICT third-party service providers. It gives direction. Detailed requirements are set out in the policies, procedures, and plans to which it refers.

### 1.3. Users

This document is intended for the Management Body, senior management, and all personnel responsible for implementing, overseeing, or auditing the ICT risk management framework.

### 1.4. Proportionality

This strategy must be implemented in proportion to \[Company Name\]'s size and overall risk profile, and to the nature, scale, and complexity of its services, activities, and operations. Requirements from which \[Company Name\] is exempt, for example as a microenterprise, may be adapted, with the justification documented. DORA does not require this strategy from entities that are subject to the simplified ICT risk management framework.

### 1.5. Confidentiality

A completed version of this document describes the ICT architecture, dependencies, and weaknesses of \[Company Name\]. It must be classified as \[classification level\] and shared only with authorized persons, in accordance with the Information Classification Policy.

## 2\. Definitions

* **Digital Operational Resilience:** The ability of \[Company Name\] to build, assure, and review its operational integrity and reliability, so that its services continue at the required quality, including throughout disruptions.  
* **Critical or Important Function:** A function whose disruption would materially impair \[Company Name\]'s financial performance, the soundness or continuity of its services and activities, or its continuing compliance with its authorization and other obligations under financial services law.  
* **Risk Tolerance Level:** The level of ICT risk that \[Company Name\] is prepared to accept, set in accordance with its risk appetite.  
* **Impact Tolerance:** The maximum level of disruption to a function that \[Company Name\] can tolerate, expressed for example as time, data loss, or number of affected clients.  
* **Recovery Time Objective (RTO):** The maximum time within which a function or system must be restored.  
* **Recovery Point Objective (RPO):** The maximum period for which data may be lost.

## 3\. Governance

### 3.1. Roles and Responsibilities

* **Management Body:** Bears the overall responsibility for setting and approving this strategy and the risk tolerance level, allocates the budget, and oversees implementation.  
* **Chief Information Security Officer (CISO):** Owns and maintains this strategy, proposes the information security objectives, and reports on progress.  
* **ICT Risk Control Function:** Monitors ICT risk against the risk tolerance level and independently reviews this strategy before approval.  
* **Chief Technology Officer (CTO):** Maintains the ICT reference architecture and implements the planned changes.  
* **Business Continuity Manager:** Coordinates the business impact analysis, continuity and recovery plans, and their testing.  
* **Supplier Security Manager:** Monitors ICT third-party risk and dependencies.  
* **Compliance:** Monitors legal requirements and communicates with the competent authority.  
* **Communication Specialist:** Implements the communication strategy for ICT-related incidents.  
* **Heads of Departments:** Implement this strategy in their area and propose objectives and measures.  
* **Internal Audit:** Independently audits the ICT risk management framework, including this strategy.

A deputy must be appointed for the owner of this strategy. If the CISO also leads the ICT Risk Control Function, the independent review must be assigned to another person.

### 3.2. ICT Risk Committee

\[Company Name\] may establish an ICT Risk Committee with representatives of senior management, IT, information security, risk management, business continuity, and compliance. The committee coordinates and advises. It does not replace the responsibility of the Management Body or the independence of the ICT Risk Control Function.

### 3.3. Resources

The Management Body must allocate, and review at least annually, the budget for digital operational resilience. The budget must cover technology, staff, testing, training, and recovery from major incidents.

| Budget item | Current year | Next year | Status |
| :---- | :---- | :---- | :---- |
| Security and resilience measures | \[amount\] | \[amount\] | \[approved or planned\] |
| Testing and audits | \[amount\] | \[amount\] | \[approved or planned\] |
| Training and ICT skills | \[amount\] | \[amount\] | \[approved or planned\] |
| Reserve for major incidents | \[amount\] | \[amount\] | \[approved or planned\] |

## 4\. Support of the Business Strategy

Describe how the ICT risk management framework supports each business objective.

| Business objective | Dependence on ICT | How the framework supports it |
| :---- | :---- | :---- |
| *Expand online services to a new market* | *Client portal and identity verification must be available and scalable* | *Capacity planning, resilience testing, and assessment of new providers before launch* |
| \[objective\] | \[dependence\] | \[support\] |

## 5\. Risk Tolerance and Impact Tolerance

### 5.1. Risk Tolerance Level

In accordance with the risk appetite of \[Company Name\], ICT risks with a score of up to \[9\] on the scale of the Risk Management Methodology are within the risk tolerance level. Risks above this level must be treated or formally accepted in accordance with the Risk Management Policy.

A risk that would lead to a breach of legal requirements cannot be accepted.

### 5.2. Impact Tolerance for ICT Disruptions

The impact tolerance must be analyzed for each critical or important function, on the basis of the business impact analysis.

| Critical or important function | Maximum tolerable downtime | RTO | RPO | Other limits | Key dependencies |
| :---- | :---- | :---- | :---- | :---- | :---- |
| *Client payments* | *8 hours* | *4 hours* | *15 minutes* | *No more than 5% of daily transactions delayed to the next day* | *Core database, payment provider* |
| \[function\] | \[time\] | \[time\] | \[time\] | \[limits\] | \[systems and providers\] |

The RTO must be shorter than the maximum tolerable downtime and take into account the recovery time of the systems and providers on which the function depends. Activities that only support resilience, such as backups or audits, are not business functions and must not be listed here.

## 6\. Information Security Objectives

### 6.1. Objectives and Measures

Objectives must be specific, measurable, and time-bound. The examples below must be adapted.

| Objective | Key performance indicator or key risk metric | Target | Deadline | Owner |
| :---- | :---- | :---- | :---- | :---- |
| *Keep critical services available* | *Availability of systems supporting critical or important functions* | *\[percentage\]* | *Continuous* | *CTO* |
| *Recover within the impact tolerance* | *Recovery tests that met the RTO and RPO* | *100%* | *\[date\]* | *Business Continuity Manager* |
| *Reduce exposure to vulnerabilities* | *Critical vulnerabilities remediated on time* | *\[percentage\]* | *\[date\]* | *CISO* |
| *Protect access to data* | *Privileged and remote access protected by strong authentication* | *100%* | *\[date\]* | *CISO* |
| *Control supplier risk* | *Services supporting critical or important functions with a tested exit plan* | *100%* | *\[date\]* | *Supplier Security Manager* |
| *Keep risk within tolerance* | *Risks above tolerance without a treatment plan or formal acceptance* | *0* | *Continuous* | *ICT Risk Control Function* |

### 6.2. Approval

The CISO must review the objectives at least annually and propose changes to the Management Body. Heads of departments propose measures for their area, which the CISO approves.

## 7\. ICT Reference Architecture

### 7.1. Current Architecture

Describe the current architecture at a level that shows the main components and dependencies. Detailed diagrams and configurations must be kept in the asset inventory.

| Layer | Components | Location or provider | Functions supported | Redundancy |
| :---- | :---- | :---- | :---- | :---- |
| Applications | \[components\] | \[location or provider\] | \[functions\] | \[description\] |
| Data and storage | \[components\] | \[location or provider\] | \[functions\] | \[description\] |
| Infrastructure and network | \[components\] | \[location or provider\] | \[functions\] | \[description\] |
| Security and monitoring | \[components\] | \[location or provider\] | \[functions\] | \[description\] |
| End-user environment | \[components\] | \[location or provider\] | \[functions\] | \[description\] |

### 7.2. Planned Changes

| Business objective | Change needed | Effect on ICT risk | Deadline | Owner |
| :---- | :---- | :---- | :---- | :---- |
| \[objective\] | \[change\] | \[increase, decrease, or none, with explanation\] | \[date\] | \[role\] |

Changes must be managed in accordance with the ICT Project Management Policy and the ICT Change Management Procedure.

### 7.3. Architecture Principles

* Security and resilience are included from the design stage.  
* Single points of failure that affect critical or important functions are identified, and removed or treated as a risk.  
* Networks are segmented, and access follows the principles of least privilege and need to know.  
* Backups are separated from the source systems, physically and logically.  
* Systems are supported by their supplier, or managed as legacy ICT systems.  
* Services remain portable, so that a provider can be replaced.

## 8\. Current Resilience Situation

This section must be updated at least annually with actual results.

### 8.1. ICT-Related Incidents

| Indicator | Previous period | Current period | Trend and explanation |
| :---- | :---- | :---- | :---- |
| Major ICT-related incidents reported | \[number\] | \[number\] | \[explanation\] |
| Other ICT-related incidents | \[number\] | \[number\] | \[explanation\] |
| Significant cyber threats identified | \[number\] | \[number\] | \[explanation\] |
| Incidents caused by providers | \[number\] | \[number\] | \[explanation\] |
| Incidents that exceeded the RTO | \[number\] | \[number\] | \[explanation\] |

### 8.2. Effectiveness of Preventive Measures

| Source | Main findings | Conclusion | Action |
| :---- | :---- | :---- | :---- |
| Risk assessment and treatment | \[findings\] | \[effective, partly effective, or not effective\] | \[action\] |
| Resilience testing | \[findings\] | \[conclusion\] | \[action\] |
| Internal and external audits | \[findings\] | \[conclusion\] | \[action\] |
| Post-incident reviews | \[findings\] | \[conclusion\] | \[action\] |
| Performance indicators and risk metrics | \[findings\] | \[conclusion\] | \[action\] |

## 9\. Methods to Address ICT Risk

### 9.1. Risk Management

ICT risks must be identified, assessed, treated, and monitored in accordance with the Risk Management Policy and the Risk Management Methodology. Results are recorded in the Risk Assessment Table and the Risk Treatment Table.

### 9.2. Detection, Prevention, and Protection

| Mechanism | Purpose | Main measures | Reference |
| :---- | :---- | :---- | :---- |
| Detection | Find anomalous activities and ICT-related incidents promptly. | Logging, continuous monitoring, alert thresholds, and reports from personnel. | Logging and Monitoring Procedure |
| Threat intelligence | Understand relevant threats. | Collection and analysis of threat information. | Threat Intelligence Program |
| Vulnerability management | Remove weaknesses before they are used. | Scanning, prioritization, and patching. | Vulnerability and Patch Management Procedure |
| Access control | Prevent unauthorized access. | Least privilege, strong authentication, and regular access reviews. | Access Control Policy |
| Network security | Limit intrusions and their spread. | Segmentation, filtering, and secure remote access. | Network Security Policy |
| Data protection | Preserve the availability, authenticity, integrity, and confidentiality of data. | Classification, encryption, key management, and data loss prevention. | Information Classification Policy, Encryption and Cryptographic Controls Policy |
| Physical security | Protect premises and equipment. | Access control and environmental protection. | Physical Security Policy |
| Training | Reduce human error. | Compulsory training for all employees and senior management. | Security Training and Awareness Plan |

### 9.3. Incident Management

ICT-related incidents must be detected, classified, managed, and reported in accordance with the Incident Handling Policy. Incidents that do not require escalation are handled under the Minor Incident Response Procedure, and disruptions of critical or important functions under the Disruptive Incident Response Plan.

### 9.4. Business Continuity and Recovery

| Area | Strategic approach |
| :---- | :---- |
| Sites and infrastructure | Use redundant capacity in a location with a different risk profile, chosen on the basis of risk. |
| Applications and databases | Restore in order of business priority. Use failover where the RTO requires it. |
| Data | Set the backup frequency on the basis of the RPO. Keep protected copies and test restoration regularly. |
| Staff | Train deputies for key tasks and enable work from another location. |
| Providers | Agree on recovery requirements in contracts and prepare alternatives. |
| Funding | Keep a reserve for major incidents, and consider insurance. |

The approaches are implemented through the Business Continuity Plan, the ICT Disaster Recovery Plan, and the Crisis Management Plan. The plans must take into account the scenarios in Appendix A.

### 9.5. ICT Third-Party Risk

ICT third-party risk must be managed in accordance with the Supplier Security Policy, and exits in accordance with the ICT Service Exit Strategy. The main dependencies must be summarized here.

| Provider category | Functions supported | Substitutability | Concentration risk | Approach |
| :---- | :---- | :---- | :---- | :---- |
| *Cloud infrastructure* | *Client portal* | *Difficult* | *High* | *Portable design, independent backups, and a tested exit plan* |
| \[category\] | \[functions\] | \[easy, medium, difficult, or not possible\] | \[level\] | \[approach\] |

\[Company Name\] may define a multi-vendor strategy. If it does, the strategy must show the key dependencies on ICT third-party service providers and explain the reasons for the mix of providers.

## 10\. Digital Operational Resilience Testing

\[Company Name\] must maintain a risk-based testing program that is carried out by independent internal or external parties.

| Test | Minimum frequency | Basis |
| :---- | :---- | :---- |
| Appropriate tests of all ICT systems and applications supporting critical or important functions | Annually | DORA Article 24(6) |
| ICT business continuity plans and ICT response and recovery plans, covering all functions | Annually, and after substantive changes to systems supporting critical or important functions | DORA Article 11(6) |
| Crisis communication plans | \[Annually\] | DORA Article 11(6) |
| Vulnerability scans of ICT assets supporting critical or important functions | Weekly | CDR 2024-1774 Article 10 |
| Penetration tests | \[Annually\], and after significant changes | Internal decision |
| Exit plans | \[Annually\] | Internal decision |
| Threat-led penetration testing | Every 3 years, unless the competent authority sets another frequency | DORA Article 26, only if \[Company Name\] has been identified by the competent authority |

Weaknesses must be prioritized, remedied, and validated. Results must be used to update the risk assessment and this strategy.

## 11\. Communication Strategy for ICT-Related Incidents

| Audience | When | Approach | Responsible |
| :---- | :---- | :---- | :---- |
| Competent authority | Major ICT-related incidents | Reports within the legal time limits, in accordance with the Incident Handling Policy. | CISO and Compliance |
| Clients | A major incident affects their financial interests, or they may be affected by a significant cyber threat | Without undue delay, using the Major Incident Notification for Clients. | Communication Specialist |
| Counterparties and the public | Disclosure of a major incident or vulnerability is appropriate | Responsible disclosure approved by \[role\], in accordance with the Crisis Management Plan. | Communication Specialist |
| Response and recovery staff | An incident is confirmed | Detailed information needed for the response. | Incident Manager |
| Other personnel | They need to be informed | Clear instructions and contact points. | Communication Specialist |
| Management Body | At least for major ICT-related incidents | Impact, response, and additional controls. | CISO |

At least one person must be assigned to implement this communication strategy and to act as the contact for the public and the media: \[name and role\].

## 12\. Implementation Plan

| Measure | Objective supported | Owner | Budget | Deadline | Status |
| :---- | :---- | :---- | :---- | :---- | :---- |
| \[measure\] | \[objective\] | \[role\] | \[amount\] | \[date\] | \[planned, in progress, or completed\] |

## 13\. Monitoring and Reporting

The effectiveness of this strategy must be monitored by:

* Mapping the evolution of ICT risk over time.  
* Analyzing the frequency, types, magnitude, and evolution of ICT-related incidents, in particular cyber attacks and their patterns.  
* Comparing results with the objectives in Section 6 and the tolerances in Section 5.

Reports must be provided as follows:

| Report | Recipient | Frequency | Responsible |
| :---- | :---- | :---- | :---- |
| Indicators, risk metrics, and open actions | Senior management, and the ICT Risk Committee if established | \[Quarterly\] | CISO |
| Findings from tests, incidents, and reviews, with recommendations | Management Body | At least annually | Senior ICT staff |
| Report on the Review of ICT Risk Management Framework | Management Body, and the competent authority upon its request | Annually, and after the events that require a review | \[role\] |

## 14\. Review and Maintenance

This strategy was approved by the Management Body on \[date\] and is valid from \[date\].

The CISO must review this strategy at least annually, and after:

* A major ICT-related incident.  
* A change in the business strategy, risk appetite, or ICT architecture.  
* Relevant findings from tests or audits, or supervisory instructions.  
* A change in legal requirements or a significant change in the threat landscape.

The owner prepares the update, the ICT Risk Control Function reviews it, and the Management Body approves it. The version, date, and reason for each change must be recorded. The effect of changes on related policies must be assessed.

## 15\. References

* DORA Article 5(2), Article 6(5), (8), and (9), Article 11(5) to (7), Article 13(3) to (6), Article 14, Article 19, Articles 24 to 26, and Article 28(2)  
* CDR 2024-1774 Article 2(2), Article 3, Article 10, and Articles 24 to 27  
* ISO/IEC 27001 standard, clause 6.2 and controls A.5.29, A.5.30, and A.8.14  
* ISO 22301 standard, clauses 8.3 and 8.4  
* Risk Management Policy  
* Risk Management Methodology  
* Risk Assessment Table  
* Risk Treatment Table  
* Report on the Review of ICT Risk Management Framework  
* Business Impact Analysis Methodology  
* Business Continuity Plan  
* ICT Disaster Recovery Plan  
* Crisis Management Plan  
* Exercising and Testing Plan  
* Incident Handling Policy  
* Minor Incident Response Procedure  
* Disruptive Incident Response Plan  
* Major Incident Notification for Clients  
* Supplier Security Policy  
* ICT Service Exit Strategy  
* ICT Project Management Policy  
* ICT Change Management Procedure  
* Information Classification Policy  
* Security Training and Awareness Plan

## Appendix A. Disruption Scenarios

The scenarios follow CDR 2024-1774 Article 26(2). The examples must be adapted to \[Company Name\].

| Scenario | Example | Functions affected | Main response |
| :---- | :---- | :---- | :---- |
| Cyber attack or switchover to redundant systems | *Ransomware encrypts the main file server.* | \[functions\] | \[response\] |
| Deterioration or failure of a function, or failure of a provider | *A cloud provider becomes insolvent.* | \[functions\] | \[response\] |
| Failure of premises or data centers | *A fire makes the office unusable for two weeks.* | \[functions\] | \[response\] |
| Substantial failure of ICT assets or communications | *The internet and telephone connections fail for one day.* | \[functions\] | \[response\] |
| Non-availability of staff | *Several administrators are ill at the same time.* | \[functions\] | \[response\] |
| Climate-related events, natural disasters, pandemics, and physical attacks | *An earthquake damages the area around the office.* | \[functions\] | \[response\] |
| Insider attack | *A user with privileged access deletes records.* | \[functions\] | \[response\] |
| Political and social instability | *Unrest affects the country where data is processed.* | \[functions\] | \[response\] |
| Widespread power outage | *The region has no power for 24 hours.* | \[functions\] | \[response\] |
