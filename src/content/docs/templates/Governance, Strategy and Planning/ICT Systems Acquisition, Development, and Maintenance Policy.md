---
title: ICT Systems Acquisition, Development, and Maintenance Policy
---

## 1\. Introduction

### 1.1. Purpose

This policy defines the security practices that \[Company Name\] applies when it acquires, develops, and maintains ICT systems, in order to preserve the availability, authenticity, integrity, and confidentiality of data.

### 1.2. Scope

This policy applies to:

* Hardware, software, networks, and cloud services, including open-source and off-the-shelf products.  
* Systems developed in-house or by ICT third-party service providers.  
* Systems developed or managed by users outside the ICT function, as set out in Section 8.  
* The full lifecycle, from the definition of requirements to decommissioning.

It applies to all personnel, contractors, and providers involved in these activities.

### 1.3. Relationship to Other Documents

Projects are governed by the ICT Project Management Policy, and changes to production by the ICT Change Management Procedure. Providers are assessed and contracted in accordance with the Supplier Security Policy.

## 2\. Definitions

* **ICT Asset Owner:** The person responsible for an ICT asset, including its security requirements.  
* **Non-Production Environment:** A development, test, training, or other environment that does not support live operations.  
* **Static Testing:** Analysis of source code without running it.  
* **Dynamic Testing:** Testing of an application while it is running.  
* **Randomized Data:** Data changed so that it no longer matches the original records.

## 3\. Roles and Responsibilities

* **Management Body:** Approves this policy.  
* **Chief Technology Officer (CTO):** Owns this policy and ensures that systems are acquired, developed, and maintained in accordance with it.  
* **Chief Information Security Officer (CISO):** Defines minimum security requirements and secure coding standards, and confirms the results of security testing.  
* **Business Function:** Defines functional requirements, approves requirements for its systems, and accepts the system.  
* **ICT Asset Owner:** Approves the ICT security requirements, and ensures maintenance and decommissioning.  
* **Developers:** Follow the secure coding standards and remedy defects.  
* **Independent Testers:** Test systems that they did not develop.  
* **ICT Risk Control Function:** Monitors risks and receives reports on the use of production data in non-production environments.  
* **Supplier Security Manager:** Coordinates due diligence, contract requirements, and monitoring of providers.

## 4\. Security Principles

* **Security by Design and by Default:** Security is included from the start, and default settings are secure.  
* **Risk-Based Approach:** Measures are based on the Risk Management Methodology and the importance of the system.  
* **Resilience by Design:** Systems meet the RTO and RPO of the functions that they support.  
* **Least Privilege:** Users, processes, and tools have only the access that they need.  
* **Defense in Depth:** The failure of one control does not compromise the system.  
* **Portability:** Lock-in to one provider is avoided where feasible.

## 5\. Acquisition

### 5.1. Requirements

Before a system is acquired or developed, the following must be documented:

* Technical specifications, including relevant standards and common ICT technical specifications.  
* Functional requirements.  
* ICT security requirements, such as authentication, access control, logging, encryption, and secure configuration.  
* Data classification, data location, and data protection requirements.  
* Capacity, availability, RTO, RPO, and backup requirements.  
* Support period, updates, interfaces, and data export.

The relevant business function and the ICT asset owner must approve the requirements.

### 5.2. Risk Assessment

A risk assessment must be completed before the decision to acquire a system. It must cover the threats, vulnerabilities, data, importance of the functions supported, and dependence on the provider. Additional measures must be included in the requirements.

### 5.3. Providers and Contracts

ICT services require due diligence, an assessment of concentration risk, and contract provisions in accordance with the Supplier Security Policy. For software and development services, the assessment must also cover the provider's secure development, handling of vulnerabilities, and use of subcontractors and third-party components.

The contract must define:

* Security requirements and evidence of testing.  
* Notification and remediation of vulnerabilities, with deadlines.  
* Support and update periods.  
* Access to source code or escrow, where needed for continuity.  
* Ownership of code developed for \[Company Name\].

### 5.4. Verification Before Acceptance

Acquired systems must be tested against the approved requirements before use. Default passwords must be changed, unnecessary functions disabled, and secure configuration applied.

## 6\. Development

### 6.1. Secure Development Lifecycle

| Phase | Security activities |
| :---- | :---- |
| Requirements | Define and approve security requirements. |
| Design | Review the design, and prepare a threat model for systems that support critical or important functions or are exposed to the internet. |
| Coding | Follow the secure coding standards, review code, and check third-party components. |
| Testing | Perform the tests in Section 7. |
| Deployment | Verify the configuration and integrity of the release, and obtain approval. |
| Maintenance | Monitor vulnerabilities and apply updates. |

### 6.2. Secure Coding

Secure coding standards must cover at least input validation, output encoding, authentication, session management, error handling, secrets, and interfaces. Passwords, keys, and tokens must not be stored in source code. Developers must be trained on the standards at least \[annually\].

### 6.3. Integrity of Source Code and Deployment

The following measures reduce the risk of unintentional alteration or intentional manipulation of systems during development, maintenance, and deployment. They also apply to source code developed by a provider and delivered to \[Company Name\]:

* Source code is kept in an access-controlled repository with version control and an audit trail.  
* Changes to the main branch require review by a second person.  
* Build and deployment tools are secured, and their accounts have only the access that they need.  
* The integrity and origin of releases and components are verified, for example with checksums or signatures.  
* Developers cannot deploy to production without an independent approval.  
* Repositories are backed up.

### 6.4. Third-Party and Open-Source Components

* Components must come from trusted sources and be checked for vulnerabilities, support, and license terms.  
* An inventory of components and their versions must be kept.  
* The versions of third-party libraries, including open-source libraries, used by ICT services supporting critical or important functions must be monitored for updates.

### 6.5. Outsourced Development

Providers must follow this policy or equivalent standards and provide evidence of testing. \[Company Name\] must verify the delivered code or software in accordance with Section 7 and must not rely only on the statements of the provider.

## 7\. Testing and Approval

### 7.1. General Requirements

All ICT systems must be tested and approved before first use and after maintenance. The level of testing must be proportionate to the importance of the business processes and ICT assets concerned. Tests must verify that the system performs as intended and meets the security requirements, including the quality of software developed internally.

### 7.2. Security Testing

| Subject | Requirement |
| :---- | :---- |
| Source code developed for \[Company Name\] | Review with static and dynamic testing. |
| Systems and applications exposed to the internet | Security testing before deployment and after significant changes. |
| Software packages | Security testing no later than at the integration phase. |
| Proprietary software from providers | Analysis and testing before deployment to production. |
| Source code from providers or open-source projects | Analysis and testing before deployment to production, where feasible. |
| Systems that support critical or important functions | Penetration testing on the basis of risk, in addition to the tests above. |

### 7.3. Vulnerabilities and Anomalies

Vulnerabilities and anomalies found in source code must be analyzed and recorded. An action plan with owners and deadlines must be adopted, and its implementation must be monitored. Critical vulnerabilities must be remedied before deployment.

### 7.4. Separation of Environments

* Production must be separated from development, testing, and other non-production environments, including accounts, data, and connections.  
* Access to each environment must be granted separately.  
* Testing in production is permitted only under the conditions of the ICT Change Management Procedure.

### 7.5. Data in Non-Production Environments

Non-production environments must store only synthetic data, or production data that has been anonymized, pseudonymized, or randomized. The integrity and confidentiality of the data must be protected. Pseudonymized data remains personal data.

Unchanged production data may be used only as an exception, if all of the following conditions are met:

1. It is needed for a specific test, and other data is not sufficient.  
2. The use is limited to a defined period.  
3. The relevant function has approved it, with the advice of the Data Protection Officer if it includes personal data.  
4. The ICT Risk Control Function has been informed.  
5. Controls are equivalent to those in production, and access is logged.  
6. The data is securely deleted after the test, and the deletion is recorded.

### 7.6. Approval

Deployment must be approved under the ICT Change Management Procedure after acceptance by the business function and confirmation of the security test results.

## 8\. Systems Developed or Managed by Users

This section applies to tools created or managed outside the ICT function, such as spreadsheets with macros, databases, scripts, automated workflows, and applications built with low-code or AI tools.

* Departments must register tools that support business processes, with an owner and purpose.  
* Each tool must be assessed on the basis of risk: its effect on critical or important functions, data, and external exposure.  
* Tools with a Medium or higher risk must have documented requirements, version control, access control, testing by a second person, backup, and a deputy.  
* Tools that support critical or important functions must meet all requirements of this policy or be transferred to the ICT function.  
* Unregistered tools must not be used for critical or important functions.

## 9\. Maintenance

### 9.1. Changes and Patches

Changes must follow the ICT Change Management Procedure. Vulnerabilities and patches must be managed in accordance with the Vulnerability and Patch Management Procedure, which sets the deadlines. Systems must be tested and approved again after maintenance.

### 9.2. Maintenance by Providers

Remote maintenance must use named accounts, strong authentication, and encrypted connections. Access must be limited to the time needed, monitored, and logged.

### 9.3. Legacy Systems

The end of support must be recorded for each system, and replacement must be planned in time. Unsupported systems must be treated as legacy ICT systems, with a specific risk assessment at least annually, and before and after connecting technologies, applications, or systems.

### 9.4. Audit Testing

Audits and tests of production systems must be agreed with the system owner, use read-only access where possible, and be planned to minimize disruption. Access must be logged and removed afterwards.

### 9.5. Decommissioning

When a system is no longer needed:

1. Confirm that no function or interface depends on it.  
2. Export and archive the records that must be kept.  
3. Securely delete data and destroy media in accordance with the Disposal and Destruction Policy.  
4. Remove accounts, keys, certificates, network rules, and licenses.  
5. Update the asset inventory and the register of information.

## 10\. Incidents

ICT-related incidents found during acquisition, development, or maintenance must be reported in accordance with the Incident Handling Policy. A vulnerability is not an incident by itself. It must be handled under the Vulnerability and Patch Management Procedure, unless it has been exploited.

## 11\. Records

The following must be kept in accordance with the Data Retention Policy and protected against loss and unauthorized change:

* Approved requirements and risk assessments.  
* Design reviews and threat models.  
* Test plans, results, and action plans.  
* Approvals, releases, and component inventories.  
* Exceptional uses of production data.

## 12\. Policy Compliance

Implementation must be monitored using indicators, such as the share of releases with completed security tests and the number of overdue vulnerabilities. Exceptions must be justified, approved by the CISO, limited in time, and recorded, together with the measures that maintain digital operational resilience. Exceptions must not set aside legal requirements. Policy violations will be addressed through established disciplinary procedures, up to and including termination of employment or contract.

## 13\. Policy Review and Maintenance

This policy was approved by the Management Body on \[date\] and is valid from \[date\].

The CTO must review this policy at least annually, and after significant changes to legal requirements, threats, or the ICT environment, relevant incidents, and audit findings. The CISO reviews updates, and the Management Body approves them.

## 14\. References

* DORA Article 8(7) and Article 25(2)  
* CDR 2024-1774 Article 2(2), Article 8(2), Article 10, and Article 16  
* CDR 2024-1774 Article 37, only for entities under the simplified ICT risk management framework  
* GDPR Article 25  
* ISO/IEC 27001 standard, controls A.5.33, A.8.4, A.8.11, and A.8.25 to A.8.34  
* Risk Management Policy  
* Risk Management Methodology  
* ICT Project Management Policy  
* ICT Change Management Procedure  
* Supplier Security Policy  
* Vulnerability and Patch Management Procedure  
* Information Classification Policy  
* Encryption and Cryptographic Controls Policy  
* Incident Handling Policy  
* Disposal and Destruction Policy  
* Data Retention Policy  
* Security Training and Awareness Plan

## Appendix A. Checklist Before Deployment

| Check | Result | Evidence |
| :---- | :---- | :---- |
| Requirements approved by the business function and the ICT asset owner | \[yes or no\] | \[reference\] |
| Risk assessment completed, and risks treated or accepted | \[yes or no\] | \[reference\] |
| Functional and acceptance tests passed | \[yes or no\] | \[reference\] |
| Static and dynamic testing completed, where source code is available | \[yes, no, or not applicable\] | \[reference\] |
| Critical vulnerabilities remedied, and action plan adopted for others | \[yes or no\] | \[reference\] |
| Components recorded and checked | \[yes or no\] | \[reference\] |
| Secure configuration verified | \[yes or no\] | \[reference\] |
| Logging, monitoring, and backup active | \[yes or no\] | \[reference\] |
| Test data and temporary access removed | \[yes or no\] | \[reference\] |
| Provider requirements met | \[yes, no, or not applicable\] | \[reference\] |

## Appendix B. Additional Requirements for CCPs and CSDs

This appendix applies only to central counterparties (CCPs) and central securities depositories (CSDs) and may be removed by other entities. The following must be involved, as appropriate, in the design and conduct of testing:

| CCPs | CSDs |
| :---- | :---- |
| Clearing members and clients | Users |
| Interoperable CCPs | Critical utilities and critical service providers |
| Other interested parties | Other CSDs and other market infrastructures |
| | Other institutions with interdependencies identified in the business continuity policy |

CCPs and CSDs must also perform vulnerability assessments before any deployment or redeployment of new or existing applications and infrastructure components, and of ICT services supporting critical or important functions.
