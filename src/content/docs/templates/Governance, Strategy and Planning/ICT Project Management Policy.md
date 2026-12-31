---
title: ICT Project Management Policy
---

## 1\. Introduction

### 1.1. Purpose

This policy defines how \[Company Name\] manages ICT projects, so that they achieve their objectives and preserve the availability, authenticity, integrity, and confidentiality of data.

### 1.2. Scope

This policy applies to all ICT projects related to the acquisition, development, and maintenance of ICT systems, including infrastructure changes, migrations, and the adoption of cloud services. It applies to all project management methods, including iterative and agile methods.

### 1.3. Relationship to Other Documents

* This policy governs the project: its objectives, governance, planning, risks, milestones, and reporting.  
* The ICT Systems Acquisition, Development, and Maintenance Policy defines the security requirements for the systems that a project buys or builds.  
* The ICT Change Management Procedure governs every change to the production environment, including changes made by a project.

### 1.4. Proportionality

The requirements must be applied in proportion to the size, risk, and importance of the project. Small projects with low risk may combine documents and roles, but must not omit the risk assessment, the testing of security requirements, or the approval before deployment.

## 2\. Definitions

* **ICT Project:** A temporary set of activities with defined objectives, scope, and resources, carried out to acquire, develop, change, or replace an ICT system or service.  
* **Critical or Important Function:** A function whose disruption would materially impair \[Company Name\]'s financial performance, the soundness or continuity of its services and activities, or its continuing compliance with its authorization and other obligations under financial services law.  
* **Baseline:** The approved scope, schedule, budget, and requirements of a project.  
* **Resilience Gate:** A milestone that a project may pass only after defined security and resilience criteria have been met.

## 3\. Project Governance

### 3.1. Roles and Responsibilities

* **Management Body:** Approves this policy, approves projects that affect critical or important functions, and receives reports on them.  
* **Chief Technology Officer (CTO):** Owns this policy and maintains the portfolio of ICT projects.  
* **Project Sponsor:** A senior business owner who is accountable for the business case, funding, and benefits, and who ensures that the affected business areas provide the necessary information and expertise.  
* **Project Manager:** Plans and manages the project, its risks, and its reporting.  
* **Project Board:** Set up for large projects or projects that affect critical or important functions. Decides on the passage of milestones and on changes to the baseline.  
* **Business Representatives:** Define the requirements of the affected functions, and take part in design and acceptance testing.  
* **Technical Team:** Designs, builds, configures, and tests the system.  
* **Chief Information Security Officer (CISO):** Defines security requirements with the project, and confirms that they are met before deployment.  
* **ICT Risk Control Function:** Checks that the project risk assessment is consistent with the Risk Management Methodology and monitors risks above the risk tolerance level.  
* **Supplier Security Manager:** Coordinates due diligence and contractual requirements if the project uses ICT third-party service providers.  
* **Compliance and Data Protection Officer (DPO):** Advise on legal and data protection requirements.  
* **Internal Audit:** May audit projects independently. It must not take part in project decisions.

### 3.2. Segregation of Duties

* The person who requests a project must not approve it alone.  
* Independent testing must be carried out by persons who did not develop the component.  
* Deployment to production must be approved by a function that is independent of the development team and of the requester. The approval of the Project Sponsor alone is not sufficient.

If full segregation is not possible because of the size of \[Company Name\], compensating controls must be documented, such as an additional review by the CISO.

## 4\. Project Lifecycle

### 4.1. Initiation

Each project must start with a proposal that includes:

* The business need, objectives, and expected benefits.  
* The preliminary scope, budget, resources, and timeframe.  
* An assessment of whether the project affects critical or important functions.  
* A preliminary risk assessment, including dependence on providers and concentration risk.  
* Alignment with the Digital Operational Resilience Strategy and the ICT reference architecture.

The proposal is approved in accordance with the following table:

| Project | Approval |
| :---- | :---- |
| Affects a critical or important function | Management Body |
| Does not affect a critical or important function, with a budget above \[amount\] or a High or Critical risk | Senior management |
| Other | Head of department and CTO |

### 4.2. Planning

An approved project plan must include:

| Element | Content |
| :---- | :---- |
| Objectives | Measurable business, security, and resilience objectives. |
| Scope and deliverables | What is included, what is excluded, and the acceptance criteria. |
| Governance | Roles, decisions, reporting lines, and deputies. |
| Schedule | Steps, dependencies, timeframe, and milestones. |
| Resources | Staff, skills, budget, tools, and providers. |
| Requirements | Functional, security, data protection, capacity, and recovery requirements, including the RTO and RPO. |
| Risks | Risk assessment and treatment measures. |
| Testing | Scope, environments, responsibilities, and success criteria. |
| Changes | How changes to the baseline are requested and approved. |
| Deployment | Transition, data migration, fallback, training, and handover. |
| Communication | Stakeholders, information, and frequency. |

If the project is likely to result in a high risk to individuals through the processing of personal data, a data protection impact assessment must be completed before the processing starts.

### 4.3. Milestones and Resilience Gates

| Milestone | Criteria | Decision by |
| :---- | :---- | :---- |
| Project start | Proposal and preliminary risk assessment approved. | See Section 4.1 |
| Requirements approved | Security requirements approved by the business function and the ICT asset owner. | Project Board or Project Sponsor |
| Design approved | Security design review completed, and threat model prepared for critical systems. | Project Board or Project Sponsor, with the CISO |
| Testing completed | All requirements tested, and critical defects remedied and retested. | Project Manager, with the independent tester |
| Ready for production | Criteria in Section 6.3 met. | See Section 6.3 |
| Project closed | Handover, review, and documentation completed. | Project Sponsor |

### 4.4. Execution and Monitoring

The Project Manager must compare progress with the baseline at least \[monthly\], and report to the Project Sponsor on schedule, budget, quality, risks, and open issues. Deviations must be analyzed and corrected.

### 4.5. Involvement of Business Areas

Each affected business area must appoint a representative with sufficient knowledge and time. The representative must confirm the requirements, describe operational conditions and dependencies, and take part in acceptance testing.

## 5\. Project Risk Management

### 5.1. Risk Assessment

ICT project risks must be assessed using the Risk Management Methodology. The assessment must cover:

* Security, continuity, and data migration.  
* Threats and vulnerabilities relevant to the technology used.  
* ICT third-party service providers and concentration risk.  
* Legal and data protection requirements.  
* Resources, schedule, and dependence on key personnel.  
* The effect of the project on existing systems and controls.

### 5.2. Risk Register

Each project must keep a risk register with the risk, score, owner, treatment measures, deadline, and status. It must be updated at each milestone, at least \[monthly\], and when new threats emerge.

### 5.3. Treatment and Acceptance

Risks above the risk tolerance level must be treated or formally accepted in accordance with the Risk Management Policy. The Project Manager and the Project Sponsor must not accept such risks on their own authority. Risks that remain after the project must be transferred to the Risk Assessment Table with an owner.

## 6\. Testing and Approval for Production

### 6.1. Requirements Testing

All requirements, including security requirements, must be tested. The tests must be proportionate to the importance of the business processes and ICT assets, and be selected from the following:

* Unit, integration, system, regression, and acceptance tests.  
* Security tests in accordance with the ICT Systems Acquisition, Development, and Maintenance Policy.  
* Performance and capacity tests.  
* Backup, restoration, and failover tests against the RTO and RPO.  
* Data migration tests with reconciliation.

### 6.2. Defects

Defects must be recorded, prioritized, and assigned. Critical security defects and critical functional defects must be remedied and retested before deployment. Other open defects require an action plan with an owner and a deadline.

### 6.3. Approval Process

A system may be deployed to production only if:

1. All requirements have been tested, and the results are documented.  
2. The business owner has accepted the system.  
3. The CISO has confirmed that the security requirements are met.  
4. Residual risks are within tolerance or formally accepted.  
5. Fallback, monitoring, support, and recovery arrangements are ready.  
6. The deployment has been approved under the ICT Change Management Procedure by a function that is independent of the requester and the development team.

## 7\. Change Management in Projects

### 7.1. Changes to the Baseline

Any change to the scope, objectives, schedule, budget, or security requirements must be requested in writing and assessed for its effect on cost, time, quality, risk, and compliance.

| Change | Approval |
| :---- | :---- |
| Within the limits set in the project plan and without effect on security requirements | Project Manager |
| Outside these limits | Project Board, or Project Sponsor if there is no board |
| Reduces a security or resilience requirement | Project Board or Project Sponsor, and the CISO |
| Changes the effect on a critical or important function | Management Body |

### 7.2. Changes to ICT Systems

Changes to production systems, including emergency changes, must follow the ICT Change Management Procedure. A project approval does not replace the approval of the change.

## 8\. Project Closure

Before a project is closed:

1. The Project Sponsor must accept the deliverables in writing.  
2. Operations must receive documentation, access rights, monitoring, support contacts, and training.  
3. Temporary access, test data, and environments that are no longer needed must be removed.  
4. The asset inventory, the register of information, and the continuity and recovery plans must be updated.  
5. Open risks and actions must be assigned to owners outside the project.  
6. Records must be archived in accordance with the Data Retention Policy.

A post-implementation review must be carried out within \[3 months\]. It must assess objectives, budget, security, resilience, and benefits, and record lessons learned for future projects.

## 9\. Reporting to the Management Body

The establishment, progress, and risks of ICT projects that affect critical or important functions must be reported to the Management Body.

| Aspect | Requirement |
| :---- | :---- |
| Form | Individually for large or important projects, or in aggregate for others. |
| Periodic reports | At least \[quarterly\]. |
| Event-driven reports | Without delay when a risk exceeds the risk tolerance level, a milestone that affects a critical or important function is missed, or the budget is exceeded by more than \[percentage\]. |
| Content | Status against the baseline, main risks and treatment, changes, test results, issues, and decisions needed. |
| Responsibility | Prepared by the Project Manager, and submitted by the Project Sponsor through the CTO. |

The ICT Risk Control Function may report its own view of the risks directly to the Management Body.

## 10\. Policy Compliance

Compliance must be monitored through reviews at milestones and through audits. Exceptions must be justified, approved by the CTO after consultation with the CISO, limited in time, and recorded. Exceptions must not set aside legal requirements. Policy violations will be addressed through established disciplinary procedures, up to and including termination of employment or contract.

## 11\. Policy Review and Maintenance

This policy was approved by the Management Body on \[date\] and is valid from \[date\].

The CTO must review this policy at least annually, and after significant changes in legal requirements, strategy, or organization, relevant audit findings, and lessons learned from major projects or incidents. The CISO reviews updates, and the Management Body approves them.

## 12\. References

* CDR 2024-1774 Article 15  
* CDR 2024-1774 Article 38, only for entities under the simplified ICT risk management framework  
* GDPR Article 35  
* ISO/IEC 27001 standard, controls A.5.7, A.5.8, and A.8.8  
* Digital Operational Resilience Strategy  
* Risk Management Policy  
* Risk Management Methodology  
* ICT Change Management Procedure  
* ICT Systems Acquisition, Development, and Maintenance Policy  
* Supplier Security Policy  
* Information Classification Policy  
* Data Retention Policy

## Appendix A. Project Portfolio Report

| Project | Function affected | Status | Next milestone | Main risk and level | Budget used | Decision needed |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| *Replacement of the payment gateway* | *Client payments* | *Delayed by 2 weeks* | *Testing completed, \[date\]* | *Data migration errors, High* | *60%* | *Approve the new date* |
| \[project\] | \[function\] | \[status\] | \[milestone and date\] | \[risk and level\] | \[percentage\] | \[decision\] |
