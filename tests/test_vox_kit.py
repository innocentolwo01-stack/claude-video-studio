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


def _black_bbox(png):
    from PIL import Image
    rgba = Image.open(png).convert('RGBA')
    bg = Image.new('RGBA', rgba.size, 'white')
    im = Image.alpha_composite(bg, rgba).convert('L')  # transparent pixels must not count as black
    xs, ys = [], []
    w, h = im.size
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            if im.getpixel((x, y)) < 60:
                xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def test_cover_image_not_stretched(tmp_path):
    for name in ('square', 'landscape'):
        png = still(GALLERY, 30, tmp_path / f'{name}.png', {'show': ['cover'], 'coverSrc': f'test-fixtures/{name}.png'})
        x0, y0, x1, y1 = _black_bbox(png)
        ratio = (x1 - x0) / (y1 - y0)
        assert 0.95 <= ratio <= 1.05, (name, ratio)


def test_mockup_shows_concept_tag():
    import subprocess
    from render import ROOT
    code = """
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {PosterMockup} from './kit-vox/mockups.jsx';
console.log(renderToStaticMarkup(React.createElement(PosterMockup, {t: 5, at: 0, x: 0, y: 0, w: 600, headline: 'FLY HOME', subject: {name: 'Ryanair'}})));
"""
    out = subprocess.run(['node_modules/.bin/esbuild', '--bundle', '--platform=node', '--format=esm', '--loader:.jsx=jsx', '--jsx=automatic',
                          '--external:remotion', '--external:react', '--external:react-dom', '--log-level=error'],
                         input=code, cwd=ROOT, capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    html = subprocess.run(['node', '--input-type=module'], input=out.stdout, cwd=ROOT, capture_output=True, text=True)
    assert 'not affiliated with Ryanair' in html.stdout, html.stderr[-1500:]
