<?php
namespace PanoramaViewer\Service;
use Interop\Container\ContainerInterface;
use Laminas\ServiceManager\Factory\FactoryInterface;
class IngesterFactory implements FactoryInterface
{
    public function __invoke(ContainerInterface $services, $requestedName, array $options = null)
    { return new \PanoramaViewer\Media\Ingester\Url($services->get('Omeka\\File\\Downloader')); }
}
