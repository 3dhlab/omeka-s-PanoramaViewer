from pathlib import Path
import hashlib, json, zipfile
root = Path(__file__).resolve().parent
manifest = json.loads((root/'vendor-manifest.json').read_text())
expected = set()
for row in manifest.get('files', manifest.get('assets')):
    f = root/row['path'] if 'path' in row else root/'asset/vendor'/row['file']
    expected.add(f)
    data = f.read_bytes()
    if len(data) != row['bytes'] or hashlib.sha256(data).hexdigest() != row['sha256']:
        raise ValueError(f)
if expected != {f for f in (root/'asset/vendor').rglob('*') if f.is_file()}:
    raise ValueError('Unexpected vendor contents')
name = "PanoramaViewer"
version = next(line.split('"')[1] for line in (root/'config/module.ini').read_text().splitlines() if line.startswith('version = '))
target = root/(name+'-'+version+'.zip')
with zipfile.ZipFile(target, 'w') as archive:
    for key in ['Module.php','config','src','asset','vendor-manifest.json','LICENSE','README.md','CHANGELOG.md','docs/guide.md','SECURITY.md','CONTRIBUTING.md']:
        entry = root/key
        for f in sorted(entry.rglob('*')) if entry.is_dir() else [entry]:
            if f.is_symlink() or not f.exists():
                raise ValueError(f)
            if f.is_dir():
                continue
            if f.name != 'LICENSE' and f.suffix not in {'.php','.ini','.md','.js','.css','.txt','.json','.html'}:
                raise ValueError(f)
            info = zipfile.ZipInfo(name+'/'+f.relative_to(root).as_posix())
            info.external_attr = 0o100644 << 16
            archive.writestr(info, f.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
print(hashlib.sha256(target.read_bytes()).hexdigest(), target.name)
