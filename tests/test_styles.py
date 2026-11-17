import json
import pytest
import styles


def test_lists_two_styles():
    ids = {s['id'] for s in styles.load_styles()}
    assert ids == {'mr-motion', 'vox-collage'}


def test_get_unknown_style_raises_with_known_ids():
    with pytest.raises(KeyError) as e:
        styles.get_style('nope')
    assert 'mr-motion' in str(e.value) and 'vox-collage' in str(e.value)


def test_validate_reports_missing_keys():
    s = dict(styles.get_style('vox-collage'))
    del s['skill']
    assert any('skill' in m for m in styles.validate(s))


def test_new_style_folder_is_picked_up(tmp_path):
    d = tmp_path / 'video-styles' / 'x'
    d.mkdir(parents=True)
    (d / 'style.json').write_text(json.dumps({'id': 'x', 'name': 'X'}))
    assert [s['id'] for s in styles.load_styles(str(tmp_path))] == ['x']
