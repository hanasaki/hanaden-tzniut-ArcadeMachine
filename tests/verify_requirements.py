#!/usr/bin/env python3
"""Validate requirement contracts and mirror their suites without claiming execution."""
from pathlib import Path
import json
import os
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'specs' / 'strategies'
MIRROR = ROOT / 'tests' / 'requirements'
EXPECTED = {'strat': 6, 'moti': 10, 'driv': 10, 'feat': 12, 'spec': 34}

def inspect():
    nodes = {}
    counts = dict.fromkeys(EXPECTED, 0)
    errors = []
    global_case_ids = set()
    for source in sorted(BASE.rglob('*.md')):
        text = source.read_text()
        identity = re.search(r'^# (HAM-[A-Z]+-[A-Z0-9-]+)', text, re.M)
        kind = re.search(r'\.(strat|moti|driv|feat|spec)-', source.name)
        if not identity or not kind:
            errors.append(f'Invalid node identity/class: {source}')
            continue
        node_id = identity[1]
        if node_id in nodes:
            errors.append(f'Duplicate node: {node_id}')
        counts[kind[1]] += 1
        cases = []
        for line in text.splitlines():
            if line.startswith('| HAM-'):
                cells = [x.strip() for x in line.strip('|').split('|')]
                if len(cells) != 6 or any(not value for value in cells):
                    errors.append(f'Incomplete acceptance case: {source}: {line}')
                    continue
                if cells[0] in global_case_ids:
                    errors.append(f'Duplicate global case ID: {cells[0]}')
                global_case_ids.add(cells[0])
                if cells[-1] != 'NOT RUN':
                    errors.append(f'Unexpected fixture execution status: {source}: {cells[-1]}')
                cases.append(dict(zip(['case_id', 'input_action', 'expected', 'verification', 'validation', 'status'], cells)))
        if len(cases) < 2:
            errors.append(f'Positive/negative suites missing: {source}')
        links = []
        for target in re.findall(r'\]\(([^)]+\.md)\)', text):
            resolved = (source.parent / target).resolve()
            if not resolved.is_file():
                errors.append(f'Broken requirement link: {source}: {target}')
            elif BASE.resolve() in resolved.parents:
                links.append(str(resolved.relative_to(ROOT)))
        nodes[node_id] = {'id': node_id, 'class': kind[1], 'source': str(source.relative_to(ROOT)), 'cases': cases, 'related_sources': links, 'execution_status': 'NOT RUN'}
    if counts != EXPECTED:
        errors.append(f'Node inventory differs: {counts}, expected {EXPECTED}')
    if errors:
        raise ValueError('\n'.join(errors))
    return nodes, counts

def main():
    nodes, counts = inspect()
    for node in nodes.values():
        path = MIRROR / Path(node['source']).relative_to('specs').with_suffix('.suite.json')
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(node, indent=2) + '\n')
    summary = {'contract_structure': 'PASS', 'counts': counts, 'case_count': sum(len(n['cases']) for n in nodes.values()), 'game_runtime_execution': 'NOT RUN', 'verification': 'NOT RUN', 'validation': 'NOT RUN', 'rollup_rule': 'Run each node own suite and reference child executions by unique execution identity. Missing or failed required evidence leaves the parent unqualified.'}
    (ROOT / 'tests' / 'requirements-report.json').write_text(json.dumps(summary, indent=2) + '\n')
    print(json.dumps(summary))

def rollup(node_id, nodes, executions):
    """Evaluate own and descendant suites, counting each execution once."""
    node = nodes[node_id]
    levels = ['strat', 'moti', 'driv', 'feat', 'spec']
    by_source = {n['source']: n for n in nodes.values()}
    visited = set()
    required = set()

    def collect(current):
        if current['source'] in visited:
            return
        visited.add(current['source'])
        required.update(case['case_id'] for case in current['cases'])
        level = levels.index(current['class'])
        if level == len(levels) - 1:
            return
        for source in current.get('related_sources', []):
            child = by_source.get(source)
            if child and child['class'] == levels[level + 1]:
                collect(child)

    collect(node)
    accepted = {}
    for execution in executions:
        key = execution['execution_id']
        if key in accepted and accepted[key] != execution:
            raise ValueError('Conflicting execution identity: ' + key)
        accepted[key] = execution
    covered = {e['case_id'] for e in accepted.values() if e['verification'] == 'PASS' and e['validation'] == 'PASS'}
    failed = any(e['case_id'] in required and (e['verification'] == 'FAIL' or e['validation'] == 'FAIL') for e in accepted.values())
    return 'FAIL' if failed else 'PASS' if required <= covered else 'UNQUALIFIED'


def check_rollup():
    parent = {'source': 'specs/strategies/a/a.md', 'class': 'driv', 'related_sources': ['specs/strategies/z/b.md'], 'cases': [{'case_id': 'parent'}]}
    child = {'source': 'specs/strategies/z/b.md', 'class': 'feat', 'related_sources': [], 'cases': [{'case_id': 'child'}]}
    nodes = {'parent': parent, 'child': child}
    leaf = {'execution_id': 'r1', 'case_id': 'child', 'verification': 'PASS', 'validation': 'PASS'}
    own = {'execution_id': 'r2', 'case_id': 'parent', 'verification': 'PASS', 'validation': 'PASS'}
    assert rollup('parent', nodes, [leaf]) == 'UNQUALIFIED'
    assert rollup('parent', nodes, [leaf, own, leaf]) == 'PASS'
    assert rollup('parent', nodes, [dict(leaf, verification='FAIL'), own]) == 'FAIL'
    assert rollup('parent', nodes, [leaf, dict(own, validation='FAIL')]) == 'FAIL'
    try:
        rollup('parent', nodes, [leaf, dict(leaf, verification='FAIL')])
    except ValueError:
        pass
    else:
        raise AssertionError('Conflicting duplicate must fail')

if __name__ == '__main__':
    try:
        check_rollup()
        main()
    except (ValueError, OSError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
