# 03 · Access Control Lists (ACLs) & SSH v2 Hardening

---

## 1. Standard Access Control Lists (ACLs)

Standard ACLs evaluate **only the Source IP address** — therefore place them **as close to the destination as possible** so you do not accidentally block legitimate routes elsewhere.

- **Wildcard Mask:** Inverse of subnet mask (`255.255.255.0` → `0.0.0.255`, where `0` = must match, `255` = ignore).
- **Single Host:** `0.0.0.0` or keyword `host 192.168.10.2`.
- **Top-Down Evaluation:** Rules run by sequence number (`5, 10, 20...`). **First match wins.**
- **Implicit Deny:** Every ACL ends with an invisible `deny any` — add `permit any` if remaining traffic should pass!

```cisco
Router(config)# ip access-list standard BLOCK_PAOLO
Router(config-std-nacl)# 5 permit host 192.168.10.2
Router(config-std-nacl)# 10 deny 192.168.10.0 0.0.0.255
Router(config-std-nacl)# 20 permit any

Router(config)# interface g0/0/1
Router(config-if)# ip access-group BLOCK_PAOLO out
```

---

## 2. Secure Remote Management: Telnet (Port 23) vs SSH v2 (Port 22)

| Feature | **Telnet (Port 23)** | **SSH v2 (Port 22)** |
|---|---|---|
| **Encryption** | **None (cleartext)** — passwords sniffable! | **Encrypted RSA tunnel** |
| **Recommendation** | Disable completely | **Mandatory enterprise standard** |

### 6-Step Cisco SSH v2 Configuration

```cisco
Switch(config)# hostname SW2
SW2(config)# ip domain-name lab.com
SW2(config)# crypto key generate rsa
! Choose >= 1024 bits (2048 recommended in production)
SW2(config)# ip ssh version 2
SW2(config)# username admin secret SecurePass123!
SW2(config)# enable secret EpicEnablePass!
SW2(config)# line vty 0 15
SW2(config-line)# login local
SW2(config-line)# transport input ssh
```
