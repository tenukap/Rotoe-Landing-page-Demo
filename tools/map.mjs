import fs from 'fs';
import {geoMercator,geoPath} from 'd3-geo';
import * as topo from 'topojson-client';
const t=JSON.parse(fs.readFileSync('node_modules/@highcharts/map-collection/countries/lk/lk-all.topo.json'));
const o=t.objects.default;
const fc=topo.feature(t,o), outline=topo.merge(t,o.geometries);
const W=620,H=1000;
const proj=geoMercator().fitExtent([[20,20],[W-20,H-20]],fc);
const path=geoPath(proj).digits(1);
const places={
 colombo:{name:'Colombo',lat:6.9271,lon:79.8612},
 nuwara:{name:'Nuwara Eliya',lat:6.9497,lon:80.7891},
 kandy:{name:'Kandy',lat:7.2906,lon:80.6337},
 sigiriya:{name:'Sigiriya',lat:7.9570,lon:80.7603},
 ella:{name:'Ella',lat:6.8667,lon:81.0466},
 galle:{name:'Galle',lat:6.0535,lon:80.2210},
 bentota:{name:'Bentota',lat:6.4210,lon:79.9950},
 yala:{name:'Yala',lat:6.3728,lon:81.5160},
 trinco:{name:'Trincomalee',lat:8.5874,lon:81.2152},
 arugam:{name:'Arugam Bay',lat:6.8395,lon:81.8345},
 jaffna:{name:'Jaffna',lat:9.6615,lon:80.0255}
};
const R=6371,rad=d=>d*Math.PI/180;
for(const k in places){const p=places[k];const [x,y]=proj([p.lon,p.lat]);p.x=+x.toFixed(1);p.y=+y.toFixed(1);
 const c=places.colombo,dl=rad(p.lat-c.lat),dn=rad(p.lon-c.lon),a=Math.sin(dl/2)**2+Math.cos(rad(c.lat))*Math.cos(rad(p.lat))*Math.sin(dn/2)**2;p.km=Math.round(2*R*Math.asin(Math.sqrt(a)));}
const districts=fc.features.map(f=>({n:f.properties.name,d:path(f)}));
// a lat/long graticule for a realistic chart feel
const grat=[];for(let lat=6;lat<=10;lat+=.5){const a=proj([79.4,lat]),b=proj([82.1,lat]);grat.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}H${b[0].toFixed(1)}`)}
for(let lon=79.5;lon<=82;lon+=.5){const a=proj([lon,5.8]),b=proj([lon,9.9]);grat.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}V${b[1].toFixed(1)}`)}
const labels=[];for(let lat=6;lat<=9.5;lat+=1){const a=proj([81.95,lat]);labels.push({t:lat+'°N',x:+a[0].toFixed(1),y:+a[1].toFixed(1)})}
fs.writeFileSync('map.json',JSON.stringify({W,H,outline:path(outline),districts,places,grat:grat.join(''),labels}));
console.log(fs.statSync('map.json').size, Object.entries(places).map(([k,p])=>k+':'+p.km+'km').join(' '));
