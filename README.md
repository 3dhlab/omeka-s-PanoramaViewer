# PanoramaViewer for Omeka S

Experimental MIT licensed module for complete 2:1 spherical JPEG photos and MP4 videos. Uses locally bundled Photo Sphere Viewer 5.15.1, its Equirectangular Video Adapter and Video Plugin, and Three.js 0.185.1. Browser assets require no CDN. Source captures, private metadata and catalog records belong outside this module.

The viewer starts in Photo, retains direction and zoom when changing to Video, and starts video paused. It supports seeking, stereo sound, zoom, reset, full screen and downloading the active file. This is a spherical viewing interface; it does not generate depth geometry or support moving the camera through a room. Multiple positions/hotspot tours are a future extension.

Dragging stops on release with movement inertia disabled. Pointer capture and focus/cancellation recovery prevent a missed mouseup outside the iframe from leaving navigation engaged. Controls and touch gestures retain the library's handling. Run `node --test drag-release.test.js` for release, cancellation, lost capture, focus loss, visibility and mode-switch listener regression checks.

Copy `Module.php`, `config`, `src`, `asset`, `LICENSE`, and `vendor-manifest.json` into Omeka's `modules/PanoramaViewer` directory, then install/activate it in Omeka. The module does not change upload validation, extension whitelists, or site/media visibility. Keep the existing JPEG and MP4 policies in place.

Create media using the `panorama_url` ingester. Photos must be complete 2:1 JPEGs, and their dimensions are validated from the file. For MP4 supply verified projection, width, height, duration and an optional yaw offset in radians:

```json
{
  "o:ingester": "panorama_url",
  "ingest_url": "http://your-local-staging-server/room.mp4",
  "panorama": {
    "projection": "equirectangular",
    "width": 4096,
    "height": 2048,
    "duration": 22,
    "yawOffset": 0
  }
}
```

MP4 geometry must be confirmed during conversion; a rectangular video file alone does not prove spherical coverage. The importer uses Omeka's normal file validator. JPEG XMP remains in the stored original, but its display hints are ignored for rendering, because GoPro MAX writes an initial field of view of zero. This also makes the starting view consistent with video. The viewer receives same-origin media URLs and viewing settings in a URL fragment; assets must be from the viewer's own origin.

Render one panorama media per item in the theme (`$media->render()`); its renderer collects readable panorama media attached to that item and combines the first photo and first video. Other themes can use the renderer on the media detail page. Original .360 files and auxiliary .LRV/.THM files should be preserved separately or in a source ZIP; they are not direct browser viewing files.

Build from the pinned `pnpm-lock.yaml`: `pnpm install --frozen-lockfile`, then `node node_modules/esbuild/bin/esbuild viewer-source.js --bundle --format=esm --minify --outfile=asset/vendor/viewer.js`. Retain the bundled licenses and refresh `vendor-manifest.json` after a build. Node dependencies are build-time only; deploy the listed module files, not node_modules.

Broader browser/device support, native upload forms, partial panoramas, hotspot tours, spatial audio and gyro stabilization remain outside this prototype's current scope.


## Private testing and rollback

Use Omeka S 4.2.1 with PHP 8.3 for the initial rehearsal. Verify the installation ZIP checksum and extract the named folder under modules. Back up the database, module directory, files and validation settings as a consistent set before upgrading. Replace the module directory and use the Modules screen to install or upgrade. Verify the original and thumbnail paths with an anonymous client. Private catalog visibility alone does not restrict static files. Keep restricted originals off any unprotected web root. Use trusted source URLs only.

To roll back, pause writes and restore the matched database and module snapshot. Restore file storage if media changed. Recheck existing renderers and file policies. Deactivation alone does not undo an import. Keep working copies of source media elsewhere.

## Checks

Run each PHP file under tests with PHP CLI, then run python3 package.py twice and compare SHA-256 digests. Only module runtime files, notices and documentation enter the install ZIP.
