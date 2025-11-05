# SemVer

## TLDR

| Code Status                               | Stage         | Rule                                                               | Example Version |
| ----------------------------------------- | ------------- | ------------------------------------------------------------------ | --------------- |
| First release                             | New product   | Start with 1.0.0                                                   | 1.0.0           |
| Backward compatible bug fixes             | Patch release | Increment the third digit                                          | 1.0.1           |
| Backward compatible new features          | Minor release | Increment the middle digit and reset last digit to zero            | 1.1.0           |
| Changes that break backward compatibility | Major release | Increment the first digit and reset middle and last digits to zero | 2.0.0           |

## FAQ

Given a version number **MAJOR.MINOR.PATCH - X.Y.Z**

### When should I increment PATCH version?

-   **Patch version Z (x.y.Z | x > 0)** MUST be incremented if only backwards compatible bug fixes are introduced.
-   A bug fix is defined as an internal change that fixes incorrect behavior.

### When should I increment MINOR version?

-   **Minor version Y (x.Y.z | x > 0)** MUST be incremented if new, backwards compatible functionality is introduced to the public API.
-   It MUST be incremented if any public API functionality is marked as deprecated.
-   It MAY be incremented if substantial new functionality or improvements are introduced within the private code.
-   It MAY include patch level changes.
-   Patch version MUST be reset to 0 when minor version is incremented.

### When should I increment MAJOR version?

-   **Major version X (X.y.z | X > 0)** MUST be incremented if any backwards incompatible changes are introduced to the public API.
-   It MAY also include minor and patch level changes.
-   Patch and minor version MUST be reset to 0 when major version is incremented.

## Read more about SemVer

-   [SemVer.org](https://semver.org/#semantic-versioning-specification-semver)
-   [About semantic versioning](https://docs.npmjs.com/about-semantic-versioning)
