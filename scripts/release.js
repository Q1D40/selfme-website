// Only add installers verified against a published release in this repository.
// With no installers, the main action opens the quick start guide in each language.
window.SelfMeRelease = Object.freeze({
  repository: 'https://github.com/Q1D40/selfme',
  platforms: {
    macos: { packages: [] },
    windows: { packages: [] }
  }
})
