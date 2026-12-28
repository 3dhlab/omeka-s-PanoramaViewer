<?php
namespace PanoramaViewer;
class Module extends \Omeka\Module\AbstractModule
{
    public function getConfig() { return include __DIR__.'/config/module.config.php'; }
}
