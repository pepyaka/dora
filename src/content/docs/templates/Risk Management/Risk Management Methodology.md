---
title: Risk Management Methodology
---

## 1\. Introduction

### 1.1. Purpose

This methodology defines how \[Company Name\] assesses, treats, accepts, and monitors ICT risks. It implements the Risk Management Policy and sets out the scales and criteria that make risk assessments consistent and comparable.

### 1.2. Scope

This methodology applies to all ICT-supported business functions, the information assets and ICT assets that support them, and the suppliers and ICT third-party service providers that can affect them. It is intended for everyone involved in ICT risk assessment and treatment.

### 1.3. Principles

* **Completeness:** All sources of ICT risk must be considered, including cyber threats, system failures, human error, physical and environmental events, and third-party dependencies.  
* **Proportionality:** Assessments and measures must be proportionate to \[Company Name\]'s size and overall risk profile, and to the nature, scale, and complexity of its services, activities, and operations.  
* **Legal Minimum:** The requirements of DORA that apply to \[Company Name\] must be met regardless of the result of a risk assessment. The methodology is used to prioritize measures and to select additional controls.

## 2\. Definitions

To ensure clarity and consistent understanding, the following terms are used:

* **Asset:** An information asset or ICT asset. For the purposes of this methodology, the term also includes suppliers and service providers whose services can affect \[Company Name\]'s information.  
* **Threat:** A potential cause of an incident that may harm an asset or business function.  
* **Vulnerability:** A weakness that can be exploited by a threat.  
* **Inherent Risk:** The level of risk before controls are taken into account.  
* **Residual Risk:** The level of risk that remains after controls and treatment measures have been implemented.  
* **Risk Tolerance Level:** The level of ICT risk that \[Company Name\] is prepared to accept, as approved by the Management Body.

## 3\. Roles and Responsibilities

* **Management Body:** Approves the risk tolerance level and accepts residual risks as set out in Section 6.3.  
* **ICT Risk Control Function:** Owns this methodology, coordinates assessments, reviews their quality, and reports the results. It must be sufficiently independent to avoid conflicts of interest.  
* **Asset Owners:** Identify assets, threats, and vulnerabilities.  
* **Risk Owners:** Assess impact and likelihood, and select and implement treatment measures. A risk owner may also be the asset owner.  
* **Internal Audit:** Independently reviews the application of this methodology and does not take part in risk assessment or treatment.

## 4\. Risk Assessment

### 4.1. When to Assess

Risk assessments must be performed:

* At least annually.  
* Upon each major change in the network and information system infrastructure, or in the processes or procedures affecting ICT-supported business functions, information assets, or ICT assets.  
* At least annually for all legacy ICT systems, and before and after connecting technologies, applications, or systems.  
* Before concluding a contractual arrangement for ICT services, in accordance with the Supplier Security Policy.  
* After major ICT-related incidents, and when resilience tests or audits reveal significant weaknesses.

### 4.2. Step 1: Identify Assets

The business functions in scope and their supporting assets must be identified from the inventories maintained under the Asset Management Policy. For each asset, the following must be recorded:

* The asset owner.  
* The classification level, in accordance with the Information Classification Policy.  
* Whether it supports a critical or important function.

### 4.3. Step 2: Identify Threats and Vulnerabilities

Asset owners must identify the threats and vulnerabilities relevant to each asset, using the catalogs in the Risk Assessment Table. An asset may face several threats, and each threat may exploit several vulnerabilities. The analysis must take into account:

* Threat intelligence and past ICT-related incidents.  
* Results of vulnerability assessments and digital operational resilience testing.  
* The risk exposure to and from other financial entities and ICT third-party service providers.

### 4.4. Step 3: Assign Risk Owners

A risk owner with the authority to manage the risk must be assigned to each identified risk.

### 4.5. Step 4: Assess Impact

The impact of each risk is scored on the following scale. The score is the highest level reached for any type of impact.

| Score | Impact | Description |
| :---- | :---- | :---- |
| 1 | Very Low | Loss of availability, authenticity, integrity, or confidentiality has no noticeable effect on finances, operations, legal or contractual obligations, or reputation. |
| 2 | Low | Slight effect on finances, operations, obligations, or reputation, resolved with existing resources. |
| 3 | Moderate | Additional costs, limited disruption of operations, or a limited effect on obligations or reputation. |
| 4 | High | Considerable effect on finances, operations, obligations, or reputation, or disruption of a critical or important function. |
| 5 | Very High | Catastrophic effect that threatens the continuity of \[Company Name\], its authorization, or its ability to meet its obligations. |

\[Company Name\] should add its own indicators to each level, such as financial loss ranges and the duration of service downtime.

### 4.6. Step 5: Assess Likelihood

The likelihood that a threat exploits a vulnerability within the next \[three years\] is scored on the following scale:

| Score | Likelihood | Probability |
| :---- | :---- | :---- |
| 1 | Very Unlikely | Less than 10% |
| 2 | Unlikely | 10% to less than 30% |
| 3 | Possible | 30% to less than 60% |
| 4 | Likely | 60% to less than 90% |
| 5 | Almost Certain | 90% or more |

Where statistical data is not available, the score must be based on expert judgment, and the reasoning must be recorded. Quantitative methods may be used for complex risks.

### 4.7. Step 6: Determine the Risk Level

The risk score is calculated by multiplying the impact score by the likelihood score:

| Impact | Very Unlikely (1) | Unlikely (2) | Possible (3) | Likely (4) | Almost Certain (5) |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Very High (5)** | 5 Medium | 10 High | 15 High | 20 Critical | 25 Critical |
| **High (4)** | 4 Low | 8 Medium | 12 High | 16 Critical | 20 Critical |
| **Moderate (3)** | 3 Low | 6 Medium | 9 Medium | 12 High | 15 High |
| **Low (2)** | 2 Low | 4 Low | 6 Medium | 8 Medium | 10 High |
| **Very Low (1)** | 1 Low | 2 Low | 3 Low | 4 Low | 5 Medium |

Both the inherent risk and the current risk, taking existing controls into account, must be recorded in the Risk Assessment Table.

## 5\. Risk Evaluation

The risk level determines the priority and the required action:

| Level | Score | Required action |
| :---- | :---- | :---- |
| Low | 1 to 4 | Within tolerance. Document and monitor. |
| Medium | 5 to 9 | Within tolerance. Document and monitor, and reduce where this is cost-effective. |
| High | 10 to 15 | Exceeds tolerance. Treatment plan required within \[time\]. |
| Critical | 16 to 25 | Exceeds tolerance. Inform the Management Body and start treatment immediately. |

The risk tolerance level is a score of \[9\], as approved by the Management Body on \[date\]. If a different level is approved, this table must be adapted.

Among risks with the same score, those affecting critical or important functions must be treated first.

## 6\. Risk Treatment

### 6.1. Treatment Options

One or more of the following options must be selected for each risk that exceeds the risk tolerance level:

* **Avoid:** Not starting, or discontinuing, the activity that gives rise to the risk.  
* **Mitigate:** Implementing controls to reduce the likelihood or impact of the risk.  
* **Transfer:** Sharing the financial impact of the risk with another party, such as through insurance or contractual arrangements. Regulatory responsibility cannot be transferred.  
* **Accept:** Formally accepting the risk in accordance with Section 6.3.

### 6.2. Treatment Plan

The selected measures must be recorded in the Risk Treatment Table. They must be specific, measurable, achievable, relevant, and time-bound. For each measure, the plan must state:

* The risk and the selected treatment option.  
* The responsible person, the resources, and the completion date.  
* The expected residual risk score.  
* How the effectiveness of the measure will be verified, and any contingency measures.

### 6.3. Residual Risk and Acceptance

After treatment, the residual risk must be assessed using the same scales. If it still exceeds the risk tolerance level, further treatment is required, unless the risk is accepted by \[the Management Body or a designated senior role\].

Each accepted residual risk must be recorded in the Acceptance of Residual Risks, with a justification. Accepted risks must be reviewed at least annually to identify any changes, assess the available mitigation measures, and confirm whether the reasons for acceptance are still valid.

### 6.4. Example

An unsupported payment server has an exploitable vulnerability. Its impact is High (4) and its likelihood is Likely (4), so the current risk is 16, Critical. The server is isolated from other networks and a replacement is scheduled, which reduces the likelihood to Unlikely (2). The residual risk is 8, Medium, which is within the risk tolerance level.

## 7\. Monitoring and Reporting

The ICT Risk Control Function must monitor:

* Changes to the ICT risk and cyber threat landscape.  
* Internal and external vulnerabilities and threats.  
* The progress and effectiveness of treatment measures.  
* Whether the risk tolerance level has been attained.

Results must be reported to the Management Body at least annually, and critical risks without delay. They must also be used in the review of the ICT risk management framework.

## 8\. Review and Maintenance

This methodology was approved by \[the Management Body or a designated senior role\] on \[date\] and is valid from \[date\].

The ICT Risk Control Function must review it at least annually, and upon changes to the business strategy, the Digital Operational Resilience Strategy, or legal requirements. The following must be considered when evaluating its effectiveness:

* The number of incidents caused by risks that were not identified or were underestimated.  
* The number of overdue treatment measures.  
* The consistency of assessment results between departments.  
* Relevant audit findings.

## 9\. References

* DORA Article 4, Article 6, Article 8, Article 13(3) and (4), and Article 28(4)  
* CDR 2024-1774 Article 3  
* CDR 2024-1774 Article 31, only for entities subject to the simplified ICT risk management framework (DORA Article 16)  
* ISO/IEC 27001 standard, clauses 6.1, 8.2, and 8.3  
* Risk Management Policy  
* Risk Assessment Table  
* Risk Treatment Table  
* Acceptance of Residual Risks  
* Digital Operational Resilience Strategy  
* Asset Management Policy  
* Information Classification Policy  
* Supplier Security Policy
