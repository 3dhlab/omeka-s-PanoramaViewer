<?php
namespace PanoramaViewer;

final class Metadata
{
    public static function parse($input, $mime, $size)
    {
        if (!is_array($input)) {
            throw new \InvalidArgumentException('Provide a panorama metadata object.');
        }
        $yaw = $input['yawOffset'] ?? 0;
        if (!is_numeric($yaw) || !is_finite((float) $yaw)) {
            throw new \InvalidArgumentException('Provide a finite yaw offset in radians.');
        }
        $data = ['projection' => 'equirectangular', 'yawOffset' => (float) $yaw];
        if ($mime === 'image/jpeg' && $size && ($size[2] ?? null) === IMAGETYPE_JPEG) {
            $data['kind'] = 'photo';
            list($width, $height) = $size;
        } elseif ($mime === 'video/mp4' && ($input['projection'] ?? null) === 'equirectangular') {
            $width = $input['width'] ?? null;
            $height = $input['height'] ?? null;
            $seconds = $input['duration'] ?? null;
            if (!is_numeric($seconds) || !is_finite((float) $seconds) || $seconds <= 0) {
                throw new \InvalidArgumentException('Provide a positive video duration in seconds.');
            }
            $data['kind'] = 'video';
            $data['duration'] = (float) $seconds;
        } else {
            throw new \InvalidArgumentException('Use a complete spherical JPEG or a verified equirectangular MP4.');
        }
        if (!is_int($width) || !is_int($height) || $height <= 0 || $width !== 2 * $height) {
            throw new \InvalidArgumentException('Use positive integer dimensions with a 2:1 aspect ratio.');
        }
        return $data + ['width' => $width, 'height' => $height];
    }
}
