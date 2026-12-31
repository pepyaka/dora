---
title: ICT Change Management Procedure
---

## 1\. Introduction

### 1.1. Purpose

This procedure defines how \[Company Name\] records, tests, assesses, approves, implements, and verifies changes to ICT systems in a controlled manner, so that changes do not weaken its security or digital operational resilience.

### 1.2. Scope

This procedure applies to all changes to software, hardware, firmware components, systems, and security parameters, regardless of which department or provider manages them. It includes patches, configuration changes, cloud services, and systems managed by users outside the ICT function.

Changes made by ICT third-party service providers must follow this procedure to the extent that \[Company Name\] can control them. Otherwise, the contract must require advance notice, and the effect of the change must be assessed.

### 1.3. Users

This document is intended for all personnel who request, assess, approve, implement, test, or review ICT changes.

## 2\. Definitions

* **Change:** The addition, modification, or removal of an ICT asset or a security parameter.  
* **Standard Change:** A low-risk, routine change that follows a documented procedure approved in advance.  
* **Emergency Change:** A change that must be implemented immediately and cannot wait for the regular process.  
* **Fallback:** The steps used to abort a change or to recover from a change that was not implemented successfully.  
* **Change Advisory Board (CAB):** A group with members from IT, information security, risk management, and the affected business areas that assesses and decides on important changes.

## 3\. Roles and Responsibilities

| Role | Responsibilities |
| :---- | :---- |
| Requester | Describes the need, purpose, scope, and expected outcomes of the change. |
| Business owner | Confirms the business need, takes part in acceptance testing, and agrees on the timing. |
| Change Manager | Manages the process and the register, checks requests and categories, chairs the CAB, and reports on performance. |
| Technical assessor | Assesses feasibility, dependencies, and technical risk. |
| CISO or delegate | Assesses the impact on security measures and verifies that the security requirements are met. |
| Implementer | Plans the transition, implements the change, and carries out the fallback if needed. |
| Tester | Prepares and performs tests, and confirms the quality of the change. |
| Approver | Decides on the change in accordance with Section 5. |
| CTO | Owns this procedure and decides on disagreements within the CAB. |
| Senior management | Decides on changes that exceed the authority of the CAB. |

### 3.1. Independence of Approval

* The approver must be independent of the persons who request and implement the change. This applies to every category, including approval by line managers.  
* If a CAB member requested or will implement the change, that person may advise but must not decide.  
* The Change Manager must not approve changes that they implement.  
* Technical controls must prevent implementers from deploying to production without a recorded approval, where feasible.

## 4\. Change Categories

| Category | Criteria | Examples |
| :---- | :---- | :---- |
| Standard | Low risk, routine, and covered by an approved procedure. | *Creation of a virtual machine from an approved template* |
| Minor | Low risk (score 1 to 4), limited effect, and no effect on critical or important functions or security parameters. | *Text update on the website* |
| Moderate | Medium risk (score 5 to 9), or a limited effect on critical or important functions or security parameters. | *New firewall rule for an internal service* |
| Major | High or Critical risk (score 10 to 25), or a major change to infrastructure, processes, or procedures that affects ICT-supported business functions or assets. | *Replacement of a core system or a data center migration* |
| Emergency | Meets the criteria in Section 7. | *Patch for a vulnerability that is being actively exploited* |

Scores follow the Risk Management Methodology. If the category is unclear, the higher category applies. Splitting a change to obtain a lower category is not permitted.

Procedures for standard changes must be approved by the CAB, include tests and fallback, and be reviewed at least annually. The approval of a standard change is withdrawn if the change causes an incident.

## 5\. Requirements by Category

| Requirement | Standard | Minor | Moderate | Major |
| :---- | :---- | :---- | :---- | :---- |
| Risk assessment | Assessed in advance | Checklist | Documented | Full, in accordance with the Risk Management Methodology |
| Security impact check | Assessed in advance | Checklist | CISO or delegate | CISO |
| Testing | As defined in the procedure | Functional check | Functional, regression, and security tests | Full test plan |
| Fallback | As defined in the procedure | Short steps | Documented plan | Documented plan, tested where feasible |
| Approval | Approved in advance by the CAB | Independent line manager or Change Manager | Change Manager and the independent system owner | CAB, and senior management if risk is above the risk tolerance level |
| Post-implementation review | Sample | Sample | Sample, and if problems occur | Mandatory |

Fallback must be defined for every change. If reversal is technically impossible, the plan must describe how to recover, and the approver must explicitly accept the risk.

## 6\. Change Process

### 6.1. Request and Recording

Every change must be recorded in the change register before work starts, using the content in Appendix A. The Change Manager checks that the request is complete and confirms the category.

### 6.2. Risk and Impact Assessment

The assessment must cover the effect of the change on:

* Critical or important functions and business operations.  
* Existing ICT security measures, and whether additional measures are needed.  
* The availability, authenticity, integrity, and confidentiality of data.  
* Connected systems and ICT third-party service providers.  
* Capacity, performance, backup, and recovery.  
* Legal, contractual, and data protection requirements.

### 6.3. Planning

The plan must be proportionate to the category and define:

* Steps, responsibilities, and timeline.  
* The transition from the old state to the new state, including data and users.  
* Tests, environments, and success criteria.  
* Fallback steps, triggers, the person who decides, the latest time for fallback, and verification.  
* Communication and expected interruption.

### 6.4. Testing

* Changes must be developed and tested in environments that are separated from production.  
* Tests must verify that functional and ICT security requirements are met, and that existing functions still work.  
* The test environment must be similar to production in the aspects that affect the result.  
* Testing in production is permitted only in clearly identified and justified cases, for a limited period, and with the approval of the relevant function. The availability, confidentiality, integrity, and authenticity of the systems and data must be protected.  
* Production data may be used only in accordance with the ICT Systems Acquisition, Development, and Maintenance Policy.  
* Results must be documented. Critical defects must be remedied and retested.

### 6.5. Approval

The approver must consider the need, risks, test results, security verification, plans, resources, and conflicts with other changes. The decision may be:

* **Approved:** The change may be implemented as planned.  
* **Returned:** More information or changes to the plan are needed.  
* **Rejected:** The change must not be implemented. The reasons must be recorded.

The approval for major changes may be given in two steps: approval of the plan, and approval for production after successful testing. Risks above the risk tolerance level must also be accepted in accordance with the Risk Management Policy.

### 6.6. Implementation

* Only authorized personnel may implement the change, using access limited to the task.  
* The steps, times, and results must be recorded.  
* A significant deviation from the approved plan requires the change to be stopped or approved again.  
* Fallback must start when a trigger is met or the latest time for fallback is reached.  
* No changes to critical or important functions may be made during freeze periods: \[periods\]. Emergency changes are exempt.

### 6.7. Verification

After implementation, the implementer and the tester must check the success criteria, logs, alerts, and security settings. Moderate and major changes must be monitored more closely for at least \[period\]. If a change causes an incident, the Incident Handling Policy applies.

### 6.8. Documentation and Closure

Before the change is closed:

* The asset inventory, configuration records, diagrams, and operating procedures must be updated.  
* The Business Continuity Plan, the ICT Disaster Recovery Plan, and the exit plans must be updated if affected.  
* The Risk Assessment Table must be updated after a major change.  
* The requester and affected users must be informed of the outcome.

## 7\. Emergency Changes

### 7.1. Criteria

The emergency process may be used only to:

* Resolve or prevent a major incident.  
* Restore a critical or important function.  
* Remedy a vulnerability that is being exploited or is likely to be exploited soon.  
* Prevent serious harm to clients, data, or \[Company Name\].

Poor planning is not an emergency.

### 7.2. Process Before and During Implementation

1. The Incident Manager or the system owner requests the emergency change.  
2. An authorized approver, \[roles\], gives approval before implementation. Verbal approval is sufficient, but must be recorded as soon as possible with the name, date, and time.  
3. A short assessment covers the immediate risk, the effect on security measures, and the fallback.  
4. The change is tested to the extent possible.  
5. A second person observes or reviews the implementation, and all actions are recorded.

The approver must not be the implementer. If nobody else can be reached and waiting would cause serious harm, the implementer may act and must inform an approver immediately afterwards.

### 7.3. Requirements After Implementation

The following must be completed within \[5 working days\], including for temporary workarounds and patches:

1. Complete the change record.  
2. Carry out the full risk and impact assessment.  
3. Complete the missing tests.  
4. Submit the change to the CAB for formal approval.  
5. Withdraw temporary access.  
6. Update the documentation and carry out a post-implementation review.

If the CAB does not approve the change, it must be reversed or replaced by a new change within a set deadline. Workarounds must have an owner and an end date.

## 8\. Post-Implementation Review

The review must take place within \[4 weeks\] and assess:

* Whether the change achieved the expected outcomes.  
* Whether it caused incidents or unexpected effects.  
* Whether the process, estimates, tests, and fallback were adequate.  
* Which improvements are needed, with an owner and a deadline.

## 9\. Records and Logging

* The change register must show the status, decisions, persons, dates, test evidence, and reviews for each change.  
* Requests, modifications, approvals, implementation, failure, fallback, and closure must be logged with synchronized time.  
* Logs must be protected against tampering, deletion, and unauthorized access.  
* Changes found in production without a record must be reported to the Change Manager and treated as a security event until they are explained.  
* Records and logs must be kept in accordance with the Data Retention Policy and the Logging and Monitoring Procedure.

## 10\. Communication and Training

The Change Manager must publish a schedule of planned changes and inform affected users about interruptions, actions needed, and results. Clients must be informed in advance if a change is expected to affect them.

All persons with a role in this procedure must be trained before they take on the role, and at least \[annually\].

## 11\. Performance Measures

The Change Manager must report the following to senior management at least \[quarterly\]:

| Measure | Target |
| :---- | :---- |
| Changes implemented without an incident or fallback | \[percentage\] |
| Emergency changes as a share of all changes | Below \[percentage\] |
| Emergency changes formally assessed on time | 100% |
| Unauthorized changes found | 0 |
| Major changes with a completed review | 100% |

## 12\. Compliance

Exceptions must be justified, assessed for risk, approved by the CTO and the CISO before they are used, limited in time, and recorded. Exceptions must not set aside legal requirements. Violations will be addressed through established disciplinary procedures, up to and including termination of employment or contract.

## 13\. Review and Maintenance

This procedure was approved by \[senior management role\] on \[date\] and is valid from \[date\].

The CTO must review this procedure at least annually, and after incidents caused by changes, relevant audit findings, and significant changes to legal requirements or the ICT environment. The CISO reviews updates before approval.

## 14\. References

* DORA Article 8(3) and (6), and Article 9(4)(e)  
* CDR 2024-1774 Article 8(2), Article 12(2)(c), and Article 17  
* CDR 2024-1774 Article 38(2), only for entities under the simplified ICT risk management framework  
* ISO/IEC 27001 standard, controls A.8.31 and A.8.32  
* Risk Management Policy  
* Risk Management Methodology  
* ICT Project Management Policy  
* ICT Systems Acquisition, Development, and Maintenance Policy  
* Vulnerability and Patch Management Procedure  
* Logging and Monitoring Procedure  
* Incident Handling Policy  
* Business Continuity Plan  
* ICT Disaster Recovery Plan  
* Data Retention Policy

## Appendix A. Change Request Form

| Field | Content |
| :---- | :---- |
| Reference and date | \[reference, date\] |
| Requester | \[name, department\] |
| Title and category | \[title, category\] |
| Purpose and scope | \[reason, systems, and services affected\] |
| Expected outcomes and success criteria | \[measurable outcomes\] |
| Functions affected | \[functions, and whether they are critical or important\] |
| Timeline and interruption | \[start, end, and expected interruption\] |
| Risk and impact assessment | \[score, summary, and reference\] |
| Effect on security measures | \[none, or additional measures needed\] |
| Verification of security requirements | \[result, name, and date\] |
| Implementation and transition plan | \[steps or reference\] |
| Test plan and results | \[reference and result\] |
| Fallback | \[steps, triggers, latest time, and person who decides\] |
| Communication | \[audience and date\] |
| Decision | \[approved, returned, or rejected, with name, role, and date\] |
| Implementation result | \[successful, fallback, or failed, with date\] |
| Review and closure | \[findings, actions, and date\] |

## Appendix B. Additional Requirements for CCPs and CSDs

This appendix applies only to central counterparties (CCPs) and central securities depositories (CSDs) and may be removed by other entities.

After significant changes, ICT systems must be submitted to stringent testing by simulating stressed conditions. The following must be involved, as appropriate, in the design and conduct of the tests:

| CCPs | CSDs |
| :---- | :---- |
| Clearing members and clients | Users |
| Interoperable CCPs | Critical utilities and critical service providers |
| Other interested parties | Other CSDs and other market infrastructures |
| | Other institutions with interdependencies identified in the ICT business continuity policy |
