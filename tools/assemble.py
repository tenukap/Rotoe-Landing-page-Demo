import json
m=json.load(open('map.json'))
svg=['<svg viewBox="0 0 %d %d" role="img" aria-label="Map of Sri Lanka showing its 25 districts and helicopter routes from Colombo">'%(m['W'],m['H'])]
svg.append('<path class="grat" d="%s"/>'%m['grat'])
for l in m['labels']: svg.append('<text class="lat" x="%s" y="%s" text-anchor="end">%s</text>'%(l['x'],l['y']-4,l['t']))
for d in m['districts']: svg.append('<path class="dist" data-n="%s" d="%s"/>'%(d['n'],d['d']))
svg.append('<path class="coast" d="%s"/>'%m['outline'])
svg.append('</svg><p class="note">District boundaries and coordinates are real. Routes are drawn as simple arcs, not actual flight paths.</p>')
P={k:{'name':v['name'],'x':v['x'],'y':v['y'],'km':v['km']} for k,v in m['places'].items()}
t=open('template.html').read().replace('__MAP__',''.join(svg)).replace('__PLACES__',json.dumps(P,ensure_ascii=False))
open('../index.html','w').write(t)
print(len(t))
