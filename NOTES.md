\#CLAUDE.md file editing.



I excluded this line from Conventions:



\- Error responses are JSON shaped `{ error: "<message>" }` with the matching status (400 for invalid input, 404 for not found); creates return 201.



I think this definition is generic and all know rule of how pages work on web and doesn't clarify anything specific for current project.



I added these two lines in Conventions:



\- Before finishing a change, run 'npm run lint' then 'npm test', the same order as CI.

\- IDs are numbers. Routes convert req.params.id with Number() because the store compares with ===. Add a short note so new routes keep doing the same.



These steps are repetitive and Claude should know them to perform without prompting them each time.



\#settings.json rules.



* I allowed this commands:

&#x20;     "Bash(npm test)",

&#x20;     "Bash(npm test:\*)",

&#x20;     "Bash(npm run lint)",

&#x20;     "Bash(npm run dev)",

&#x20;     "Bash(node --test:\*)",

&#x20;     "Bash(git status)",

&#x20;     "Bash(git diff:\*)",

&#x20;     "Bash(git log:\*)",

&#x20;     "PowerShell(npm test)",

&#x20;     "PowerShell(npm test:\*)",

&#x20;     "PowerShell(npm run lint)",

&#x20;     "PowerShell(npm run dev)",

&#x20;     "PowerShell(node --test:\*)",

&#x20;     "PowerShell(git status)",

&#x20;     "PowerShell(git diff:\*)",

&#x20;     "PowerShell(git log:\*)"



* These commands need asking:

&#x20;     "Bash(npm install:\*)",

&#x20;     "Bash(git commit:\*)",

&#x20;     "Bash(git push:\*)",

&#x20;     "PowerShell(npm install:\*)",

&#x20;     "PowerShell(git commit:\*)",

&#x20;     "PowerShell(git push:\*)"



* These are denied:

&#x20;     "Read(./.env)",

&#x20;     "Edit(./.env)",

&#x20;     "Bash(npm audit fix --force:\*)",

&#x20;     "Bash(git push --force:\*)",

&#x20;     "PowerShell(npm audit fix --force:\*)",

&#x20;     "PowerShell(git push --force:\*)"

&#x20;   ]

&#x20; }





It is crucial to not enable .env access especially editing, which might accidentally erase some important parts for project. Also git push --flag overwrites the remote branch with project's local history, bypassing the fast-forward safety check that normally prevents losing commits, so I included this too.

