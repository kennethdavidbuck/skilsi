# skilsi project tracker

People use skilsi to organize software work for one project.

## Language

**Project**:
The software work that one **Board** and its **Table view** organize.
_Avoid_: Workspace, team

**Task**:
A unit of work with a title, description, **Status**, **Priority**, **Labels**, optional due date, and **Subtasks**.
_Avoid_: Ticket, issue, story

**Card**:
The board representation of a **Task**.
_Avoid_: A separate task, duplicate task

**Board**:
A view of **Tasks** in columns that correspond to their **Status**.
_Avoid_: Project, workflow engine

**Table view**:
A tabular view of the same **Tasks** that the **Board** shows.
_Avoid_: Spreadsheet, second board

**Status**:
The position of a **Task** in Backlog, Ready, In progress, Review, or Done.
_Avoid_: Agent state, approval gate

**Priority**:
The relative importance of a **Task**: High, Medium, or Low.
_Avoid_: Status, severity

**Label**:
A short name that groups **Tasks** by topic.
_Avoid_: Status, priority

**Subtask**:
A checklist item that belongs to one **Task** and can be complete or incomplete.
_Avoid_: Child task, nested task

**Draft**:
Unconfirmed changes to a new or existing **Task**.
_Avoid_: Saved task, live task

**Move**:
A change to the **Status** or board order of one **Task**.
_Avoid_: Copy, assignment

**Session**:
The period between a page load and the next reload or close.
_Avoid_: Account session, browser lifetime
