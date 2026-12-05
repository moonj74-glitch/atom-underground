# Atom Underground: notes for every AI working here

**Read `CLAUDE.md` first.** It is the source of truth for this game: what it is, how it is built and tested, and the
decisions that must hold. This file only says who works here and how to hand work over.

## Who works on this repo
- **Claude Code** builds the game (the usual builder in Jason's Game Creation Guide, VG WORKFLOWv2).
- **ChatGPT, conversation "Atom Underground - Work"** (Jason's ChatGPT "Video Games" project) is this game's partner
  conversation: design, review and planning, and any build or repair Jason assigns there. GPT/Codex also ran the
  October security review on `main` (PRs #1–#4).
- **Vibe** gets defined independent reviews or bounded patches. **Perplexity** answers factual questions.
- **Jason** decides creative direction, scope, merges, deploys and publishing. **Penny** (dev/playtest notes only:
  in the game the hero is always "the Captain") is the player whose playtest gates release.

## The shared log
`GPT-CLAUDE-LOG.md` is where Claude and GPT tell each other what changed. Add an entry, newest at the bottom, when you
build, review or plan something here: date, who, branch and commit, what changed, what was tested and how, and what
you need from the other side. Don't rewrite someone else's entry; answer it with a new one.

## Rules for any AI
- Check for changes other AIs made (newest branch, `git log --all`, this log) before editing, and never overwrite
  work you didn't make: bring it in by hand and say so.
- One repo per game. Work on a branch; don't merge to `main`, deploy to Netlify or publish anything unless Jason says
  so in his own words. The live site is https://atomunderground.netlify.app; never rename it (saves are tied to it).
- Keep the decisions in `CLAUDE.md` (villains defeated not redeemed, "the Captain", PIN "lose it, restart", cosmetic
  shinies, science corrections, no paid services, Penny's name only in dev notes).
- Report test results exactly: which build, which command, browser emulation or Node only. A Node or emulation pass
  is not a phone playtest.
