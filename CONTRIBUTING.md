# Contributing

## Local Development

To contribute code to the Design System, first, you'll need to set it up for local development.

### Clone the repo

```sh
git clone https://github.com/carwale/oxygen.git
cd oxygen
```

### Lerna

This repository uses [Lerna](https://lernajs.io) and is set up as a monorepo, with multiple npm packages in the `packages/` folder.

### Install dependencies

In the root directory, run below command to install package dependencies.

```sh
npm install
npm run bootstrap
```

### Running tests

We use [Jest](https://facebook.github.io/jest/) for testing, including unit tests for functionality and [snapshot testing](https://facebook.github.io/jest/docs/en/snapshot-testing.html#content) for components.

```sh
npm run test
```

To run `babel-plugin-transform-theme-classes` package tests, run below command in the root directory.

```sh
npm run test:babel-plugin
```

### Storybook

We use [Storybook](https://storybook.js.org/) for isolated UI component development.

#### Web

To run storybook locally from the root directory:

```sh
npm run storybook
open http://localhost:8001/
```

-   Storybook stories are in the following directories:
    -   `packages/core/stories/`
    -   `packages/icons/stories/`

#### Native

To run storybook locally from the root directory

-   on Browser:

```sh
npm run storybook:native-web
open http://localhost:6001/
```

-   on Expo app

```sh
npm run storybook:native
open http://localhost:19002/
```

-   Storybook stories are in the following directories:
    -   `packages/native/stories/`

### Documentation

We use [MDX](https://mdxjs.com/) with [Next.js](https://nextjs.org/) for documentation.

```sh
npm run docs
open http://localhost:8002/
```

### VSCode Oxygen Intellisense Extension

Run extension with command `Ctrl + Shift + D` and select `"Run Oxygen Intellisense Extension"` option.

### Zeplin Oxygen Extension

We use [zem](https://github.com/zeplin/zem) for extension development. To run extension locally from the root directory:

```sh
npm run zeplin
```

And follow [this guide](https://oxygen.cwsystem.in/zeplin-oxygen/) to open extension in a Zeplin project.

### Publishing

While publishing a package to a registry, please follow these steps:

#### Before Publishing:

-   Make sure you have a user account created on our private Staging registry (https://npmregistry-dev.cwsystem.in/).<br>
    If not run `npm adduser --registry https://npmregistry-dev.cwsystem.in/` command and enter your PC login credentials.

These Lerna commands can be helpful when publishing:

-   Run `npm run changed` to see which packages have changed since the last release.
-   Run `npm run diff` to see a diff of all packages since the last release.

The following process in recommended for publishing packages:

#### 1. Update package version

We follow Semantic Versioning (SemVer) specification for a package version. Please read more about SemVer [here](https://github.com/carwale/oxygen/blob/master/SEMVER.md).

Run below command to update package version:

```sh
npm run package:version
```

This command prompts with a list of SemVer options to select from.

> Note: SemVer options list best viewed in VS Code terminal.

#### 2. Publish to Staging Environment

Run below command to publish package to Staging Environment:

```sh
npm run publish:staging
```

#### 3. Publish to Production Environment

Run below command to publish package to Production Environment:

```sh
npm run publish:release
```

> Make sure you have a user account created on our private Release registry (https://npmregistry-prod.cwsystem.in).<br>
> If not, run `npm adduser --registry https://npmregistry-prod.cwsystem.in` command and enter your PC login credentials.

#### After publishing:

Please document your release in a generated [release tag](https://github.com/carwale/oxygen/releases) and update [CHANGELOG.md](https://github.com/carwale/oxygen/blob/master/CHANGELOG.md) file.
Follow the steps mentioned in this Wiki to publish Web and React Native packages: [Oxygen Release](https://github.com/carwale/oxygen/wiki/Oxygen-Release)

---

_Many thanks to [priceline](https://github.com/priceline/design-system/blob/master/CONTRIBUTING.md) for the inspiration with this contributing guide_
