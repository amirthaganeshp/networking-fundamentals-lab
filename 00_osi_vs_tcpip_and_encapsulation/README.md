# 00 · OSI (7 Layers) vs TCP/IP (4 Layers) & Data Encapsulation

When you type `youtube.com` and press Enter, your HTTP request travels downward through **encapsulation** (adding headers at each layer) until it becomes electrical pulses, light flashes, or radio waves on the wire — then travels back upward (**decapsulation**) at the destination server.

![End-to-End 4-Layer Networking Journey](../docs/assets/four_layer_journey.png)

---

## Reference Decks (Google Drive)
- [Computer Networking Architecture (PDF)](https://drive.google.com/file/d/1lkKX86el9QtpneM4CSxQQUWv0sNTEeWA/view?usp=drivesdk)
- [Network Data Encapsulation (PDF)](https://drive.google.com/file/d/1bYDcUkvGnycQ6deuQQLwqLHyf42izg0V/view?usp=drivesdk)

---

## 1. The 4 Core Practical Layers of Data Flow

| Layer | PDU (Unit) | Addressing / Key ID | Hardware & Media | Core Responsibilities |
|---|---|---|---|---|
| **Layer 1 · Physical** | **Bits** (`0` / `1`) | Signals | Copper Ethernet (max **100m** attenuation cap), Fiber-Optic light (undersea backbones), Wi-Fi radio waves | Converts binary bits into electricity, light, or RF waves |
| **Layer 2 · Data Link** | **Frames** | **48-bit MAC** (`AA:BB:CC:DD:EE:FF`) | Managed Switches, NICs | Local delivery inside a LAN via **MAC Address Table** (Unicast, Unknown Unicast Flood, Broadcast `FF:FF:FF:FF:FF:FF`), **VLANs**, **802.1Q Trunks**, **STP** (blocks loops), **LACP** (aggregates links) |
| **Layer 3 · Network** | **Packets** | **IPv4 / IPv6** + Subnet Mask | Routers, L3 Switches | Global end-to-end routing, **ARP** (maps IP → MAC on LAN), **Default Gateway** (remote traffic), **NAT / PAT** (maps private `192.168.x.x` ↔ public IP + source port) |
| **Layer 4 · Transport** | **Segments** (TCP) / **Datagrams** (UDP) | **Port Numbers** (`80` HTTP, `443` HTTPS, `53` DNS, `22` SSH) | Host OS Stack, Firewalls | Application delivery: **TCP** (3-way handshake `SYN → SYN-ACK → ACK`, reliable retransmit) vs **UDP** (connectionless, fast for VoIP/streaming) |

---

## 2. OSI 7-Layer Model vs TCP/IP 4-Layer Model

![OSI vs TCP/IP Model Comparison](../docs/assets/osi_vs_tcpip_table.jpg)

| OSI Layer (Conceptual / Teaching) | TCP/IP Layer (Real Internet) | Key Protocols & Formats |
|---|---|---|
| 7. Application | **4. Application** | HTTP/HTTPS, DNS, SSH, FTP, SMTP, DHCP |
| 6. Presentation | *(merged into Application)* | TLS/SSL Encryption, JSON, JPEG, Compression |
| 5. Session | *(merged into Application)* | Session establishment, SIP, RPC |
| 4. Transport | **3. Transport** | TCP, UDP, SCTP |
| 3. Network | **2. Internet** | IPv4, IPv6, ARP, ICMP, OSPF, IPsec |
| 2. Data Link | **1. Network Access** | Ethernet (`802.3`), Wi-Fi (`802.11`), VLAN, MAC |
| 1. Physical | *(merged into Network Access)* | RJ45 Copper, Fiber-Optic, DSL, RF |

---

## 3. Switch MAC Forwarding Flow (Layer 2)

```mermaid
flowchart TD
  A["Frame arrives on Switch Port X"] --> B["Learn: Record Source MAC -> Port X"]
  B --> C{"Inspect Destination MAC"}
  C -->|"FF:FF:FF:FF:FF:FF"| D["Broadcast: Send out ALL ports except X"]
  C -->|"Known in MAC Table"| E["Unicast: Forward ONLY to destination port"]
  C -->|"Unknown"| F["Flood: Send out ALL ports except X"]
```
