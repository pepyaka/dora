---
title: Service Provider Exit Plan
---

## 1\. Introduction

### 1.1. Purpose

This plan defines how \[Company Name\] ends its use of the ICT services provided by \[Service Provider\] and transfers them to another provider or in-house, without disrupting its business, limiting its regulatory compliance, or harming services to clients.

### 1.2. How to Use This Template

Complete one plan for each contractual arrangement for ICT services supporting critical or important functions. Replace the text in brackets and examples in italics. Use the checklists in Appendix A that match the service, and delete the rest.

### 1.3. Service Description

| Item | Details |
| :---- | :---- |
| Provider and contract reference | \[Service Provider, contract reference in the register of information\] |
| Services provided | \[description\], *for example cloud hosting, or DNS and content delivery* |
| Critical or important functions supported | \[functions\] |
| RTO and RPO | \[RTO\] and \[RPO\], from the business impact analysis |
| Subcontractors that underpin the service | \[names and locations\] |
| Locations of services and data | \[countries or regions\] |
| Contract end date | \[date\] |
| Notice period | \[period\] |
| Transition period | \[period\] |
| Data retrieval period after termination | \[period\] |
| Early termination and switching charges | \[amount or basis\] |
| Business owner | \[name and role\] |

## 2\. Scenarios and Triggers

| Scenario | Trigger | Type of exit |
| :---- | :---- | :---- |
| Persistent service interruption | Outage longer than \[threshold, not longer than the RTO\] without a credible recovery time. | Urgent |
| Provider failure | Insolvency filing or announced discontinuation of the service. | Urgent |
| Breach or security weakness | Compromise that affects the security of \[Company Name\]'s data, or a significant breach that is not remedied within \[period\]. | Urgent or planned |
| Deterioration of quality | Service levels missed in \[number\] of \[number\] months. | Planned |
| Material change | Change of location, ownership, or subcontracting that exceeds the risk tolerance. | Planned |
| Regulatory or supervisory reason | Requirement of the competent authority or a change in law. | As required |
| Unexpected termination by the provider | Notice from \[Service Provider\]. | Planned, within the transition period |
| Strategic decision | Decision by \[Company Name\]. | Planned |

## 3\. Roles and Contacts

| Role | Responsibilities in this plan | Name and contact | Deputy |
| :---- | :---- | :---- | :---- |
| CTO | Activates the plan, approves resources, and makes the go/no-go decision. | \[name\] | \[name\] |
| Exit Project Manager | Manages the exit, risks, and reporting. | \[name\] | \[name\] |
| Business owner | Maintains this plan and accepts migrated services. | \[name\] | \[name\] |
| Infrastructure Lead | Prepares the new environment and leads the migration. | \[name\] | \[name\] |
| Application owners | Migrate and test their applications. | \[name\] | \[name\] |
| CISO | Approves security configurations and verifies revocation of access and deletion. | \[name\] | \[name\] |
| DPO | Advises on the transfer and deletion of personal data. | \[name\] | \[name\] |
| Procurement and Legal | Issues notices and manages contracts and costs. | \[name\] | \[name\] |
| Compliance | Informs the competent authority and updates the register of information. | \[name\] | \[name\] |
| Business Continuity Manager | Prepares and activates contingency measures. | \[name\] | \[name\] |
| Communication Specialist | Prepares internal and external communication. | \[name\] | \[name\] |
| Provider contact | Account management and support at \[Service Provider\]. | \[name\] | \[name\] |

The decision to exit is made in accordance with Section 3 of the ICT Service Exit Strategy.

## 4\. Alternative Solutions

| Service | Alternative | Type | Compatibility and gaps | Onboarding time | Estimated cost | Status |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| \[service\] | \[provider or solution\] | \[external or in-house\] | \[description\] | \[time\] | \[amount\] | \[identified, tested, or contracted\] |

The alternative must not depend on \[Service Provider\] or on the same essential subcontractors, unless this risk has been assessed and accepted.

## 5\. Asset and Data Inventory

### 5.1. Inventory

| Asset or data | Description | Classification | Personal data | Owner | Dependencies | Export method and format | Priority |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| *Customer database* | *Core records, 500 GB* | *Restricted* | *Yes* | *\[role\]* | *Client portal* | *Encrypted database dump* | *1* |
| \[asset\] | \[description\] | \[level\] | \[yes or no\] | \[role\] | \[systems\] | \[method and format\] | \[number\] |

### 5.2. Requirements

* The inventory must be reviewed at least \[quarterly\] and after significant changes.  
* A copy must be kept outside the provider's environment.  
* Passwords, private keys, API keys, and recovery codes must not be written in the inventory. Only their owner and secure storage location must be recorded.  
* The checklists in Appendix A must be used to confirm that the inventory is complete.

## 6\. Timeline

The planned exit must fit within the notice and transition periods in Section 1.3. The times below are examples.

| Phase | Planned exit | Urgent exit |
| :---- | :---- | :---- |
| 1\. Activation and planning | Week 1 | Hours 0 to \[4\] |
| 2\. Preparation of the new environment | Weeks 2 to 4 | Hours \[4\] to \[24\] |
| 3\. Migration and testing | Weeks 3 to 6 | Hours \[12\] to \[48\] |
| 4\. Cutover | Week 6 | By hour \[72\] |
| 5\. Verification and decommissioning | Weeks 7 to 8 | After stabilization |

In an urgent exit, services are restored in order of priority from the latest independent backup. Pilot migration and parallel running may be omitted. Security approval, data verification, and a record of decisions may be shortened but must not be omitted.

If the RTO is shorter than the time to cutover, the Business Continuity Plan must be activated to maintain the function.

## 7\. Exit Procedure

### 7.1. Activation and Planning

1. Record the trigger, the decision, and the time of activation.  
2. Mobilize the team and appoint the Exit Project Manager.  
3. Freeze non-essential changes to the service.  
4. Confirm that recent, independent backups exist and can be restored.  
5. Update the inventory, risks, costs, and schedule.  
6. Review the contract for notice, transition, data return, and costs.  
7. Confirm the alternative solution.  
8. Issue the termination notice when the alternative is confirmed and the periods cover the migration, or earlier if a termination right would otherwise be lost.  
9. Request migration assistance and written confirmation of the transition period from \[Service Provider\].

### 7.2. Preparation of the New Environment

1. Complete the risk assessment, due diligence, and contract for the new provider in accordance with the Supplier Security Policy. In an urgent exit, use a provider that has been assessed in advance where possible.  
2. Set up infrastructure, network connections, access rights, logging, and monitoring.  
3. Apply security controls that are at least equivalent, and obtain the CISO's approval before data is transferred.  
4. Prepare a runbook for each service with commands, expected results, verification, and rollback steps.

### 7.3. Migration and Testing

1. Export configurations and data, and transfer them through encrypted channels.  
2. Verify completeness and integrity, using checksums, record counts, or reconciliation.  
3. Migrate a non-critical service first as a pilot.  
4. Migrate the remaining services in order of priority and dependency.  
5. Keep changing data synchronized until cutover.  
6. Test functionality, performance, security, and failover, and compare the results with the current service.  
7. Test the rollback.  
8. Obtain acceptance from the business owner.

### 7.4. Cutover

1. Confirm the go/no-go criteria: data verified, tests passed, security approved, rollback ready, support available, and communication sent.  
2. Record the decision of the CTO.  
3. Carry out the cutover in a period of low use, where time allows.  
4. Complete the final synchronization and redirect connections.  
5. Verify the critical transactions and monitor the service closely for at least \[48 hours\].  
6. Keep the old service available for rollback for \[period\]. Data created after cutover must be captured, so that it can be transferred back if rollback is needed.

### 7.5. Verification and Decommissioning

Decommissioning may start only after the business owner has accepted the new service and the rollback period has ended.

1. Confirm that no traffic, integration, or scheduled task still uses the old service.  
2. Export the remaining logs, records, and evidence, and store them in accordance with the Data Retention Policy.  
3. Verify that archived data is readable.  
4. Revoke user accounts, API keys, tokens, certificates, and network connections.  
5. Delete the data and configurations, and destroy the encryption keys that protected only deleted data.  
6. Obtain written confirmation from \[Service Provider\] that all data, including copies and backups, has been deleted, or the date by which it will be.  
7. Settle invoices, recover prepaid amounts and equipment, and close the account.  
8. Update the register of information, asset inventory, network diagrams, and recovery plans.

## 8\. Resources and Costs

| Item | Planned exit | Urgent exit | Approved by |
| :---- | :---- | :---- | :---- |
| Internal staff | \[person-days\] | \[person-days\] | \[role\] |
| External support | \[amount\] | \[amount\] | \[role\] |
| New service and setup | \[amount\] | \[amount\] | \[role\] |
| Parallel running | \[amount\] | \[amount\] | \[role\] |
| Data transfer and switching charges | \[amount\] | \[amount\] | \[role\] |
| Early termination | \[amount\] | \[amount\] | \[role\] |

For cloud and other data processing services, the EU Data Act limits switching charges and prohibits them from January 12, 2027. Procurement and Legal must confirm which charges are permitted.

## 9\. Contingency Measures

| Event | Measure |
| :---- | :---- |
| The service fails before migration is complete | Activate the Business Continuity Plan and restore critical services from independent backups. |
| The new environment is unstable | Roll back, or limit the service to critical transactions. |
| The alternative is not ready in time | Extend the transition period or use the second alternative: \[solution\]. |
| Data is incomplete or corrupted | Stop the migration, restore the last verified copy, and repeat the transfer. |
| The provider does not cooperate | Escalate to Procurement and Legal, enforce the contract, and use independent copies. |
| Key staff are not available | Use deputies and \[external support\]. |

## 10\. Security and Data Protection

* Access to both environments must be limited to authorized personnel and removed when a task is complete.  
* Security monitoring must cover both environments during the exit.  
* If personal data moves to a new processor or country, the DPO must confirm the processing agreement, any transfer safeguards, and the update of the records of processing activities before the transfer.  
* Security incidents during the exit must be handled under the Incident Handling Policy.  
* Logs, approvals, notices, and deletion confirmations must be kept as evidence for \[period\].

## 11\. Communication

| Audience | Content | When | Responsible |
| :---- | :---- | :---- | :---- |
| Exit team | Tasks, progress, and issues. | Daily during migration | Exit Project Manager |
| Management Body | Status, risks, costs, and decisions needed. | Upon activation and \[weekly\] | CTO |
| Personnel and support teams | Changes, interim measures, and contact points. | Upon activation and before cutover | Communication Specialist |
| Competent authority | Planned new arrangements, and major incidents if applicable. | In a timely manner, and as required for incidents | Compliance |
| Clients and partners | Expected interruption, required actions, and support contacts. | At least \[period\] before cutover | Communication Specialist |
| \[Service Provider\] | Notice, schedule, assistance, and deletion. | As set in the contract | Procurement and Legal |
| Media | Approved statement, only if needed. | Upon inquiry | Communication Specialist |

Messages must state only confirmed facts. Clients must not be told that there is no impact before this has been verified.

## 12\. Testing and Review

### 12.1. Testing

This plan must be tested at least annually and after material changes, in accordance with Section 10 of the ICT Service Exit Strategy.

| Date | Type of test | Scenario | Result compared with RTO, RPO, and timeline | Findings | Actions, owner, and deadline |
| :---- | :---- | :---- | :---- | :---- | :---- |
| \[date\] | \[tabletop, technical, or partial migration\] | \[scenario\] | \[result\] | \[findings\] | \[actions\] |

### 12.2. Review and Maintenance

This plan was approved by \[senior management role\] on \[date\] and is valid from \[date\].

The business owner owns this plan and must review it at least annually, and after the events listed in Section 6.3 of the ICT Service Exit Strategy. The Supplier Security Manager checks that the review is complete. After an exit, the lessons learned must be recorded in the post-exit review.

## 13\. References

* DORA Article 28(8) and Article 30(3)(f)  
* CDR 2024-1773 Article 10  
* GDPR Article 28  
* Regulation (EU) 2023/2854 (Data Act) Articles 23 to 31  
* ISO/IEC 27001 standard, controls A.5.19, A.5.20, A.5.21, A.5.22, A.5.23, and A.5.30  
* ICT Service Exit Strategy  
* Supplier Security Policy  
* Business Continuity Plan  
* Incident Handling Policy  
* Data Retention Policy  
* Disposal and Destruction Policy

## Appendix A. Service Checklists

### A.1. Cloud Infrastructure and Platforms

Inventory:

* Virtual machines, container clusters, images, and serverless functions.  
* Object storage, databases, data warehouses, backups, and snapshots.  
* Networks, firewall rules, VPN connections, and load balancers.  
* Accounts, roles, service accounts, and encryption keys.  
* Infrastructure code, deployment pipelines, logs, metrics, and alerts.  
* Integrations and proprietary services without a direct equivalent.

Migration:

* Transfer a full copy of each database first, then synchronize changes until cutover.  
* Plan data transfer time on the basis of measured throughput.  
* Export data before destroying the encryption keys that protect it.  
* Check for forgotten projects, regions, snapshots, and accounts before closing the contract.

### A.2. DNS, Content Delivery, and Edge Security

Inventory:

* Domains, zone files, TTL values, DNSSEC status, and registrar accounts.  
* Caching, redirect, and routing rules, and image optimization.  
* Web application firewall, rate limiting, bot, and DDoS protection rules.  
* TLS certificates, their expiration dates, minimum TLS version, and HSTS settings.  
* Load balancing pools, health checks, and failover rules.  
* Edge functions, key-value and object storage, static sites, and media.  
* Zero trust access applications, policies, and identity provider integrations.

Migration:

1. Recreate and compare all DNS records in the new service.  
2. Issue certificates and test security rules in logging mode before enforcing them.  
3. Lower TTL values at least \[48 hours\] before cutover.  
4. Plan the DNSSEC change. Unless a coordinated key transfer is used, remove the DS record at the registrar and wait for it to expire before changing name servers.  
5. Allow traffic from the new service at the origin servers, and notify clients who restrict traffic by IP address.  
6. Change the name servers at the registrar and verify resolution from several locations.  
7. Enable DNSSEC in the new service and publish the new DS record.  
8. Keep the old zone active until the old records have expired and no traffic remains. Only then remove it, block the old provider's IP addresses at the origin servers, and close the account.

### A.3. Software as a Service

Inventory:

* Users, roles, and single sign-on settings.  
* Records, attachments, audit logs, and reports.  
* Configurations, workflows, and custom fields.  
* API integrations and automated tasks.

Migration:

* Confirm that exports include attachments, history, and audit logs, not only current records.  
* Map fields to the new system and reconcile record counts.  
* Set the old system to read-only at cutover.
