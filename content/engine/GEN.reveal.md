---
id: GEN.reveal
kind: generator
status: proposed
updated: 2026-12-01
effect: "a secret reaches someone, and what they do next changes"
params: "learner CH, sec SEC, via OBJ, lens FN, belief B, echo ...POST"
sources:
  - "[[PROP-025]]"
---
# GEN.reveal

Sample generator: shows how a generator is written. A secret reaches a character through an object, read with one of the character's functions, and turns a belief. Operators: [[OP]].

## signature

```go
func reveal(ctx Ctx, learner CH, sec SEC, via OBJ, lens FN, belief B, echo ...POST) (Event, error)
```

## pre

- `learner` does not know `sec` at `ctx.Date`.
- `via` exists and is near `learner`.
- `lens` is a function of `learner`; `belief` belongs to `learner` and is formed.

## body

```go
st := ctx.Style()                                     // extract; laws filter inside the operators and compose

clue, err := Recur(ctx, via, st.Pats[0].Beat(1))     // the evidence appears, carrying one more meaning
if err != nil { return Event{}, err }

read, err := Call(ctx, lens, clue)                    // slot: Call | Misfire
if err != nil { return Event{}, err }

leak, err := Leak(ctx, sec, learner, read)            // slot: Leak | Reveal
if err != nil { return Event{}, err }

turn, err := Turn(ctx, belief, leak)                  // slot: Turn | Collide(Turn, Turn of another belief)
if err != nil { return Event{}, err }

beats := []Beat{clue, read, leak, turn}
for _, p := range echo {                             // optional; each must pass the post of Callback
    if b, err := Callback(ctx, p, turn); err == nil { beats = append(beats, b) }
}
return compose(ctx, beats)
```

## post

- `changes` holds one knowledge step for `learner` on `sec`.
- What `learner` does right after differs from what they would do without knowing.
- Every law on disclosure passes.

## log

none
