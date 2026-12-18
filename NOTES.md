- What did you put in your `CLAUDE.md`, and what did you deliberately leave out, and why?

  In Claude.md I added a short description of the project, which shows the main goal of the project and for what it was created. And in Commands section I described neccessary commands for starting, testing and linting the project. In conventions I definited technologies that are used in the project. In Architecture section I described all file structure of the project.

- Which permission rules did you add, and what could go wrong without your deny rule?

I added such permissions rules:
- one **allow** rule for the test command.
- one **deny** rule for reading `.env`and a force-push.
- optionally, one **ask** rule for `git push` command.

Without deny rules my secret information could be visible for everyone and my unchecked or even wrong code could be merged to production code.