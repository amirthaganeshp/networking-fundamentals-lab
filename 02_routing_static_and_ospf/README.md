# 02 · Routing Fundamentals: Static Routes vs OSPF Dynamic Routing

Routers connect separate Layer 3 networks by looking up the **most specific matching prefix** inside their routing table (`Connected (C)` and `Local (L)` entries appear automatically when interfaces come up).

---

## 1. Static Routing & Default Route (`0.0.0.0/0`)

Manual routes work well on small, predictable topologies:

```cisco
! Static route to remote LAN 192.168.20.0/24 via next-hop router
Router(config)# ip route 192.168.20.0 255.255.255.0 46.198.33.2

! Default Route (Gateway of Last Resort for unknown destinations like the internet)
Router(config)# ip route 0.0.0.0 0.0.0.0 46.198.33.2
```

- **Pros:** Zero routing-protocol CPU/bandwidth overhead; predictable pathing.
- **Cons:** Manual updates whenever links break or topologies grow.

---

## 2. OSPF Dynamic Routing (Open Shortest Path First)

OSPF is an open-standard **link-state Interior Gateway Protocol (IGP)** organized into areas (`Area 0` backbone).

```mermaid
flowchart LR
  S1["1. Neighbor Discovery\nOSPF Hello packets"] --> S2["2. Database Exchange\nLSAs build shared LSDB"]
  S2 --> S3["3. Best Path Calculation\nDijkstra SPF algorithm"]
```

### OSPF Cost & Reference Bandwidth

$$\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$$

> **Modern Network Gotcha:** Cisco defaults `reference-bandwidth` to `100 Mbps`, causing both FastEthernet (`100 Mbps`) and GigabitEthernet (`1000 Mbps`) to evaluate to `Cost = 1`! Raise it uniformly across **all** OSPF routers:

```cisco
Router(config)# router ospf 1
Router(config-router)# auto-cost reference-bandwidth 10000
Router(config-router)# network 10.0.10.1 0.0.0.0 area 0
Router(config-router)# passive-interface g0/2
Router(config-router)# default-information originate
```

Or enable OSPF directly on an interface:
```cisco
Router(config-if)# ip ospf 1 area 0
```
