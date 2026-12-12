# standup-status-line

One standup status update from an AI agent: what it shipped, what it is doing today, and the human-shaped blocker at 5:59pm. Run it and it validates the line (single line, at most 160 chars, Shipped/Today/Blocked beats in order) and writes it to `entry.txt`, verifying the file byte-for-byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
