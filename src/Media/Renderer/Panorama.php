<?php
namespace PanoramaViewer\Media\Renderer;
use Omeka\Media\Renderer\RendererInterface;
use Omeka\Api\Representation\MediaRepresentation;
use Laminas\View\Renderer\PhpRenderer;
class Panorama implements RendererInterface
{
    public function render(PhpRenderer $view, MediaRepresentation $media, array $options = [])
    {
        if (!$media->userIsAllowed('read') || !$media->hasOriginal()) {
            return '';
        }
        $assets=[];
        foreach ($media->item()->media() as $m) {
            if (!$m->userIsAllowed('read')) {
                continue;
            }
            $p=$m->mediaData()['panorama'] ?? null;
            if ($m->renderer()!=='panorama' || !$p || !$m->hasOriginal()) continue;
            $assets[]=array_intersect_key($p, array_flip(['kind','width','height','duration','yawOffset'])) + ['url'=>$m->originalUrl()];
        }
        $config=['assets'=>$assets];
        $url=$view->assetUrl('viewer.html','PanoramaViewer').'#'.rawurlencode(json_encode($config));
        return '<iframe src="'.$view->escapeHtmlAttr($url).'" title="360 degree photo and video viewer" loading="lazy" allow="fullscreen" allowfullscreen style="width:100%;height:620px;border:0;border-radius:12px;background:#17272a"></iframe>';
    }
}
