import json
from pathlib import Path

# Read all chunk files and merge
chunks_dir = Path('graphify-out')
all_nodes = []
all_edges = []
all_hyperedges = []
total_in = 0
total_out = 0

for i in range(1, 9):
    chunk_file = chunks_dir / f'.graphify_chunk_{i:02d}.json'
    if chunk_file.exists():
        data = json.loads(chunk_file.read_text())
        all_nodes.extend(data.get('nodes', []))
        all_edges.extend(data.get('edges', []))
        all_hyperedges.extend(data.get('hyperedges', []))
        total_in += data.get('input_tokens', 0)
        total_out += data.get('output_tokens', 0)

# Deduplicate nodes by id
seen = set()
deduped_nodes = []
for n in all_nodes:
    if n['id'] not in seen:
        seen.add(n['id'])
        deduped_nodes.append(n)

# Write semantic extraction result
semantic = {
    'nodes': deduped_nodes,
    'edges': all_edges,
    'hyperedges': all_hyperedges,
    'input_tokens': total_in,
    'output_tokens': total_out,
}
Path('graphify-out/.graphify_semantic.json').write_text(json.dumps(semantic, indent=2))
print(f'Semantic extraction: {len(deduped_nodes)} nodes, {len(all_edges)} edges, {len(all_hyperedges)} hyperedges')
print(f'Tokens: {total_in:,} in / {total_out:,} out')
