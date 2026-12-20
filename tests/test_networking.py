from __future__ import annotations

from networking_tools import calculate_ospf_cost, calculate_subnet, evaluate_standard_acl


def test_subnet_192_168_1_54_slash_28():
    s = calculate_subnet("192.168.1.54/28")
    assert s.subnet_mask == "255.255.255.240"
    assert s.wildcard_mask == "0.0.0.15"
    assert s.magic_number == 16
    assert s.network_address == "192.168.1.48"
    assert s.broadcast_address == "192.168.1.63"
    assert s.first_usable == "192.168.1.49"
    assert s.last_usable == "192.168.1.62"
    assert s.usable_hosts == 14
    assert s.host_bits == 4


def test_ospf_cost_reference_bandwidth():
    assert calculate_ospf_cost(100, 100) == 1
    assert calculate_ospf_cost(100, 1000) == 1
    assert calculate_ospf_cost(10000, 1000) == 10
    assert calculate_ospf_cost(10000, 100) == 100


def test_standard_acl_first_match_and_implicit_deny():
    block_paolo = [
        (5, "permit", "192.168.10.2/32"),
        (10, "deny", "192.168.10.0/24"),
        (20, "permit", "any"),
    ]
    assert evaluate_standard_acl("192.168.10.2", block_paolo)[0] == "permit"
    assert evaluate_standard_acl("192.168.10.50", block_paolo)[0] == "deny"
    assert evaluate_standard_acl("10.0.0.5", block_paolo)[0] == "permit"

    # Without explicit permit any, unmatched traffic hits implicit deny
    assert evaluate_standard_acl("10.0.0.5", [(10, "deny", "192.168.10.0/24")])[0] == "deny"
