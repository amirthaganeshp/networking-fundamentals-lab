# 01 · Mastering Subnetting & IP Addressing

Subnetting divides a large IP network into smaller, isolated, efficient blocks. Every subnetting problem asks the same **four questions** for any IP + CIDR prefix (e.g., `192.168.1.54/28`):

1. **Network Address** (first IP — identifies the subnet; cannot assign to host)
2. **Broadcast Address** (last IP — reaches every host in subnet; cannot assign to host)
3. **Usable IP Range** (`Network + 1` through `Broadcast - 1`)
4. **Usable Host Count** ($2^h - 2$, where $h = 32 - \text{prefix}$)

![Subnetting Simplified: Binary Decomposition vs Magic Number](../docs/assets/subnetting_simplified.png)

---

## Method 1 · Binary Decomposition (Foundational)

Example: **`192.168.1.54/28`**

- Prefix `/28` → `28` network bits + $32 - 28 = 4$ host bits.
- Mask: `255.255.255.240` (`11111111.11111111.11111111.11110000`).
- Target 4th octet `54` in binary: `00110110`.
  - **Network Address** (set 4 host bits to `0000`): `00110000` = **`48`** → **`192.168.1.48`**
  - **Broadcast Address** (set 4 host bits to `1111`): `00111111` = **`63`** → **`192.168.1.63`**
  - **Usable Range:** **`192.168.1.49` – `192.168.1.62`**
  - **Usable Hosts:** $2^4 - 2 = 16 - 2 = \mathbf{14}$

---

## Method 2 · Magic Number Method (Rapid Mental Math)

1. **Find the Interesting Octet:** Convert `/28` to dotted-decimal: `255.255.255.240`. The 4th octet (`240`) is neither `0` nor `255`.
2. **Compute Magic Number:**

$$256 - 240 = 16$$

3. **List Multiples of `16`:** `0, 16, 32, 48, 64, ...`
4. **Locate Target Octet (`54`):** Falls between `48` and `64` → Network = **`192.168.1.48`**.
5. **Broadcast:** Next block minus 1 (`64 - 1 = 63`) → **`192.168.1.63`**.
6. **Usable Range:** **`192.168.1.49` – `192.168.1.62`** (`14` usable hosts).

---

## Quick CIDR Reference Table

| CIDR | Subnet Mask | Interesting Octet | Block Size (Magic #) | Usable Hosts ($2^h - 2$) | Wildcard Mask |
|---|---|---|---|---|---|
| `/24` | `255.255.255.0` | 3rd/4th | `256` | `254` | `0.0.0.255` |
| `/25` | `255.255.255.128` | `128` | `128` | `126` | `0.0.0.127` |
| `/26` | `255.255.255.192` | `192` | `64` | `62` | `0.0.0.63` |
| `/27` | `255.255.255.224` | `224` | `32` | `30` | `0.0.0.31` |
| `/28` | `255.255.255.240` | `240` | `16` | `14` | `0.0.0.15` |
| `/29` | `255.255.255.248` | `248` | `8` | `6` | `0.0.0.7` |
| `/30` | `255.255.255.252` | `252` | `4` | `2` (point-to-point) | `0.0.0.3` |
