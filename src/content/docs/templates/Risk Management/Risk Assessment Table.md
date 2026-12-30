---
title: Risk Assessment Table
---

## 1\. Introduction

### 1.1. Purpose

This table records the ICT risks identified and assessed by \[Company Name\] in accordance with the Risk Management Methodology. It provides the evidence that risks are assessed consistently and is the input for the Risk Treatment Table.

### 1.2. How to Use This Template

1. Copy the header row in Section 3 into a spreadsheet or risk management tool.  
2. Add one row for each combination of asset, threat, and vulnerability.  
3. Complete the columns as described in Section 2, using the catalogs in Section 4.  
4. Transfer each risk that exceeds the risk tolerance level to the Risk Treatment Table.

### 1.3. Assessment Details

| Field | Value |
| :---- | :---- |
| Scope of the assessment | \[business functions, systems, or suppliers\] |
| Reason | \[annual review, major change, legacy system, new contract, incident, or test result\] |
| Date of the assessment | \[date\] |
| Coordinated by | \[name and role\] |
| Risk tolerance level | \[9\], approved by the Management Body on \[date\] |
| Next review | \[date\] |

## 2\. Columns

| Column | How to complete it | Example |
| :---- | :---- | :---- |
| Risk ID | Unique number that does not change. | R-001 |
| Asset | Asset, supplier, or service from the inventory. | Payment server |
| Asset owner | Person or unit responsible for the asset. | Head of IT Operations |
| Business function | Function supported by the asset. | Payment processing |
| Critical or important | Yes or No. | Yes |
| Classification | Level under the Information Classification Policy. | Confidential |
| Threat | From the catalog in Section 4.1. | Exploitation of a vulnerability |
| Vulnerability | From the catalog in Section 4.2. | Unsupported system |
| Risk owner | Person or unit with the authority to manage the risk. | Head of Payments |
| Inherent impact | 1 to 5, without controls. | 4 |
| Inherent likelihood | 1 to 5, without controls. | 5 |
| Inherent risk | Impact multiplied by likelihood, and level. | 20 Critical |
| Existing controls | Controls already in operation. | Firewall and monitoring |
| Current impact | 1 to 5, with existing controls. | 4 |
| Current likelihood | 1 to 5, with existing controls. | 4 |
| Current risk | Impact multiplied by likelihood, and level. | 16 Critical |
| Justification | Reasons and sources for the scores. | Known exploit, confirmed by the latest scan |
| Decision | Monitor, or treat. | Treat |
| Date assessed | Date of the latest assessment. | \[date\] |

## 3\. Header Row

```csv
Risk ID,Asset,Asset owner,Business function,Critical or important,Classification,Threat,Vulnerability,Risk owner,Inherent impact,Inherent likelihood,Inherent risk,Existing controls,Current impact,Current likelihood,Current risk,Justification,Decision,Date assessed
```

## 4\. Catalogs

The catalogs are a starting point. They must be adapted to \[Company Name\] and updated using threat intelligence, incidents, and test results.

### 4.1. Threats

| Category | Threats |
| :---- | :---- |
| Cyber-attacks | Malware and ransomware; phishing and social engineering; exploitation of a vulnerability; denial of service; use of stolen credentials; supply chain attack. |
| Insiders and human error | Misuse of access rights; data theft; configuration error; accidental deletion or disclosure. |
| Technical failure | Hardware failure; software error; failed change; insufficient capacity; loss of network connection; data corruption. |
| Third parties | Service outage; insolvency; deterioration of service quality; security incident at a provider or subcontractor; unexpected termination of a contract. |
| Physical and environmental | Fire; flood; power failure; failure of cooling; theft; unauthorized physical access. |

### 4.2. Vulnerabilities

| Category | Vulnerabilities |
| :---- | :---- |
| Systems | Missing patches; unsupported system; insecure configuration; single point of failure; insufficient capacity. |
| Access | Weak authentication; excessive access rights; access rights not revoked; shared accounts. |
| Data | Missing encryption; missing, untested, or unprotected backups; unclassified information. |
| Detection | Insufficient logging; alerts not monitored; missing alert thresholds. |
| Organization | Insufficient training; unclear responsibilities; untested continuity plans; uncontrolled changes. |
| Third parties | Missing contractual provisions; no exit plan; dependence on one provider; insufficient oversight of subcontractors. |

## 5\. Approval

| Role | Name | Date |
| :---- | :---- | :---- |
| ICT Risk Control Function | \[name\] | \[date\] |
| Risk owners | \[names\] | \[date\] |

## 6\. References

* DORA Article 8  
* CDR 2024-1774 Article 3, first paragraph, point (b)  
* ISO/IEC 27001 standard, clauses 6.1.2 and 8.2  
* Risk Management Policy  
* Risk Management Methodology  
* Risk Treatment Table  
* Information Classification Policy  
* Asset Management Policy
