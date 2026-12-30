---
title: Incident Handling Policy
---

## 1\. Introduction

### 1.1. Purpose

This Incident Handling Policy establishes the framework by which \[Company Name\] detects, assesses, responds to, and learns from ICT-related incidents. Its purpose is to minimize the impact of incidents on operations, data, and services, and to ensure that regulatory reporting obligations are met.

### 1.2. Objectives

The primary objectives of this policy are:

* Detect Promptly: To identify anomalous activities and ICT-related incidents as early as possible.  
* Respond Effectively: To contain incidents and restore services securely and in a timely manner.  
* Classify Consistently: To classify all incidents against the same criteria, so that major incidents are recognized without delay.  
* Report on Time: To meet the deadlines for notifying competent authorities and informing clients.  
* Learn from Incidents: To identify root causes and prevent recurrence.

### 1.3. Scope

This policy applies to:

* All personnel, including employees, contractors, temporary staff, senior management, and the Management Body.  
* All ICT systems, networks, data, and services, whether managed internally or provided by third parties.  
* All information security events, ICT-related incidents, and significant cyber threats, regardless of their severity or origin.

ICT third-party service providers must support incident handling as set out in their contracts.

## 2\. Definitions

To ensure clarity and consistent understanding, the following terms are used:

* **Information Security Event:** An observed occurrence, such as anomalous behavior or a system malfunction, that may indicate an ICT-related incident.  
* **ICT-related Incident:** A single event or a series of linked events, unplanned by \[Company Name\], that compromises the security of network and information systems and has an adverse impact on the availability, authenticity, integrity, or confidentiality of data, or on the services provided.  
* **Major ICT-related Incident:** An ICT-related incident that meets the criteria in Appendix B.  
* **Significant Cyber Threat:** A cyber threat that meets the criteria in Section 5.4.  
* **Critical or Important Function:** A function whose disruption would materially impair \[Company Name\]'s financial performance, the soundness or continuity of its services and activities, or its continuing compliance with its authorization and other obligations under financial services law.

## 3\. Roles and Responsibilities

### 3.1. Management Body

Holds ultimate responsibility for digital operational resilience. It must be informed of at least major ICT-related incidents, including their impact, the response, and the additional controls to be established.

### 3.2. Senior Management

Oversees the incident management process, ensures that adequate budget, staff, and technology are available, and receives reports on at least major ICT-related incidents.

### 3.3. Chief Information Security Officer (CISO)

Acts as the owner of this policy and is accountable for its implementation and continuous improvement. The CISO confirms the classification of incidents as major and ensures that regulatory reports are submitted on time.

### 3.4. Incident Response Team (IRT)

The IRT must have the skills and authority to analyze and resolve incidents. It must be reachable both during and outside working hours. Its roles are:

| Role | Responsibilities | Reports to |
| :---- | :---- | :---- |
| Incident Manager | Coordinates the response, manages escalations, and ensures resolution. | CISO |
| Technical Lead and Analysts | Investigate, contain, eradicate, and recover. Perform root cause analysis. | Incident Manager |
| Communication Specialist | Manages internal communication, client notifications, and media relations. | Incident Manager |
| Legal Counsel | Advises on legal and data protection obligations, and on evidence. | Head of Legal |
| Human Resources | Supports employees and handles disciplinary aspects. | Head of HR |
| Business Unit Representatives | Assess business impact and help prioritize recovery. | Incident Manager |

At least one person must be assigned to implement the communication strategy for ICT-related incidents and to act as the contact for the public and the media.

### 3.5. All Personnel

Must promptly report observed or suspected information security events, weaknesses, and anomalous behavior through the established reporting channels. This also applies to staff of ICT third-party service providers who access \[Company Name\]'s ICT assets.

## 4\. Preparation and Detection

### 4.1. Preparation

* **Point of Contact:** A single point of contact must be available for reporting all security events: \[contact details\].  
* **Contact List:** A list of internal functions and external stakeholders involved in monitoring cyber threats, detecting anomalous activities, and managing vulnerabilities must be maintained and kept up to date.  
* **Threat Intelligence:** Information on threats must be collected and analyzed in accordance with the Threat Intelligence Program.  
* **Training:** All personnel must be trained to recognize and report events, in accordance with the Security Training and Awareness Plan. IRT members must receive specialized training.

### 4.2. Detection Mechanisms

\[Company Name\] must operate mechanisms to promptly detect anomalous activities, including ICT network performance issues, in accordance with the Logging and Monitoring Procedure and the Network Security Policy. These mechanisms must:

* Collect and analyze logs, information from business and ICT functions, problems reported by users, threat intelligence, and incident notifications from ICT third-party service providers.  
* Use early warning indicators and automated alerts, at least for assets supporting critical or important functions.  
* Prioritize alerts so that incidents can be managed within the expected resolution time, both during and outside working hours.  
* Record the type of each anomalous activity and the date and time of its occurrence and detection, and protect these records against tampering and unauthorized access.

### 4.3. Triggers for Incident Response

The incident response process must be considered whenever there is evidence of any of the following, taking into account the criticality of the services affected:

* Indications of malicious activity in, or compromise of, an ICT system or network.  
* Data losses affecting availability, authenticity, integrity, or confidentiality.  
* An adverse impact on transactions or operations.  
* Unavailability of ICT systems or networks.

## 5\. Assessment and Classification

### 5.1. Assessment and Recording

Each reported event must be assessed to decide whether it is an ICT-related incident. All ICT-related incidents and significant cyber threats must be recorded in the incident register, together with the assessments and decisions made. The time at which \[Company Name\] became aware of an incident and the time of its classification must always be recorded, because they determine the reporting deadlines.

### 5.2. Classification Criteria

ICT-related incidents must be classified using the following criteria:

* Criticality of the services affected.  
* Clients, financial counterparts, and transactions affected.  
* Reputational impact.  
* Duration and service downtime.  
* Geographical spread.  
* Data losses (availability, authenticity, integrity, or confidentiality).  
* Economic impact.

Appendix A sets out the internal severity levels, and Appendix B the thresholds for major incidents.

### 5.3. Major and Recurring Incidents

An incident must be classified as major if it meets the conditions in Appendix B.  
Recurring incidents that are not individually major must be treated as one major incident if they have occurred at least twice within six months, have the same apparent root cause, and collectively meet the conditions in Appendix B. The existence of recurring incidents must be assessed monthly. This requirement does not apply to microenterprises or to entities under the simplified ICT risk management framework.

### 5.4. Significant Cyber Threats

A cyber threat must be classified as significant if all of the following conditions are met:

1. If materialized, it could affect critical or important functions of \[Company Name\], or could affect other financial entities, third-party providers, clients, or financial counterparts.  
2. It has a high probability of materializing at \[Company Name\] or at other financial entities.  
3. If materialized, it could meet the criterion on the criticality of services, or the thresholds for clients, financial counterparts, and transactions, or for geographical spread.

## 6\. Containment, Eradication, and Recovery

### 6.1. Response

Each incident must be assigned to a competent team. The response must include:

1. **Containment:** Isolate affected systems to prevent further spread, while preserving evidence.  
2. **Eradication:** Remove the cause of the incident, such as malware or exploited vulnerabilities.  
3. **Recovery:** Restore services from verified backups, and check the integrity of data before returning to normal operation.

Minor incidents must be handled in accordance with the Minor Incident Response Procedure.

### 6.2. Business Continuity and Crisis Management

If an incident disrupts, or is likely to disrupt, critical or important functions, the Incident Manager must assess with the CISO whether to activate the Disruptive Incident Response Plan, the Business Continuity Plan, the ICT Disaster Recovery Plan, or the Crisis Management Plan.

## 7\. Communication

### 7.1. Internal Communication

Major ICT-related incidents must be escalated to senior management and the Management Body without delay. Information about incidents must be shared on a need-to-know basis. Persons who reported an event must be informed of the outcome where appropriate.

### 7.2. Client Communication

If a major ICT-related incident has an impact on the financial interests of clients, \[Company Name\] must inform them, without undue delay after becoming aware of it, about the incident and the measures taken to mitigate its adverse effects. In the case of a significant cyber threat, potentially affected clients must, where applicable, be informed of appropriate protection measures they may consider taking.  
Details are set out in the procedure for Major Incident Notification for Clients.

### 7.3. External Stakeholders and Media

Communication with the media and other external stakeholders must be coordinated by the Communication Specialist and approved by \[senior management role\], after consulting Legal Counsel.

## 8\. Regulatory Reporting

### 8.1. Major ICT-related Incidents

Major ICT-related incidents must be reported to \[name of the competent authority\] through an initial notification, an intermediate report, and a final report, within the deadlines in Appendix C.  
If a deadline cannot be met, the competent authority must be informed without undue delay, and no later than that deadline, with an explanation of the reasons.

### 8.2. Templates and Channels

* Reports on major incidents must use the template in Annex I to CIR 2025/302, completed in accordance with Annex II.  
* Notifications of significant cyber threats must use the template in Annex III, completed in accordance with Annex IV.  
* Submissions must be made through the secure electronic channels provided by the competent authority. If this is not possible, the competent authority must be informed through other secure means.

### 8.3. Reclassification

If further assessment shows that a reported incident never met the criteria for a major incident, the competent authority must be notified of its reclassification as non-major, with an explanation, using the Annex I template.

### 8.4. Voluntary Notification of Significant Cyber Threats

\[Company Name\] may notify significant cyber threats to the competent authority when it considers the threat relevant to the financial system, service users, or clients. The decision must be made by the CISO and recorded.

### 8.5. Outsourced and Aggregated Reporting

Reporting may be outsourced to a third-party service provider, but \[Company Name\] remains fully responsible for it. The competent authority must be notified of the arrangement before the first report is submitted, and when the arrangement ends.  
The provider may submit one aggregated report for several financial entities only if all of the following conditions are met:

* The incident originates from, or is caused by, an ICT third-party service provider that serves more than one financial entity or a group.  
* Each financial entity covered has classified the incident as major.  
* The incident affects financial entities within a single Member State, supervised by the same competent authority.  
* The competent authority has explicitly permitted aggregated reporting for that type of financial entity.

Aggregated reporting is not available to significant credit institutions, operators of trading venues, or central counterparties.

### 8.6. Other Notifications

Legal Counsel must assess whether the incident also has to be notified under other laws. In particular, a personal data breach must be notified to the data protection authority without undue delay and, where feasible, within 72 hours of becoming aware of it, unless it is unlikely to result in a risk to individuals (GDPR Article 33).

## 9\. Evidence

Evidence must be identified, collected, and preserved by qualified persons in a way that protects its integrity and admissibility. The CISO must maintain procedures for this purpose together with the IT Department and Legal Counsel.  
Evidence must be stored securely and retained for no longer than necessary for the purposes for which it was collected, taking into account the criticality of the affected functions and assets, and any retention requirement under applicable law. The retention period is \[period\].

## 10\. Post-Incident Review and Learning

### 10.1. Post-Incident Review

A post-incident review must be conducted for every major ICT-related incident, using the template in Appendix D. For other incidents, the root cause and any lessons learned must be recorded in the incident register.

### 10.2. Root Cause and Corrective Actions

Root causes must be identified, documented, and addressed. Actions must be managed under the Procedure for Corrective Actions, and any new risks assessed under the Risk Management Methodology.

### 10.3. Trend Analysis and Improvement

Significant or recurring incidents, and patterns in the number and occurrence of incidents, must be analyzed regularly. Metrics must include the volume, type, cost, and resolution time of incidents. The CISO must report the results and recommended improvements to the Management Body at least annually.

## 11\. Policy Compliance

Failure to comply with this policy, including failure to report a known incident, may lead to disciplinary measures, up to and including termination of employment or contract. Measures must be proportionate to the nature and seriousness of the violation. Reporting an event in good faith must not lead to disadvantage for the person who reports it.

## 12\. Policy Review and Maintenance

This policy was approved by the Management Body on \[date\] and is valid from \[date\].

The CISO must review this policy at least annually, after major ICT-related incidents, and upon significant changes to the ICT environment, the threat landscape, the business, or legal requirements. Updates require formal approval by the Management Body.

## 13\. References

* DORA Article 10, Article 13, Article 14, and Articles 17 to 20  
* CDR 2024-1772 Articles 1 to 10  
* CDR 2024-1774 Article 19(b)(ii), Article 22, and Article 23  
* CDR 2025-301 Articles 1 to 6  
* CIR 2025-302 Articles 1 to 8 and Annexes I to IV  
* GDPR Article 33  
* ISO/IEC 27001 standard, clause 7.4 and controls A.5.7, A.5.24, A.5.25, A.5.26, A.5.27, A.5.28, A.6.4, and A.6.8  
* Minor Incident Response Procedure  
* Disruptive Incident Response Plan  
* Major Incident Notification for Clients  
* Business Continuity Plan  
* ICT Disaster Recovery Plan  
* Crisis Management Plan  
* Threat Intelligence Program  
* Logging and Monitoring Procedure  
* Network Security Policy  
* Security Training and Awareness Plan  
* Risk Management Methodology  
* Procedure for Corrective Actions

## Appendix A. Internal Severity Levels

These levels support internal prioritization and must be adapted to \[Company Name\]. They do not replace the assessment in Appendix B.

| Level | Description | Response |
| :---- | :---- | :---- |
| Low | No impact on services or data. | Minor Incident Response Procedure. Response within \[time\]. |
| Medium | Limited impact on non-critical services, with no data losses. | Incident Manager informed. Response within \[time\]. |
| High | Critical or important functions or sensitive data are affected or at risk. | IRT activated and CISO informed. Appendix B assessed immediately. |
| Major | The conditions in Appendix B are met. | Management Body informed. Regulatory reporting started. |

## Appendix B. Major Incident Criteria

An incident is major if it has affected critical services **and** meets at least one of these conditions:

* There has been successful, malicious, and unauthorized access to network and information systems that may result in data losses.  
* Two or more of the thresholds in the table below are met.

Critical services are affected if the incident:

* Affects ICT services or network and information systems that support critical or important functions;  
* Affects financial services that require authorization or registration, or that are supervised by competent authorities; or  
* Constitutes successful, malicious, and unauthorized access to network and information systems.

| Criterion | Threshold is met if any of the following applies |
| :---- | :---- |
| Clients, financial counterparts, and transactions | More than 10% of all clients using the affected service; more than 100,000 clients using the affected service; more than 30% of the financial counterparts related to the affected service; more than 10% of the daily average number or value of transactions related to the affected service; or any client or financial counterpart identified as relevant. |
| Reputational impact | Media coverage; repetitive complaints from different clients or financial counterparts; actual or likely inability to meet regulatory requirements; or actual or likely loss of clients or financial counterparts with a material impact on the business. |
| Duration and service downtime | Incident lasting longer than 24 hours; or service downtime longer than 2 hours for ICT services supporting critical or important functions. |
| Geographical spread | Impact in two or more Member States. |
| Data losses | An impact on the availability, authenticity, integrity, or confidentiality of data that has or will have an adverse impact on business objectives or on the ability to meet regulatory requirements. |
| Economic impact | Costs and losses that have exceeded, or are likely to exceed, EUR 100,000. |

Where actual figures are not available, they must be estimated.

## Appendix C. Reporting Deadlines and Content

| Report | Deadline | Main content |
| :---- | :---- | :---- |
| Initial notification | As early as possible, within 4 hours of classification as major and no later than 24 hours after becoming aware of the incident. If the incident is classified as major later than that, within 4 hours of classification. | Description, date and time of detection and classification, criteria met, Member States affected, how the incident was discovered, its origin if known, and whether a business continuity plan was activated. |
| Intermediate report | Within 72 hours of the initial notification, even if nothing has changed. An updated report is required without undue delay, and in any case when regular activities have been recovered. | Date and time of occurrence and recovery, how the criteria were met, type of incident, affected business processes and infrastructure, impact on clients' financial interests, and recovery measures. |
| Final report | Within one month of the intermediate report or, where applicable, of the latest updated intermediate report. | Root causes, resolution dates and measures, costs, losses, and financial recoveries, and information on recurring incidents. |

If a deadline falls on a weekend or a bank holiday, the report may be submitted by noon on the next working day. For the initial notification and the intermediate report, this extension does not apply to credit institutions, central counterparties, operators of trading venues, or entities identified as essential or important under Directive (EU) 2022/2555. The competent authority may also exclude other significant entities.

## Appendix D. Post-Incident Review Template

| Section | Content |
| :---- | :---- |
| Incident reference | Register number, classification, Incident Manager, and date of the review. |
| Summary | What happened, which services were affected, and the overall impact. |
| Timeline | Occurrence, detection, awareness, classification, containment, recovery, and closure. |
| Root cause | Underlying cause and contributing factors. |
| Response | Whether procedures were followed and whether the actions taken were effective. |
| Speed | How promptly alerts were handled and the impact and severity determined. |
| Forensic analysis | Quality and speed of the analysis, where performed. |
| Escalation and communication | Effectiveness of internal escalation and of internal and external communication. |
| Regulatory reporting | Reports submitted and whether the deadlines were met. |
| Improvements | Corrective actions, with owners and due dates, including changes to ICT operations or the ICT business continuity policy. |
| Approval | Name, role, and date. |
