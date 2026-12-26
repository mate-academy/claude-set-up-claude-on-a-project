# Where Walter @

## Commands

Run PowerShell from the project root. List Boardwalk proofs with `Get-ChildItem -Name 'Boardwalk-Adventure-Pages-*.pdf'`. Check a Node script with `node --check .\script.cjs`, substituting its filename.

Before building, consult `Boardwalk-Proofs.md` for script conflicts and print steps. Check the artwork inputs and output paths. Multiple scripts can overwrite the same PDF.

## Conventions

- Preserve approved proofs. Use two-digit page ranges and version revisions with `-v2`, `-v3`, etc. Andrew approves each new baseline.
- Match approved full-color character references. Use Juwan and Johnathan for the friends. Keep narration encouraging.
- Give each puzzle one defensible solution that advances the story. Hide Walter in a natural activity and increase the difficulty across books.
- Review finished proofs at reading size for page order, cropping, continuity and every puzzle solution. Match the private answer key to the exact proof version and exclude it from reader exports.

## Architecture

- Start with `Where-Walter-Project-Handoff.md` for characters and credits, `Walter-Series-Continuity.md` for reading order and `Walter-Future-Puzzle-Guidelines.md` for clue design.
- Airport Adventure is Book 1. Use `Walter-Airport-Continuity.md` for continuity, `press/` for print and `kindlework/` for Kindle.
- Boardwalk Adventure is Book 2. Use approved proofs for page content and `Boardwalk-Book-2-Handoff.md` for planning context. Node batch scripts assemble proofs from `.b64` artwork.
- `Current pages/` holds Ferris Wheel Park material.

## Animation and marketing notes

- As work on any book turns up an idea for a future animation or for marketing, log it in the Google Doc [Future Animation Designs and Marketing](https://docs.google.com/document/d/1PBmOIV485eq_dTEP84dg2E1bbIpgsr-hSyc6yl4MyZ8/edit). Do this as part of the work, without being asked.
- Read the doc before adding to it. Extend an existing entry instead of repeating it, and add a line to its Log table.
- Give each entry the book and page or scene, the idea, and whether it came from Andrew or is a new suggestion. Do not record a suggestion as approved.
- Keep puzzle answers, Walter's hiding spots and other private key details out of the doc.
- If the doc can't be reached, list the new entries in your reply and say they still need to be logged.
