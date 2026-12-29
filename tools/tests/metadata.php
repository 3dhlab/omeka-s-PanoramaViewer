<?php
require dirname(__DIR__, 2).'/src/Metadata.php';
use PanoramaViewer\Metadata;
$v=['projection'=>'equirectangular','width'=>2048,'height'=>1024,'duration'=>4.1,'extra'=>1];
$ok=Metadata::parse($v,'video/mp4',null);
if(isset($ok['extra'])||$ok['kind']!=='video'||Metadata::parse([], 'image/jpeg',[400,200,2])['kind']!=='photo')throw new Exception();
foreach([['width'=>-2,'height'=>-1],['duration'=>0],['duration'=>INF],['width'=>1.5],['projection'=>'flat'],['yawOffset'=>NAN]] as $x){
 try{Metadata::parse($x+$v,'video/mp4',null);throw new Exception();}catch(InvalidArgumentException $e){}
}
foreach([[300,200,2],[400,200,3],false] as $x){
 try{Metadata::parse([],'image/jpeg',$x);throw new Exception();}catch(InvalidArgumentException $e){}
}
echo "Panorama metadata passed\n";
