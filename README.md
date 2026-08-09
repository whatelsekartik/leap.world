# leap.world

A reverse-engineering dump of [hop.earth](https://hop.earth), reconstructed from the live client .

## Disclaimer

Shared for research and educational purposes only. All original assets, trademarks, and code belong to their respective owners. Don't use this to impersonate the live service or misrepresent it as official. This is not affiliated with or endorsed by the original developers.

## Structure

```
.
├── game/     # Live site code + assets, patched to run standalone
│   └── server/   # Small WSS server mocking the real backend
└── code/     # Partially recovered source, following the original dev's tree
```

### `game/`
Full client code and assets pulled from the live site, with the minimum modifications needed to get it running outside its original environment. Login has been fully bypassed.

**Status:** mostly working. Some workers currently fail to initialize, that's the main open issue; everything else should be functional once that's sorted.

### `game/server/`
A lightweight WSS server that mocks the real one, enough to get the client talking to *something* locally instead of the live backend.

### `code/`
Partially recovered source, reconstructed to mirror the original developer's project structure as closely as possible. Not complete and still very obfuscated but hey that's that.

---

have fun yeey :3