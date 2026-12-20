"""Pure-Python networking calculators: Subnetting, OSPF Cost, and Standard ACL evaluation."""

from __future__ import annotations

import ipaddress
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class SubnetDetails:
    cidr: str
    subnet_mask: str
    wildcard_mask: str
    network_address: str
    broadcast_address: str
    first_usable: str
    last_usable: str
    usable_hosts: int
    host_bits: int
    magic_number: int


def calculate_subnet(ip_with_prefix: str) -> SubnetDetails:
    """Compute Binary & Magic Number subnetting details for an IPv4 CIDR string."""
    iface = ipaddress.IPv4Interface(ip_with_prefix)
    net = iface.network
    mask_octets = [int(o) for o in str(net.netmask).split(".")]
    wildcard_octets = [255 - o for o in mask_octets]
    interesting = next((o for o in mask_octets if o not in (0, 255)), 0)
    magic = 256 - interesting if interesting else 256
    host_bits = 32 - net.prefixlen
    total_ips = 2**host_bits
    usable = max(0, total_ips - 2)

    hosts = list(net.hosts())
    first_u = str(hosts[0]) if hosts else str(net.network_address)
    last_u = str(hosts[-1]) if hosts else str(net.broadcast_address)

    return SubnetDetails(
        cidr=str(iface),
        subnet_mask=str(net.netmask),
        wildcard_mask=".".join(str(o) for o in wildcard_octets),
        network_address=str(net.network_address),
        broadcast_address=str(net.broadcast_address),
        first_usable=first_u,
        last_usable=last_u,
        usable_hosts=usable,
        host_bits=host_bits,
        magic_number=magic,
    )


def calculate_ospf_cost(ref_bw_mbps: int, interface_bw_mbps: int) -> int:
    """Calculate integer OSPF cost (minimum 1): max(1, ref_bw // interface_bw)."""
    if ref_bw_mbps <= 0 or interface_bw_mbps <= 0:
        raise ValueError("Bandwidths must be positive integers (Mbps).")
    return max(1, ref_bw_mbps // interface_bw_mbps)


def evaluate_standard_acl(src_ip: str, rules: list[tuple[int, str, str]]) -> tuple[str, str]:
    """Evaluate a Standard Named ACL (source IP only) with top-down first-match + implicit deny.

    Each rule is ``(seq, action, network_or_any)`` where action is ``'permit'`` or ``'deny'``.
    """
    ip = ipaddress.IPv4Address(src_ip)
    for seq, action, target in sorted(rules, key=lambda r: r[0]):
        if target == "any" or ip in ipaddress.IPv4Network(target, strict=False):
            return action, f"Matched sequence {seq}: {action} {target}"
    return "deny", "Implicit deny any (end of ACL)"


if __name__ == "__main__":
    s = calculate_subnet("192.168.1.54/28")
    print(s)
    print("OSPF Default Ref(100) on 1G:", calculate_ospf_cost(100, 1000))
    print("OSPF Tuned Ref(10000) on 1G:", calculate_ospf_cost(10000, 1000))
    acl = [
        (5, "permit", "192.168.10.2/32"),
        (10, "deny", "192.168.10.0/24"),
        (20, "permit", "any"),
    ]
    print("ACL 192.168.10.2:", evaluate_standard_acl("192.168.10.2", acl))
    print("ACL 192.168.10.55:", evaluate_standard_acl("192.168.10.55", acl))
