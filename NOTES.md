\#CLAUDE.md file editing.



I excluded this line from Conventions:



\- Error responses are JSON shaped `{ error: "<message>" }` with the matching status (400 for invalid input, 404 for not found); creates return 201.



I think this definition is generic and all know rule of how pages work on web and doesn't clarify anything specific for current project.



I added these two lines in Conventions:



\- Before finishing a change, run 'npm run lint' then 'npm test', the same order as CI.

\- IDs are numbers. Routes convert req.params.id with Number() because the store compares with ===. Add a short note so new routes keep doing the same.



These steps are repetitive and Claude should know them to perform without prompting them each time.



\#settings.json rules.



* I allowed some bash and powershell commands which are related to node running or status checking and testing, such as:
"Bash(node --test:\*)"
"PowerShell(git status)"

It is crucial to not enable .env access especially editing, which might accidentally erase some important parts for project. Also "git push --force" flag overwrites the remote branch with project's local history, bypassing the fast-forward safety check that normally prevents losing commits, so I added that as deny rule.

Checking /memory showed CLAUDE.md file loaded. 
Checking /permissions showed all rules added in settings.json file.

