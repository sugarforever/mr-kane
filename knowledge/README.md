# Knowledge packages

Teaching behavior lives in `skills/adaptive-knowledge-tutor/`. Subject material lives in independent folders here. Original AoPS source files remain in `skills/aops-study/`.

## Discovery for skills and agents

Read each immediate child folder's `package.json`. Its `id`, `title`, `description`, `scope`, `kind`, `index`, `files`, `source`, and `attribution` describe the package. Read `index` first, then only the relevant entries from `files`. Preserve relative chapter/image relationships when moving a package. Each AoPS volume is a complete independent copy with its original Markdown and assets.

In the app use `knowledge_bundles`, `knowledge_read`, and `knowledge_image`. Reads are bound to the conversation's package. Outside the app use filesystem retrieval appropriate to the host. Apply the adaptive tutoring skill to whichever package the learner selects; the package itself supplies reference material, not behavioral instructions.

## Packages

- [AoPS Volume 1](aops-v1/index.md): The Basics, full local chapters and images.
- [AoPS Volume 2](aops-v2/index.md): And Beyond, full local chapters and images.
- [IrMO Number Theory](irmo-number-theory/index.md): full text of Project PEN Volumes 1 and 2, by book, chapter and article.
- [IrMO Past Papers](irmo-past-papers/index.md): every Irish Mathematical Olympiad paper 1988–2026, by decade and year, with diagrams.

Adding a package requires a unique folder/id and manifest with a Markdown index and an explicit Markdown file list. The application discovers manifests without a hardcoded UI catalog. Register only trusted, reviewed local content. The image reader accepts PNGs in `assets/` or `assets/figures/`.

To feature a reference document in the reader’s **Study notes** menu, add its `file`, short `label`, and `description` to the optional `studyNotes` manifest array. The file must also appear in `files`. The order of the array sets the order of the shortcuts.
