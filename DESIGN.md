---
name: Tala Cove
description: A slow-travel magazine feature about one cove, with booking set as its margin notes.
colors:
  limestone-paper: "#f4f1ea"
  limestone-shade: "#ebe6db"
  ink: "#1c2422"
  ink-soft: "#3a4542"
  karst-text: "#56655f"
  karst: "#7a8b85"
  rule-soft: "#c9c5ba"
  dusk: "#c8693a"
  dusk-ink: "#a5502a"
  error-red: "#9e2f22"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(52px, 6.4vw, 92px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(38px, 4.6vw, 64px)"
    fontWeight: 400
    lineHeight: 1.02
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(28px, 2.6vw, 36px)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  gutter: "clamp(20px, 4.4vw, 64px)"
  section: "clamp(80px, 11vw, 150px)"
  column-gap: "clamp(32px, 5vw, 80px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.limestone-paper}"
    rounded: "{rounded.none}"
    padding: "19px 22px"
  button-primary-hover:
    backgroundColor: "#0d1312"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 18px"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "12px 0 10px"
---

# Design System: Tala Cove

## Overview
**Creative North Star: "The Slow Feature"** *(provisional name: not yet confirmed with the user)*

Tala Cove reads like a long-form travel magazine feature about one place. Photography carries the desire; a single serif voice at magazine scale carries the story; everything else is set quietly on limestone paper and separated by hairline ink rules. Booking is not a widget dropped on top of the page: it is typeset like the article's margin notes, ruled rows of dates, villa and guests with the total written out.

The system was chosen over bolder directions as the familiar, photo-led register (decision round, safer lineup). Its discipline is restraint: one accent, no boxes, no shadows.

**Key Characteristics:**
- Limestone paper ground with ink type and 1px ink rules
- Gloock display serif at magazine scale, Figtree for everything else
- Full-height and full-width photography, always captioned
- One dusk accent, used only for focus and selected states
- Square corners everywhere

## Colors
A near-monochrome paper-and-ink palette, warmed by a single dusk accent.

### Primary
- **Ink** (#1c2422): all type, all rules, and the primary action's fill.
- **Dusk** (#c8693a): focus rings, the caret, selected markers in illustrations. **Dusk Ink** (#a5502a) is its text-safe shade.

### Neutral
- **Limestone Paper** (#f4f1ea): the page ground. **Limestone Shade** (#ebe6db): ghost-button hover.
- **Ink Soft** (#3a4542): body copy. **Karst Text** (#56655f): captions and labels (passes AA on paper). **Karst** (#7a8b85): disabled fills and dashed illustration lines only, never text.
- **Rule Soft** (#c9c5ba): secondary list rules inside a ruled block.
- **Error Red** (#9e2f22): inline error messages.

### Named Rules
**The One Dusk Rule.** Dusk marks attention (focus, caret, selection), never decoration or large fields.

## Typography
**Display Font:** Gloock (Georgia fallback): a high-contrast, slightly condensed serif used only at 22px and above.
**Body Font:** Figtree (system-ui fallback): a friendly, open sans for copy, labels and controls.

### Hierarchy
- **Display** (400, clamp 52–92px, 0.98): the opening headline only.
- **Headline** (400, clamp 38–64px, 1.02, max 16ch): one per section.
- **Title** (400, 28–36px): villa names, confirmation heading.
- **Figure** (Gloock 400, 22–30px, tabular lining numerals): prices, times, facts.
- **Body** (Figtree 400, 17–18px, 1.6, max 62ch).
- **Label** (Figtree 400, 13px): field labels and captions, in Karst Text.

**The Numbers Are Set Rule.** Every price, time and count uses tabular lining numerals.

## Layout
Asymmetric two-column spreads on a 12-part split (7/5 or 5/7, or 45/55 for the opening), with column gaps from 32 to 80px. The page gutter runs from 20 to 64px, and sections are spaced 80 to 150px apart. There is more space above a heading than below it. Below 960px every spread stacks to one column, and the opening photo becomes a 30svh band above the headline. Below 520px the booking rows keep their two-up pairs.

## Elevation & Depth
Flat. There are no shadows; depth comes only from photography against paper. Separation is always a 1px ink rule.

## Motion
Quiet and one-time. On load, the opening photo unveils from the bottom while settling from a 6% zoom (1.4s), and the headline, standfirst and booking rise 14px into place. Further down, the cove, night and dusk photos unveil the same way as they scroll into view, and each section heading rises in, with the line after it 0.12s behind. The villa rows, the boat timetable rows and the months come in one after another, 70ms apart, each rising 10px over 0.7s. Every reveal plays once; nothing replays on scrolling back. The booking form, the prices in it and the cove facts never move. There is no parallax. With reduced motion, or without JavaScript, everything is simply there.

## Shapes
Square corners (0px) on every element. Rules are the only form language: full-width 1px lines for structure, and a dashed Karst line in illustrations.

## Components
- **Ruled booking rows** (signature): label above value, a 1px ink rule below each row, and paired fields split by a vertical rule. Focus draws a 2px dusk underline. Errors appear as an inline line in Error Red, and the primary button disables.
- **Primary button:** a full-width ink bar with paper text, the label on the left and an arrow on the right. On hover it deepens and the arrow moves 4px. Disabled turns Karst.
- **Outline button:** a 1px ink border. On hover or when pressed (`aria-pressed`) it fills with ink.
- **Ruled list / table:** villa rows, timetable, facts and sunset times, all separated by 1px ink rules, with figures in Gloock.
- **Captioned figure:** a photo with a 13px Karst Text caption below; illustrative photos say so.
- **Guestbook entry:** a ruled column (1px ink rule on top) with the quote in Gloock 22–27px, then the villa and stay in 14px Ink Soft. Example entries carry a 13px Karst Text line "Example, not a real guest". There are no star ratings, avatars or quote-mark ornaments.
- **Month strip (When to come):** twelve columns between 1px ink rules, split by Rule Soft hairlines (six columns below 1180px, ruled rows below 640px). Each month has its short name in Gloock 26px, a three-square level marker (outlined squares, filled in Ink: one for Quiet, two for Steady, three for Busy) with the word beside it, a 13px Karst Text weather line, and an underlined "See dates" link. The month of the chosen arrival gets a 3px Dusk rule on top and a "Your dates" label in Dusk Ink: a selection marker, so it follows the One Dusk Rule.
- **Pull line:** a Gloock 30–46px sentence followed by a body paragraph. It is never marked up as a quotation unless someone is quoted.

## Do's and Don'ts
### Do:
- **Do** separate everything with 1px ink (#1c2422) rules.
- **Do** caption every photo and say when it is illustrative.
- **Do** show the all-in price (10% service charge + 12% VAT) wherever a total appears.

### Don't:
- **Don't** use rounded corners, cards, or shadows.
- **Don't** use Dusk (#c8693a) for text on paper; use Dusk Ink (#a5502a).
- **Don't** put kickers or eyebrow labels above headings.
