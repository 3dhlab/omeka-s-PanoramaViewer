<?php
namespace PanoramaViewer;
return [
    'media_ingesters'=>['factories'=>['panorama_url'=>Service\IngesterFactory::class]],
    'media_renderers'=>['invokables'=>['panorama'=>Media\Renderer\Panorama::class]],
];
