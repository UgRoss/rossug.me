# No UI framework

**Status: accepted (2026-12-24)**

The previous version of this site shipped React for the notes search. The
design has five interactive parts: theme toggle, sliding highlight, notes
search, gallery and copy button. The design system implements all five in
about 120 lines of framework-free script.

They are written as typed modules in `src/scripts/`, loaded by the component
that needs them. Adding React, or any `client:*` directive, needs a reason that
these modules cannot meet.
