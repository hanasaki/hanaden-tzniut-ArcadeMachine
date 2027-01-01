# Hanaden Arcade Machine architecture

[Landing page](index.html#architecture) · [Bundled Asteroid Belt alpha](deployments/0.0.1-alpha/) · [Original live Asteroid Belt deployment](https://hanaden-arcade-asteroid-belt-test.widepastry512.chatgpt.site/)

## Asteroid Belt browser runtime · 0.0.1-alpha

Asteroid Belt is an original game and the playable browser mechanics prototype. The browser loads the bundled Rust game engine as a WebAssembly module with no host imports. JavaScript schedules fixed 60 Hz steps during active play, maps keyboard and touch input to numeric commands, and reads back game state and entities. The same Canvas 2D surface draws either the top-down view or a perspective projection.

```mermaid
flowchart TD
    I["Keyboard and touch input"] --> J["JavaScript cabinet schedules 60 Hz steps"]
    J -->|"ham_tick and ham_command"| W["Rust game engine in WebAssembly"]
    W -->|"ham_value, ham_entity_count and ham_entity"| S["JavaScript reads state and entities"]
    S --> C["Canvas 2D renders top-down or perspective"]
    S --> A["Web Audio plays sound cues"]
    S --> L["Local storage records high scores when a flight ends"]
```

The cabinet also keeps the view and touch preferences in local storage when available. The scoped service worker caches a fixed list of same-origin distribution files for offline play on subsequent visits. See the [rendered runtime diagram](index.html#browser-runtime), [JavaScript cabinet](deployments/0.0.1-alpha/game.js), [service worker](deployments/0.0.1-alpha/sw.js) and [complete source archive](deployments/0.0.1-alpha/source.tar.gz).

## Planned arcade · 0.0.2 HGL architecture

The planned cartridge is a source-only tar.gz package containing a versioned manifest, HGL source and assets. At admission or load, the cabinet validates the package and a trusted compiler generates standard WebAssembly from the source. An independent verifier checks the generated module before execution. A sandboxed standard WebAssembly engine runs accepted modules in the native Rust or browser cabinet. The cabinet owns rendering, audio, input and storage.

```mermaid
flowchart TD
    P["Source-only HGL cartridge with manifest, source and assets"] --> A["Cabinet validates the package"]
    A --> C["Trusted HGL compiler generates standard WebAssembly on admission or load"]
    C --> V["Independent verification of generated WebAssembly"]
    V -->|"Pass"| E["Sandboxed standard WebAssembly engine"]
    E --> H["Native Rust or browser cabinet provides rendering, audio, input and storage"]
```

The alpha runs its bundled game engine directly. Its [HGL design draft](deployments/0.0.1-alpha/hgl-specification.html), [earlier arcade specification](deployments/0.0.1-alpha/specification.md) and [earlier cartridge API draft](deployments/0.0.1-alpha/cartridge-specification.md) document superseded proposals. The landing page shows the [planned cabinet flow](index.html#planned-cabinet).
