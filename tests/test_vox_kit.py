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


def _yellow(rgb):
    r, g, b = rgb
    return r > 200 and 160 < g < 225 and b < 110


def test_long_headline_stays_in_frame(tmp_path):
    from PIL import Image
    png = still(GALLERY, 60, tmp_path / 'h.png', {'subject': {'primary': '#14213D'}, 'show': ['bg', 'headline'],
                                                 'headline': ["IF I RAN UGANDA AIRLINES' ADS"]})
    im = Image.open(png).convert('RGB')
    w, h = im.size
    sc = w / 1080
    edge = [(x, y) for y in range(int(300 * sc), int(700 * sc)) for x in list(range(0, int(20 * sc))) + list(range(int(1060 * sc), w))]
    assert not any(_yellow(im.getpixel(p)) for p in edge)
    assert any(_yellow(im.getpixel((x, int(500 * sc)))) for x in range(w))  # the headline is actually there


def test_captions_render_apostrophe(tmp_path):
    from PIL import Image
    png = still(GALLERY, 45, tmp_path / 'c.png', {'subject': {'primary': '#14213D'}, 'show': ['bg', 'captions'], 'caption': "Airlines'"})
    im = Image.open(png).convert('RGB')
    sc = im.size[0] / 1080
    band = [im.getpixel((x, y)) for y in range(int(1450 * sc), int(1560 * sc)) for x in range(im.size[0])]
    assert sum(1 for p in band if sum(p) > 420) > 30  # caption glyph pixels (cream or yellow) on the dark strip
