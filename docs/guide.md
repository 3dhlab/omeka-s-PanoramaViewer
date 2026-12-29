# PanoramaViewer technical guide

From a source checkout, run `python3 tools/package.py` at the repository root to build the installation ZIP. The release ZIP already contains the compiled viewer.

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

## Theme integration

Check the renderer before treating a JPEG as a flat photograph. Render one panorama media per item in the theme (`$media->render()`); its renderer collects readable panorama media attached to that item and combines the first photo and first video. Other themes can use the renderer on the media detail page. Original .360 files and auxiliary .LRV/.THM files should be preserved separately or in a source ZIP; they are not direct browser viewing files.

From `tools/`, build from the pinned `pnpm-lock.yaml`: `pnpm install --frozen-lockfile`, then `pnpm exec esbuild viewer-source.js --bundle --format=esm --minify --outfile=../asset/vendor/viewer.js`. Retain the bundled licenses and refresh `config/vendor-manifest.json` after a build. Node dependencies are build-time only; deploy the listed module files, not node_modules.

Broader browser/device support, native upload forms, partial panoramas, hotspot tours, spatial audio and gyro stabilization remain outside this prototype's current scope.



Dependencies include Photo Sphere Viewer 5.15.1, its video adapter and plugin, and Three.js 0.185.1. Keep vendor notices with the distribution.

## Deployment and rollback

Use Omeka S 4.2.1 with PHP 8.3 for the initial rehearsal. Verify the installation ZIP checksum and extract the named folder under modules. Back up the database, module directory, files and validation settings as a consistent set before upgrading. Replace the module directory and use the Modules screen to install or upgrade. Verify the original and thumbnail paths with an anonymous client. Private catalog visibility alone does not restrict static files. Keep restricted originals off any unprotected web root. Use trusted source URLs only.

To roll back, pause writes and restore the matched database and module snapshot. Restore file storage if media changed. Recheck existing renderers and file policies. Deactivation alone does not undo an import. Keep working copies of source media elsewhere.

## Checks

Run each PHP file under tools/tests with PHP CLI, then run python3 tools/package.py twice and compare SHA-256 digests. Only module runtime files, notices and documentation enter the install ZIP.

## Desktop acceptance

Use a disposable installation with a working thumbnailer. The admin tests used GD and Omeka's bundled JavaScript. If the Media tab fails to open offline, check the core asset configuration. If additions fail during thumbnail generation, check the ImageMagick executable or configure GD where appropriate.

Test the JPEG URL form and a separate API video import. Check photo dragging, release outside the frame, paused video, playback, seeking and reset. Confirm custom themes preserve the panorama renderer.

## Roadmap

Record a short synthetic walkthrough, expand physical device coverage and document performance on additional hardware. Desktop testing is the initial beta scope.
