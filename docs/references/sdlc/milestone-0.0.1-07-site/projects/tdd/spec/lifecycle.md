# Card lifecycle • 0.0.1

The following state machine owns allowed transitions. Each edge label identifies a guard and effect in the lifecycle contract. Ready is initial. Released is terminal. A red observation means the designated assertion failed for the intended reason.

```mermaid
stateDiagram-v2
    Ready --> Red : claim
    Red --> Green : expected_failure
    Green --> Green : failed
    Green --> Refactor : pass
    Refactor --> Green : failed
    Refactor --> Review : regression_pass
    Review --> Red : reject
    Review --> Accepted : approve
    Accepted --> Released : release
```
