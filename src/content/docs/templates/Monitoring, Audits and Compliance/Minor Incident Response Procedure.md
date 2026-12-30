---
title: Minor Incident Response Procedure
---

## 1\. Introduction

### 1.1. Purpose

This procedure defines how \[Company Name\] handles ICT-related incidents that do not disrupt critical or important functions. It ensures that minor incidents are resolved quickly, recorded consistently, and escalated as soon as they become more serious.

### 1.2. Scope

This procedure implements the Incident Handling Policy. It applies to information security events under assessment and to incidents with the severity level Low or Medium, as defined in Appendix A of that policy. Incidents with the level High or Major are handled directly under the Incident Handling Policy.

### 1.3. Intended Users

This procedure is intended for the service desk, IT staff, the Incident Manager, and all personnel who report events.

## 2\. Definitions

To ensure clarity and consistent understanding, the following terms are used:

* **Information Security Event:** An observed occurrence, such as anomalous behavior or a system malfunction, that may indicate an ICT-related incident.  
* **ICT-related Incident:** A single event or a series of linked events, unplanned by \[Company Name\], that compromises the security of network and information systems and has an adverse impact on the availability, authenticity, integrity, or confidentiality of data, or on the services provided.  
* **Minor Incident:** An ICT-related incident that meets all of the criteria in Section 4.1.  
* **Recovery Time Objective (RTO):** The maximum time within which a service must be restored after a disruption.

## 3\. Roles and Responsibilities

| Role | Responsibilities | Authority |
| :---- | :---- | :---- |
| All personnel | Report events promptly. | None required to report |
| Service desk | Receive and record reports, perform the first assessment, and inform affected users. | Pre-approved containment actions in Section 5.3 |
| IT and security specialists | Investigate, contain, eradicate, and recover. Collect evidence. | Technical measures within their area |
| Incident Manager | Confirms the severity level, coordinates the response, decides on escalation, and closes the incident. | Lead and approve |
| Chief Information Security Officer (CISO) | Advises on security and evidence, and reviews trends. | Final decision on classification |
| Legal Counsel | Assesses personal data breaches and contractual notifications. | Decision on legal notifications |
| Human Resources | Supports incidents involving personnel. | Disciplinary process |

Contact details are kept in the contact list required by the Incident Handling Policy.

## 4\. Classification

### 4.1. Criteria for Minor Incidents

An incident is minor only if all of the following criteria are met:

* No critical or important function is affected or at risk.  
* There has been no successful, malicious, and unauthorized access to network and information systems.  
* There are no confirmed or suspected data losses affecting availability, authenticity, integrity, or confidentiality.  
* Only a limited number of users or isolated systems are affected.  
* The service can be restored within its RTO.

If it is not clear whether a criterion is met, the incident must be treated as High until it has been assessed.

### 4.2. Escalation Triggers

The incident must be escalated to the Incident Manager and the CISO immediately if:

* Any criterion in Section 4.1 is no longer met.  
* The incident spreads to other systems or users.  
* The RTO is exceeded or is likely to be exceeded.  
* Clients, financial counterparts, or the media are affected or aware.  
* The same or a similar incident has occurred before, so that it may be a recurring incident under the Incident Handling Policy.

After escalation, the incident is handled under the Incident Handling Policy. The time of escalation must be recorded, because it may affect the reporting deadlines.

### 4.3. Examples

| Incident | Usual level | Escalate if |
| :---- | :---- | :---- |
| Reported phishing message, no link opened | Low | A user opened a link or entered credentials. |
| Failed attempts to gain access | Low | An attempt succeeded, or the attempts continue or target critical systems. |
| Failure of a redundant component without service impact | Low | The redundancy is lost. |
| Configuration error in a test environment | Low | Production systems or real data are affected. |
| Malware blocked or contained on one workstation | Medium | The malware was active, spread, or accessed data. |
| Temporary failure of a non-critical application | Medium | The RTO is exceeded, or a critical or important function depends on it. |

## 5\. Response Steps

### 5.1. Step 1: Report

All personnel must report events immediately through \[reporting channel\]. If the usual channel is not available or may be compromised, \[alternative channel\] must be used. Reporting in good faith must not lead to disadvantage for the person who reports.

### 5.2. Step 2: Record and Assess

The service desk must open a record in \[incident management tool\], confirm that the event is genuine, collect the basic facts, and assign a preliminary level. The Incident Manager confirms the level. False alarms are closed with a short explanation.

### 5.3. Step 3: Contain

The following actions are pre-approved and may be taken without further approval:

* Isolating a workstation from the network.  
* Locking a user account or resetting its password.  
* Blocking a malicious address, domain, or message.  
* Removing a malicious message from mailboxes.

Other actions require the approval of the Incident Manager. Evidence must be preserved before a system is changed, restarted, or reinstalled.

### 5.4. Step 4: Eradicate and Recover

* Remove the cause of the incident.  
* Restore the affected system or service from a trusted source.  
* Test the system and monitor it for \[period\].  
* Follow the ICT Change Management Procedure for changes to systems.

### 5.5. Step 5: Close

The Incident Manager may close the incident when the service is restored, the record is complete, and the affected users have been informed.

## 6\. Communication

| When | Recipient | Information | Responsible |
| :---- | :---- | :---- | :---- |
| After the report | Person who reported the event | Confirmation and reference number | Service desk |
| After the assessment | Incident Manager | Preliminary level and impact | Service desk |
| During the response | Affected users | Instructions, status, and expected resolution | Service desk |
| Upon escalation | Incident Manager and CISO | Facts, actions taken, and reason for escalation | Service desk or specialist |
| After resolution | Affected users | Confirmation that the service is restored | Service desk |

Information must be shared on a need-to-know basis. External communication is normally not required for minor incidents. If a contract requires it, Legal Counsel must be consulted.

If personal data may be affected, Legal Counsel must be informed immediately, whatever the severity level, to assess whether a notification under GDPR Article 33 is required.

## 7\. Records and Learning

### 7.1. Incident Record

Each record must contain:

* Reference number, reporter, and dates and times of occurrence, detection, and closure.  
* Description, affected systems and users, and severity level, including any changes.  
* Actions taken, by whom and when.  
* Evidence collected and its location.  
* Root cause and lessons learned.

Records and evidence must be stored securely and retained in accordance with the Incident Handling Policy.

### 7.2. Root Cause and Lessons Learned

The root cause must be identified for every minor incident, with an effort proportionate to its impact. Improvements must be managed under the Procedure for Corrective Actions.

### 7.3. Trend Analysis

The Incident Manager must review minor incidents at least monthly to identify patterns and recurring incidents. The results must be reported to the CISO and used in the ICT risk assessment.

## 8\. Review and Maintenance

This procedure was approved by \[the CISO\] on \[date\] and is valid from \[date\]. The CISO must review it at least annually, after relevant incidents, and upon changes to the Incident Handling Policy.

## 9\. References

* DORA Article 17  
* CDR 2024-1774 Article 22 and Article 23  
* GDPR Article 33  
* ISO/IEC 27001 standard, controls A.5.24, A.5.25, A.5.26, A.5.27, A.5.28, and A.6.8  
* Incident Handling Policy  
* Disruptive Incident Response Plan  
* ICT Change Management Procedure  
* Procedure for Corrective Actions  
* Security Training and Awareness Plan
