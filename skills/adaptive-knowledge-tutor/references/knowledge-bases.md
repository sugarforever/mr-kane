# Working with subject knowledge bases

A knowledge base supplies subject content; the tutoring skill supplies the teaching method. Keep learner progress separate from shared source material.

## Read an existing base

Start with its index or overview. Identify the requested section and only the prerequisites needed to teach it. Follow source links when a summary cannot establish a claim. Use local retrieval rules and preserve source attribution. A base may be incomplete: distinguish a missing prerequisite explanation from a prerequisite the student has not learned.

## Add a new base when requested

Reuse the user's existing format. If starting from scratch, a useful lightweight structure is an index linking to topic files. Each topic can provide:

- Learning objectives and prerequisite concepts.
- Plain-language explanations with precise definitions and assumptions.
- Worked examples, diagrams, or code where they clarify the subject.
- Common misconceptions and diagnostic questions aimed at them.
- Practice tasks with hints and solutions separately discoverable, so answers need not be exposed before an attempt.
- Sources and provenance, including which teaching examples are newly generated.

These are useful content types, not mandatory fields or a rigid schema. Choose granularity for reuse: for example, understanding loops and understanding recursion are distinct concepts even inside one programming chapter. Cross-link prerequisite topics rather than duplicating whole lessons.

A knowledge base does not need a new tutoring skill for each subject. Add topic material and dependencies while keeping general assessment and pacing rules in the main skill. Record changes to source facts separately from changes in a student's confidence.

The bundled [IrMO map](knowledge-bases/irmo.md) illustrates a subject-specific route. It is an outline with source links, not a full-text source corpus or the default curriculum for other students.

## Repository packages

When working in this repository, discover separate subject packages through [the knowledge package directory](../../../knowledge/README.md). Read the selected package's manifest and index before retrieving relevant sections. In the app, the host supplies the selected package and the `knowledge_bundles`, `knowledge_read`, and `knowledge_image` tools. Use these instead of filesystem access. Keep teaching behavior in this skill and subject material in the selected package.
