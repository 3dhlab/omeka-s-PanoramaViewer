# PanoramaViewer for Omeka S

Explore full 360° photographs and videos inside Omeka S. Pair a JPEG and MP4 on one item to switch between them while keeping the same direction and zoom. Video opens paused and supports seeking, stereo sound and fullscreen playback.

**0.1.1-beta.1** · MIT · Tested with Omeka S 4.2.1, PHP 8.3 and desktop Chrome

## Install

Use the module ZIP from [Releases](https://github.com/3dhlab/omeka-s-PanoramaViewer/releases) when available, or run `python3 package.py` from a source checkout. Verify the checksum and extract the folder so `modules/PanoramaViewer/Module.php` exists. In **Admin → Modules**, choose **Install** or **Upgrade**. Back up the database, files, settings and modules together before upgrading.

## Add a panorama

In the item editor, choose **Media → Spherical panorama (JPEG or MP4 URL)** and enter a trusted URL for a complete 2:1 spherical JPEG. Save and open the media page.

For MP4, use the [API example](docs/guide.md). The standard URL form lacks the required projection, dimensions and duration fields. Convert dual-stream camera files to equirectangular video first.

If the theme shows a flat photograph, check the renderer before grouping files by MIME type. Call `$media->render()` once for the first readable panorama. It collects the first readable photo and video. Pair captures only when their camera positions match.

## Before sharing

The viewer uses bundled libraries and same-origin media. Use trusted sources for URL ingestion. Protect storage separately and check that signed-out requests for private originals and thumbnails fail, including byte ranges.

[Technical guide](docs/guide.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changes](CHANGELOG.md) · [License](LICENSE)
