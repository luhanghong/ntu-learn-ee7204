# Lecture recording conventions

The weekly lecture recordings live in the NTULearn Media Gallery (Kaltura) of the course. The videos
cannot be downloaded (the course owner has not enabled downloads) and are never copied into this
repository. What is archived is each week's caption attachments plus text extracted from the
recording, under `course-materials/02-lecture-recordings/week-NN/`.

## Files per week

| File | Made by | Content |
| --- | --- | --- |
| `week-NN-captions.txt` | Media Gallery attachment, unchanged bytes | Plain caption text, one line, no timestamps |
| `week-NN-captions.json` | Media Gallery attachment, unchanged bytes | Word-level captions: `w` word, `s`/`e` start and end in ms, `a` recognition confidence 0 to 100 |
| `week-NN-transcript.md` | extraction pass, then audit | The captions cleaned into readable text, one `## [h:mm:ss - h:mm:ss]` section per 2-minute block |
| `week-NN-screen.md` | extraction pass, then audit | What the screen showed about every 50 s: slide, matching notes page, and everything added in class (ink, board work) |
| `README.md` | analysis pass | Study summary of the week: coverage against the notes, logic, pacing, emphasis, exam hints |

The original attachment names (`NNNNN - 0_xxxxxxxx - PID 117.txt` and `.json`) and their SHA-256
hashes are recorded in `course-materials/00-index/source-manifest.md`.

## Procedure

1. Download both attachments from the entry's Attachments tab (the page's own download buttons),
   copy them unchanged into the week folder, and record names and hashes.
2. Build the segments and the screenshot plan:

   ```
   python scripts/materials/caption_segments.py <week-NN-captions.json> <scratch-dir> --label "Week NN" \
     --segment-seconds 120 --frame-interval 50 --pause-seconds 8 --skip-gap-seconds 300 \
     --min-frame-spacing 20 --low-confidence 50 --anchor-window 20 \
     --anchor-min-confidence 70 --anchor-min-length 5 --anchor-max-count 3
   ```

   The plan places a frame every 50 s of speech plus one at the end of each pause longer than 8 s,
   and none inside gaps of 5 minutes or more (the break, silence after class). Scratch output goes
   to `tmp/`, never into `course-materials/`.
3. Extraction (delegated, extraction only, no analysis):
   - Transcript cleaning from the segments, with the chapter transcriptions as vocabulary. Errors are
     fixed only when the intended term is clear; doubtful words stay as `[word?]`.
   - Screen extraction in the browser, one browser agent at a time, with the player muted: seek with
     the player's 10 s buttons (the attachment timeline matches the video within about 2 s), zoom on
     the screen-capture half of the video, and record each frame in the fixed schema below.
     Screenshots stay in scratch space and are never committed.
4. Audit by an independent pass: re-capture every frame marked partial or illegible, every frame
   whose added content is handwritten math, text or a sketch (underline-only ink is sampled, not
   checked in full), and a random 15% of the remaining frames; compare every transcript block that
   mentions the exam, quizzes, assignments or "important", plus 10 random blocks, with the raw
   captions. Discrepancies are fixed before the files are committed. In document-camera weeks
   (Part II), where nearly every frame is handwriting, the audit re-captures every partial or
   illegible frame and a random 30% of the others instead. Typed text that has an archived source (for example a problem sheet made of past exam questions, as in Week 13) is checked word by word against that source instead of being re-captured.

A week may be processed for part of the recording only (for example the review exercises): pass
`--start-seconds` and `--end-seconds` to `caption_segments.py` and say which range was covered in
the week's files. Silent stretches that still show handwriting can be given extra frames by hand.

For a week read off an unmarked PDF with only short stretches of handwriting (Week 8: about 25 of
165 frames), the screen may be captured in two passes instead (used from Week 9): a sparse pass
with `--frame-interval 150` that records the notes page and whether handwriting is on screen, then
a dense pass every 50 s inside each stretch where legible handwriting was seen, from 150 s before its
first sighting to 150 s after its last. The dense pass is skipped when the handwriting cannot be read
in the recording (Weeks 9 and 10: the document camera shows only on a small projector in the room
view), since denser frames would not add text. A handwriting stretch shorter than about 150 s can fall between
two sparse frames and be missed; the week's files say which mode was used. The transcript and its
audit are the same in both modes.
5. Analysis: the week's `README.md`, and exam hints added to `course-materials/06-study-guides/exam-prep/exam-focus.html`
   with week and timestamp.

## Captions-only stage

A week can stop after step 1: its folder then holds only the two caption files. Its exam remarks
are found with a keyword scan and its chapters with term counts:

```
python scripts/materials/caption_scan.py <out.md> <week-NN-captions.json>... --keywords exam,quiz,assignment,final,marks,... --topics jordan,controllab,coprime,... --window 22 --merge-seconds 20 --low-confidence 50
```

Each remark that matters is then read in the raw captions around its time and entered on the
exam focus page with the caption words, unclear words named as such.

## Screen record schema

```
### Fxxx target h:mm:ss, player h:mm:ss
- view: slides | slides with ink | whiteboard | document camera | software | camera only | other
- slide title: "<as shown>" ; PowerPoint slide number if visible
- notes page: <transcription file> Page N | not in notes | unknown
- added content: <ink, board work, typed additions not in the PDF, math in LaTeX> | none
- legibility: clear | partial | illegible
```

A frame identical to the previous one is written as `- same as Fyyy`.

## Reliability

- The captions are automatic speech recognition: about 61 mean confidence in Week 1, with
  technical terms often misheard. The cleaned transcript is a reading aid; the timestamps let any
  line be checked against the recording.
- The screen record samples the video; ink written and erased between two frames can be missed.
- All files are ASCII; math in LaTeX. NTU and the lecturers keep all rights in the recorded
  lectures and the text taken from them (see `NOTICE.md`).
