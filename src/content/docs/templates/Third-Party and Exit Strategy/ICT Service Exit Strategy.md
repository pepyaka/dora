---
title: ICT Service Exit Strategy
---

## 1\. Introduction

### 1.1. Purpose

This strategy defines how \[Company Name\] ends or transfers ICT services that support critical or important functions. Its purpose is to ensure that \[Company Name\] can leave an ICT third-party service provider without:

* Disrupting its business activities.  
* Limiting its compliance with regulatory requirements.  
* Harming the continuity and quality of services to clients.

### 1.2. Scope

This strategy applies to all contractual arrangements for ICT services supporting critical or important functions, including cloud and intragroup services, and to both planned and unexpected exits. It may be applied to other ICT services on the basis of risk.

### 1.3. Relationship to Other Documents

This strategy implements Section 10 of the Supplier Security Policy. The steps for each contractual arrangement are set out in a separate exit plan, based on the Service Provider Exit Plan template.

### 1.4. Users

This document is intended for the Management Body, senior management, business owners, and all personnel involved in selecting, overseeing, or leaving ICT third-party service providers.

## 2\. Definitions

* **Exit:** The end of an ICT service from a provider, including its transfer to another provider or in-house.  
* **Exit Plan:** A documented plan for the exit from one contractual arrangement.  
* **Trigger:** An event or finding that requires a decision on whether to exit.  
* **Transition Period:** The period after notice or termination during which the provider must continue the service so that it can be transferred.  
* **T0:** The time at which an exit plan is activated.

## 3\. Roles and Responsibilities

### 3.1. Responsibilities

* **Management Body:** Approves this strategy, decides on exits from ICT services supporting critical or important functions, provides resources, and receives the results of tests and post-exit reviews.  
* **Supplier Security Manager:** Owns and maintains this strategy, monitors triggers, ensures that every contractual arrangement in scope has a current and tested exit plan, and reports to the Management Body.  
* **Chief Technology Officer (CTO):** Activates exit plans, is accountable for technical execution, and provides technical input to this strategy.  
* **Exit Project Manager:** A senior manager appointed for each exit. Coordinates the team, tracks progress, and reports to the CTO and senior management.  
* **Business Owners:** Own and maintain the exit plan for each ICT service they use, define acceptable downtime, and accept the service after migration.  
* **IT Operations:** Prepares the alternative environment, migrates data and systems, and decommissions the old service.  
* **Chief Information Security Officer (CISO):** Independently reviews this strategy before approval, approves the security of the transfer and the new environment, and verifies the revocation of access and the deletion of data.  
* **Data Protection Officer (DPO):** Advises on the transfer and deletion of personal data.  
* **Procurement and Legal:** Negotiates exit clauses, issues notices, and manages contractual obligations and claims.  
* **Compliance:** Communicates with the competent authority and updates the register of information.  
* **Business Continuity Manager:** Aligns exit plans with the Business Continuity Plan and activates contingency measures.  
* **Communication Specialist:** Prepares internal, client, and media communication.  
* **Internal Audit:** Independently reviews compliance with this strategy and includes exit plans in the audit plan.

A deputy must be appointed for the owner of this strategy and for the owner of each exit plan. If \[Company Name\] has no separate supplier role, a member of senior management, such as the CTO, may own this strategy, provided that the CISO or the ICT Risk Control Function reviews it independently.

### 3.2. Responsibility Matrix

R = responsible, A = accountable, C = consulted, I = informed.

| Activity | Management Body | CTO | Exit Project Manager | Supplier Security Manager | Business Owner | IT Operations | CISO | Procurement and Legal | Compliance |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Maintain this strategy | A | C | – | R | C | C | C | C | C |
| Maintain the exit plan | I | C | – | C | A, R | C | C | C | I |
| Test the exit plan | I | R | – | A | R | R | C | I | I |
| Decide on the exit | A | R | – | C | C | I | C | C | C |
| Activate the plan | I | A, R | I | I | C | I | I | I | I |
| Issue the termination notice | I | A | C | C | I | I | I | R | I |
| Migrate services and data | I | A | R | I | C | R | C | I | I |
| Accept the new service | I | A | C | I | R | C | C | – | – |
| Revoke access and verify deletion | I | A | C | C | I | R | R | C | I |
| Inform the competent authority | I | C | C | C | I | – | C | C | A, R |
| Post-exit review | I | A | R | C | C | C | C | C | C |

### 3.3. Urgent Decisions

If waiting for the Management Body would put clients, data, or a critical or important function at risk, the CTO, or the appointed deputy, may activate the exit plan and the contingency measures immediately. The Management Body must be informed within \[24 hours\] and decides on the termination of the contract.

## 4\. Exit Scenarios and Triggers

Each exit plan must cover the scenarios below that are plausible for the service, and must set measurable thresholds for its triggers.

| Scenario | Examples of triggers | Main response |
| :---- | :---- | :---- |
| Provider failure | Insolvency, resolution, or discontinuation of business. | Activate contingency measures, retrieve data, and assert rights with the administrator or resolution authority. |
| Persistent service interruption | An unforeseen outage that exceeds, or is likely to exceed, the recovery time objective (RTO). | Activate the Business Continuity Plan first, then decide on an urgent exit. |
| Deterioration of quality | Repeated failure to meet service levels, or failed service delivery. | Demand remediation by a set date and prepare the exit in parallel. |
| Breach or security weakness | Significant breach of law or contract, or evidenced weaknesses in ICT risk management or data protection. | Contain the risk, preserve evidence, and terminate for cause if the breach is not remedied or trust is lost. |
| Material change | Change of ownership or location, or subcontracting that was implemented without the required approval or despite an objection. | Reassess the risk and terminate if it exceeds the risk tolerance. |
| Regulatory or supervisory reason | The competent authority can no longer effectively supervise \[Company Name\], or requires the arrangement to be suspended or terminated. | Agree on the timeline with the competent authority and carry out an orderly exit. |
| Unexpected termination by the provider | Notice from the provider, or withdrawal of the service. | Enforce the transition period and start the migration. |
| Planned exit | Strategic decision, non-renewal, or reduction of concentration risk. | Carry out the full plan before the contract ends. |

An incident at the provider must also be handled under the Incident Handling Policy. An exit does not replace the incident response.

## 5\. Preparation During the Contract

### 5.1. Contractual Provisions

Contracts in scope must include the termination rights listed in Section 10.1 of the Supplier Security Policy and:

* A mandatory transition period that is adequate for the complexity of the service, during which the provider continues the service.  
* Access to, and recovery and return of, data in an easily accessible format, including upon insolvency.  
* Assistance with the migration and handover of documentation and configurations, with costs agreed in advance.  
* Deletion of data after confirmed migration, with written confirmation.  
* Termination rights relating to subcontracting changes.

For cloud and other data processing services, the switching rights in the EU Data Act must also be considered. Its standard transition period may be shorter than the exit plan needs, so a sufficient period must be agreed in the contract.

### 5.2. Data and Portability

* Critical data must be kept in, or be exportable to, commonly used formats.  
* Backups must be stored independently of the provider, and restoring them outside the provider's environment must be tested.  
* Encryption keys must remain available to \[Company Name\] if the provider fails.  
* Software or data escrow must be considered where \[Company Name\] depends on proprietary software.  
* If the provider holds crypto-assets or cryptographic keys for \[Company Name\] or its clients, the exit plan must define how control over them is recovered. Otherwise, this requirement may be removed.

### 5.3. Alternative Solutions

At least one realistic alternative, external or in-house, must be identified for each ICT service in scope. The assessment must be updated at least annually and cover compatibility, onboarding time, cost, and concentration risk. If no alternative is available, the residual risk must be treated under the Risk Management Methodology.

### 5.4. Documentation and Knowledge

Architecture diagrams, configurations, deployment scripts, and integration details must be kept outside the provider's environment. At least \[two\] members of staff must be able to operate or rebuild each service.

### 5.5. Monitoring and Early Warning

Service levels, financial health, security, compliance, ownership, and subcontracting must be monitored in accordance with the Supplier Security Policy. When a warning sign is found, the exit plan must be reviewed before a decision to exit is needed.

## 6\. Exit Plans

### 6.1. Requirements

Each contractual arrangement in scope must have a documented exit plan before the service is used for a critical or important function. The plan must be realistic, feasible, based on plausible scenarios and reasonable assumptions, and have a schedule that is compatible with the exit and termination terms of the contract.

### 6.2. Minimum Content

* Description of the provider, service, contract, and supported functions.  
* Scenarios, triggers, and thresholds.  
* Roles, deputies, and contact details.  
* Alternative solutions.  
* Inventory of assets, data, and dependencies.  
* Migration steps, timeline, and rollback.  
* Resources and costs.  
* Contingency measures.  
* Security, data protection, and deletion.  
* Communication.  
* Record of tests and reviews.

### 6.3. Maintenance

The business owner must review the exit plan at least annually, and update it after:

* A new, renewed, or amended contract.  
* A change of subcontractor, location, or ownership of the provider.  
* A significant change to the service, its data, or the functions it supports.  
* A major incident, a failed test, or a warning sign found through monitoring.

The Supplier Security Manager must check that reviews are completed and that the plan is consistent with this strategy.

### 6.4. Storage

Exit plans must be classified under the Information Classification Policy, version-controlled, and accessible if the provider's service is not available.

## 7\. Transition Approaches

| Approach | When to use | Conditions |
| :---- | :---- | :---- |
| Parallel running | Planned exits, where both environments are available. | Data is synchronized, and the cost of running both environments is approved. |
| Phased transition | Large or complex services. | Each phase leaves the system stable and can be rolled back. |
| Immediate cutover | Provider failure or an urgent security risk. | Independent backups and a prepared alternative exist. |
| Transfer in-house | \[Company Name\] can operate the service, permanently or temporarily. | Staff, infrastructure, and controls are equivalent to those required from a provider. |

For all approaches:

* Downtime must stay within the RTO, and data loss within the recovery point objective (RPO), set in the business impact analysis.  
* Data must be encrypted in transit, and its integrity and completeness verified.  
* Rollback must account for data created after cutover.  
* Contingency measures must stay ready until the new service is accepted.

## 8\. Timeline and Milestones

The times below are examples and must be adapted in each exit plan to the contract and the complexity of the service.

| Phase | Planned exit | Urgent exit | Milestone |
| :---- | :---- | :---- | :---- |
| 1\. Activation and stabilization | T0 to week 1 | Hours 0 to \[4\] | Team mobilized, contingency measures ready, and plan confirmed. |
| 2\. Preparation | Weeks 2 to 4 | Hours \[4\] to \[24\] | Alternative environment ready and security approved. |
| 3\. Migration and testing | Weeks 3 to 6 | Hours \[12\] to \[48\] | Data verified and go/no-go decision made. |
| 4\. Cutover | Week 6 | By hour \[72\] | Service runs in the new environment. |
| 5\. Decommissioning | Weeks 7 to 8 | After stabilization | Access revoked and deletion confirmed. |
| 6\. Post-exit review | By week \[12\] | By week \[4\] | Report approved and actions assigned. |

The following rules apply:

* If the RTO of a function is shorter than the urgent timeline, the function must be maintained through the Business Continuity Plan until cutover.  
* In a planned exit, termination notice must not be given until an alternative is confirmed and the notice and transition periods cover the migration, unless waiting would forfeit a termination right.  
* Cutover requires a documented go/no-go decision by the CTO, after confirmation by the business owner and the CISO.  
* Delays that threaten the end of the transition period must be escalated to the Management Body.

## 9\. Communication

* **Internal:** The Management Body, affected departments, and support teams must be informed upon activation and at the frequency set in the exit plan.  
* **Competent authority:** Compliance must inform the competent authority in a timely manner about a planned new arrangement for ICT services supporting critical or important functions. A major ICT-related incident must be reported under the Incident Handling Policy.  
* **Clients and partners:** They must be informed in advance of any expected interruption or change that affects them. Major incidents are communicated using the Major Incident Notification for Clients.  
* **Provider:** Formal notices must be in writing and issued by Procurement and Legal. If the provider is insolvent, communication must go through the administrator.  
* **Media:** Only authorized spokespersons may respond.

All statements must be accurate and based on confirmed facts. Communication must be recorded.

## 10\. Testing

Exit plans must be tested at least annually and after material changes, using a method that is proportionate to the risk:

* **Tabletop exercise:** The team walks through a scenario and its decisions.  
* **Technical test:** Data is exported and restored, or a component is deployed, outside the provider's environment.  
* **Partial migration:** A non-critical workload is moved to the alternative solution.

A technical test must be carried out at least every \[period\]. Results must be compared with the RTO, the RPO, and the planned timeline. Shortcomings must be assigned an owner and a deadline and reported to the Management Body.

## 11\. Post-Exit Review

After each exit, the Exit Project Manager must prepare a report that covers:

* Whether the objectives in Section 1.1 were met.  
* Deviations from the timeline, budget, and expected downtime.  
* The performance of the old and new providers.  
* Feedback from business owners, clients, and the competent authority.  
* Open tasks, including access, deletion, invoices, and equipment.  
* Improvements to this strategy, other exit plans, contracts, and the Business Continuity Plan.

The register of information, the asset inventory, and the risk assessment must be updated. The new provider requires its own exit plan.

## 12\. Performance Measures

The Supplier Security Manager must report the following measures to the Management Body at least \[annually\]:

| Measure | Target |
| :---- | :---- |
| Contractual arrangements in scope with an approved exit plan | 100% |
| Exit plans reviewed in the last 12 months | 100% |
| Exit plans tested in the last 12 months | 100% |
| Tests that met the RTO, the RPO, and the planned timeline | \[percentage\] |
| ICT services in scope without a realistic alternative | \[number\], each with an accepted residual risk |
| Overdue actions from tests, audits, and post-exit reviews | 0 |

## 13\. Review and Maintenance

This strategy was approved by the Management Body on \[date\] and is valid from \[date\].

The Supplier Security Manager must review this strategy at least annually, and after:

* An exit, or the activation of an exit plan.  
* A failed test or a relevant audit finding.  
* A major ICT-related incident involving a provider.  
* A change in legal requirements, or in the Digital Operational Resilience Strategy.

The owner prepares the update with input from the CTO, the CISO reviews it, and the Management Body approves it. The version, date, and reason for each change must be recorded.

## 14\. References

* DORA Article 5(2) and (3), Article 28(7) and (8), Article 29, and Article 30(2) and (3)  
* CDR 2024-1773 Article 3 and Article 10  
* CDR 2025-532 Article 6  
* Regulation (EU) 2023/2854 (Data Act) Articles 23 to 31  
* ISO/IEC 27001 standard, controls A.5.19, A.5.20, A.5.21, A.5.22, A.5.23, and A.5.30  
* Supplier Security Policy  
* Service Provider Exit Plan  
* Risk Management Methodology  
* Business Impact Analysis Methodology  
* Business Continuity Plan  
* Incident Handling Policy  
* Major Incident Notification for Clients  
* Information Classification Policy
