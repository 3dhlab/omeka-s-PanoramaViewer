# PanoramaViewer for Omeka S

Explore full 360° photographs and videos inside Omeka S. Pair a JPEG and MP4 on one item to switch between them while keeping the same direction and zoom. Video opens paused and supports seeking, stereo sound and fullscreen playback.

[**0.1.1-beta.1**](https://github.com/3dhlab/omeka-s-PanoramaViewer/releases/tag/0.1.1-beta.1) · Omeka S 4.2.1 · PHP 8.3 · Desktop Chrome · [MIT](LICENSE)

## Install

1. [Download the module ZIP](https://github.com/3dhlab/omeka-s-PanoramaViewer/releases/download/0.1.1-beta.1/PanoramaViewer-0.1.1-beta.1.zip) and verify its [checksum](https://github.com/3dhlab/omeka-s-PanoramaViewer/releases/download/0.1.1-beta.1/SHA256SUMS).
2. Extract it so `modules/PanoramaViewer/Module.php` exists. Back up the installation before replacing an existing module.
3. Open **Admin → Modules** and choose **Install** or **Upgrade**.

## Add a panorama

In the item editor, choose **Media → Spherical panorama (JPEG or MP4 URL)** and enter a trusted URL for a complete 2:1 spherical JPEG. Save and open the media page.

For MP4, use the [API example](docs/guide.md). The standard URL form lacks the required projection, dimensions and duration fields. Convert dual-stream camera files to equirectangular video first.

If your theme displays a flat photo, see [theme integration](docs/guide.md). Pair captures only when their camera positions match.

## Private collections

The viewer uses bundled libraries and same-origin media. Use trusted sources for URL ingestion. Protect storage separately and check that signed-out requests for private originals and thumbnails fail, including byte ranges.

[Technical guide](docs/guide.md) · [Contributing](docs/CONTRIBUTING.md) · [Security](docs/SECURITY.md) · [Changes](docs/CHANGELOG.md)
