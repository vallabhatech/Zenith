import asyncio

from data.validate import validate_all
from routers.graph import get_initial_graph


def test_seed_data_is_valid_and_referentially_consistent():
    assert validate_all() == []


def test_initial_graph_uses_seed_connection_contract():
    graph = asyncio.run(get_initial_graph())

    assert graph.nodes
    assert graph.edges
    node_ids = {node.id for node in graph.nodes}
    assert all(edge.source in node_ids and edge.target in node_ids for edge in graph.edges)
