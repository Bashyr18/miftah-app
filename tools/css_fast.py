"""Makes the release stylesheet cheap to match, without changing what it says.

A browser files each rule under the id, class or tag its last part ends with, and only looks at the rules filed under what an element has.
A rule that ends in a list, such as  .view :is(.a,.b) , has no such name, so the browser tries it on every element of every page.
This writes that rule as  .view .a, .view .b . The weight of :is() is the weight of its heaviest entry; a lighter entry is written with
no weight of its own plus the missing weight, so the order in which rules win stays exactly the same.
Used by tools/bundle.py. The source files keep the short form."""
import re
from itertools import product


def split(s, sep=','):
    out, depth, cur, q = [], 0, '', ''
    i = 0
    while i < len(s):
        x = s[i]
        if x == '\\':
            cur += s[i:i + 2]; i += 2; continue
        if q:
            if x == q: q = ''
        elif x in '"\'': q = x
        elif x in '([': depth += 1
        elif x in ')]': depth -= 1
        if x == sep and not depth and not q: out.append(cur); cur = ''
        else: cur += x
        i += 1
    return out + [cur]


def last_compound(sel):
    """index where the last compound of a selector starts"""
    depth, q, start, i = 0, '', 0, 0
    while i < len(sel):
        x = sel[i]
        if x == '\\': i += 2; continue
        if q:
            if x == q: q = ''
        elif x in '"\'': q = x
        elif x in '([': depth += 1
        elif x in ')]': depth -= 1
        elif not depth and x in ' >+~': start = i + 1
        i += 1
    return start


TOK = re.compile(r'::?[-\w]+|\.(?:\\.|[-\w\u0080-\uffff])+|#(?:\\.|[-\w])+|\[|\*|[a-zA-Z][-\w]*|[-\w]+')


def parts(comp):
    """a compound as its simple selectors: [text, name, argument]"""
    out, i = [], 0
    while i < len(comp):
        m = TOK.match(comp, i)
        if not m: return None
        t, i = m.group(0), m.end()
        arg = None
        if t == '[' or (i < len(comp) and comp[i] == '(' and t[0] == ':'):
            o, c = ('[', ']') if t == '[' else ('(', ')')
            j, depth, q = (i - 1 if t == '[' else i), 0, ''
            b = j
            while j < len(comp):
                x = comp[j]
                if q:
                    if x == q: q = ''
                elif x in '"\'': q = x
                elif x == o: depth += 1
                elif x == c:
                    depth -= 1
                    if not depth: break
                j += 1
            arg = comp[b + 1:j]; i = j + 1
            out.append([('[' + arg + ']') if t == '[' else t + '(' + arg + ')', t, arg])
        else: out.append([t, t, None])
    return out


def weight(sel):
    """(ids, classes, tags) of one selector"""
    a = b = c = 0
    for comp in re.split(r'\x00', _compounds(sel)):
        if not comp: continue
        for text, name, arg in parts(comp) or []:
            if name[0] == '#': a += 1
            elif name[0] in '.[': b += 1
            elif name.startswith('::') or name in (':before', ':after'): c += 1
            elif name in (':is', ':not', ':has'):
                w = max(weight(x) for x in split(arg)); a += w[0]; b += w[1]; c += w[2]
            elif name == ':where': pass
            elif name[0] == ':':
                b += 1
            elif name != '*': c += 1
    return a, b, c


def _compounds(sel):
    out, depth, q, i = '', 0, '', 0
    while i < len(sel):
        x = sel[i]
        if x == '\\': out += sel[i:i + 2]; i += 2; continue
        if q:
            if x == q: q = ''
        elif x in '"\'': q = x
        elif x in '([': depth += 1
        elif x in ')]': depth -= 1
        out += '\x00' if (not depth and not q and x in ' >+~') else x
        i += 1
    return out


def named(ps): return any(n[0] in '.#' or (n[0].isalpha()) for _, n, _ in ps)


def widen(sel):
    """one selector -> the same meaning, each ending in a name where that is possible"""
    k = last_compound(sel); head, ps = sel[:k], parts(sel[k:])
    if not ps or named(ps): return [sel]
    lists = [i for i, p in enumerate(ps) if p[1] in (':is', ':where') and len(split(p[2])) > 1]
    if not lists: return [sel]
    n = lists[0]; zero = ps[n][1] == ':where'
    args = split(ps[n][2]); top = (0, 0, 0) if zero else max(weight(x) for x in args); out = []
    for x in args:
        rest = ''.join(p[0] for i, p in enumerate(ps) if i != n)
        plain = last_compound(x) == 0
        if zero: one = ':where(%s)' % x
        elif weight(x) == top: one = x if plain else ':is(%s)' % x
        else: one = ':where(%s)' % x + ':not(#_)' * top[0] + ':not(._)' * top[1] + ':not(_)' * top[2]
        out.append(head + one + rest)
    return out


def rule(prelude):
    if '::' in prelude and ':is(' not in prelude and ':where(' not in prelude: return prelude
    if ':is(' not in prelude and ':where(' not in prelude: return prelude
    out = []
    for s in split(prelude):
        for y in widen(s):
            if y not in out: out.append(y)
    return ','.join(out)


def fast(css):
    """walks minified css: only the selectors before a declaration block are touched"""
    out, i, n = [], 0, len(css)
    while i < n:
        j, q = i, ''
        while j < n:
            x = css[j]
            if x == '\\': j += 2; continue
            if q:
                if x == q: q = ''
            elif x in '"\'': q = x
            elif x in '{};': break
            j += 1
        if j >= n: out.append(css[i:]); break
        head = css[i:j]
        if css[j] != '{': out.append(css[i:j + 1]); i = j + 1; continue
        if head.lstrip().startswith('@'):
            if re.match(r'\s*@(?:-webkit-)?(keyframes|font-face|page|property|counter-style)', head):
                e = _close(css, j); out.append(css[i:e + 1]); i = e + 1
            else: out.append(css[i:j + 1]); i = j + 1
            continue
        e = _close(css, j); out.append(rule(head) + css[j:e + 1]); i = e + 1
    return ''.join(out)


def _close(css, j):
    depth, q = 0, ''
    while j < len(css):
        x = css[j]
        if x == '\\': j += 2; continue
        if q:
            if x == q: q = ''
        elif x in '"\'': q = x
        elif x == '{': depth += 1
        elif x == '}':
            depth -= 1
            if not depth: return j
        j += 1
    return j


if __name__ == '__main__':
    assert weight('html[lang=en] .th h1') == (0, 2, 2)
    assert widen('.a :is(.b,.c):hover') == ['.a .b:hover', '.a .c:hover']
    assert widen('.a :is(.b,h1)') == ['.a .b', '.a :where(h1):not(._)']
    assert widen('.a:is(.b,.c)') == ['.a:is(.b,.c)']
    assert widen('p :is(.x .y,.z .w)') == ['p :is(.x .y)', 'p :is(.z .w)']
    assert fast('@media (min-width:1px){.a>:is(b,i){c:d}}.x{y:z}') == '@media (min-width:1px){.a>b,.a>i{c:d}}.x{y:z}'
    print('css_fast: ok')
