---
title: Disruptive Incident Response Plan
---

## 1\. Introduction

### 1.1. Purpose

This plan defines the immediate response to incidents that disrupt, or threaten to disrupt, the critical or important functions of \[Company Name\]. Its first priority is the health and safety of people. Its second priority is to contain the incident and limit its impact until recovery plans take over.

### 1.2. Scope

This plan applies to all locations, personnel, and visitors, and covers both ICT-related and physical incidents. It covers the first response. Recovery is covered by the Business Continuity Plan and the ICT Disaster Recovery Plan, and strategic decisions by the Crisis Management Plan.

### 1.3. Local Requirements

The safety instructions in Sections 4 and 5 are general. Before use, they must be checked against the evacuation plan of each building, national safety law, and the advice of the local emergency services.

## 2\. Activation and Deactivation

### 2.1. Activation

This plan must be activated if at least one of the following conditions is met:

* The life or health of people is at risk.  
* A critical or important function is interrupted, or its quality has fallen to an unacceptable level.  
* The interruption of an activity is likely to exceed its recovery time objective (RTO).  
* Premises, a data center, or essential ICT systems are not available.

The Crisis Manager activates the plan. Emergency calls, evacuation, and immediate containment must not wait for activation.

### 2.2. Escalation

If the incident is not resolved within \[1 hour\], or if it is likely that an RTO will be exceeded, the Crisis Manager must decide whether to activate the Business Continuity Plan, the ICT Disaster Recovery Plan, or the Crisis Management Plan.

### 2.3. Deactivation

The Crisis Manager deactivates the plan when people are safe, the incident is contained, and the affected functions are restored or handed over to a recovery plan. The decision and its time must be recorded.

## 3\. Roles and Responsibilities

| Role | Responsibilities |
| :---- | :---- |
| All personnel | Protect themselves and others, report the incident, and follow instructions. |
| Crisis Manager | Activates and deactivates the plan, makes decisions, and coordinates the response. |
| Crisis Management Support Team | Keeps the log, records present and missing persons, and supports the Crisis Manager. |
| Business Continuity Manager | Assesses the impact on business functions and prepares the activation of recovery plans. |
| Head of IT | Leads the response to ICT and communications failures. |
| Incident Manager | Handles ICT-related incidents under the Incident Handling Policy. |
| Evacuation wardens | Direct the evacuation and check the premises where it is safe to do so. |
| Supplier Security Manager | Coordinates with affected ICT third-party service providers. |
| Communication Specialist | Prepares internal and external communication. |

A deputy must be appointed for each role. Names and contact details are listed in Key Contacts.

## 4\. General Response

### 4.1. First Actions

1. If life or health is at risk, call 112 and warn the people nearby.  
2. Move to a safe place or evacuate.  
3. Report the incident as soon as it is safe, through \[channel\] or to the Crisis Manager at \[phone number\].  
4. Contain the incident only if this is possible without risk.  
5. Record what happened, when, and what was done.

### 4.2. Evacuation

Anyone may start an evacuation if there is an immediate danger. The Crisis Manager may order one in other cases.

* Leave immediately by the marked routes, and do not use elevators.  
* Do not stop to collect belongings.  
* Help people who need assistance, if this is possible without risk.  
* Close doors on the way out, but do not lock them.  
* Go to the assembly point and do not return until the emergency services or the Crisis Manager allow it.

The Crisis Management Support Team records who is present and immediately reports missing persons to the emergency services.

| Location | Assembly point 1 | Assembly point 2 |
| :---- | :---- | :---- |
| \[Location A\] | \[address or description\] | \[address or description\] |
| \[Location B\] | \[address or description\] | \[address or description\] |

### 4.3. Communication

* Only authorized persons may communicate with the media, clients, and authorities, as set out in the Crisis Management Plan. This does not limit calls to the emergency services or personal contact with relatives.  
* Requests from outside must be forwarded to the Communication Specialist.  
* All external communication must be approved and recorded.  
* An alternative channel must be available if the usual systems have failed or may be compromised: \[channel\].

### 4.4. Regulatory Reporting

For ICT-related incidents, the Incident Manager must immediately assess whether the incident is major. If it is, the deadlines in the Incident Handling Policy apply, starting with the initial notification within 4 hours of classification and no later than 24 hours after becoming aware of the incident.

## 5\. Response by Scenario

### 5.1. Fire, Flood, or Natural Disaster

| Role | Actions |
| :---- | :---- |
| All personnel | Raise the alarm, call 112, and evacuate or move to a safe place. |
| Crisis Manager | Coordinate with the emergency services. Protect property only if there is no risk to people. |
| Head of IT | If premises or a data center are affected, prepare the switchover to redundant capacity. |

### 5.2. Bomb Threat, Intrusion, or Physical Attack

| Role | Actions |
| :---- | :---- |
| Person who receives a threat | Stay calm and keep the caller talking. Write down the exact words, the time, and the number. Ask where the device is, when it will go off, what it looks like, and why it was placed. Then call 112 and inform the Crisis Manager. |
| All personnel | Do not touch, move, or search for suspicious objects. Follow the instructions of the police. |
| Crisis Manager | Follow the advice of the police on evacuation and distance. Do not use the standard assembly points without their approval. |

### 5.3. Power Outage

| Role | Actions |
| :---- | :---- |
| Facilities | Establish the cause and expected duration with the electricity provider. |
| Head of IT | Monitor backup power, and shut down systems in a controlled way before it runs out. |
| Business Continuity Manager | Start alternative procedures for the affected functions. |

### 5.4. Failure of ICT Systems or Telecommunications

| Role | Actions |
| :---- | :---- |
| Head of IT | Identify the cause, isolate affected systems, and coordinate with service providers. |
| Business Continuity Manager | Identify the affected functions and start alternative procedures. |
| Crisis Manager | Decide whether to activate the ICT Disaster Recovery Plan, including the switchover to redundant capacity or backups. |

### 5.5. Cyber-Attack or Malicious Code

| Role | Actions |
| :---- | :---- |
| All personnel | Disconnect the affected device from the network. Do not switch it off, restart it, or try to clean it. Report by phone from another device. |
| IT and security specialists | Isolate affected systems and accounts. Preserve memory, logs, and other evidence before making changes. Confirm that backups are intact and disconnected from affected systems. |
| Incident Manager | Lead the response under the Incident Handling Policy and engage specialists where necessary. |
| Crisis Manager | Decide on the shutdown of services. Involve Legal Counsel in decisions on extortion and contact with law enforcement. |

### 5.6. Insider Attack

| Role | Actions |
| :---- | :---- |
| Person who suspects an attack | Report confidentially to the CISO. Do not confront the person or investigate alone. |
| CISO | Restrict access and preserve evidence, together with Human Resources and Legal Counsel. |

### 5.7. Failure of an ICT Third-Party Service Provider

| Role | Actions |
| :---- | :---- |
| Supplier Security Manager | Contact the provider, obtain the cause and the expected resolution, and use the contractual rights to assistance. |
| Business Continuity Manager | Assess the affected functions and start alternative procedures. |
| Crisis Manager | If the failure may be lasting, such as insolvency or political instability in the provider's location, decide whether to activate the exit plan. |

### 5.8. Unavailability of Staff

| Role | Actions |
| :---- | :---- |
| Human Resources | Establish how many people are unavailable and for how long. |
| Business Continuity Manager | Assign deputies and prioritize critical or important functions. |

## 6\. Incident Log

The Crisis Management Support Team must keep a log during the response, and it must remain readily accessible.

| Date and time | Event or decision | Action | Responsible | Status |
| :---- | :---- | :---- | :---- | :---- |
| \[date and time\] | \[description\] | \[action\] | \[name\] | \[open or closed\] |

## 7\. Availability, Testing, and Learning

* **Availability:** Current copies must be available on paper at \[locations\] and electronically at \[location that does not depend on the main ICT systems\].  
* **Training:** All personnel must know the first actions and evacuation routes. Persons with a role in this plan must be trained at least annually.  
* **Testing:** This plan must be tested at least annually, in accordance with the Exercising and Testing Plan.  
* **Learning:** After each activation or exercise, a review must be conducted and improvements managed under the Procedure for Corrective Actions.

## 8\. Review and Maintenance

This plan was approved by the Management Body on \[date\] and is valid from \[date\]. The Business Continuity Manager owns it and must review it at least annually, after each activation or exercise, and upon changes to premises, organization, or the business impact analysis.

## 9\. References

* DORA Article 11 and Article 14  
* DORA Article 16(1)(f), only for entities subject to the simplified ICT risk management framework  
* CDR 2024-1774 Article 26  
* ISO/IEC 27001 standard, controls A.5.26 and A.5.29  
* ISO 22301 standard, clauses 8.4.3 and 8.4.4  
* Crisis Management Plan  
* Business Continuity Plan  
* ICT Disaster Recovery Plan  
* Incident Handling Policy  
* Key Contacts  
* Exercising and Testing Plan  
* Service Provider Exit Plan  
* Procedure for Corrective Actions
