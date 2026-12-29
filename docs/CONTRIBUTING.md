# Contributing

Describe the behavior, expected result and environment. For viewing problems include the browser and graphics support. Share only minimal synthetic examples you have the right to distribute.

Use a short feature branch and a focused pull request. Run PHP syntax checks, all PHP tests in tools/tests/ and the Node tests when present. Run python3 tools/package.py twice and compare the checksums. Keep bundled notices and verify changed dependencies against their published packages. Test installation, upgrade and rollback in disposable Omeka before proposing a release.

Do not include research media, installation configuration or local paths in a contribution.

## Before proposing a beta

1. Back up the database, files, configuration, themes and module directories as one set. Restore this set in an isolated environment. Exclude macOS AppleDouble sidecars from the runnable PHP tree.
2. Compare the existing site pages, item links and file checksums before and after upgrading. Test the deployed URL prefix and media origin. Check signed-out and signed-in requests, including byte ranges, through the actual server rules.
3. Test the viewer in a browser with the necessary graphics and codec support. Confirm that failure states leave a usable way back. Repeat in a second browser and on a physical touch device.
4. Pause writes and restore the matched set in isolation. Confirm the database, files, module versions and rendered pages match the starting state before scheduling a deployment.

Check photo-to-video switching, direction and zoom, paused start, playback, seeking and drag release outside the frame. An HTTP 206 response alone does not establish video playback.
