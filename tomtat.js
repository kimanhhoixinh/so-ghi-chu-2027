// Tóm tắt nhanh: chạy ngay trên máy, không gửi gì đi, không tốn tiền.
// Máy KHÔNG tự viết chữ nào: nó chỉ cắt câu và cụm từ có sẵn trong abstract,
// nhận ra tên công nghệ, loại thí nghiệm và những câu có số liệu.
const TN_CN=[
 [/lipid nanoparticle|\bLNPs?\b/i,'LNP'],[/liposom/i,'Liposome'],[/niosom/i,'Niosome'],[/ethosom|transfersom/i,'Ethosome/transfersome'],
 [/exosom|extracellular vesicle/i,'Exosome / EV'],[/nanoemulsion|nano-emulsion/i,'Nanoemulsion'],
 [/solid lipid nanoparticle|\bSLNs?\b/i,'SLN'],[/nanostructured lipid carrier|\bNLCs?\b/i,'NLC'],
 [/\bPLGA\b|poly\(lactic/i,'PLGA'],[/micelle/i,'Micelle'],[/dendrimer/i,'Dendrimer'],[/nanogel/i,'Nanogel'],
 [/polymersome/i,'Polymersome'],[/chitosan/i,'Chitosan'],[/\bPEGylat|polyethylene glycol/i,'PEGylation'],
 [/albumin[- ]bound|nab-paclitaxel/i,'Albumin (nab)'],[/mesoporous silica|\bMSNs?\b/i,'Mesoporous silica'],
 [/gold nanoparticle|\bAuNPs?\b/i,'Gold nanoparticle'],[/iron oxide|\bSPIONs?\b|magnetic nanoparticle/i,'Iron oxide / magnetic'],
 [/metal[- ]organic framework|\bMOFs?\b/i,'MOF'],[/carbon nanotube|graphene/i,'Carbon / graphene'],
 [/quantum dot/i,'Quantum dot'],[/hydroxyapatite|calcium phosphate/i,'Calcium phosphate'],
 [/antibody[- ]drug conjugate|\bADCs?\b/i,'ADC'],[/peptide[- ]drug conjugate/i,'Peptide–drug conjugate'],
 [/aptamer/i,'Aptamer'],[/\bfolate\b|transferrin|\bRGD\b/i,'Targeting ligand'],
 [/cell membrane[- ]coat|membrane[- ]camouflag|biomimetic.{0,15}membrane/i,'Cell membrane coating'],
 [/\bAAV\b|adeno-associated|lentivir/i,'Viral vector'],[/\bGalNAc\b/i,'GalNAc'],[/ferritin/i,'Protein cage'],
 [/bacteri.{0,20}(deliver|therap)|phage/i,'Bacteria / phage'],
 [/hydrogel/i,'Hydrogel'],[/in situ (form|gel)/i,'In situ gel'],[/microsphere|microparticle/i,'Microsphere'],
 [/implantable|drug[- ]eluting implant|subcutaneous implant|implanted (device|depot|rod)/i,'Implant'],[/drug[- ]eluting stent/i,'Drug-eluting stent'],[/drug[- ]coated balloon/i,'Drug-coated balloon'],
 [/wafer|intratumoral implant/i,'Local wafer'],
 [/microneedle/i,'Microneedle'],[/transdermal|skin patch/i,'Transdermal'],[/iontophore/i,'Iontophoresis'],
 [/sonophore/i,'Sonophoresis'],[/intranasal|nasal (spray|deliver)/i,'Nasal'],[/sublingual|buccal/i,'Sublingual / buccal'],
 [/vaginal|rectal|suppositor/i,'Vaginal / rectal'],[/ocular|intravitreal|eye drop/i,'Ocular'],
 [/oral (deliver|administ|bioavailab)|per os/i,'Oral'],[/enteric[- ]coat/i,'Enteric coating'],
 [/osmotic pump|\bOROS\b/i,'Osmotic pump'],[/\bSEDDS\b|\bSNEDDS\b|self[- ]emulsif/i,'SEDDS / SNEDDS'],
 [/solid dispersion|amorphous dispersion/i,'Solid dispersion'],[/gastroretentive|gastric retention/i,'Gastroretentive'],
 [/cyclodextrin/i,'Cyclodextrin'],[/3D[- ]print/i,'3D printing'],
 [/\bMDI\b|metered[- ]dose inhal/i,'MDI'],[/dry powder inhal|\bDPIs?\b/i,'DPI'],[/nebuli[sz]/i,'Nebuliser'],
 [/inhal|pulmonary deliver/i,'Inhalation'],
 [/pH[- ]respons|pH[- ]sensitive/i,'pH-responsive'],[/thermo[- ]?respons|temperature[- ]sensitive/i,'Thermoresponsive'],
 [/enzyme[- ]respons|\bMMP-?\d/i,'Enzyme-responsive'],[/(redox|glutathione|\bGSH\b)[^.]{0,40}(respons|sensitive|trigger|cleav|degrad)|(respons|sensitive|cleavable)[^.]{0,20}(redox|glutathione|\bGSH\b)|disulfide (bond|link|bridge)/i,'Redox (GSH)'],
 [/photo[- ]?respons|light[- ]trigger|photothermal|photodynamic/i,'Light-responsive'],
 [/focused ultrasound|microbubble/i,'Focused ultrasound / microbubbles'],
 [/magnetic (targeting|guid)/i,'Magnetic guidance'],[/prodrug/i,'Prodrug'],
 [/circadian|chronotherap/i,'Chronotherapy'],[/microrobot|nanorobot|micromotor/i,'Micro/nanorobot'],
 [/microfluidic/i,'Microfluidics'],[/blood[- ]brain barrier|\bBBB\b/i,'Blood–brain barrier'],
 [/CRISPR|gene editing/i,'Gene editing'],[/machine learning|artificial intelligence|deep learning/i,'AI-designed'],
 [/mRNA[^.]{0,50}(deliver|vaccin|therap|transfect|encapsulat|\bLNP\b|lipid nanoparticle)|(deliver|vaccin|encapsulat|transfect|\bLNP\b|lipid nanoparticle)[^.]{0,50}mRNA/i,'mRNA'],[/\bsiRNA\b|RNA interference/i,'siRNA'],[/\bnanoparticle/i,'Nanoparticle']];
const TN_MO=[[/\bin vitro\b|cell (line|culture)|cytotox/i,'in vitro'],[/\bin vivo\b/i,'in vivo'],
 [/\bmice\b|mouse|murine/i,'chuột nhắt'],[/\brats?\b/i,'chuột cống'],[/rabbit|porcine|pig\b|canine|dog\b|sheep/i,'động vật lớn'],
 [/non[- ]human primate|monkey|macaque/i,'linh trưởng'],
 [/patients?|clinical trial|phase (I|II|III|1|2|3)\b|healthy volunteer/i,'trên người'],
 [/ex vivo|organoid|3D culture/i,'ex vivo / organoid']];
const TN_SO=/\d[\d.,]*\s?(%|-?fold|×|x\b|nm\b|µm|μm|mm\b|mg\b|µg|μg|ng\b|mM|µM|μM|nM|IU\b|mg\/kg|mg\/mL|h\b|hours?|days?|weeks?|months?)|IC50|EC50|AUC|Cmax|p\s?[<=]\s?0?\.\d|encapsulation efficiency|bioavailability of/i;
const TN_KL=/in conclusion|we conclude|these (results|findings|data)|this (study|work) (demonstrat|show|suggest|provide)|taken together|overall,|our (results|findings)|suggest(s|ing)? that|highlight/i;
function tachCau(s){return String(s||'').replace(/\s+/g,' ').trim()
 .split(/(?<=[.!?])\s+(?=[A-Z(“"0-9])/).map(x=>x.trim()).filter(x=>x.length>24)}
function tomNhanh(ab){const C=tachCau(ab);if(!C.length)return null;
 const t=C.join(' ');
 const cn=[];for(const[re,ten] of TN_CN)if(re.test(t)&&!cn.includes(ten))cn.push(ten);
 const mo=[];for(const[re,ten] of TN_MO)if(re.test(t)&&!mo.includes(ten))mo.push(ten);
 const so=C.filter(x=>TN_SO.test(x)).slice(0,2);
 const kl=[...C].reverse().find(x=>TN_KL.test(x))||(C.length>1?C[C.length-1]:'');
 return{muc:C[0],cn:cn.slice(0,5),mo,so,kl:kl===C[0]?'':kl,n:C.length}}

// Bài có đúng là về drug delivery không: tìm dấu hiệu ngay trong tên bài và abstract.
const DD_KW=[
 [/drug deliver|delivery system|deliver(y|ed|ing) (of|to)\b|nanomedicine|drug carrier/i,'drug delivery'],
 [/nanoparticle|nanocarrier|nanovesicle|nanoplatform/i,'nanoparticle'],
 [/liposom|lipid nanoparticle|\bLNPs?\b|micelle/i,'carrier'],
 [/(exosom|extracellular vesicle)[^.]{0,60}(deliver|cargo|load|carrier|encapsulat|drug|siRNA|mRNA)|(deliver|cargo|load|encapsulat|drug)[^.]{0,60}(exosom|extracellular vesicle)/i,'vesicle carrier'],
 [/controlled release|sustained release|burst release|release profile|release kinetic/i,'controlled release'],
 [/encapsulat|drug loading|loading (capacity|efficiency)|entrapment efficiency/i,'encapsulation'],
 [/hydrogel|microneedle|microsphere|scaffold|implantable|stent|transdermal|inhal|intranasal|oral administration|mucosal/i,'formulation or route'],
 [/targeted (deliver|therap)|targeting ligand|active targeting|tumou?r targeting/i,'targeting'],
 [/bioavailab|pharmacokinetic|biodistribution|\bAUC\b|\bCmax\b|plasma half-life/i,'PK or biodistribution'],
 [/prodrug|drug conjugate|antibody[- ]drug conjugate|\bADCs?\b|PEGylat/i,'conjugate'],
 [/formulation|excipient|dosage form|injectable depot/i,'formulation'],
 [/\bsiRNA\b|gene deliver|transfect|vaccine deliver|adjuvant/i,'nucleic acid or vaccine'],
 [/blood[- ]brain barrier[^.]{0,60}(deliver|penetrat|cross)|cross(ing)? the blood[- ]brain barrier/i,'BBB delivery']];
function ddDau(t,ab){const s=String(t||'')+' '+String(ab||''),o=[];
 for(const[re,n] of DD_KW)if(re.test(s)&&!o.includes(n))o.push(n);return o}
