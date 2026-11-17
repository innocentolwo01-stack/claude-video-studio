import json
import subprocess
import sys
import urllib.error
from pathlib import Path

import pytest
import fetch_photos as fp

FIX = Path(__file__).parent / 'fixtures'
ROOT = Path(__file__).resolve().parent.parent


@pytest.mark.parametrize('lic,ok', [('CC BY 2.0', True), ('cc by-sa 4.0', True), ('CC0', True), ('Public domain', True), ('pdm', True),
                                    ('by', True), ('by-sa', True), ('CC BY-NC 2.0', False), ('by-nd', False), ('', False), ('All rights reserved', False)])
def test_allowed_licences(lic, ok):
    assert fp.allowed(lic) is ok


def test_search_commons_parses_and_filters(monkeypatch):
    monkeypatch.setattr(fp, 'http_json', lambda url: json.loads((FIX / 'commons.json').read_text()))
    items = fp.search_commons('uganda airlines', 6)
    assert [i['title'] for i in items] == ['Uganda Airlines A330', 'Old plane']  # NC one dropped
    assert items[0]['author'] == 'Jane Doe' and items[0]['license'] == 'CC BY-SA 4.0'
    assert items[0]['url'].startswith('https://upload.wikimedia.org/')


def test_search_openverse_parses_and_filters(monkeypatch):
    monkeypatch.setattr(fp, 'http_json', lambda url: json.loads((FIX / 'openverse.json').read_text()))
    items = fp.search_openverse('kampala', 6)
    assert [i['title'] for i in items] == ['Kampala skyline']
    assert items[0]['license'] == 'CC BY 2.0'


def test_no_results_is_not_an_error(tmp_path, monkeypatch):
    def boom(url):
        raise urllib.error.URLError('offline')
    monkeypatch.setattr(fp, 'http_json', boom)
    assert fp.fetch('anything', 'p1', n=3, root=tmp_path) == []


def test_sources_md_appended(tmp_path, monkeypatch):
    monkeypatch.setattr(fp, 'http_json', lambda url: json.loads((FIX / 'commons.json').read_text()) if 'wikimedia' in url else {'results': []})
    monkeypatch.setattr(fp, 'download', lambda url, dest: Path(dest).write_bytes(b'img') or Path(dest))
    got = fp.fetch('uganda airlines', 'p1', n=6, root=tmp_path)
    assert len(got) == 2
    rows = [l for l in (tmp_path / 'projects' / 'p1' / 'SOURCES.md').read_text().splitlines() if l.startswith('| ') and 'wikimedia' in l]
    assert len(rows) == 2
    assert (tmp_path / 'public' / 'projects' / 'p1' / 'photos').is_dir()

