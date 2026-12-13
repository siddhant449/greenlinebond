import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
src, out, opsz = sys.argv[1], sys.argv[2], float(sys.argv[3])
f = TTFont(src)
print('axes', [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in f['fvar'].axes])
feats = sorted(set(fr.FeatureTag for fr in f['GSUB'].table.FeatureList.FeatureRecord)); print('GSUB', ' '.join(feats))
g = instancer.instantiateVariableFont(f, {'opsz': opsz})
tmp = out + '.tmp.ttf'; g.save(tmp)
# Google's "latin" unicode-range
U = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+20B9,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD"
opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']; opts.name_IDs = ['*']; opts.notdef_outline = True
font = subset.load_font(tmp, opts)
s = subset.Subsetter(opts); s.populate(unicodes=subset.parse_unicodes(U)); s.subset(font)
subset.save_font(font, out, opts)
import os; os.remove(tmp); print(out, os.path.getsize(out))
