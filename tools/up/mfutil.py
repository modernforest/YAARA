import re
def endval(t, i):
    # i at first char of value; return index after value
    c = t[i]
    if c in '{[':
        depth = 0; q = None; k = i
        while k < len(t):
            ch = t[k]
            if q:
                if ch == '\\': k += 2; continue
                if ch == q: q = None
            elif ch in '\'"`': q = ch
            elif ch in '{[': depth += 1
            elif ch in '}]':
                depth -= 1
                if depth == 0: return k + 1
            k += 1
    if c in '\'"':
        k = i + 1
        while True:
            if t[k] == '\\': k += 2; continue
            if t[k] == c: return k + 1
            k += 1
    raise ValueError('bad value at %d' % i)

