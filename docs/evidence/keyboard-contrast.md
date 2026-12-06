# Keyboard, visual and contrast record

Reference: Chromium 158.0.8127.0, Linux gVisor, browser viewport tests at 360/768/1440 CSS px. This is implementer verification; the foreman owns correction disposition.

## Keyboard observations

The keyboard test uses only Tab, Enter, Space, text entry and arrow keys after navigation. It creates a task and subtask, moves the card to Ready, cancels an edit, combines search/priority, changes views, cancels delete confirmation and confirms deletion. Created-card and deletion-fallback focus assertions pass. The board test also covers pickup cancellation, reorder, reopening Done and live announcements. The accessibility test checks dialog Tab containment, invalid-title focus, layered Escape and restored focus.

## Contrast inspection

Ratios below use the sRGB luminance formula. Ordinary text requires 4.5:1. Focus indicators require 3:1 against the adjacent surface. Axe independently checks rendered text in seven application states.

| Pair | Foreground | Background | Ratio |
| --- | --- | --- | --- |
| Body on white | #17213c | #ffffff | 15.92:1 |
| Body on page | #17213c | #f6f8fd | 14.98:1 |
| Muted text on page | #506079 | #f6f8fd | 6.01:1 |
| White on primary | #ffffff | #b83c08 | 5.69:1 |
| White on destructive | #ffffff | #9c203c | 7.82:1 |
| Focus ring on white | #234fd0 | #ffffff | 6.77:1 |
| Backlog lane title | #2554c7 | 9% lane / 91% white | 5.78:1 |
| Ready lane title | #7540c8 | 9% lane / 91% white | 5.53:1 |
| In progress lane title | #b83c08 | 9% lane / 91% white | 4.98:1 |
| Review lane title | #b22b67 | 9% lane / 91% white | 5.32:1 |
| Done lane title | #167744 | 9% lane / 91% white | 4.93:1 |

## Screenshot inspection

The narrow board confines sideways overflow to its board region. The table scrolls inside its grid region. The editor stays inside the viewport; Save and Cancel scroll into reach at each required width. Status names and native vector icons accompany the colours. The vector correction removes dependence on missing symbol glyphs in the sandbox font. The table status and Move control occupy separate lines.

Nine application screenshots are in screenshots/. Six walkthrough captures show real task data and actions. These are application captures, not planning mock-ups. No page is externally published.
