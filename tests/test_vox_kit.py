from render import still, pixel, near, node_eval

GALLERY = 'projects/vox-gallery/index.jsx'


def test_palette_defaults_on_bad_subject():
    out = node_eval("import {palette} from './kit-vox/tokens.js'; console.log(palette({primary: 'nope'}).primary)")
    assert out == '#B8312A'


def test_palette_uses_valid_subject_colours():
    out = node_eval("import {palette} from './kit-vox/tokens.js'; const p = palette({primary: '#1f5c3a', secondary: '#FCDC04'}); console.log(p.primary + ' ' + p.secondary)")
    assert out.upper() == '#1F5C3A #FCDC04'


def test_gallery_bg_uses_subject_primary(tmp_path):
    png = still(GALLERY, 30, tmp_path / 'bg.png', {'subject': {'primary': '#1F5C3A'}, 'show': ['bg']})
    assert near(pixel(png, 540, 1000), (31, 92, 58), 30)


def test_torncard_renders_paper_at_centre(tmp_path):
    png = still(GALLERY, 30, tmp_path / 'card.png', {'subject': {'primary': '#1F5C3A'}, 'show': ['bg', 'card']})
    assert near(pixel(png, 540, 960), (0xFB, 0xF7, 0xEE), 30)
