# Product Requirements

## Summary

A successor to [Trickle](https://trickle.danmercer.net) that incorporates a richer to-do list, separate from your plan.

- Your data is stored in a directory on disk
- Your to-do list is a markdown file with a nested list of tasks and bullets
- In Planning mode, you can view and edit your full to-do list. You pick items from the list and add them to your plan, to do in a specific order.
- in Doing mode, you see just the next task on your plan (with any subtasks or bullets, and can edit them).
- You can snooze a task by writing down what it's blocked by.

Benefits over Trickle:

- Lets you manage multiple concurrent projects or tasks in a tree of tasks and context.
- Snoozing is about _what_ is blocking it, not a specific duration until you can do it again.
- Agents can interact with your tasks more easily, e.g. to unblock something.

Things to port from Trickle, eventually:

- Extensions? Maybe iframe-based like Trickle, or maybe something else like file-based.
  - Currently active task can drive partitioning e.g. Focus-first Browser Tabs
- Urgent tasks at a specific time
  - Some way to trigger it by editing the file, so an agent can trigger it?

## Screens

Landing screen

- CTA: Select a folder (or if you previously did select a folder, "Open \[folder name]")

File select screen

- Lists the markdown files in your folder
- Search input to find a file
- Button at the top of the list to open today's note
  - If you don't have a note for the day, but you have one for yesterday, a modal offers to copy over your notes from yesterday.
    - A checkbox lets you decide whether to copy completed tasks or not.

Planning screen

- Two panes (or on narrow screens, two tabs, with the tabs on top):
  - Plan, on the left
  - Notes, on the right
- Notes pane shows a WYSIWYG editor for your open markdown file.
  - Supports GFM tasks syntax (`- [ ]`)
    - In the left gutter next to each task is an "«" button to add it to your Plan, or a "×" button to remove it from your Plan if it's already present.
- Plan pane shows a reorderable list of your planned tasks.
  - Each item just shows the line of text for that task (no subtasks or sub-bullets)
- Top right has a "Done" button that exits Planning mode and goes to Doing mode

Doing screen

- Displays the text of the task rendered as markdown, along with any sub-bullets or subtasks in a WYSIWYG editor, with indentation trimmed so the nested bullets start at 0 indent in the editor.
