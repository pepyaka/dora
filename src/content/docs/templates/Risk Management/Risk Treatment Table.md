---
title: Risk Treatment Table
---

## 1\. Introduction

### 1.1. Purpose

This table records how \[Company Name\] treats the ICT risks that exceed its risk tolerance level. It shows which measures were selected, who is responsible for them, and whether they brought the risk within tolerance.

### 1.2. How to Use This Template

1. Copy the header row in Section 3 into a spreadsheet or risk management tool.  
2. Add every risk marked "Treat" in the Risk Assessment Table, keeping the same Risk ID. If a risk needs several measures, use one row for each measure.  
3. Complete the planning columns and obtain the risk owner's approval.  
4. When a measure is complete, verify its effectiveness and assess the residual risk.  
5. If the residual risk still exceeds the risk tolerance level, plan further treatment or record it in the Acceptance of Residual Risks.

## 2\. Columns

### 2.1. Planning

| Column | How to complete it | Example |
| :---- | :---- | :---- |
| Risk ID | From the Risk Assessment Table. | R-001 |
| Risk summary | Asset, threat, and vulnerability in one sentence. | Attackers exploit the unsupported payment server |
| Current risk | Score and level from the Risk Assessment Table. | 16 Critical |
| Risk owner | From the Risk Assessment Table. | Head of Payments |
| Treatment option | Avoid, mitigate, transfer, or accept. | Mitigate |
| Measure ID | Unique number for each measure. | M-001 |
| Measure | Specific and measurable action. | Isolate the server from other networks |
| Responsible person | Person who implements the measure. | Network Security Lead |
| Resources | Budget and staff needed. | 5 working days |
| Due date | Date by which the measure must be complete. | \[date\] |
| Contingency | What to do if the measure is delayed or fails. | Switch to the standby payment service |
| Expected residual risk | Score and level after all measures. | 8 Medium |

### 2.2. Follow-Up

| Column | How to complete it | Example |
| :---- | :---- | :---- |
| Status | Planned, in progress, complete, or overdue. | Complete |
| Completion date | Actual date of completion. | \[date\] |
| Verification | How effectiveness was checked, and the result. | Penetration test: server not reachable |
| Residual impact | 1 to 5, after treatment. | 4 |
| Residual likelihood | 1 to 5, after treatment. | 2 |
| Residual risk | Impact multiplied by likelihood, and level. | 8 Medium |
| Outcome | Within tolerance, further treatment, or accepted. | Within tolerance |
| Acceptance reference | Entry in the Acceptance of Residual Risks, if accepted. | Not applicable |

## 3\. Header Row

```csv
Risk ID,Risk summary,Current risk,Risk owner,Treatment option,Measure ID,Measure,Responsible person,Resources,Due date,Contingency,Expected residual risk,Status,Completion date,Verification,Residual impact,Residual likelihood,Residual risk,Outcome,Acceptance reference
```

## 4\. Rules

* Critical risks must be reported to the Management Body, and their treatment must start immediately.  
* High risks must have an approved treatment plan within \[time\].  
* Transferring a risk does not transfer regulatory responsibility.  
* Measures that change ICT systems must follow the ICT Change Management Procedure.  
* Overdue measures must be reported to the ICT Risk Control Function, with a new due date and a justification.  
* Rows must not be deleted when a risk is closed, so that the history remains available.

## 5\. Approval

| Role | Name | Date |
| :---- | :---- | :---- |
| Risk owners | \[names\] | \[date\] |
| ICT Risk Control Function | \[name\] | \[date\] |
| Management Body, for critical risks | \[name\] | \[date\] |

## 6\. References

* DORA Article 6  
* CDR 2024-1774 Article 3, first paragraph, points (c) and (d), and second paragraph  
* ISO/IEC 27001 standard, clauses 6.1.3 and 8.3  
* Risk Management Policy  
* Risk Management Methodology  
* Risk Assessment Table  
* Acceptance of Residual Risks  
* ICT Change Management Procedure
