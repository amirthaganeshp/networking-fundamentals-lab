# 04 · Next-Generation Firewalls (NGFW) & Deep Packet Inspection

Firewalls guard boundaries between security zones, progressing far beyond stateless IP/port filtering.

---

## 1. Stateless vs Stateful Inspection & Security Zones

| Capability | **Stateless Filtering (ACL)** | **Stateful Firewall** |
|---|---|---|
| **Session Memory** | None — inspects every packet in isolation | Maintains a **State / Session Table** tracking `(Src IP, Dst IP, Ports, State)` |
| **Return Traffic** | Requires risky broad inbound rules | Automatically permits valid return packets for outbound sessions |

**Security Zones:**
- **Trusted Zone:** Internal corporate LAN.
- **Untrusted / WAN Zone:** External internet.
- Intra-zone traffic is allowed by default; **inter-zone traffic is blocked unless explicitly permitted by policy**.

---

## 2. Next-Generation Firewall (NGFW) Engines

Because modern web traffic is almost entirely encrypted **HTTPS (Port 443)**, NGFWs inspect up to **Layer 7**:

```mermaid
flowchart LR
  C["Client PC"] -->|"TLS Session 1"| FW["NGFW Boundary\n• Decrypt & Inspect\n• IPS / Antivirus\n• Layer 7 App ID & User ID\n• URL Filtering"]
  FW -->|"Re-encrypted TLS Session 2"| S["External HTTPS Server"]
```

- **IPS (Intrusion Prevention System):** Drops exploit signatures mid-stream.
- **Antivirus & Malware Scanning:** Inspects downloaded files before reaching endpoints.
- **URL & Web Filtering:** Blocks categories (Gambling, Malware, Policy-restricted streaming).
- **User ID / Identity Awareness:** Maps dynamic DHCP IPs to Active Directory usernames/groups.
- **Deep Packet Inspection (DPI) / App ID:** Recognizes actual Layer 7 apps hiding on Port `443` (e.g., Discord vs standard HTTPS; allow YouTube playback while blocking uploads).
- **HTTPS SSL/TLS Inspection:** Terminates TLS from the client, inspects decrypted payloads, re-encrypts with enterprise CA certificate, and forwards to the server.
