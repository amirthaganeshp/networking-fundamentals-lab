# Fundamentals of Computer Networking (Visual Lab)

From **electrical signals & fiber light (Layer 1)** to **MAC switching & VLANs (Layer 2)**, **IP subnetting & OSPF routing (Layer 3)**, **TCP/UDP ports (Layer 4)**, **ACLs & SSH v2 hardening**, and **Next-Generation Firewalls (NGFW / DPI / HTTPS inspection)**.

---

## Start Here: Interactive Visual Lab Website
> **[Launch Networking Fundamentals Visual Lab → https://amirthaganeshp.github.io/networking-fundamentals-lab/](https://amirthaganeshp.github.io/networking-fundamentals-lab/)**  
> Explore all **5 visual infographics** (`OSI 7-Layer`, `OSI vs TCP/IP`, `End-to-End 4-Layer Journey`, `Subnetting Simplified`), use the **Live Binary & Magic Number Subnet Calculator**, test **OSPF Cost & Standard ACL First-Match + Implicit Deny**, and walk through **NGFW HTTPS Inspection**.

---

## Curriculum Modules & Reference Decks

| Folder | Topic & Visual Guide |
|---|---|
| `00_osi_vs_tcpip_and_encapsulation/` | [README.md](00_osi_vs_tcpip_and_encapsulation/README.md) — 4-layer data flow, OSI vs TCP/IP, MAC table, VLANs, STP, LACP, ARP, NAT/PAT & TCP vs UDP |
| `01_subnetting_and_ip_addressing/` | [README.md](01_subnetting_and_ip_addressing/README.md) — Binary Decomposition & Magic Number fast subnetting + CIDR table |
| `02_routing_static_and_ospf/` | [README.md](02_routing_static_and_ospf/README.md) — Static/Default routes, OSPF Hello/LSDB/Dijkstra, Cost formula & Cisco configs |
| `03_acls_and_ssh_hardening/` | [README.md](03_acls_and_ssh_hardening/README.md) — Standard ACL wildcard masks, Implicit Deny (`BLOCK_PAOLO`), Telnet vs 6-step SSH v2 |
| `04_ngfw_and_dpi/` | [README.md](04_ngfw_and_dpi/README.md) — Stateful session tables, Security Zones, IPS, User ID, App ID (DPI) & HTTPS TLS inspection |
| `networking_tools.py` | Pure-Python CLI & module: Subnet calculator, OSPF Cost calculator, Standard ACL evaluator |

### Attached Presentation PDFs (Google Drive)
- [Computer_Networking_Architecture.pdf](https://drive.google.com/file/d/1lkKX86el9QtpneM4CSxQQUWv0sNTEeWA/view?usp=drivesdk)
- [Network_Data_Encapsulation.pdf](https://drive.google.com/file/d/1bYDcUkvGnycQ6deuQQLwqLHyf42izg0V/view?usp=drivesdk)

## Quickstart

```bash
uv sync
uv run python networking_tools.py
uv run ruff check .
uv run pytest -v
```
