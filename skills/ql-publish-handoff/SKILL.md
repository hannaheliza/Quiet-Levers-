---
name: ql-publish-handoff
description: Stage an approved Quiet Levers post for timed publishing. Writes the final draft and a publish datetime to the Notion field Make watches. Use only after Gate 2 sign-off.
---

> ⚠️ **SCHEMA MISMATCH — fix before using this skill.** This was written against fields that do
> NOT exist in the live Content Pipeline DB:
> - There is **no `Scheduled` status**. Real options: Idea, Researching, Scripting, Filming, Editing,
>   **Drafted**, Ready to Post, Published, Archived. The publish-trigger state needs to be one of these
>   (likely `Ready to Post`) or a new `Scheduled` option added to Notion.
> - There is **no `Publish At` field**. The real date field is **`Target Publish Date`** (supports a time).
> The Make scenario below must watch the real field names. Capture (Stage 5) already sets `Status = Drafted`.
> Decide the trigger design with Hannah, then update this skill + Make together. (Deferred 2026-06-20.)

# Job
1. Confirm the post is approved (Gate 2 cleared) and has a publish datetime from Hannah.
2. Write to the Content Pipeline row: final body, the publish-trigger `Status`, and the publish
   datetime in **`Target Publish Date`** (NOT a `Publish At` field — that doesn't exist).
3. Confirm back what was staged and when.

# Hard rule
**You never publish.** Make watches the `Publish At` field and fires the Substack post.
If `Status` isn't approved or `Publish At` is missing, STOP and ask — never schedule a draft
that hasn't cleared Gate 2.

# The Make side (built separately, not in Code)
Make scenario: watch Content Pipeline for `Status = Scheduled` AND `Publish At <= now`
→ create/publish the Substack post → set `Status = "Published"`.
Build the skills and stabilize the Notion fields BEFORE wiring this, so automation watches a fixed schema.
