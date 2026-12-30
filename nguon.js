// Nguồn trích dẫn cho các mô tả trong bản đồ công nghệ.
// Claude ghi theo hiểu biết đến 2026, ưu tiên tạp chí IF > 10 và các bài mốc.
// CHƯA được kiểm tự động: mỗi mục có liên kết tìm trên PubMed để bạn tự xác nhận.
// Dạng: 'Tên nhóm hoặc công nghệ': [[tác giả, tạp chí, năm, tên bài], ...]
const NG0={
'Nano vô cơ và kim loại':[['Mitchell MJ và cs','Nature Reviews Drug Discovery',2021,'Engineering precision nanoparticles for drug delivery'],['Croissant JG và cs','Advanced Materials',2017,'Degradability and clearance of silicon, organosilica, silsesquioxane, silica mixed oxide, and mesoporous silica nanoparticles']],
'Nhắm đích chủ động':[['Dumontet C và cs','Nature Reviews Drug Discovery',2023,'Antibody-drug conjugates come of age in oncology'],['Rosenblum D và cs','Nature Communications',2018,'Progress and challenges towards targeted delivery of cancer therapeutics']],
'Nguỵ trang sinh học':[['Fang RH và cs','Nature Reviews Clinical Oncology',2023,'Cell membrane-derived nanomaterials for biomedical applications'],['Herrmann IK và cs','Nature Nanotechnology',2021,'Extracellular vesicles as a next-generation drug delivery platform']],
'Dẫn gen và axit nucleic':[['Paunovska K, Loughrey D, Dahlman JE','Nature Reviews Genetics',2022,'Drug delivery systems for RNA therapeutics'],['Hou X và cs','Nature Reviews Materials',2021,'Lipid nanoparticles for mRNA delivery']],
'Vượt hàng rào sinh học':[['Terstappen GC và cs','Nature Reviews Drug Discovery',2021,'Strategies for delivering therapeutics across the blood-brain barrier'],['Lieleg O, Ribbeck K','Trends in Cell Biology',2011,'Biological hydrogels as selective diffusion barriers']],
'Nano miễn dịch và theranostic':[['Irvine DJ, Dane EL','Nature Reviews Immunology',2020,'Enhancing cancer immunotherapy with nanomedicine'],['Lammers T và cs','Accounts of Chemical Research',2011,'Theranostic nanomedicine']],
'Qua da, niêm mạc và hô hấp':[['Prausnitz MR, Langer R','Nature Biotechnology',2008,'Transdermal drug delivery'],['Newman SP','Advanced Drug Delivery Reviews',2018,'Delivering drugs to the lungs: the history of repurposing in the treatment of respiratory diseases']],
'Kháng thể nano (nanobody)':[['Muyldermans S','Annual Review of Biochemistry',2013,'Nanobodies: natural single-domain antibodies'],['Scully M và cs','New England Journal of Medicine',2019,'Caplacizumab treatment for acquired thrombotic thrombocytopenic purpura']],
'Nhắm đích kép':[['Kibria G và cs','Journal of Controlled Release',2013,'Dual-ligand modification of PEGylated liposomes shows better cell selectivity and efficient gene delivery'],['Rosenblum D và cs','Nature Communications',2018,'Progress and challenges towards targeted delivery of cancer therapeutics']],
'Nhắm đích nội bào (ty thể, nhân)':[['Zielonka J và cs','Chemical Reviews',2017,'Mitochondria-targeted triphenylphosphonium-based compounds: syntheses, mechanisms of action, and therapeutic and diagnostic applications'],['Pei D, Buyanova M','Bioconjugate Chemistry',2019,'Overcoming endosomal entrapment in drug delivery']],
'Hồng cầu mang thuốc':[['Villa CH và cs','Advanced Drug Delivery Reviews',2016,'Red blood cells: supercarriers for drugs, biologicals, and nanoparticles'],['Hu CM, Zhang L và cs','Proceedings of the National Academy of Sciences',2011,'Erythrocyte membrane-camouflaged polymeric nanoparticles as a biomimetic delivery platform']],
'Tế bào miễn dịch làm xe chở':[['Anselmo AC, Mitragotri S','Journal of Controlled Release',2014,'Cell-mediated delivery of nanoparticles: taking advantage of circulatory cells to target nanoparticles'],['Combes F và cs','Advanced Drug Delivery Reviews',2021,'Immune cells as tumor drug delivery vehicles']],
'siRNA và ASO':[['Setten RL, Rossi JJ, Han SP','Nature Reviews Drug Discovery',2019,'The current state and future directions of RNAi-based therapeutics'],['Crooke ST và cs','Nature Biotechnology',2017,'Antisense technology: an overview and prospectus']],
'Vaccine mRNA':[['Pardi N và cs','Nature Reviews Drug Discovery',2018,'mRNA vaccines - a new era in vaccinology'],['Polack FP và cs','New England Journal of Medicine',2020,'Safety and efficacy of the BNT162b2 mRNA Covid-19 vaccine']],
'CRISPR–Cas dạng RNP':[['Wei T và cs','Nature Communications',2020,'Systemic nanoparticle delivery of CRISPR-Cas9 ribonucleoproteins for effective tissue specific genome editing'],['Frangoul H và cs','New England Journal of Medicine',2021,'CRISPR-Cas9 gene editing for sickle cell disease and beta-thalassemia']],
'Polyplex và lipopolyplex':[['Lächelt U, Wagner E','Chemical Reviews',2015,'Nucleic acid therapeutics using polyplexes: a journey of 50 years'],['Kaczmarek JC và cs','Angewandte Chemie International Edition',2016,'Polymer-lipid nanoparticles for systemic delivery of mRNA to the lungs']],
'Transcytosis qua hàng rào máu não':[['Yu YJ và cs','Science Translational Medicine',2011,'Boosting brain uptake of a therapeutic antibody by reducing its affinity for a transcytosis target'],['Terstappen GC và cs','Nature Reviews Drug Discovery',2021,'Strategies for delivering therapeutics across the blood-brain barrier']],
'Thấm sâu vào khối u (iRGD)':[['Sugahara KN và cs','Science',2010,'Coadministration of a tumor-penetrating peptide enhances the efficacy of cancer drugs'],['Dean A và cs','British Journal of Cancer',2022,'A phase I trial of the first-in-class agent CEND-1 in combination with gemcitabine and nab-paclitaxel in patients with metastatic pancreatic cancer']],
'Thoát endosome':[['Gilleron J và cs','Nature Biotechnology',2013,'Image-based analysis of lipid nanoparticle-mediated siRNA delivery, intracellular trafficking and endosomal escape'],['Pei D, Buyanova M','Bioconjugate Chemistry',2019,'Overcoming endosomal entrapment in drug delivery']],
'Xuyên lớp nhầy niêm mạc':[['Lai SK, Wang YY, Hanes J','Advanced Drug Delivery Reviews',2009,'Mucus-penetrating nanoparticles for drug and gene delivery to mucosal tissues'],['Schopf LR và cs','Investigative Ophthalmology and Visual Science',2015,'Topical ocular drug delivery to the back of the eye by mucus-penetrating particles']],
'Nano vaccine ung thư':[['Weber JS và cs','The Lancet',2024,'Individualised neoantigen therapy mRNA-4157 (V940) plus pembrolizumab versus pembrolizumab monotherapy in resected melanoma'],['Irvine DJ, Dane EL','Nature Reviews Immunology',2020,'Enhancing cancer immunotherapy with nanomedicine']],
'Chất bổ trợ nano (adjuvant)':[['Reed SG và cs','Nature Medicine',2013,'Key roles of adjuvants in modern vaccines'],['Irvine DJ và cs','Chemical Reviews',2015,'Synthetic nanoparticles for vaccines and immunotherapy']],
'Hạt theranostic':[['Lammers T và cs','Accounts of Chemical Research',2011,'Theranostic nanomedicine'],['Sartor O và cs','New England Journal of Medicine',2021,'Lutetium-177-PSMA-617 for metastatic castration-resistant prostate cancer']],
'Chất cản quang nano':[['Toth GB và cs','Kidney International',2017,'Current and potential imaging applications of ferumoxytol for magnetic resonance imaging'],['Wang YX','Quantitative Imaging in Medicine and Surgery',2011,'Superparamagnetic iron oxide based MRI contrast agents: current status of clinical application']],
'Quang nhiệt và quang động (PTT, PDT)':[['Dolmans DE, Fukumura D, Jain RK','Nature Reviews Cancer',2003,'Photodynamic therapy for cancer'],['Rastinehad AR và cs','Proceedings of the National Academy of Sciences',2019,'Gold nanoshell-localized photothermal ablation of prostate tumors in a clinical pilot device study']],
'Kích hoạt STING':[['Shae D và cs','Nature Nanotechnology',2019,'Endosomolytic polymersomes increase the activity of cyclic dinucleotide STING agonists to enhance cancer immunotherapy'],['Corrales L và cs','Cell Reports',2015,'Direct activation of STING in the tumor microenvironment leads to potent and systemic tumor regression and immunity']],
'Corona protein và số phận sinh học':[['Monopoli MP và cs','Nature Nanotechnology',2012,'Biomolecular coronas provide the biological identity of nanosized materials'],['Walkey CD, Chan WCW','Chemical Society Reviews',2012,'Understanding and controlling the interaction of nanomaterials with proteins in a physiological environment']],

'Hạt nano lipid':[
['Allen TM, Cullis PR','Adv Drug Deliv Rev',2013,'Liposomal drug delivery systems: from concept to clinical applications'],
['Hou X, Zaks T, Langer R, Dong Y','Nat Rev Mater',2021,'Lipid nanoparticles for mRNA delivery'],
['Barenholz Y','J Control Release',2012,'Doxil - the first FDA-approved nano-drug: lessons learned']],
'Liposome':[
['Allen TM, Cullis PR','Adv Drug Deliv Rev',2013,'Liposomal drug delivery systems: from concept to clinical applications'],
['Bulbake U, Doppalapudi S, Kommineni N, Khan W','Pharmaceutics',2017,'Liposomal formulations in clinical use: an updated review']],
'Liposome gắn PEG (stealth)':[
['Barenholz Y','J Control Release',2012,'Doxil - the first FDA-approved nano-drug: lessons learned'],
['Gabizon A, Shmeeda H, Barenholz Y','Clin Pharmacokinet',2003,'Pharmacokinetics of pegylated liposomal doxorubicin']],
'LNP – hạt nano lipid cho mRNA':[
['Hou X, Zaks T, Langer R, Dong Y','Nat Rev Mater',2021,'Lipid nanoparticles for mRNA delivery'],
['Polack FP, Thomas SJ, Kitchin N, et al.','N Engl J Med',2020,'Safety and efficacy of the BNT162b2 mRNA Covid-19 vaccine']],
'Hạt lipid rắn (SLN)':[
['Mehnert W, Mäder K','Adv Drug Deliv Rev',2001,'Solid lipid nanoparticles: production, characterization and applications']],
'Chất mang lipid cấu trúc nano (NLC)':[
['Müller RH, Radtke M, Wissing SA','Adv Drug Deliv Rev',2002,'Solid lipid nanoparticles and nanostructured lipid carriers in cosmetic and dermatological preparations']],
'Niosome':[
['Moghassemi S, Hadjizadeh A','J Control Release',2014,'Nano-niosomes as nanoscale drug delivery systems: an illustrated review']],
'Ethosome và transfersome':[
['Touitou E, Dayan N, Bergelson L, Godin B, Eliaz M','J Control Release',2000,'Ethosomes - novel vesicular carriers for enhanced delivery: characterization and skin penetration properties']],
'Túi ngoại bào và exosome':[
['Kalluri R, LeBleu VS','Science',2020,'The biology, function, and biomedical applications of exosomes'],
['Elsharkasy OM, Nordin JZ, Hagey DW, et al.','Adv Drug Deliv Rev',2020,'Extracellular vesicles as drug delivery systems: why and how?']],
'Nhũ tương nano':[
['Singh Y, Meher JG, Raval K, et al.','J Control Release',2017,'Nanoemulsion: concepts, development and applications in drug delivery']],
'Hạt nano polymer':[
['Mitchell MJ, Billingsley MM, Haley RM, et al.','Nat Rev Drug Discov',2021,'Engineering precision nanoparticles for drug delivery'],
['Danhier F, Ansorena E, Silva JM, et al.','J Control Release',2012,'PLGA-based nanoparticles: an overview of biomedical applications'],
['Cabral H, Miyata K, Osada K, Kataoka K','Chem Rev',2018,'Block copolymer micelles in nanomedicine applications']],
'Hạt nano PLGA':[
['Danhier F, Ansorena E, Silva JM, et al.','J Control Release',2012,'PLGA-based nanoparticles: an overview of biomedical applications'],
['Park K, Skidmore S, Hadar J, et al.','J Control Release',2019,'Injectable, long-acting PLGA formulations: analyzing PLGA and understanding microparticle formation']],
'Micelle polymer':[
['Cabral H, Miyata K, Osada K, Kataoka K','Chem Rev',2018,'Block copolymer micelles in nanomedicine applications'],
['Kataoka K, Harada A, Nagasaki Y','Adv Drug Deliv Rev',2001,'Block copolymer micelles for drug delivery: design, characterization and biological significance']],
'Dendrimer':[
['Lee CC, MacKay JA, Fréchet JMJ, Szoka FC','Nat Biotechnol',2005,'Designing dendrimers for biological applications']],
'Nanogel':[
['Molina M, Asadian-Birjand M, Balach J, et al.','Chem Soc Rev',2015,'Stimuli-responsive nanogel composites and their application in nanomedicine']],
'Polymersome':[
['Discher DE, Eisenberg A','Science',2002,'Polymer vesicles'],
['Lee JS, Feijen J','J Control Release',2012,'Polymersomes for drug delivery: design, formation and characterization']],
'Liên hợp polymer–thuốc (PEG hoá)':[
['Duncan R','Nat Rev Drug Discov',2003,'The dawning era of polymer therapeutics'],
['Veronese FM, Pasut G','Drug Discov Today',2005,'PEGylation, successful approach to drug delivery']],
'Hạt nano chitosan':[
['Bernkop-Schnürch A, Dünnhaupt S','Eur J Pharm Biopharm',2012,'Chitosan-based drug delivery systems']],
'Nanocapsule':[
['Mora-Huertas CE, Fessi H, Elaissari A','Int J Pharm',2010,'Polymer-based nanocapsules for drug delivery']],
'Hạt nano albumin (nab)':[
['Gradishar WJ, Tjulandin S, Davidson N, et al.','J Clin Oncol',2005,'Phase III trial of nanoparticle albumin-bound paclitaxel compared with polyethylated castor oil-based paclitaxel in women with breast cancer'],
['Desai N, Trieu V, Yao Z, et al.','Clin Cancer Res',2006,'Increased antitumor activity, intratumor paclitaxel concentrations, and endothelial cell transport of cremophor-free, albumin-bound paclitaxel, ABI-007']],
'Vật liệu vô cơ':[
['Croissant JG, Fatieiev Y, Khashab NM','Adv Mater',2017,'Degradability and clearance of silicon, organosilica, silsesquioxane, silica mixed oxide, and mesoporous silica nanoparticles'],
['Dykman L, Khlebtsov N','Chem Soc Rev',2012,'Gold nanoparticles in biomedical applications: recent advances and perspectives'],
['Horcajada P, Chalati T, Serre C, et al.','Nat Mater',2010,'Porous metal-organic-framework nanoscale carriers as a potential platform for drug delivery and imaging']],
'Silica xốp trung bình (MSN)':[
['Slowing II, Vivero-Escoto JL, Wu CW, Lin VSY','Adv Drug Deliv Rev',2008,'Mesoporous silica nanoparticles as controlled release drug delivery and gene transfection carriers'],
['Croissant JG, Fatieiev Y, Khashab NM','Adv Mater',2017,'Degradability and clearance of silica nanoparticles']],
'Hạt nano vàng':[
['Dykman L, Khlebtsov N','Chem Soc Rev',2012,'Gold nanoparticles in biomedical applications: recent advances and perspectives'],
['Giljohann DA, Seferos DS, Daniel WL, et al.','Angew Chem Int Ed Engl',2010,'Gold nanoparticles for biology and medicine']],
'Oxit sắt từ':[
['Laurent S, Forge D, Port M, et al.','Chem Rev',2008,'Magnetic iron oxide nanoparticles: synthesis, stabilization, vectorization, physicochemical characterizations, and biological applications']],
'Khung cơ kim (MOF)':[
['Horcajada P, Chalati T, Serre C, et al.','Nat Mater',2010,'Porous metal-organic-framework nanoscale carriers as a potential platform for drug delivery and imaging']],
'Ống nano carbon và graphene':[
['Liu Z, Robinson JT, Tabakman SM, Yang K, Dai H','Mater Today',2011,'Carbon materials for drug delivery and cancer therapy'],
['Bianco A, Kostarelos K, Prato M','Curr Opin Chem Biol',2005,'Applications of carbon nanotubes in drug delivery']],
'Chấm lượng tử':[
['Michalet X, Pinaud FF, Bentolila LA, et al.','Science',2005,'Quantum dots for live cells, in vivo imaging, and diagnostics']],
'Calcium phosphate':[
['Epple M, Ganesan K, Heumann R, et al.','J Mater Chem',2010,'Application of calcium phosphate nanoparticles in biomedicine']],
'Hydroxyapatit':[
['Dorozhkin SV','Acta Biomater',2010,'Bioceramics of calcium orthophosphates']],
'Nhắm đích sinh học':[
['Drago JZ, Modi S, Chandarlapaty S','Nat Rev Clin Oncol',2021,'Unlocking the potential of antibody-drug conjugates for cancer therapy'],
['Wang D, Tai PWL, Gao G','Nat Rev Drug Discov',2019,'Adeno-associated virus vector as a platform for gene therapy delivery'],
['Bertrand N, Wu J, Xu X, Kamaly N, Farokhzad OC','Adv Drug Deliv Rev',2014,'Cancer nanotechnology: the impact of passive and active targeting in the era of modern cancer biology']],
'Liên hợp kháng thể–thuốc (ADC)':[
['Drago JZ, Modi S, Chandarlapaty S','Nat Rev Clin Oncol',2021,'Unlocking the potential of antibody-drug conjugates for cancer therapy'],
['Modi S, Jacot W, Yamashita T, et al.','N Engl J Med',2022,'Trastuzumab deruxtecan in previously treated HER2-low advanced breast cancer']],
'Liên hợp peptide–thuốc':[
['Cooper BM, Iegre J, O\u2019Donovan DH, Ölwegård Halvarsson M, Spring DR','Chem Soc Rev',2021,'Peptides as a platform for targeted therapeutics for cancer: peptide-drug conjugates']],
'Aptamer':[
['Keefe AD, Pai S, Ellington A','Nat Rev Drug Discov',2010,'Aptamers as therapeutics']],
'Phối tử nhắm đích (folate, transferrin, RGD)':[
['Bertrand N, Wu J, Xu X, Kamaly N, Farokhzad OC','Adv Drug Deliv Rev',2014,'Cancer nanotechnology: the impact of passive and active targeting'],
['Low PS, Henne WA, Doorneweerd DD','Acc Chem Res',2008,'Discovery and development of folic-acid-based receptor targeting for imaging and therapy of cancer and inflammatory diseases']],
'Nguỵ trang màng tế bào':[
['Hu CM, Zhang L, Aryal S, et al.','Proc Natl Acad Sci U S A',2011,'Erythrocyte membrane-camouflaged polymeric nanoparticles as a biomimetic delivery platform'],
['Fang RH, Kroll AV, Gao W, Zhang L','Adv Mater',2018,'Cell membrane coating nanotechnology']],
'Vector virus (AAV, lentivirus)':[
['Wang D, Tai PWL, Gao G','Nat Rev Drug Discov',2019,'Adeno-associated virus vector as a platform for gene therapy delivery'],
['Mendell JR, Al-Zaidy S, Shell R, et al.','N Engl J Med',2017,'Single-dose gene-replacement therapy for spinal muscular atrophy']],
'Vi khuẩn và phage mang thuốc':[
['Forbes NS','Nat Rev Cancer',2010,'Engineering the perfect (bacterial) cancer therapy']],
'Lồng protein (ferritin)':[
['Jutz G, van Rijn P, Santos Miranda B, Böker A','Chem Rev',2015,'Ferritin: a versatile building block for bionanotechnology']],
'Liên hợp GalNAc cho siRNA':[
['Nair JK, Willoughby JLS, Chan A, et al.','J Am Chem Soc',2014,'Multivalent N-acetylgalactosamine-conjugated siRNA localizes in hepatocytes and elicits robust RNAi-mediated gene silencing'],
['Balwani M, Sardh E, Ventura P, et al.','N Engl J Med',2020,'Phase 3 trial of RNAi therapeutic givosiran for acute intermittent porphyria']],
'Cấy ghép và tại chỗ':[
['Li J, Mooney DJ','Nat Rev Mater',2016,'Designing hydrogels for controlled drug delivery'],
['Park K, Skidmore S, Hadar J, et al.','J Control Release',2019,'Injectable, long-acting PLGA formulations: analyzing PLGA and understanding microparticle formation'],
['Stefanini GG, Holmes DR','N Engl J Med',2013,'Drug-eluting coronary-artery stents']],
'Hydrogel tiêm':[
['Li J, Mooney DJ','Nat Rev Mater',2016,'Designing hydrogels for controlled drug delivery'],
['Yu L, Ding J','Chem Soc Rev',2008,'Injectable hydrogels as unique biomedical materials']],
'Gel tạo tại chỗ (in situ)':[
['Packhaeuser CB, Schnieders J, Oster CG, Kissel T','Eur J Pharm Biopharm',2004,'In situ forming parenteral drug delivery systems: an overview']],
'Que cấy giải phóng kéo dài':[
['Owen A, Rannard S','Adv Drug Deliv Rev',2016,'Strengths, weaknesses, opportunities and challenges for long acting injectable therapeutics']],
'Vi cầu PLGA tiêm bắp':[
['Park K, Skidmore S, Hadar J, et al.','J Control Release',2019,'Injectable, long-acting PLGA formulations: analyzing PLGA and understanding microparticle formation']],
'Stent phủ thuốc':[
['Stefanini GG, Holmes DR','N Engl J Med',2013,'Drug-eluting coronary-artery stents']],
'Bóng nong phủ thuốc':[
['Jeger RV, Eccleshall S, Wan Ahmad WA, et al.','JACC Cardiovasc Interv',2020,'Drug-coated balloons for coronary artery disease: third report of the international DCB consensus group']],
'Màng và wafer đặt tại khối u':[
['Westphal M, Hilt DC, Bortey E, et al.','Neuro Oncol',2003,'A phase 3 trial of local chemotherapy with biodegradable carmustine (Gliadel) wafers in patients with primary malignant glioma']],
'Bơm truyền cấy ghép':[
['Smith TJ, Staats PS, Deer T, et al.','J Clin Oncol',2002,'Randomized clinical trial of an implantable drug delivery system compared with comprehensive medical management for refractory cancer pain']],
'Qua da và niêm mạc':[
['Prausnitz MR, Langer R','Nat Biotechnol',2008,'Transdermal drug delivery'],
['Kim YC, Park JH, Prausnitz MR','Adv Drug Deliv Rev',2012,'Microneedles for drug and vaccine delivery'],
['Mitragotri S','Nat Rev Drug Discov',2005,'Healing sound: the use of ultrasound in drug delivery and other therapeutic applications']],
'Miếng dán qua da':[
['Prausnitz MR, Langer R','Nat Biotechnol',2008,'Transdermal drug delivery']],
'Kim siêu nhỏ tan được':[
['Sullivan SP, Koutsonanos DG, Del Pilar Martin M, et al.','Nat Med',2010,'Dissolving polymer microneedle patches for influenza vaccination'],
['Rouphael NG, Paine M, Mosley R, et al.','Lancet',2017,'The safety, immunogenicity, and acceptability of inactivated influenza vaccine delivered by microneedle patch (TIV-MNP 2015)']],
'Kim siêu nhỏ rỗng và phủ thuốc':[
['Kim YC, Park JH, Prausnitz MR','Adv Drug Deliv Rev',2012,'Microneedles for drug and vaccine delivery']],
'Điện di thuốc (iontophoresis)':[
['Kalia YN, Naik A, Garrison J, Guy RH','Adv Drug Deliv Rev',2004,'Iontophoretic drug delivery']],
'Siêu âm dẫn thuốc (sonophoresis)':[
['Mitragotri S','Nat Rev Drug Discov',2005,'Healing sound: the use of ultrasound in drug delivery and other therapeutic applications']],
'Xịt mũi':[
['Illum L','J Control Release',2003,'Nasal drug delivery - possibilities, problems and solutions']],
'Ngậm dưới lưỡi và niêm mạc miệng':[
['Hua S','Front Pharmacol',2019,'Advances in nanoparticulate drug delivery approaches for sublingual and buccal administration']],
'Đặt trực tràng, âm đạo':[
['Baeten JM, Palanee-Phillips T, Brown ER, et al.','N Engl J Med',2016,'Use of a vaginal ring containing dapivirine for HIV-1 prevention in women']],
'Nhỏ và cấy ghép tại mắt':[
['Urtti A','Adv Drug Deliv Rev',2006,'Challenges and obstacles of ocular pharmacokinetics and drug delivery'],
['Holekamp NM, Campochiaro PA, Chang MA, et al.','Ophthalmology',2022,'Archway randomized phase 3 trial of the port delivery system with ranibizumab for neovascular age-related macular degeneration']],
'Đường uống':[
['Brayden DJ, Hill TA, Fairlie DP, Maher S, Mrsny RJ','Adv Drug Deliv Rev',2020,'Systemic delivery of peptides by the oral route: formulation and medicinal chemistry approaches'],
['Buckley ST, Bækdal TA, Vegge A, et al.','Sci Transl Med',2018,'Transcellular stomach absorption of a derivatized glucagon-like peptide-1 receptor agonist'],
['Williams HD, Trevaskis NL, Charman SA, et al.','Pharmacol Rev',2013,'Strategies to address low drug solubility in discovery and development']],
'Viên giải phóng kéo dài':[
['Siepmann J, Siepmann F','Int J Pharm',2008,'Mathematical modeling of drug delivery']],
'Bao tan trong ruột':[
['Maroni A, Zema L, Del Curto MD, Foppoli A, Gazzaniga A','Expert Opin Drug Deliv',2013,'Oral colon delivery of insulin with the aid of functional adjuvants and enteric coatings']],
'Bơm thẩm thấu (OROS)':[
['Theeuwes F','J Pharm Sci',1975,'Elementary osmotic pump'],
['Verma RK, Mishra B, Garg S','Drug Dev Ind Pharm',2000,'Osmotically controlled oral drug delivery']],
'Hệ tự nhũ hoá (SEDDS, SNEDDS)':[
['Pouton CW','Eur J Pharm Sci',2006,'Formulation of poorly water-soluble drugs for oral administration: physicochemical and physiological issues and the lipid formulation classification system'],
['Mu H, Holm R, Müllertz A','Int J Pharm',2013,'Lipid-based formulations for oral administration of poorly water-soluble drugs']],
'Phân tán rắn':[
['Williams HD, Trevaskis NL, Charman SA, et al.','Pharmacol Rev',2013,'Strategies to address low drug solubility in discovery and development'],
['Vo CL, Park C, Lee BJ','Eur J Pharm Biopharm',2013,'Current trends and future perspectives of solid dispersions containing poorly water-soluble drugs']],
'Chất tăng hấp thu peptide (SNAC)':[
['Buckley ST, Bækdal TA, Vegge A, et al.','Sci Transl Med',2018,'Transcellular stomach absorption of a derivatized glucagon-like peptide-1 receptor agonist'],
['Davies M, Pieber TR, Hartoft-Nielsen ML, et al.','JAMA',2017,'Effect of oral semaglutide compared with placebo and subcutaneous semaglutide on glycemic control in patients with type 2 diabetes']],
'Hệ lưu giữ dạ dày':[
['Bellinger AM, Jafari M, Grant TM, et al.','Sci Transl Med',2016,'Oral, ultra-long-lasting drug delivery: application toward malaria elimination goals']],
'Phức hợp cyclodextrin':[
['Davis ME, Brewster ME','Nat Rev Drug Discov',2004,'Cyclodextrin-based pharmaceutics: past, present and future'],
['Loftsson T, Brewster ME','J Pharm Sci',1996,'Pharmaceutical applications of cyclodextrins. 1. Drug solubilization and stabilization']],
'Viên in 3D':[
['Awad A, Trenfield SJ, Gaisford S, Basit AW','Int J Pharm',2018,'3D printed medicines: a new branch of digital healthcare'],
['Goyanes A, Buanz AB, Basit AW, Gaisford S','Int J Pharm',2014,'Fused-filament 3D printing (3DP) for fabrication of tablets']],
'Đường hô hấp':[
['Patton JS, Byron PR','Nat Rev Drug Discov',2007,'Inhaling medicines: delivering drugs to the body through the lungs'],
['Dolovich MB, Dhand R','Lancet',2011,'Aerosol drug delivery: developments in device design and clinical use']],
'Bình xịt định liều (MDI)':[
['Patton JS, Byron PR','Nat Rev Drug Discov',2007,'Inhaling medicines: delivering drugs to the body through the lungs']],
'Bột hít (DPI)':[
['de Boer AH, Hagedoorn P, Hoppentocht M, et al.','Expert Opin Drug Deliv',2017,'Dry powder inhalation: past, present and future']],
'Máy khí dung':[
['Dolovich MB, Dhand R','Lancet',2011,'Aerosol drug delivery: developments in device design and clinical use']],
'Hạt nano hít':[
['Sung JC, Pulliam BL, Edwards DA','Trends Biotechnol',2007,'Nanoparticles for drug delivery to the lungs']],
'Liposome hít':[
['Griffith DE, Eagle G, Thomson R, et al.','Am J Respir Crit Care Med',2018,'Amikacin liposome inhalation suspension for treatment-refractory lung disease caused by Mycobacterium avium complex (CONVERT)']],
'Đáp ứng kích thích':[
['Mura S, Nicolas J, Couvreur P','Nat Mater',2013,'Stimuli-responsive nanocarriers for drug delivery'],
['Lu Y, Aimetti AA, Langer R, Gu Z','Nat Rev Mater',2016,'Bioresponsive materials'],
['Rautio J, Meanwell NA, Di L, Hageman MJ','Nat Rev Drug Discov',2018,'The expanding role of prodrugs in contemporary drug design and development']],
'Nhạy pH':[
['Kanamala M, Wilson WR, Yang M, Palmer BD, Wu Z','Biomaterials',2016,'Mechanisms and biomaterials in pH-responsive tumour targeted drug delivery: a review'],
['Mura S, Nicolas J, Couvreur P','Nat Mater',2013,'Stimuli-responsive nanocarriers for drug delivery']],
'Nhạy nhiệt':[
['Needham D, Dewhirst MW','Adv Drug Deliv Rev',2001,'The development and testing of a new temperature-sensitive drug delivery system for the treatment of solid tumors'],
['Lyon PC, Gray MD, Mannaris C, et al.','Lancet Oncol',2018,'Safety and feasibility of ultrasound-triggered targeted drug delivery of doxorubicin from thermosensitive liposomes in liver tumours (TARDOX)']],
'Nhạy enzyme':[
['de la Rica R, Aili D, Stevens MM','Adv Drug Deliv Rev',2012,'Enzyme-responsive nanoparticles for drug release and diagnostics']],
'Nhạy oxy hoá khử (GSH)':[
['Cheng R, Feng F, Meng F, Deng C, Feijen J, Zhong Z','J Control Release',2011,'Glutathione-responsive nano-vehicles as a promising platform for targeted intracellular drug and gene delivery']],
'Nhạy ánh sáng':[
['Rwei AY, Wang W, Kohane DS','Nano Today',2015,'Photoresponsive nanoparticles for drug delivery']],
'Siêu âm hội tụ và vi bọt':[
['Carpentier A, Canney M, Vignot A, et al.','Sci Transl Med',2016,'Clinical trial of blood-brain barrier disruption by pulsed ultrasound'],
['Mitragotri S','Nat Rev Drug Discov',2005,'Healing sound: the use of ultrasound in drug delivery and other therapeutic applications']],
'Dẫn hướng bằng từ trường':[
['Maier-Hauff K, Ulrich F, Nestler D, et al.','J Neurooncol',2011,'Efficacy and safety of intratumoral thermotherapy using magnetic iron-oxide nanoparticles combined with external beam radiotherapy on patients with recurrent glioblastoma multiforme']],
'Tiền thuốc hoạt hoá tại đích':[
['Rautio J, Meanwell NA, Di L, Hageman MJ','Nat Rev Drug Discov',2018,'The expanding role of prodrugs in contemporary drug design and development']],
'Giải phóng theo nhịp sinh học':[
['Smolensky MH, Peppas NA','Adv Drug Deliv Rev',2007,'Chronobiology, drug delivery, and chronotherapeutics']],
'Đang lên':[
['Li J, Esteban-Fernández de Ávila B, Gao W, Zhang L, Wang J','Sci Robot',2017,'Micro/nanorobots for biomedicine: delivery, surgery, sensing, and detoxification'],
['Farra R, Sheppard NF, McCabe L, et al.','Sci Transl Med',2012,'First-in-human testing of a wirelessly controlled drug delivery microchip'],
['Frangoul H, Altshuler D, Cappellini MD, et al.','N Engl J Med',2021,'CRISPR-Cas9 gene editing for sickle cell disease and beta-thalassemia']],
'Robot siêu nhỏ':[
['Li J, Esteban-Fernández de Ávila B, Gao W, Zhang L, Wang J','Sci Robot',2017,'Micro/nanorobots for biomedicine: delivery, surgery, sensing, and detoxification']],
'Chip cấy điều khiển liều':[
['Farra R, Sheppard NF, McCabe L, et al.','Sci Transl Med',2012,'First-in-human testing of a wirelessly controlled drug delivery microchip']],
'Thiết bị vi lỏng bào chế':[
['Valencia PM, Farokhzad OC, Karnik R, Langer R','Nat Nanotechnol',2012,'Microfluidic technologies for accelerating the clinical translation of nanoparticles']],
'Dẫn thuốc qua hàng rào máu não bằng siêu âm':[
['Lipsman N, Meng Y, Bethune AJ, et al.','Nat Commun',2018,'Blood-brain barrier opening in Alzheimer disease using MR-guided focused ultrasound'],
['Carpentier A, Canney M, Vignot A, et al.','Sci Transl Med',2016,'Clinical trial of blood-brain barrier disruption by pulsed ultrasound']],
'Chỉnh sửa gen ex vivo rồi truyền lại':[
['Frangoul H, Altshuler D, Cappellini MD, et al.','N Engl J Med',2021,'CRISPR-Cas9 gene editing for sickle cell disease and beta-thalassemia']],
'Công thức do AI thiết kế':[
['Bannigan P, Aldeghi M, Bao Z, et al.','Adv Drug Deliv Rev',2021,'Machine learning directed drug formulation development']]
};
