/* Mind map data · Bio 07–13 · v4: 3 levels
   MM.sNN = {root, b:[[topic, slideRef, [[group, [[term, fact, note?], …]], …]], …]}
   Covers every point the chapter's exam bank asks. */
window.MM=window.MM||{};

MM.s07={root:"Cell Respiration",b:[
["ATP & coenzyme","",[
 ["ATP",[
  ["โครงสร้าง","adenine + ribose + phosphate 3 หมู่"],
  ["พันธะพลังงานสูง","phosphoanhydride bond"],
  ["ATP → ADP + Pᵢ","ปล่อย 7.3 kcal/mol = 31 kJ/mol"],
  ["ADP สูง","การหายใจเร็วขึ้น · ATP สูง → ช้าลง"]]],
 ["Coenzyme ขน e⁻",[
  ["NAD⁺","จาก vitamin B₃ (niacin) · รับ e⁻ → NADH + H⁺"],
  ["FAD","จาก vitamin B₂ (riboflavin) · รับ e⁻ → FADH₂"],
  ["FADH₂ ให้ ATP น้อยกว่า","เข้า ETC ที่ Complex II จึงปั๊ม H⁺ น้อยกว่า"]]]]],
["ภาพรวม","",[
 ["สมการ",[
  ["Glucose + 6O₂","→ 6CO₂ + 6H₂O + ATP (cellular respiration)"]]],
 ["เกิดที่ไหน",[
  ["Glycolysis","cytoplasm · ทำได้แม้ไม่มี O₂"],
  ["Pyruvate oxidation · Krebs","mitochondrial matrix"],
  ["ETC","inner mitochondrial membrane"],
  ["Cristae","เพิ่มพื้นที่ผิวให้ ETC และ ATP synthase"]]],
 ["ประยุกต์",[
  ["ETC บกพร่อง","lactate ในเลือดสูง เพราะพึ่ง glycolysis + การหมัก"]]]]],
["Glycolysis","",[
 ["ผลรวม",[
  ["Glucose (6C)","→ 2 pyruvate (3C)"],
  ["ATP","ลงทุน 2 ได้ 4 → สุทธิ 2"],
  ["NADH","2 · เกิดที่ G3P → 1,3-DPG"],
  ["ชื่ออื่น","EMP pathway · 10 ปฏิกิริยา"]]],
 ["Enzyme สำคัญ",[
  ["Hexokinase","glucose → glucose-6-phosphate"],
  ["PFK","จุดควบคุมหลัก (rate-limiting)"],
  ["Aldolase","ตัด F-1,6-diP → G3P + DHAP"],
  ["Triosephosphate isomerase","DHAP → G3P"],
  ["Enolase","2-PG → PEP (ดึง H₂O ออก)"]]],
 ["สร้าง ATP",[
  ["Substrate-level phosphorylation","phosphoglycerate kinase · pyruvate kinase"],
  ["Pyruvate kinase","PEP + ADP → pyruvate + ATP"]]],
 ["ประยุกต์",[
  ["RBC","ไม่มี mitochondria · ใช้ glycolysis แล้วได้ lactate"]]]]],
["Pyruvate → Acetyl-CoA","",[
 ["ปฏิกิริยา",[
  ["Enzyme","pyruvate dehydrogenase complex · ต้องใช้ B₁"],
  ["ต่อ pyruvate 1","NADH 1 + CO₂ 1 · ATP 0"],
  ["ต่อ glucose 1","NADH 2 · CO₂ 2"],
  ["Acetyl group","2 carbon · เกิดใน matrix"]]],
 ["ประยุกต์",[
  ["ขาด thiamine (B₁)","pyruvate และ lactate สะสม"],
  ["CO₂ 6 ตัวมาจาก","pyruvate oxidation 2 + Krebs 4"]]]]],
["Krebs cycle","",[
 ["ลำดับสาร",[
  ["Acetyl-CoA + oxaloacetate","→ citrate (6C) ปฏิกิริยาแรก"],
  ["α-ketoglutarate","สาร 5C"],
  ["Succinyl-CoA → succinate","ได้ GTP"],
  ["Succinate → fumarate","ได้ FADH₂"],
  ["Fumarate → malate","fumarase เติม H₂O"],
  ["ขั้นสุดท้าย","→ oxaloacetate + NADH"]]],
 ["ผลผลิต",[
  ["ต่อ 1 รอบ","3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂"],
  ["ต่อ glucose","2 รอบ → NADH 6 · CO₂ 4"],
  ["CO₂ ออก 2 ขั้น","isocitrate → α-KG → succinyl-CoA"]]],
 ["ชื่อ",[
  ["Citric acid cycle","เกิดใน matrix"]]]]],
["ETC & chemiosmosis","",[
 ["ส่ง e⁻",[
  ["NADH","เข้าที่ Complex I"],
  ["FADH₂","เข้าที่ Complex II (ไม่ปั๊ม H⁺)"],
  ["Mobile carrier","coenzyme Q · cytochrome c"],
  ["O₂","final electron acceptor → H₂O"]]],
 ["สร้าง ATP",[
  ["ปั๊ม H⁺","ไป intermembrane space · NADH 1 = 10 H⁺"],
  ["ATP synthase","4 H⁺ ไหลกลับ = 1 ATP"],
  ["Chemiosmosis","ใช้ H⁺ gradient ขับ ATP synthase"],
  ["Oxidative phosphorylation","ATP จาก ETC + ATP synthase"]]],
 ["ถ้าถูกขัด",[
  ["ไม่มี O₂","ETC หยุด → NAD⁺ หมด → Krebs หยุด"],
  ["Cyanide","ยับยั้ง Complex IV · ใช้ O₂ ไม่ได้"],
  ["DNP (uncoupler)","H⁺ รั่ว → ATP น้อย ตัวร้อนจัด"],
  ["Oligomycin","ยับยั้ง ATP synthase · H⁺ ค้าง ETC ช้า"]]]]],
["นับ ATP","",[
 ["ค่าต่อตัวขน",[
  ["ตำราเดิม","NADH = 3 · FADH₂ = 2"],
  ["Campbell","NADH = 2.5 · FADH₂ = 1.5"],
  ["NADH 10 + FADH₂ 2","→ 28 ATP (Campbell)"]]],
 ["รวมต่อ glucose",[
  ["ตับ (malate–aspartate)","38 ตำราเดิม · 32 Campbell"],
  ["Skeletal muscle (glycerol phosphate)","36 ตำราเดิม · 30 Campbell"],
  ["เทียบการหมัก","มากกว่า 15–19 เท่า"]]],
 ["Shuttle",[
  ["ทำไมต้องใช้","inner membrane ไม่ให้ NADH ผ่าน"],
  ["Malate–aspartate","หัวใจ ตับ ไต"],
  ["Glycerol phosphate","กล้ามเนื้อลาย สมอง"]]]]],
["Fermentation","",[
 ["หลักการ",[
  ["จุดประสงค์","คืน NAD⁺ ให้ glycolysis ทำต่อ"],
  ["ATP","2 ต่อ glucose"]]],
 ["2 แบบ",[
  ["Lactic acid","pyruvate → lactate (LDH)"],
  ["Alcohol (ยีสต์)","→ ethanol + CO₂ · ผ่าน acetaldehyde"]]],
 ["ในชีวิตจริง",[
  ["วิ่งเต็มแรงแล้วล้า","O₂ ไม่พอ → lactate · ATP น้อย"],
  ["โยเกิร์ต","lactic acid → pH ลด เปรี้ยว ข้น"],
  ["ขนมปังฟู","CO₂ จาก alcoholic fermentation"]]]]],
["สารอาหารอื่น","",[
 ["ไขมัน",[
  ["Fatty acid","β-oxidation → Acetyl-CoA (อดอาหารใช้ทางนี้)"],
  ["Glycerol","เข้า glycolysis"],
  ["ให้พลังงานมากกว่า","พันธะ C–H มาก ได้ NADH/FADH₂ มาก"]]],
 ["โปรตีน",[
  ["Amino acid","ดึง NH₃ ออกก่อน"],
  ["Alanine","→ pyruvate"],
  ["Glutamate","→ α-ketoglutarate"]]]]],
["Probiotic","",[
 ["นิยาม",[
  ["Probiotic","จุลินทรีย์มีชีวิตที่มีประโยชน์"],
  ["Prebiotic","ใยอาหารที่เป็นอาหารของ probiotic"],
  ["Synbiotic","probiotic + prebiotic"]]],
 ["ใช้จริง",[
  ["ตัวอย่างเชื้อ","Lactobacillus · Bifidobacterium · S. boulardii"],
  ["หลังกินยาปฏิชีวนะ","ช่วยฟื้นสมดุลจุลินทรีย์ในลำไส้"]]]]]]};

MM.s08={root:"Nucleic Acid",b:[
["Nucleotide","",[
 ["ส่วนประกอบ",[
  ["Nucleotide","phosphate + pentose sugar + base"],
  ["Nucleoside","sugar + base (ไม่มี phosphate)"],
  ["Base ต่อที่","carbon 1′ ของน้ำตาล"],
  ["DNA vs RNA","ต่างที่ carbon 2′: H (deoxyribose) · OH (ribose)"]]],
 ["Base",[
  ["Purine","A · G (2 วงแหวน)"],
  ["Pyrimidine","C · T · U (1 วงแหวน)"]]],
 ["RNA และตำแหน่ง",[
  ["RNA 3 ชนิด","mRNA · tRNA · rRNA"],
  ["DNA พบที่","nucleus · mitochondria · chloroplast (ไม่พบที่ ribosome)"],
  ["ปริมาณ DNA","เซลล์ร่างกายสปีชีส์เดียวกันเท่ากัน"],
  ["Acyclovir","ยาต้านไวรัสโครงสร้างคล้าย nucleoside"]]]]],
["Double helix","",[
 ["โครงสร้าง",[
  ["Watson & Crick","ใช้ข้อมูล Chargaff · Franklin · Wilkins"],
  ["2 สาย","antiparallel (5′→3′ คู่ 3′←5′)"],
  ["Backbone","deoxyribose + phosphate (phosphodiester)"],
  ["ระหว่างสาย","H-bond: A = T 2 พันธะ · G ≡ C 3 พันธะ"],
  ["Purine คู่ pyrimidine","เกลียวกว้างคงที่"]]],
 ["ตัวเลข",[
  ["B-DNA","10 คู่เบส = 3.4 nm"],
  ["34 nm","100 คู่เบส · 200 คู่ = 68 nm"],
  ["A–T 6 + G–C 4","H-bond 24 พันธะ"]]],
 ["รูปแบบและการแยกสาย",[
  ["Z-form","เกลือเข้มข้นสูง หรือ methylation"],
  ["G–C มาก","แยกสายยาก"],
  ["Cisplatin","เชื่อมเบสจนแยกสายไม่ได้"],
  ["คู่สมของ 5′-ATGCCA-3′","3′-TACGGT-5′"]]]]],
["ใครค้นพบ","",[
 ["ลำดับเวลา",[
  ["Miescher","แยกสารจาก nucleus ได้คนแรก (nuclein)"],
  ["ลำดับการค้นพบ","Miescher → Griffith → Avery → Watson & Crick"]]],
 ["Griffith",[
  ["R strain มีชีวิต + S strain ตาย","หนูตาย · พบ S มีชีวิต"],
  ["Transformation","รับ DNA ภายนอก → แสดงลักษณะใหม่"]]],
 ["พิสูจน์ว่า DNA คือสารพันธุกรรม",[
  ["Avery, MacLeod & McCarty (1944)","DNA ทำให้เกิด transformation · ใส่ DNase แล้วไม่เกิด"],
  ["Hershey & Chase","phage ติด ³²P / ³⁵S · ³⁵S อยู่ใน supernatant"],
  ["Hämmerling","สาหร่าย Acetabularia · ข้อมูลอยู่ใน nucleus"]]],
 ["Chargaff",[
  ["กฎ","A = T · G = C · (A + G) ÷ (T + C) = 1"],
  ["A 30%","→ G 20%"],
  ["T 22%","→ G 28%"]]]]],
["DNA replication","",[
 ["หลักการ",[
  ["Semiconservative","สายเก่า 1 + สายใหม่ 1"],
  ["Meselson–Stahl","¹⁵N → ¹⁴N รุ่น 1 เป็น hybrid"],
  ["จำลอง 3 รอบ","ได้ 8 โมเลกุล"]]],
 ["Enzyme ตามลำดับ",[
  ["Topoisomerase","คลายปมด้านหน้าจุดแยก"],
  ["Helicase","สลาย H-bond แยกสาย (ใช้ ATP)"],
  ["SSB","กันสายเดี่ยวกลับมาจับคู่"],
  ["Primase","วาง RNA primer"],
  ["DNA polymerase","ต่อปลาย 3′ · สร้าง 5′→3′ · ตรวจแก้เบสผิด"],
  ["DNA ligase","เชื่อม Okazaki fragment"]]],
 ["สองสาย",[
  ["Leading strand","สร้างต่อเนื่องเข้าหาจุดแยก"],
  ["Lagging strand","Okazaki fragment · ทิศออกจากจุดแยก"]]],
 ["ประยุกต์",[
  ["AZT","ไม่มี 3′-OH ต่อสายไม่ได้ ยับยั้ง HIV"],
  ["PCR","ใช้หลักการจำลอง DNA"]]]]],
["Transcription","",[
 ["กระบวนการ",[
  ["DNA → mRNA","ใน nucleus · RNA polymerase"],
  ["ทิศ","อ่าน template 3′→5′ · สร้าง 5′→3′"],
  ["A บน DNA","→ U บน mRNA"],
  ["3′-GCATTA-5′","→ 5′-CGUAAU-3′"]]],
 ["RNA",[
  ["mRNA","นำรหัสจาก DNA ไป ribosome"],
  ["tRNA","ยาว 70–90 nucleotide"],
  ["rRNA","+ protein = ribosome"]]],
 ["ยาและพิษ",[
  ["Rifampicin","จับ RNA polymerase ของแบคทีเรีย"],
  ["α-amanitin (Amanita)","ยับยั้ง RNA polymerase II → ตับพัง"]]]]],
["Translation","",[
 ["รหัส",[
  ["Codon","3 เบสบน mRNA = 1 amino acid"],
  ["Start","AUG = Met"],
  ["Stop","UAA · UAG · UGA (UGG ไม่ใช่)"],
  ["หยุดเพราะ","ไม่มี tRNA ที่ anticodon คู่กัน"]]],
 ["Ribosome",[
  ["ที่เกิด","ribosome ใน cytoplasm"],
  ["A site","รับ tRNA ใหม่"],
  ["P site","ถือสาย peptide"],
  ["E site","ปล่อย tRNA ว่าง"]]],
 ["คำนวณและประยุกต์",[
  ["Amino acid 100 ตัว","coding mRNA รวม stop = 303 nt"],
  ["One gene one polypeptide","1 ยีน → 1 polypeptide"],
  ["Tetracycline","ออกฤทธิ์ที่ ribosome ของแบคทีเรีย"],
  ["วัคซีน mRNA","เซลล์แปลรหัสเป็นโปรตีน spike"]]]]],
["ฝึกถอดรหัส","",[
 ["วิธีแปลง",[
  ["Template 3′ TAC","→ mRNA 5′ AUG → Met"],
  ["Anticodon","เหมือน template แต่ T → U (AUG → UAC)"],
  ["Codon GCU","anticodon CGA · template CGA"]]],
 ["โจทย์ตัวอย่าง",[
  ["3′ TAC TCG ACC TAA GCC 5′","Met–Ser–Trp–Ile–Arg"]]],
 ["Mutation",[
  ["Nonsense","UAC (Tyr) → UAA โปรตีนสั้นลง"],
  ["Sickle cell","เบสเปลี่ยน 1 ตัว glutamate → valine"],
  ["Frameshift","เบสหาย 1 ตัว เสียหายมากที่สุด"]]]]]]};

MM.s09={root:"Gene Expression & Chromosome",b:[
["Gene regulation","หน้า 3, 5",[
 ["นิยาม",[
  ["คุมการแสดงออกของ gene","ปริมาณและเวลาที่สร้าง RNA/protein"]]],
 ["Prokaryote vs eukaryote",[
  ["Prokaryote","คุมที่ transcription · lac, trp operon"],
  ["Eukaryote","คุมหลายด่าน เพราะเซลล์แต่ละชนิดใช้ gene ต่างกัน"],
  ["ลำดับด่าน","chromatin → transcription → RNA processing → transport → translation"],
  ["RNA processing","ด่านเด่นของ eukaryote"]]],
 ["ตัวอย่าง",[
  ["เซลล์ตับ vs เซลล์ประสาท","DNA เหมือนกัน เปิด gene คนละชุด"],
  ["Insulin gene","มีทุกเซลล์ · สร้างเฉพาะ β-cell"]]]]],
["Enzyme synthesis","หน้า 4, 5",[
 ["3 แบบ",[
  ["Constitutive","สร้างตลอด เช่น enzyme ใน glycolysis, Krebs"],
  ["Inducible","ปกติปิด เปิดเมื่อมี inducer เช่น β-galactosidase"],
  ["Repressible","ปกติเปิด ปิดเมื่อผลผลิตมาก เช่น tryptophan"]]],
 ["ตัวควบคุม",[
  ["Inducer","กระตุ้นการสร้าง enzyme"],
  ["Repressor","ยับยั้งการสร้าง enzyme"],
  ["Corepressor","end product เช่น tryptophan"],
  ["ระดับที่คุม","ทั้ง transcription และ translation"]]],
 ["ประยุกต์",[
  ["Rifampicin","เหนี่ยวนำ CYP450 → ยาคุมถูกทำลายเร็ว"]]]]],
["Operon model","หน้า 6, 7",[
 ["ที่มา",[
  ["Jacob & Monod","ศึกษา lactose ใน E. coli"]]],
 ["ส่วนประกอบ",[
  ["Regulator gene","สร้าง repressor"],
  ["Promoter","RNA polymerase จับ"],
  ["Operator","repressor จับ"],
  ["Structural genes","lacZ · lacY · lacA"]]],
 ["2 แบบการควบคุม",[
  ["Negative","repressor (เบรก)"],
  ["Positive","CAP-cAMP เมื่อ glucose ขาด (คันเร่ง)"]]]]],
["Lac operon","หน้า 8–14",[
 ["Structural genes",[
  ["lacZ","β-galactosidase"],
  ["lacY","permease"],
  ["lacA","transacetylase"]]],
 ["เปิด–ปิด",[
  ["ไม่มี lactose","repressor จับ operator → ปิด"],
  ["มี lactose","allolactose ดึง repressor ออก → เปิด"],
  ["Glucose ต่ำ","cAMP สูง → CAP-cAMP complex ช่วย RNA pol"],
  ["Glucose สูง + lactose","ถอดรหัสน้อยมาก (catabolite repression)"],
  ["Glucose ต่ำ + lactose","ถอดรหัสสูงมาก"]]],
 ["Mutation",[
  ["Operator เสีย","สร้างตลอดแม้ไม่มี lactose"],
  ["Repressor จับ allolactose ไม่ได้","ปิดตลอด"],
  ["lacZ เสีย","ยังสร้าง permease ได้"]]],
 ["ประยุกต์",[
  ["IPTG","inducer ที่แบคทีเรียย่อยไม่ได้"],
  ["ผลิต insulin หลัง lac promoter","เติมสารคล้าย lactose เพื่อเปิด"]]]]],
["Chromatin packing","หน้า 15–17",[
 ["พื้นฐาน",[
  ["Gene","ช่วงของ DNA ที่กำหนดลักษณะ"],
  ["Prokaryote","circular DNA ชุดเดียว ไม่มี nucleus"]]],
 ["ขั้นการขด",[
  ["Nucleosome","DNA พัน histone · beads on a string 10 nm"],
  ["30-nm fiber","nucleosome พับซ้อนแน่นขึ้น"],
  ["Looped domains","→ metaphase chromosome (แน่นที่สุด)"]]],
 ["ผลต่อการแสดงออก",[
  ["Heterochromatin","อัดแน่น gene แสดงออกลดลง"],
  ["HDAC inhibitor","chromatin คลาย gene ต้านมะเร็งกลับมาทำงาน"]]]]],
["Centromere","หน้า 18",[
 ["4 ชนิด (ตามตำแหน่ง centromere)",[
  ["Metacentric","กลาง แขนเท่ากัน · anaphase เป็นรูปตัว V"],
  ["Submetacentric","ค่อนไปทางปลาย แขนไม่เท่ากัน"],
  ["Acrocentric","ใกล้ปลาย short arm เล็ก · คู่ที่ 21"],
  ["Telocentric","ที่ปลายสุด แขนเดียว"]]]]],
["Sex determination","หน้า 19–20",[
 ["ระบบต่างๆ",[
  ["XY","คน · Y (gene SRY) กำหนดเพศชาย"],
  ["X ต่อ autosome","Drosophila (แมลงหวี่)"],
  ["XO","ตั๊กแตน · ตัวผู้ X เดียว"],
  ["ZW","สัตว์ปีก สัตว์เลื้อยคลาน ผีเสื้อ · ไก่ตัวเมีย ZW"],
  ["Haploid","ผึ้งตัวผู้ (drone) จากไข่ไม่ผสม เป็น n"]]],
 ["ในคน",[
  ["XXY","ชาย"],
  ["XO","หญิง"],
  ["46,XX แต่เป็นชาย","SRY ย้ายมาอยู่บน X"]]],
 ["ใครกำหนดเพศลูก",[
  ["คน","พ่อ (อสุจิ 22+X หรือ 22+Y)"],
  ["ไก่","แม่ เพราะแม่เป็น ZW"]]]]],
["Human chromosome","หน้า 21–24",[
 ["จำนวน",[
  ["46 แท่ง","autosome 22 คู่ + sex chromosome 1 คู่"],
  ["Karyotype","จัด 7 กลุ่ม A–G"]]],
 ["ขั้นทำ karyotype",[
  ["Lymphocyte","เซลล์จากการเจาะเลือด"],
  ["Colchicine","ทำลาย spindle ค้างที่ metaphase"],
  ["สารละลายเจือจาง","เซลล์พอง chromosome กระจาย"],
  ["Giemsa","ย้อมเห็นแถบขวาง"]]],
 ["อ่าน karyotype",[
  ["44 autosome + X","45,X · Turner"]]]]],
["Abnormalities","หน้า 25–33",[
 ["Autosome",[
  ["Down","trisomy 21 · หน้าแบน ลิ้นโต หางตาชี้ขึ้น"],
  ["Patau","trisomy 13 · ปากแหว่ง นิ้วเกิน"],
  ["Edwards","trisomy 18 · ข้อมือข้อเท้าบิด คางสั้น"],
  ["Cri-du-chat","5p− · ร้องเสียงแมว ศีรษะเล็ก"]]],
 ["Sex chromosome",[
  ["Klinefelter syndrome","47,XXY · ชาย สูง อัณฑะเล็ก มีบุตรยาก"],
  ["Turner","45,X · หญิง เตี้ย คอเป็นแผง"],
  ["Triple X","47,XXX · มีบุตรได้"],
  ["XYY","ชาย สูงกว่าปกติ"]]],
 ["กลไก",[
  ["Nondisjunction ใน Meiosis I","ผิดทั้ง 4 เซลล์: n+1 สอง · n−1 สอง"],
  ["Inversion","ABCDEFG → ADCBEFG"],
  ["Balanced translocation 14/21","พ่อแม่ปกติ ลูกเป็น Down ได้"],
  ["แม่อายุมาก","เสี่ยง trisomy 21 สูงขึ้น"]]]]]]};

MM.s10={root:"Gene Disorders",b:[
["Law 1 · Segregation","",[
 ["หลักการ",[
  ["Mendel","ยีนอยู่เป็นคู่ แยกเข้า gamete เซลล์ละ 1"],
  ["Ss","gamete S ½ · s ½"],
  ["Genotype","homozygous SS, ss · heterozygous Ss"]]],
 ["อัตราส่วน",[
  ["SS × ss","F1 Ss ทั้งหมด · round seed"],
  ["Ss × Ss","phenotypic ratio 3 : 1 · genotypic 1 : 2 : 1"],
  ["Test cross ได้ 1 : 1","ต้นนั้นเป็น heterozygous"],
  ["Tall 787 : short 277","≈ 3 : 1"]]],
 ["Probability",[
  ["ลูกลักษณะเด่นจาก Aa × Aa","heterozygous 2/3"],
  ["Rr × Rr → rr (wrinkled)","1/4"],
  ["Yy × yy → yy (green)","1/2"]]],
 ["Variation",[
  ["Continuous","ความสูง"],
  ["Discontinuous","ห่อลิ้น ลักยิ้ม หมู่เลือด ABO"]]]]],
["Law 2 · Independent assortment","",[
 ["หลักการ",[
  ["ยีนต่างคู่","รวมกลุ่มอย่างอิสระ"],
  ["TtYy","gamete 4 แบบ (2ⁿ)"]]],
 ["อัตราส่วนและ probability",[
  ["TtYy × TtYy","9 : 3 : 3 : 1"],
  ["ttyy (short, green seed)","1/16 · ด้อยทั้งคู่ใน AaBb × AaBb ก็ 1/16"],
  ["Tall, green","3/16"],
  ["TtYy × ttyy (AaBb × aabb)","1 : 1 : 1 : 1"],
  ["RrYy × RRYy → RrYy","1/4"],
  ["TTRRFf × TTRrff → ff","50%"]]]]],
["Multiple alleles","",[
 ["ABO blood group",[
  ["Allele","Iᴬ = Iᴮ > i · group O = ii"],
  ["ตำแหน่งยีน","chromosome 9"],
  ["Iᴬi × Iᴮi","A, B, AB, O อย่างละ 1/4"],
  ["AB × O","ลูก A หรือ B เท่านั้น"],
  ["ลูก AB แม่ A","พ่อหมู่ O เป็นไปไม่ได้"],
  ["ผู้ป่วยหมู่ O","รับเลือดหมู่ O เท่านั้น"]]],
 ["Rabbit coat color",[
  ["ลำดับข่ม","C > cᶜʰ > cʰ (Himalayan) > c (albino)"]]]]],
["Autosomal recessive","",[
 ["รูปแบบ",[
  ["Aa × Aa (carrier × carrier)","affected 1/4 · carrier 1/2 ทุกครรภ์"],
  ["Aa × aa","affected 1/2 · ลูกชายและ affected 1/4"]]],
 ["โรค",[
  ["Thalassemia","α: chromosome 16 · β: 11 · anemia, jaundice, ตับม้ามโต"],
  ["Sickle cell disease","HbAHbS = carrier (trait) · RBC แข็งอุด capillary"],
  ["Albinism (OCA1)","ขาด enzyme tyrosinase"]]],
 ["เทียบ dominant",[
  ["Huntington","autosomal dominant · Hh × hh → 1/2"]]]]],
["Rh incompatibility","",[
 ["พันธุกรรม",[
  ["ยีน Rh","chromosome 1"],
  ["dd × Dd","ลูก Rh⁺ 1/2"]]],
 ["ลำดับเหตุการณ์",[
  ["ลูกคนแรก","ปลอดภัย แม่ยังไม่มี anti-D"],
  ["ตอนคลอด","เลือดลูกรั่วเข้าแม่ → แม่สร้าง anti-D"],
  ["ครรภ์ถัดไป","anti-D ผ่านรกทำลาย RBC ลูก"],
  ["แม่ Rh⁺ ลูก Rh⁻","ไม่เสี่ยง"]]],
 ["ป้องกัน",[
  ["RhIG (Rh immunoglobulin)","anti-D สำเร็จรูป กำจัด RBC Rh⁺ ก่อนแม่รู้จัก"]]]]],
["Sex-influenced","",[
 ["ศีรษะล้าน",[
  ["ยีนอยู่บน autosome","ต่างจาก X-linked"],
  ["Bb","ชาย bald · หญิง not bald"],
  ["กลไก","testosterone → DHT ที่ hair follicle"],
  ["Bb × bb → ลูกชาย bald","1/4"]]],
 ["ยา",[
  ["Finasteride","ยับยั้ง 5α-reductase"]]]]],
["X-linked recessive","",[
 ["รูปแบบ",[
  ["XʰY","affected · ชายมี X แท่งเดียว"],
  ["แม่พาหะ × พ่อปกติ","ลูกชาย affected 1/2 · ลูกสาวพาหะ 1/2"],
  ["พ่อเป็น × แม่ปกติ","ลูกสาวพาหะทุกคน · ลูกชายปกติ"],
  ["แม่พาหะ × พ่อเป็น","ลูก affected 1/2"],
  ["แม่เป็น (XʰXʰ)","ลูกชายเป็นทุกคน"],
  ["พ่อเป็น × แม่ normal","ลูกเป็นโรค 0"]]],
 ["โรค",[
  ["Hemophilia A · B","ขาด Factor VIII · IX"],
  ["Duchenne muscular dystrophy (DMD)","dystrophin gene"],
  ["Color blindness","ตรวจด้วย Ishihara"],
  ["XLI","ขาด steroid sulfatase"],
  ["XLH","PHEX → FGF23 สูง → rickets"]]],
 ["เทียบ dominant",[
  ["X-linked dominant","พ่อเป็น → ลูกสาวเป็นทุกคน"]]]]],
["G6PD deficiency","",[
 ["กลไก",[
  ["G6PD → NADPH","→ GSH ปกป้อง RBC จาก oxidant"],
  ["พบในชายมากกว่า","ยีนอยู่บน X"]]],
 ["Trigger",[
  ["ยา","Primaquine · Sulfonamides · Chloroquine"],
  ["อาหาร","ถั่วปากอ้า"],
  ["ไม่ใช่ trigger","Amoxicillin"]]],
 ["อาการ",[
  ["Acute hemolysis","ปัสสาวะสีโค้ก ตัวเหลือง"]]]]],
["Y-linked","",[
 ["รูปแบบ",[
  ["พ่อ → ลูกชายทุกคน","→ หลานชายในสายผู้ชาย"],
  ["ลูกสาว","ไม่ได้รับ Y"],
  ["Hairy ears","ตัวอย่าง Y-linked"]]]]],
["Mitochondrial","",[
 ["รูปแบบ",[
  ["mtDNA","แม่ → ลูกทุกคน"],
  ["พ่อเป็นโรค","ลูกทุกคน normal"],
  ["ลูกชายของแม่ที่เป็น","เป็นโรค แต่ส่งต่อไม่ได้"],
  ["ทำไมพ่อไม่ส่ง","mitochondria ของ sperm ถูกทำลาย"]]],
 ["โรค",[
  ["MELAS","encephalomyopathy · lactic acidosis · stroke-like"],
  ["MERRF","myoclonic epilepsy + ragged red fibers"],
  ["KSS","กล้ามเนื้อตา"],
  ["อวัยวะที่กระทบ","CNS · skeletal muscle (มากกว่า 100 แบบ)"]]]]],
["อ่าน pedigree","",[
 ["ดูเบาะแส",[
  ["แม่ → ลูกทุกคน พ่อไม่ส่ง","mitochondrial"],
  ["พ่อแม่ปกติ ลูกเป็น ชายหญิงเท่ากัน","autosomal recessive"],
  ["ชายเป็นมาก ผ่านแม่พาหะ","X-linked recessive"],
  ["พ่อ → ลูกชายทุกคน","Y-linked"]]],
 ["Pharmacogenetics",[
  ["CYP2C19 poor metabolizer","clopidogrel ได้ผลน้อย"]]]]]]};

MM.s11={root:"Mitosis & Cell Aging",b:[
["DNA → Chromosome","สไลด์ 3–6",[
 ["การขด",[
  ["Prokaryote","DNA วงแหวน ไม่มี nucleus"],
  ["Nucleosome","DNA พัน histone (ลูกปัด)"],
  ["ลำดับ","DNA → nucleosome → chromatin fiber → chromosome"],
  ["Centromere","จุดแคบสุดที่ sister chromatids ติดกัน"]]],
 ["ชุด chromosome",[
  ["Somatic cell","2n (diploid) · คน 46"],
  ["Gamete","n · คน 23 (เช่น อสุจิ)"],
  ["จำนวน","ชนิดเดียวกันเท่ากัน ต่างชนิดต่างกัน"]]],
 ["ทำไมต้องแบ่งเซลล์",[
  ["การสืบพันธุ์","ต้องอาศัยการแบ่งเซลล์"]]]]],
["Cell cycle","สไลด์ 10–12",[
 ["Interphase (นานที่สุด)",[
  ["G1","เซลล์โต สร้างโปรตีน enzyme"],
  ["S","จำลอง DNA"],
  ["G2","ตรวจ DNA · จำลอง centrosome"],
  ["G0","ไม่ได้รับสัญญาณให้แบ่ง (ตับกลับเข้าได้)"]]],
 ["CDK–cyclin",[
  ["CDK (cyclin-dependent kinase)","enzyme ตัวกระตุ้น · cyclin เปิดการทำงาน"],
  ["G1","CDK4/6–cyclin D · CDK2–cyclin E"],
  ["เข้า M","CDK1–cyclin B"]]],
 ["Checkpoint",[
  ["หน้าที่","ตรวจความพร้อมก่อนเข้าระยะถัดไป"],
  ["CDK ทำงานเกิน","แบ่งไม่หยุด → มะเร็ง"],
  ["ยับยั้ง CDK","เซลล์หยุดที่ checkpoint"],
  ["DNA 2 เท่าของ G1","อยู่ระยะ G2 หรือ M"]]]]],
["Mitosis","สไลด์ 13–21",[
 ["ระยะต่างๆ",[
  ["Prophase","nucleolus หาย · เห็น 2 sister chromatids"],
  ["Prometaphase","nuclear envelope แตก · microtubule จับ kinetochore"],
  ["Metaphase","เรียงกลางเซลล์ · ดึงจากขั้วตรงข้าม"],
  ["Anaphase","sister chromatids แยก · B: ขั้วเคลื่อนห่าง"],
  ["Telophase","daughter nuclei 2 อัน · spindle สลาย"]]],
 ["Cytokinesis",[
  ["เซลล์สัตว์","cleavage furrow"],
  ["เซลล์พืช","cell plate"],
  ["ไม่เกิด cytokinesis","1 เซลล์ 2 nucleus"]]],
 ["นับ chromosome",[
  ["Metaphase (คน)","46 chromosome · 92 chromatid"],
  ["Anaphase (คน)","92 chromosome"],
  ["2n = 4 ที่ G2","8 chromatid"]]],
 ["ภาพรวม",[
  ["Karyokinesis + cytokinesis","แบ่ง nucleus + cytoplasm"],
  ["เป้าหมาย","เพิ่มเซลล์ร่างกาย ลูกมี chromosome เท่าแม่"],
  ["เทียบ meiosis","ได้ 4 เซลล์ chromosome ลดครึ่ง"]]]]],
["Cell death","สไลด์ 24–25",[
 ["Apoptosis",[
  ["นิยาม","การตายที่โปรแกรมไว้"],
  ["ลักษณะ","หดตัว ยังสร้าง ATP ไม่อักเสบ ไม่มีแผลเป็น"],
  ["ตัวอย่าง","ต่อมไทมัสฝ่อ · นิ้วมือนิ้วเท้าแยก"]]],
 ["Necrosis",[
  ["นิยาม","ตายเฉพาะส่วน"],
  ["ลักษณะ","บวม แตก สารรั่ว อักเสบ มีแผลเป็น"],
  ["พลังงาน","mitochondria เสีย ขาดพลังงาน"]]],
 ["ภาพรวม",[
  ["การตาย 2 แบบ","การตายของเซลล์ · การตายของร่างกาย"],
  ["สาเหตุเสื่อม","เซลล์จำศีล · อนุมูลอิสระ · telomere สั้น"],
  ["Venetoclax","ยับยั้ง BCL-2 → apoptosis กลับมา"]]]]],
["Cancer","สไลด์ 26–29",[
 ["ยีนควบคุม",[
  ["p53","หยุดแบ่งเพื่อซ่อม · ซ่อมไม่ได้ → apoptosis"],
  ["p53 เสีย","แบ่งต่อทั้งที่ DNA เสียหาย"],
  ["Oncogene","c-myc · bcl-2 (allele เดียวก็พอ)"],
  ["Tumor suppressor (anti-oncogene)","TP53 · BRCA2 · PALB2 (มักต้องเสีย 2 allele)"],
  ["bcl-2 สูง + TP53 เสีย","ดื้อเคมีบำบัด"]]],
 ["ลักษณะมะเร็ง",[
  ["สาเหตุ","ยีนและโปรตีนคุมเซลล์บกพร่อง"],
  ["Benign vs malignant","ขอบเขตชัด · ลุกลามไปต่อมน้ำเหลือง"],
  ["NK cell","เฝ้าระวังเซลล์ผิดปกติ"],
  ["อายุ > 75 ปี","50% ของผู้ป่วย"]]],
 ["ปัจจัยเสี่ยง",[
  ["แอลกอฮอล์","มะเร็งหลอดอาหาร"],
  ["ไขมันสูง","มะเร็งเต้านม ลำไส้"],
  ["รังสี · บุหรี่","DNA เสียหาย สะสม mutation"],
  ["ปลูกถ่ายไต","เสี่ยงมะเร็งปากมดลูก"]]],
 ["ป้องกัน",[
  ["ไฟเบอร์","ลดมะเร็งลำไส้"],
  ["Folic acid · vit A, C","ลดมะเร็งปากมดลูก"],
  ["วัคซีน HPV","ป้องกันไวรัสที่ทำให้คุม cycle เสีย"]]]]],
["การรักษามะเร็ง","สไลด์ 30–32",[
 ["Chemotherapy",[
  ["กลไก","ทำลายเซลล์ที่กำลังแบ่ง"],
  ["ผลข้างเคียง","รากผม · เยื่อบุทางเดินอาหาร · เซลล์ต้นกำเนิดเม็ดเลือด"],
  ["Paclitaxel · vincristine","ออกฤทธิ์ที่ microtubule หยุดที่ M"]]],
 ["Targeted therapy",[
  ["-nib (small molecule, กิน)","osimertinib · erlotinib · gefitinib"],
  ["-mab (monoclonal antibody, ฉีด)","จับเป้าบนผิวเซลล์"],
  ["Trastuzumab","HER2+ · emtansine ส่งสารพิษเข้าเซลล์"],
  ["Bevacizumab","ยับยั้งการสร้างเส้นเลือดใหม่"],
  ["Rituximab","กระตุ้นภูมิคุ้มกัน"],
  ["Palbociclib","CDK4/6 inhibitor · HR+ HER2− · หยุดที่ G1"]]],
 ["วิธีอื่น",[
  ["รักษาเฉพาะจุด","จี้ด้วยความร้อน · อุดเส้นเลือด"],
  ["ปลูกถ่าย stem cell","สร้างเม็ดเลือดและภูมิคุ้มกันใหม่"]]]]],
["Aging","สไลด์ 23, 33–35",[
 ["Telomere",[
  ["Telomere","ปลาย chromosome · TTAGGG"],
  ["แบ่งเซลล์","telomere สั้นลงทุกครั้ง → เสี่ยงโรคเสื่อม"],
  ["มะเร็ง","telomerase สูง แบ่งได้ไม่สิ้นสุด"]]],
 ["ศาสตร์ชะลอวัย",[
  ["Senolytics","quercetin · fisetin กำจัดเซลล์ senescent"],
  ["Stem cell therapy","รักษาฟื้นฟูระดับเซลล์"],
  ["Exosome","กระตุ้น fibroblast"],
  ["NAD+ therapy","เวชสำอางและโภชนาการชะลอวัย"],
  ["Fortified foods","antioxidants · NAD+ boosters · autophagy inducers"],
  ["ครีมกันแดด","ลด UV ที่ทำลาย DNA"]]]]]]};

MM.s12={root:"Meiosis & Reproduction",b:[
["การสืบพันธุ์","สไลด์ 3–9",[
 ["Asexual (ลูกเหมือนพ่อแม่)",[
  ["Binary fission","bacteria · Amoeba"],
  ["Budding","ยีสต์"],
  ["Sporulation","เชื้อรา"],
  ["Fragmentation","สาหร่าย · หนอนตัวแบน"],
  ["เพาะเลี้ยงเนื้อเยื่อ","ได้ต้นเหมือนแม่จำนวนมาก"]]],
 ["ชนิด gamete",[
  ["Isogamete","เหมือนกันทั้งรูปร่างและขนาด · Paramecium"],
  ["Anisogamete","รูปร่างเหมือน ขนาดต่าง"],
  ["Oogamete","ไข่ + อสุจิ (คน)"],
  ["Heterogamete","anisogamete + oogamete"]]],
 ["Sexual",[
  ["ข้อดี","ลูกผันแปร ทนโรคใหม่ได้ดีกว่าโคลน"],
  ["ปรับปรุงพันธุ์","ผสมพันธุ์สองต้นเพื่อรวมลักษณะดี"]]]]],
["Meiosis","สไลด์ 10–26",[
 ["Prophase I (นานที่สุด)",[
  ["Leptotene","chromatin เริ่มขดหนา"],
  ["Zygotene","synapsis · bivalent = tetrad (4 chromatid)"],
  ["Pachytene","crossing over · recombinant Ab, aB"],
  ["Diplotene","เห็น chiasma (cohesion ยึดไว้)"],
  ["Diakinesis","chiasma เลื่อนไปปลาย · nuclear membrane สลาย"],
  ["Synaptonemal complex","ยึดคู่ homolog ให้แนบกัน"]]],
 ["Meiosis I",[
  ["Metaphase I","homolog เรียงเป็นคู่ · kinetochore microtubule จากขั้วเดียวกันจับ 2 chromatids"],
  ["Anaphase I","homolog แยก · cohesion ตามแขนสลาย"],
  ["Telophase I","แต่ละแท่งยังมี 2 chromatids"],
  ["ก่อน Meiosis II","ไม่มี DNA replication"]]],
 ["Meiosis II",[
  ["คล้าย mitosis","anaphase II แยก sister chromatids"],
  ["ผล","2n = 46 → 23 แท่งต่อเซลล์"]]],
 ["นับ (2n = 8)",[
  ["Metaphase I","4 tetrad"],
  ["Prophase I","16 chromatid"],
  ["เซลล์ลูก","4 แท่ง · แท่งละ 1 chromatid"],
  ["2n = 6 ไม่มี crossing over","gamete 2³ = 8 แบบ"]]],
 ["ประยุกต์",[
  ["Colchicine","ยับยั้ง microtubule → ไม่เกิด spindle fiber"]]]]],
["Mitosis vs Meiosis","สไลด์ 10–11",[
 ["เปรียบเทียบ",[
  ["จำนวนครั้ง","1 vs 2"],
  ["เซลล์ลูก","2 เซลล์ 2n vs 4 เซลล์ n"],
  ["Synapsis","มีเฉพาะ meiosis (prophase I)"],
  ["พันธุกรรม","เหมือนแม่ vs ต่างกัน"]]],
 ["ความแปรผัน",[
  ["ที่มา","crossing over + homolog เรียงตัวแบบสุ่ม"],
  ["ไม่มี crossing over","sister chromatids ใน metaphase II เหมือนกัน"]]],
 ["Cytokinesis",[
  ["เซลล์สัตว์","cleavage furrow"],
  ["เซลล์พืช","cell plate จาก Golgi vesicles"]]]]],
["Spermatogenesis","สไลด์ 28–34",[
 ["ลำดับเซลล์",[
  ["PGC","yolk sac → genital ridge → spermatogonium"],
  ["ลำดับ","spermatogonium → primary → secondary → spermatid"],
  ["Secondary spermatocyte","เป็น n แล้ว"],
  ["1 → 4 sperm","ชีทเขียน spermatogonium 1 เซลล์ ได้ 4 ตัว"],
  ["Primary spermatocyte 50","→ อสุจิ 200"]]],
 ["Seminiferous tubules",[
  ["Sustentacular cell","ค้ำจุน · tight junction = blood-testis barrier"],
  ["DNA มากสุด","primary spermatocyte"],
  ["ใกล้ lumen สุด","spermatozoa"]]],
 ["โครงสร้างอสุจิ",[
  ["Spermiogenesis","nucleus → หัว · ทิ้ง residual bodies"],
  ["Acrosome","acrosomal granule → vesicle → cap · ใช้เจาะไข่"],
  ["Middle piece","mitochondria · centriole 9+0"],
  ["หาง","microtubule 9+2 · principal piece ยาวสุด ~50 µm"]]],
 ["ท่อและต่อม",[
  ["Rete testis","→ epididymis"],
  ["Vas deferens","หลอดนำอสุจิ · ทำหมันไม่กระทบ testosterone"],
  ["Seminal vesicle","สร้างน้ำเลี้ยงอสุจิ"],
  ["Testosterone","androgen จากอัณฑะ"]]]]],
["Oogenesis & ovulation","สไลด์ 35–39",[
 ["การสร้างไข่",[
  ["Oogonium","เพิ่มจำนวนด้วย mitosis"],
  ["Primary oocyte 1","→ ไข่ 1 + polar body 3"],
  ["Ootid","เกิดจาก Meiosis II ก่อนเป็น ovum"],
  ["แบ่ง cytoplasm ไม่เท่ากัน","ไข่มีอาหารสะสมพอให้ตัวอ่อน"],
  ["Primary oocyte 30","→ polar body 90"]]],
 ["Follicle",[
  ["Mature follicle","ระยะก่อนตกไข่ทันที"],
  ["หลังตกไข่","corpus luteum → corpus albicans"]]]]],
["รอบเดือน","สไลด์ 36, 39, 49",[
 ["ไทม์ไลน์ 28 วัน",[
  ["Menses","วันที่ 0–5"],
  ["Ovulation","วันที่ 14 · LH พุ่งสูง"],
  ["Luteal phase","progesterone สูง · corpus luteum"],
  ["อุณหภูมิกาย","สูงขึ้น 0.3–0.5 °C หลังไข่ตก"]]],
 ["ประยุกต์",[
  ["ชุดตรวจการตกไข่","วัด LH"],
  ["ไม่มี LH surge","ไม่ตกไข่ ไม่มี corpus luteum"],
  ["ยาคุมรวม","กด LH surge"],
  ["ปิดกั้นตัวรับ progesterone","เยื่อบุหลุดลอกเร็ว"]]]]],
["ปฏิสนธิ & ฝังตัว","สไลด์ 40–42",[
 ["ไทม์ไลน์",[
  ["ปฏิสนธิ","อสุจิส่ง 23 แท่ง · n + n = 2n"],
  ["36 ชั่วโมง","2 เซลล์"],
  ["3 วัน","ยังอยู่ในท่อนำไข่"],
  ["Morula","ก้อนคล้ายผลน้อยหน่า"],
  ["Blastocyst","ฝังตัววันที่ 5–6"]]],
 ["โครงสร้าง",[
  ["Endometrium","functional + basal layer · ที่ฝังตัว"],
  ["Blastocoel","ช่องว่างใน blastula"],
  ["Blastopore","รูเปิดตอน gastrulation"],
  ["Trophoblast","→ รก · สร้าง hCG"],
  ["Germ layer","ectoderm · mesoderm · endoderm"]]],
 ["ประยุกต์",[
  ["ท้องนอกมดลูก","ฝังในท่อนำไข่"],
  ["ชุดตรวจครรภ์","วัด hCG"]]]]],
["การเจริญของทารก","สไลด์ 42–48",[
 ["ระยะ",[
  ["Embryo","สัปดาห์ 3–8 · สร้างอวัยวะ"],
  ["Fetus","สัปดาห์ 8–40"]]],
 ["อวัยวะ",[
  ["สัปดาห์ 3","หัวใจ สมอง ไขสันหลัง"],
  ["สัปดาห์ 6","เริ่มมีหู (5 สัปดาห์ยังไม่มี)"],
  ["สัปดาห์ 8","อวัยวะเพศภายนอก"],
  ["Umbilical cord","เชื่อมทารกกับรก"]]],
 ["ประยุกต์",[
  ["Teratogen","อันตรายที่สุดช่วง embryo"]]]]]]};

MM.s13={root:"Microorganisms",b:[
["จุลินทรีย์ & อนุกรมวิธาน","สไลด์ 2–5",[
 ["จุลินทรีย์",[
  ["นิยาม","สิ่งมีชีวิตเล็ก ส่วนมากมองไม่เห็นด้วยตาเปล่า"],
  ["6 กลุ่ม","virus · rickettsia · bacteria · fungi · algae · protozoa"],
  ["Rickettsia","เล็กกว่า bacteria ใหญ่กว่า virus"]]],
 ["ลำดับขั้น",[
  ["ลำดับขั้น","Kingdom → Phylum → Class → Order → Family → Genus → Species"],
  ["Whittaker (1969)","5 อาณาจักร: Monera · Protista · Fungi · Plantae · Animalia"]]],
 ["การตั้งชื่อ",[
  ["Carolus Linnaeus","ระบบทวินาม: Genus + species"],
  ["ตัวอย่าง","Bacillus subtilis"],
  ["Penicillium sp.","รู้ genus ไม่ระบุ species"],
  ["ชื่อสามัญ","ชื่อท้องถิ่น เช่น บักหุ่ง"]]]]],
["Monera: Archaea","สไลด์ 6–10",[
 ["ลักษณะ",[
  ["Monera","Archaebacteria + Eubacteria (เช่น E. coli)"],
  ["ผนัง","pseudopeptidoglycan (N-acetyl glucosamine + N-acetyltalosaminuronic acid) · ไม่มี peptidoglycan"],
  ["ยาปฏิชีวนะ","ไม่ยับยั้งการเจริญ"],
  ["RNA polymerase","10 หน่วยย่อย"]]],
 ["กลุ่ม",[
  ["Euryarchaeota","ทนเกลือ · สร้าง CH₄"],
  ["Crenarchaeota","ทนร้อน · ทนกรด"],
  ["Halobacterium","ทนเค็มจัด"],
  ["Methanogen","ไร้ O₂ เช่น โคลน ดินก้นบ่อ"],
  ["Pyrolobus fumarii","อยู่ได้ > 100 °C"],
  ["Sulfolobus","ชอบกรด pH 1–2"]]],
 ["อุตสาหกรรม",[
  ["Cellulase ทนร้อน","สิ่งทอ"],
  ["Protease ทนเค็ม","น้ำปลา ซีอิ๊ว (คัดเชื้อจากนาเกลือ)"]]]]],
["รูปร่าง & Gram stain","สไลด์ 12–13",[
 ["รูปร่าง",[
  ["Coccus","กลม"],
  ["Bacillus","ท่อน"],
  ["Spirillum","เกลียว"]]],
 ["การเรียงตัว",[
  ["Streptococcus","กลมต่อเป็นสายโซ่"],
  ["Staphylococcus","กลมเป็นพวงองุ่น"]]],
 ["Gram stain",[
  ["Gram +","crystal violet สีม่วง · ไม่มีชั้น LPS"],
  ["Gram −","safranin O ชมพู–แดง · มีชั้น LPS หุ้ม"]]]]],
["Eubacteria & Cyanobacteria","สไลด์ 11, 14–16",[
 ["Eubacteria",[
  ["Endospore","Gram + สร้าง ทนสภาพแวดล้อม"],
  ["Streptomyces","ผลิต streptomycin"],
  ["Rhizobium","ตรึงไนโตรเจน"],
  ["Spirochete","โรคฉี่หนู · ซิฟิลิส"],
  ["C. botulinum","Gram + สร้างพิษ"]]],
 ["Cyanobacteria (Cyanophyta)",[
  ["ลักษณะเฉพาะ","chlorophyll a · ปล่อย O₂ (Nostoc ต่างจาก E. coli)"],
  ["Phycobilin","phycocyanin + phycoerythrin"],
  ["Heterocyst","ตรึง N₂"],
  ["Akinete","ผนังหนา มีอาหารสะสม ทนสภาพแวดล้อม"]]],
 ["ประโยชน์และโทษ",[
  ["Spirulina","แหล่งโปรตีน"],
  ["Cyanotoxin","Microcystis · Anabaena · Oscillatoria"],
  ["น้ำทิ้งปุ๋ยมาก","บลูม → น้ำเขียว ปลาตาย"]]]]],
["ก่อโรคในอาหาร","สไลด์ 18",[
 ["เชื้อสำคัญ",[
  ["Salmonella spp.","ดีสุด 37 °C · เนื้อดิบ สัตว์ปีก ไข่"],
  ["Staphylococcus aureus","จากผิวหนัง มือ จมูกผู้ปรุง"],
  ["Clostridium botulinum","ไม่มี O₂ · พิษต่อระบบประสาท"],
  ["E. coli","fecal coliform · ดัชนีสุขลักษณะ"]]],
 ["ป้องกันและรับมือ",[
  ["ทางเข้า","อาหารหรือน้ำ"],
  ["หน่อไม้ปี๊บ · กระป๋องบวม","เสี่ยง botulinum ไม่ควรกิน"],
  ["หนังตาตก กลืนลำบาก","สงสัย botulism → ส่งโรงพยาบาล"],
  ["ลด S. aureus","ล้างมือ สวมถุงมือ"]]]]],
["Fungi","สไลด์ 19–23",[
 ["ลักษณะ",[
  ["Eukaryote","ไม่มี chloroplast"],
  ["ผนังเซลล์","chitin"],
  ["Mycelium","เส้นใยรวมกลุ่ม (ขยุ้มรา)"],
  ["ยีสต์","แตกหน่อ · มี nuclear membrane จึงไม่ใช่ Monera"]]],
 ["4 division",[
  ["Zygomycota","sporangiospore · Rhizopus"],
  ["Ascomycota","ascospore ใน ascus · Candida"],
  ["Basidiomycota","basidium · เห็ด"],
  ["Deuteromycota","conidia"]]],
 ["เชื้อสำคัญ",[
  ["Rhizopus oligosporus","ทำเทมเป้"],
  ["Rhizopus stolonifer","ราขนมปัง"],
  ["Candida albicans","ทางเดินอาหาร ผิวหนัง ช่องคลอด"],
  ["เห็ด","gills ใต้หมวก · volva ถ้วยที่โคน"]]],
 ["ประโยชน์และโทษ",[
  ["Penicillium","ผลิต penicillin"],
  ["Aspergillus flavus","aflatoxin ทำลายตับ (ถั่วลิสงชื้น)"],
  ["เห็ดระโงกหิน","มีพิษ"]]]]],
["Protista","สไลด์ 24–30",[
 ["Protozoa (แบ่งตามอวัยวะเคลื่อนที่)",[
  ["Sarcodina","Amoeba · ขาเทียม · phagocytosis"],
  ["Flagellata","Trypanosoma · แส้ · โรคเหงาหลับ"],
  ["Ciliata","Paramecium · ขน (cilia)"],
  ["Sporozoa","Plasmodium · ไม่มี · ยุงก้นปล่องเป็นพาหะ"]]],
 ["Algae",[
  ["Chlorophyta","chlorophyll a + b · Spirogyra (เทา/ไก)"],
  ["Euglenophyta","มีแส้ · สะสม paramylum"],
  ["Chrysophyta (ไดอะตอม)","ผนังซิลิกา"],
  ["Pyrrophyta","red tide"],
  ["Phaeophyta","fucoxanthin สีน้ำตาล · alginate (INS 400)"],
  ["Rhodophyta","chlorophyll a, d · ไม่มีแส้ · floridean starch"]]],
 ["ผลิตภัณฑ์",[
  ["Carrageenan","INS 407 · เจลนุ่มหนึบ"],
  ["Agar","INS 406 · เจลแข็ง"],
  ["Haematococcus pluvialis","astaxanthin"]]]]],
["อาหารหมัก","สไลด์ 31–43",[
 ["แบคทีเรีย",[
  ["Lactic acid bacteria","glucose → lactic acid · GRAS"],
  ["โยเกิร์ต","S. thermophilus + L. bulgaricus · lactose → lactic > 90%"],
  ["นัตโตะ","Bacillus subtilis var. natto · โซเดียมต่ำสุด"],
  ["Acetobacter","Gram − ท่อน · ethanol → acetic acid"]]],
 ["ยีสต์",[
  ["หมักไม่มี O₂","CO₂ + ethyl alcohol"],
  ["ไวน์","alcohol 10–15%"],
  ["ขนมปัง","alcohol ระเหยตอนอบ"],
  ["น้ำส้มสายชู","ยีสต์ก่อน แล้ว Acetobacter"]]],
 ["รา",[
  ["Aspergillus oryzae","โคจิ (กล้าเชื้อ) · amylase ย่อยแป้ง"],
  ["ซีอิ๊ว","B. subtilis ช่วยไม่ขุ่น · ซอสปรุงรสใช้สารเคมี"],
  ["เทมเป้","Rhizopus · หมัก 2–3 วัน · โปรตีน 20.29 g"],
  ["อังคัก","Monascus สร้างสีแดง"]]],
 ["ตาราง 100 g (สไลด์ 40)",[
  ["ถั่วเน่า (ไทย)","โปรตีนสูงสุด"],
  ["ทวนจัง","โซเดียมสูง"]]]]],
["เกษตร สิ่งแวดล้อม การแพทย์","สไลด์ 44–47",[
 ["เกษตร",[
  ["Rhizobium","N₂ → NH₃ · ถั่วใช้ปุ๋ย N น้อย"],
  ["Anabaena · Nostoc","ตรึง N₂ ในนาข้าว"],
  ["PSM","phosphate solubilizing microorganism"],
  ["EM ball","lactic acid bacteria + ยีสต์ + จุลินทรีย์สังเคราะห์แสง"]]],
 ["สิ่งแวดล้อม",[
  ["Aerobic","Pseudomonas · Zoogloea"],
  ["บ่อหมักปิด","methanogen ได้ CH₄"]]],
 ["การแพทย์",[
  ["Probiotics","เพิ่มภูมิคุ้มกัน ปรับกรดด่างลำไส้"],
  ["Penicillin","จาก Penicillium sp."],
  ["พันธุวิศวกรรม","ตัดยีน → recombination → transformation"],
  ["อินซูลิน","ใส่ยีนอินซูลินเข้าจุลินทรีย์"]]]]]]};
