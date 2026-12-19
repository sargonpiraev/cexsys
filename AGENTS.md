# cexsys

Action System repository. File structure lint and config lint use the presets in `@sargonpiraev/shared` (`packages/fslint-config`, `packages/configlint-config`). Do not copy those leaves into this repo.

`npm run test:fslint` runs `alint check -c .alint.fslint.yaml`. `npm run test:configlint` runs `alint check -c .alint.configlint.yaml`.

The Action System program lives at `apps/pulumi`. Main owns `github.Repository`. This stack does not construct that resource.
