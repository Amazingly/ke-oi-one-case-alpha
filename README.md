# Kế Ơi — bilingual one-case alpha

Kế Ơi demonstrates one narrow design claim: an AI may adapt the path to action while a deterministic compiler prevents it from changing the approved answer.

The prototype uses one fully synthetic English–Vietnamese household-business case. A visitor can:

- choose one of three present delivery needs;
- inspect the typed Transformation Plan;
- compare the adapted and unadapted answers;
- trigger an attempted deadline change and see it blocked; and
- download a Behavioural Receipt for either result.

The model-facing interface is deliberately narrow. A planner may return only permitted operator and approved content-block identifiers. The browser then validates the plan and assembles the display from a source-controlled Answer Card. Version 0.1 uses frozen example plans rather than a runtime model call, so every reviewer sees a reproducible result and no user data leaves the page.

## Run locally

Serve this directory with any static web server. For example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Research boundary

The rule, business, amount, and workflow are fictional. This alpha is not tax, legal, or business advice. It tests the technical boundary between an adaptive delivery plan and locked source facts; it does not test behavioural effectiveness.

## Licence

Code is released under the MIT Licence. Prototype text and documentation are released under CC BY 4.0.
