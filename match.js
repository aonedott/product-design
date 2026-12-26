/* PPMATCH(text, paper, msText) -> lesson id or null. Keyword rules per lesson, no question text. */
(function(g){
// id*kind paper:weight regex;... (m material, p process, f finish)
var R=String.raw`
properties 1:5 (define|state|describe|meaning).{0,60}(propert(y|ies)\b.{0,40})?\b(malleability|ductility|elasticity|plasticity|toughness|hardness|(tensile|compressive|shear|torsional|bending) strength|density|(thermal|electrical) conductivity|thermal expansion|transparen\w+|translucen\w+|opa(que|city));4 (mechanical|physical) propert
metals*m 1:5 (high|medium) carbon steel|high speed steel|hss\b|die steel|tool steel|stainless steel|cast iron|pewter|duralumin|brass\b|bronze\b|copper\b|titanium\b|gold\b\b|tin\b;3 (low carbon|mild) steel|alumin?ium|zinc\b;5 non-?ferrous|ferrous|alloys?\b;5 metal stock forms?
metal-structure 1:7 anneal|normalis|case.?harden|carburi[sz]|temper|quench|work.?harden|heat treatment;5 (grain|crystal|metal) structure;3 hardening
testing 1:7 (hardness|tensile|toughness|impact|corrosion|malleability|ductility|conductivity|workshop|materials?|bend) test|izod|charpy|brinell|rockwell|vickers|tensometer|janka;5 (non-?)?destructive test|ultrasonic|x-?ray;4 property (being|that is) tested|test (specimen|piece)
woods*m 1:6 (pine|spruce|douglas fir|redwood|cedar|larch|oak|ash|mahogany|teak|birch|beech)\b;5 mdf\b|medium density fibre ?board|plywood|chipboard|flexi-?ply|(hard|soft)woods?\b|manufactured board;3 veneers?\b|stock forms? of (timber|wood)
timber 1:6 season(ing|ed)|kiln|felling|felled|moisture content|hygroscopic;4 planed square edge|pse\b;3 glulam
papers*m 1:6 (layout|tracing|bleed.?proof|cartridge|watercolour|photo) paper|corrugated|mount board|bleached|foil.?(backed|lined)|paper pulp|gsm\b|paper.?making|pulp(ing)?\b;3 (carton|paper|card)[ -]?board|laminated card|paper.based
sheet*m 1:7 foam ?board|(fluted|corrugated|translucent) (polypropylene|pp|polymer)|correx|plastazote|cellulose acetate|ldpe (sheet|film);6 styrofoam|polymer (sheet|film)
polymers*m 1:5 polypropylene|pp\b|high impact polystyrene|hips\b|acrylonitrile|abs\b|pmma\b|polymethyl|nylon\b|polyamide|pvc\b|polyvinyl|pet\b|polyethylene|hdpe\b|ldpe\b|(urea|melamine) formaldehyde|polyester resin|epoxy resin|polycarbonate;3 acrylic\b|thermoplastics?\b;5 thermoset|cross-?link;6 (polymer )?additives?\b|plasticiser|fillers?\b|uv stabilis|antioxidant|antistatic;6 polymer stock form
elastomers*m 1:6 elastomer|silicone\b|neoprene;5 tpes?\b|rubber\b
biopolymers*m 1:7 bio-?batch|bio-?degradable (polymer|plastic|bag|packag)|biopol|(corn|potato) ?starch|(oxy|photo|hydro)-?degrad|bio-?(polymer|plastic)|ph[ab]\b|lactide|compostable;5 polylactic|polylactide|pla\b
composites*m 1:7 composites?\b|(cfrp|grp)\b|(carbon|glass) ?(fibre )?reinforced|carbon fibre|fibreglass|tungsten carbide|concrete|fibre cement;3 glulam|lay-?up
smart*m 1:7 smart material|shape memory|nitinol|sma\b|(thermo|photo)chrom(at)?ic|phosphorescent|electroluminescent|piezo;3 stimul(us|i)\b;2 smart\b
modern*m 1:7 kevlar|aramid|precious metal clay|pmc\b|polymorph|(high.?density )?model(l)?ing foam;3 modern materials?
metal-forming*p 1:7 press.?form|(deep|cup).?drawing|cupping|drop forg|forg(ing|ed)\b|spinning|sand cast|die.?cast|investment cast|lost wax|press brake|(hot|cold) (rolling|rolled|form);4 cast(ing)?\b|(metal|steel).{0,60}(could|can|would) be (formed|bent)
metal-joining*p 1:7 (mig|tig)\b|spot weld|oxy-?acetylene|braz(ing|ed)|(soft |hard |silver )?solder|rivet|self-tapping|machine screw;4 weld(ing|ed|s)?\b;3 nuts? and bolts?|flux
wasting*p 1:7 (flame|plasma)[ -]cut|milling (machine|cutter)|milling\b|punch(ing|ed)|blanking|centre lathe|metal (turning|wasting);3 laser.?cut|stamping
wood-joints*p 1:8 dovetail|(comb|finger|housing|half-?lap|dowel|mortise|mitre|butt) ?(and tenon )?joint|mortise|tenon|(traditional )?wood(work(ing)?)? joint|knock.?down|kd\b|cam (lock|fitting);4 (manual|hand|traditional) wood ?work|pilot hole
wood-forming*p 1:8 steam.?bend|laminat(ing|ed|ion)( of)? (wood|timber|veneer|ply)|vacuum bag|former.{0,20}veneer|veneer.{0,40}laminat|(wood|bowl) turning;4 rout(er|ing)\b|turn(ed|ing).{0,40}(wood|bowl)|wood.{0,30}\bturn(ed|ing)|bending (wood|timber)
polymer-processes*p 1:7 (injection|blow|rotational(ly)?|compression|vacuum)[ -]?(mould|form)|thermoform|line.?bend|polymer extrusion|extru(sion|ded).{0,40}(polymer|pvc)|calendering;5 extru(sion|ded)|draft angle|undercut|lay-?up
card-forming*p 1:8 die.?cut|creas(ing|ed)|scoring\b|(shap|fold|form|bend)ing (of )?(paper|card|board)
adhesives*p 1:7 adhesive|pva\b|glues?\b|solvent cement|tensol;7 jigs?\b|fixtures?\b
metal-finishes*f 1:7 galvanis|anodis|electroplat|(chrome|zinc|nickel|silver)[ -]plat|powder.?coat|dip.?coat|pvd|cathodic|metal finish
wood-finishes*f 1:8 danish oil|teak oil|tanalis|pressure.treat|(polyurethane|acrylic) varnish|wood(en)? (finish|stain|preservative);5 varnish(ed)?.{0,40}(wood|timber)|(finish|stain|wax|preservative).{0,30}(wood|timber)
polymer-finishes*f 1:8 gel.?coat|over-?mould|polymer finish;4 pigments?\b.{0,40}(polymer|resin)|(self|sprayed?).?finish.{0,30}(polymer|abs)
printing*p 1:8 (screen|litho\w*|offset|flexo\w*|digital(ly)?)[ -]?(process )?print|lithograph|flexograph|(printing|print) (process|method)|emboss|deboss|foil block|(spot|uv) varnish|encapsulat|cmyk\b
scales 1:7 one-?off production|batch production|mass production|continuous production|bespoke|unit production|quick response|vertical (in-house|production)|vertical.{0,12}in-house|(scale|level|volume)s? of production|economies of scale;5 (large|small)[- ]scale (production|manufactur)|in-house production;3 mass.produced
systems 1:8 electronic point of sale|epos\b|kanban|just.in.time|jit\b|cell(ular)? (production|manufactur)|flexible manufactur|fms\b|master production|mps\b|ppc\b|production,? planning|computer integrated|cim\b|automated guided|rfid\b;7 bought.?in|standard(ised)? components?|sub-?assembl
cadcam 1:7 finite element|fea\b|cfd\b|(manufacturing|virtual|machin\w+|computer) (simulation|test)|g-?code|computer.?aided (design|manufactur)|cad\b;6 rapid prototyp|laser.?cut|3dprint|(fdm|sla|sls)\b|virtual modelling;4 cnc\b|computer numerical|plotter|cam\b;2 simulation
efficiency 1:7 nesting|tessellat|miniaturis|reduc\w+ .{0,20}(material|waste)|material waste|material (usage|efficiency);4 minimis\w+ waste|efficient use of
development 1:6 critical(ly)? assess|product (development|analysis)|existing products?|design specification|physical (and virtual )?prototyp;6 anthropometr|ergonomic
inclusive 1:8 inclusiv|disabilit|visual(ly)? impair|arthriti|wheelchair|(elderly|older) (users|people)
safety 1:8 health and safety|coshh\b|risk assess|riddor\b|consumer (protection|rights)|sale of goods|lion mark|en ?71|toys?.{0,60}\bsafe(ty)?\b|safe\w* .{0,40}\b(toys?|children)
ip 1:8 copyright|design right|patent|trade ?mark|open.?(source )?design|intellectual property
manufacture 1:8 snap.?fit|(ribs?|webs?) |moulded boss|design(ed|ing)? for (manufactur|disassembl|assembl|maintenance|repair)|disassembl|software update|(ongoing|product) maintenance
feasibility 1:8 feasibility|break.?even|takt|bottleneck|cycle time|(in)?direct costs
marketing 1:8 rebrand|brand(ing|s)?\b|corporate identity|social media|viral market|global market|entrepreneur|advertis;4 market(ing)? (their|its|a|the) |marketing\b
communication 1:8 orthographic|exploded|isometric|oblique|perspective drawing|(drawing|projection) (type|method|technique)s?|sectional (view|drawing)|rendering|working drawing
arts-crafts 2:9 art deco|art nouveau|arts (and|&) crafts|william morris|mackintosh
modernism 2:8 bauhaus|modernis[tm]|memphis|gropius|form (ever )?follows function;7 post-?modern(is[tm])?;3 design (movement|style)
starck-dyson 2:9 starck|dyson\b|calvert|juicy salif
rams-eames 2:9 rams\b|eames\b|brandt|braun\b
war-utility 2:9 utility (furniture|scheme|mark)|(second|first) world war|world war|wartime|ration(ing|ed)|design council
technology 2:8 micro-?electronic|transistor|semiconductor|graphene|nano-?material|technological (development|advance|change)s?|miniaturis
new-methods 2:8 robot|cobot|generative design|mass customis|personalis|customis(e|ed|ation)\b|internet of things
ethics 2:8 social,? (and )?moral|moral|(un)?ethic|fair.?trade|csr\b|cultur(al|e)\b|exploit;3 social (issue|responsib)
lifecycle 2:9 product life ?cycle|plc\b|obsolescence|decline in|(growth|maturity|decline) (stage|phase)
iterative 2:8 iterative|user.cent(re|er)d|ucd\b|percentile;6 anthropometr|(define|term|mean).{0,30}ergonomic;2 ergonomic
research 2:8 (primary|secondary|quantitative|qualitative|market|user) (and secondary )?(research|data|investigat)|research method|questionnaire|focus group|interviews?\b|mood ?board|survey
design-stages 2:8 design (specification|brief)|specification (point|criteri)|cutting list|design problem|stages of (the )?design
prototypes 2:7 prototyp\w+|proof of concept;3 (scale|physical|virtual|block) model
methodologies 2:8 design method(ology|ologies)|human.cent(re|er)d|systems?.(driven|thinking)|biomimic|sustainable design
product-testing 2:7 critical analysis|product recall|recall(ed)?\b|test(ing)? (procedure|method|strateg)|(performance|product|consumer|safety|crash) test|anechoic|ukas\b|wind tunnel;4 test(s|ed|ing)?\b.{0,60}\bsafe
feedback 2:8 (user|client|third.party|customer|consumer|market) (feedback|testing|trial)|feedback\b|third.party;6 evaluat\w* (a |the |of )?(final |finished )?(prototype|product)s?\b|test market
workshop 2:8 safety (precaution|rule|procedure|check)|safe working|(pillar|bench) drill|band ?saw|ppe\b|rpe\b|protective equipment|machine safety|(hazard|precaution|safely|control measure)s?.{0,60}(machine|lathe|workshop|tool)
accuracy 2:7 (measuring|marking.out) (device|tool|equipment|instrument)|datum|go.?no-?go|toleranc|vernier|micrometer|calliper|marking out|dimensional (in)?accura;6 jigs?\b|templates?\b|accura(cy|te|tely)\b
efficiency2 2:8 (reduce|improve|shorten) .{0,20}(lead time|time to market|time from)|sub-?assembl;5 (improve|increase)\w* .{0,20}efficiency|nesting|tessellat
quality-systems 2:8 quality assurance;9 quality assurance.{0,40}quality control|kaizen|total quality|tqm\b|scrum\b|six sigma|dmaic|agile\b;4 project management
cpa 2:9 critical path|gantt|flow ?chart|pert\b|cp[an]\b
quality-control 2:8 quality control|qc\b|laser scan|probe|cmm\b|non-?destructive|x-?ray|ultraso|quality check|(risk|number|reduc\w+) .{0,12}(of )?(defect|fault)
sustainability 2:7 carbon footprint|deforest|pollut|micro-?plastic|throw-?away|single.use|climate change|greenhouse|deposit return|environmental issue;6 sustainab|environmental impact|impact on the env
circular 2:8 circular economy|cradle.to.cradle|c2c\b|upcycl|(six|6) ?rs?\b|nutrient|(primary|secondary|tertiary) recycl;5 repair(s|ed|ing|able)?\b|recycl(ed|e|ing)\b|reus(e|ed|able|ing)\b|end.of.life
waste-lca 2:8 life ?cycle (assessment|analysis)|lca\b|waste (hierarchy|management)|product miles|global (supply|manufactur)\w*|raw materials.{0,60}dispos;7 environmental impact.{0,80}(pack|cup|bottle|component|product)|packag\w+.{0,60}environment|(reduce|amount of) .{0,20}packaging;3 supply chain|landfill
energy 2:8 (renewable|wind|solar|tidal|wave|geothermal|hydro\w*|biomass|nuclear) (energy|power|source)|fossil fuel|energy source|photovoltaic
standards 2:8 bsi\b|iso\b|(british|international) standard|standards are|kite ?mark|ce mark|ukca\b
directives 2:8 rohs\b|weee\b|hazardous substances|waste electrical|directive|legislation
ecolabels 2:9 eco-?.?label|energy (label|rating|star)|fsc\b|pefc\b|mobius|(recycling|polymer) (symbol|code)|identification code;6 label(s|ling)\b`;
var rules=[],B={m:/(suitab|appropriate|why|reason|used|application|made from|named?|identify|classification)[^.]{0,60}materials?\b|materials?\b[^.]{0,30}(suitab|appropriate|choice|used)|why [^.]{0,60}(is|are|has been|was) (often |commonly )?(used|a |an )/i,
p:/(manufactur\w+|production|forming|joining|moulding|making) (method|process|technique)|\b(process|stages|steps|methods?|techniques?|procedures?)\b|how [^.]{0,40}(manufactured|made|produced|formed)|(moulding|forming|casting|forging)\b[^.]{0,30}(suitab|appropriate)/i,
f:/\bfinish(es|ing|ed)?\b|\bcoat/i};
R.trim().split('\n').forEach(function(l){
var h=l.match(/^([\w-]+)(?:\*(\w))? (\d):(.*)$/);
rules.push({id:h[1],k:h[2],n:+h[3],r:h[4].split(/;(?=\d )/).map(function(x){return[+x[0],new RegExp('\\b(?:'+x.slice(2)+')','i')]})});
});
var CMD='(?:explain|describe|discuss|analy[sz]e|evaluate|compare|state|give|name|identify|outline|define|justify|calculate|complete|plot|suggest|select|show (?:that|how)|using|use |with reference|what|why|how|which|fully|draw|sketch|estimate)';
function focus(t){var m,i=-1,re=new RegExp('(?:^|[.:?\\]]\\s*|\\s(?=[A-Z]))'+CMD+'\\b','gi');
while(m=re.exec(t)){var c=t[m.index+m[0].search(/[a-z]/i)];if(c&&c===c.toUpperCase()){i=m.index;break}}
return i<0?t:t.slice(i)}
var MATHS=/\bcalculate|\bplot the\b|complete the (histogram|graph|cumulative|table|chart)|\bhow many\b|\bshow that\b|\bwork out\b|\bprobability\b/i,
TAUGHT={cpa:1,feasibility:1,testing:1};
g.PPMATCH=function(text,paper,ms){
text=String(text||'').replace(/[\u2018\u2019]/g,"'").replace(/[\u2010-\u2014]/g,'-').replace(/\s+/g,' ').replace(/3-?D[- ]print/gi,'3dprint');
ms=String(ms||'').replace(/\s+/g,' ').slice(0,6000);
var f=focus(text),maths=/materials?( used)?,? and (the )?(manufactur|process)/i.test(f)||MATHS.test(f)&&!/\b(describe|explain)\b/i.test(f),two=/\bcompare\b|\b(two|three|both|each)\b[^.]{0,40}\bshown|\b(two|three|both) \w+ ?\w* ?(stands|chairs|products|holders|toys)\b/i.test(f),a=[];
rules.forEach(function(u){
var s=0,best=0;
u.r.forEach(function(x){var v=x[1].test(f)?x[0]:x[1].test(text)?x[0]*.55:0;s+=v;best=Math.max(best,v)});
if(!s||maths&&!TAUGHT[u.id])return;
s=best+(s-best)*.4;
if(u.k)s*=B[u.k].test(f)?1.25:1;
if(u.k=='m'&&/manufactur\w+ (process|method)/i.test(f)&&!/material/i.test(f))s*=.6;
if(paper&&+paper!==u.n)s*=.75;
if(ms)u.r.forEach(function(x){if(x[1].test(ms))s+=x[0]*.04});
a.push([s,u.id]);
});
a.sort(function(x,y){return y[0]-x[0]});
g.PPMATCH.last=a.slice(0,4);
if(!a.length||a[0][0]<(two?4.7:4))return null;
if(a[1]&&a[0][0]-a[1][0]<(two?1.2:.35))return null;
return a[0][1];
};
})(typeof window!=='undefined'?window:globalThis);
