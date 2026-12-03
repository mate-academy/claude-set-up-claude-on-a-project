## What stay in CLAIDE.md file and why.

I stay three main blocks: Commands, Architecture, Conventions and short description of project.
I delete unimportant information which understand from type of project. Also add file `settings.json` in which I indicated permissions which Claude Code have in project: `allow`, `ask` and `deny`. `Allow` - in this string indicated whic command and action Claude Code can do without my personal permission. `Ask` - Claude Code need to ask me about to run this command and get permission. `Deny` - on this string Claude Code get information about which actions and which files he hasn't got a access.

Run command - `/memory` in terminal, Claude Code give me a information about `CLAUDE.md`. And command - `/permission` show my permissions and commands.
