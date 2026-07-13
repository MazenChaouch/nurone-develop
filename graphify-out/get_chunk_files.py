import json
from pathlib import Path

chunk_id = int(Path('graphify-out/.chunk_id.txt').read_text().strip())
chunks = json.loads(Path('graphify-out/.graphify_chunks.json').read_text())
chunk = chunks[chunk_id - 1]

# Write the files list for this chunk
Path('graphify-out/.chunk_files.txt').write_text('\n'.join(chunk['files']))
Path('graphify-out/.chunk_type.txt').write_text(chunk['type'])
print(f"Chunk {chunk_id}: {chunk['type']} - {len(chunk['files'])} files")
