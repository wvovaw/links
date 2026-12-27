# Design docs

One design doc per change proposal: `YYYY-MM-DD-<topic>.md`. It is the intermediate artifact between
the request and implementation. A design doc records the change and why it is made, while a spec
in [`../specs/`](../specs/) records the product truth that remains afterwards.

A design doc records:

- **Problem / why** — the problem from the user's perspective and the solution being proposed.
- **Goals / non-goals / anti-goals** — what must change, what must not, and the failure modes the
  design must avoid.
- **Constraints** — project-wide requirements and exact values that bound the solution.
- **Approaches considered** — options with their trade-offs, and the chosen approach.
- **Decisions already made** — settled choices the builder must not reopen.
- **Seams and contracts** — module/API/type boundaries and the highest test seams.
- **Testing decisions** — what makes a good test, which modules are tested, prior art.
- **Spec changes** — the explicit delta to living specs: for each affected spec, which section is
  added, changed or removed (old rule → new rule). Nothing outside this list changes the product
  truth.
- **Out of scope** and **open questions for the builder**.

A design doc belongs to one iteration. The user approves it before the implementation plan
([`../plans/`](../plans/)) is written. After the change ships, merge its durable product rules and
contracts into the affected spec under `docs/specs/` in the same PR; then delete the design doc
(git history keeps it) or archive it if it is kept for history. A design doc is not current truth.
