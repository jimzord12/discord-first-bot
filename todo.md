- [ ] When we complete the mini course, we need to figure out modern ways to refactor the codebase to make it more maintainable and efficient. We will need to explore design patterns, modularization, maybe simple DI (Dependency Injection), and other best practices to improve the overall architecture of the project. We can go a bit overboard with this (but only a little) as I want to also learn how to write clean, maintainable code that is easy to understand and extend. This will be a great opportunity to apply what we learn in the mini course to a real-world project and see how it can improve our development process.

- [ ] Aion 2 Progress Assistant, use Dify free tier

- [ ] Session 05: test the failure paths in Discord (add temporary triggers, remove them afterwards)
  - [ ] Fail before defer: in `askFakeAi` (`commands/ask.ts`), throw at the top if `question === "fail-fast"`. Run `/ask-broski question:fail-fast` → expect an ephemeral "Something went wrong…" reply.
  - [ ] Fail after defer: throw after the `Bun.sleep(1_500)` if `question === "fail-slow"`. Run `/ask-broski question:fail-slow` → expect "thinking…" to be replaced by the (public) error message.
  - [ ] Unknown command: rename `ask-broski` in `commands/ask.ts` without re-running `register-commands.ts`, then run the old `/ask-broski` → expect an ephemeral "I could not find the command." and the missing name in the log.
  - [ ] Safety-net `catch`: add a temporary `await Bun.sleep(3_500);` at the top of the `try` in `index.ts`, run `/ping` → expect "The application did not respond" in Discord, and the bot keeps running.
  - [ ] For every case, check the console and `errors.jsonl` for an entry with the right `code`, `errorMessage` and `commandName` (case 4 should log twice).
  - [ ] Clean up: remove the `fail-*` checks and the `Bun.sleep(3_500)`, and rename the command back.
  - [ ] Tell Claude it works so the Session 05 progress note in `course/README.md` gets updated.

