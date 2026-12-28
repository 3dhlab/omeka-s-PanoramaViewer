<?php
namespace PanoramaViewer\Media\Ingester;
use Omeka\Api\Request;
use Omeka\Entity\Media;
use Omeka\Stdlib\ErrorStore;
use Laminas\Uri\Http;
class Url extends \Omeka\Media\Ingester\Url
{
    public function getLabel() { return 'Spherical panorama (JPEG or MP4 URL)'; }
    public function getRenderer() { return 'panorama'; }
    public function ingest(Media $media, Request $request, ErrorStore $errors)
    {
        $data=$request->getContent();
        $uri=new Http($data['ingest_url'] ?? '');
        if (!$uri->isValid() || !$uri->isAbsolute() || !in_array($uri->getScheme(),['http','https'],true)) {
            $errors->addError('error','A valid HTTP(S) panorama URL is required.'); return;
        }
        $file=$this->downloader->download($uri,$errors); if (!$file) return;
        $mime=$file->getMediaType();
        try {
            $size = $mime === 'image/jpeg' ? getimagesize($file->getTempPath()) : null;
            $meta = \PanoramaViewer\Metadata::parse($data['panorama'] ?? [], $mime, $size);
        } catch (\InvalidArgumentException $e) {
            $file->delete();
            $errors->addError('error', $e->getMessage());
            return;
        }
        $file->setSourceName($uri->getPath()); $media->setSource($data['o:source'] ?? basename($uri->getPath()));
        $file->mediaIngestFile($media,$request,$errors,true,true,true,true);
        if ($errors->hasErrors()) { return; }
        $media->setData(['panorama'=>$meta]);
    }
}
