/* Cognitive map data · Bio 07–13 · images/characters are memory hooks, facts come from each chapter's pages */
window.COG=window.COG||{};
COG.s07=[
{t:"palace",n:"เส้นทางของ glucose",s:"Explore: ภาพรวม · Glycolysis · Acetyl-CoA · Krebs · ETC",why:"การหายใจระดับเซลล์เป็นลำดับขั้นต่อเนื่อง จึงเดินตามจุดแวะในบ้าน",intro:"เดินจากประตูหน้าบ้านเข้าไปถึงห้องเครื่องปั่นไฟ 6 จุด",stops:[
 ["door","ประตูหน้าบ้าน = cytosol","glucose ตัวใหญ่ 6 ขาเดินเข้าบ้าน","Glucose (6C) เข้าสู่ glycolysis ใน cytosol"],
 ["scissors","โต๊ะตัดผ้า","ตัด glucose เป็น 2 ท่อน จ่าย 2 เหรียญ ได้คืน 4","Glycolysis: 2 Pyruvate (3C) · ATP สุทธิ 2 · NADH 2"],
 ["gate","ประตูห้องใน = matrix","pyruvate ถอดหมวกคาร์บอนทิ้งก่อนเข้าห้อง","Pyruvate → Acetyl-CoA (2C) + CO₂ + NADH"],
 ["circle","ม้าหมุนกลางห้อง","Acetyl-CoA ขึ้นม้าหมุน หมุน 2 รอบต่อ glucose","Krebs: ต่อรอบ 3 NADH · 1 FADH₂ · 1 GTP"],
 ["pump","ผนังห้อง = inner membrane","คนส่งของ NADH ส่งต่อ e⁻ เป็นทอด ๆ จนถึง O₂","ETC: Complex I → Q → III → cyt c → IV → O₂ → H₂O"],
 ["bolt","กังหันปั่นไฟ","H⁺ ไหลกลับผ่านกังหัน ATP synthase","Chemiosmosis: 4 H⁺ = 1 ATP · รวม 30–38 ATP"]]},
{t:"world",n:"เขื่อนพลังน้ำ ETC",s:"Explore: ATP · ETC · นับ ATP",why:"chemiosmosis มองไม่เห็น จึงสร้างเป็นเมืองเขื่อนผลิตไฟ",setting:"Mitochondria คือเมืองเขื่อน ไฟฟ้าที่ได้คือ ATP ส่วนน้ำที่ถูกสูบขึ้นเขื่อนคือ H⁺",places:[
 ["truck","ถนนขนส่ง","รถขน e⁻",[["NADH","รถบรรทุกใหญ่","ส่ง e⁻ เข้าที่ Complex I · ตำราเดิมนับ 3 ATP"],["FADH₂","รถกระบะ","ส่ง e⁻ เข้าที่ Complex II · นับ 2 ATP"]]],
 ["pump","สถานีสูบน้ำ","Complex I · III · IV",[["Complex ปั๊ม","คนงานสูบน้ำ","ใช้พลังงานจาก e⁻ ปั๊ม H⁺ ไปช่องว่างระหว่างเยื่อหุ้ม"]]],
 ["drop","ปลายสาย","ตัวรับสุดท้าย",[["O₂","ถังรับน้ำเสีย","รับ e⁻ ตัวสุดท้าย + H⁺ → H₂O"]]],
 ["gear","กังหันเขื่อน","ATP synthase",[["ATP synthase","กังหัน","H⁺ ไหลกลับเข้า matrix หมุนกังหัน สร้าง ATP"]]],
 ["warn","วันขาด O₂","ไฟดับ",[["Fermentation","เครื่องปั่นไฟสำรอง","ETC หยุด · คืน NAD⁺ ให้ glycolysis · ได้แค่ 2 ATP"]]]]},
{t:"canvas",n:"การหมักและ probiotic",s:"Explore: การหมัก · โพรไบโอติก",why:"เป็นการจัดกลุ่มชนิดการหมักและผลิตภัณฑ์ จึงวางลงผัง 4 มุม",q:[
 [["จุดประสงค์ของการหมัก","คืน NAD⁺ ให้ glycolysis ทำงานต่อ"],["Lactic acid fermentation","pyruvate → lactate โดย LDH"]],
 [["กล้ามเนื้อลาย","ออกกำลังกายหนัก O₂ ไม่พอ → lactate"],["ยีสต์","ethanol + CO₂"]],
 [["ได้ ATP เท่าไร","2 ATP ต่อ glucose"],["ชื่อในสไลด์","lactase dehydrogenase → ที่ถูกคือ lactate dehydrogenase"]],
 [["ปวดเมื่อยกล้ามเนื้อ","สไลด์ว่าเกิดจาก lactic acid · ปัจจุบันพบว่าเกี่ยวกับ H⁺"],["ลด probiotic","antibiotic เกินจำเป็น · น้ำตาล · ความเครียด"]]]}
];
COG.s08=[
{t:"palace",n:"จาก DNA สู่ protein",s:"Explore: transcription · translation · ฝึกถอดรหัส",why:"central dogma เป็นลำดับขั้น จึงเดินตามจุดแวะในห้องสมุดถึงครัว",intro:"เดินจากห้องสมุด (nucleus) ไปถึงครัว (ribosome) 6 จุด",stops:[
 ["building","ห้องสมุด = nucleus","ตำราต้นฉบับห้ามยืมออก","DNA อยู่ใน nucleus"],
 ["printer","เครื่องถ่ายเอกสาร","RNA polymerase อ่านต้นฉบับกลับหัว","อ่าน template 3′→5′ สร้าง mRNA 5′→3′"],
 ["mail","สำเนาสูตร","สำเนาใช้ตัว U แทน T","mRNA ใช้ U แทน T แล้วออกจาก nucleus"],
 ["home","ครัว = ribosome","ห้องครัวมี 3 โต๊ะ E · P · A","Translation ใน cytoplasm · A รับ tRNA ใหม่ · P ถือ peptide"],
 ["truck","รถส่งวัตถุดิบ","tRNA ขนวัตถุดิบมาพร้อมป้าย anticodon","tRNA นำ amino acid มา จับ codon ด้วย anticodon"],
 ["flag","ธงเริ่ม · ธงหยุด","AUG ธงเขียว · UAA UAG UGA ธงแดง","Start codon AUG = Met · stop codon ไม่มี tRNA"]]},
{t:"world",n:"โรงงาน replication fork",s:"Explore: DNA replication",why:"enzyme ทำงานพร้อมกันที่ fork มองไม่เห็น จึงให้เป็นทีมงานในโรงงาน",setting:"Replication fork คือสายพานโรงงานที่เคลื่อนไปข้างหน้า ทุกคนทำงานพร้อมกัน ได้ DNA ใหม่แบบ semiconservative",places:[
 ["tool","หัวสายพาน","คลายเกลียว",[["Topoisomerase","คนคลายเชือกที่พันแน่น","ลดแรงบิดข้างหน้า fork"],["Helicase","คนรูดซิป","แยก 2 สายออกจากกัน"]]],
 ["anchor","ข้างสาย","กันสายติดกลับ",[["SSB","คนถือหมุด","จับสายเดี่ยวไม่ให้กลับมาประกบ"]]],
 ["flag","จุดเริ่ม","วางจุดตั้งต้น",[["Primase","คนปักธง","วาง RNA primer ให้ polymerase เริ่มได้"]]],
 ["train","รางต่อสาย","สร้างสายใหม่",[["DNA polymerase","คนต่อราง","ต่อได้แค่ปลาย 3′ จึงสร้าง 5′→3′ เสมอ"],["Lagging strand","ทีมทำเป็นท่อน","Okazaki fragment ทิศออกจาก fork"]]],
 ["key","ช่างเชื่อม","ปิดรอยต่อ",[["DNA ligase","ช่างเชื่อม","เชื่อม Okazaki fragment ให้ต่อกัน"]]]]},
{t:"canvas",n:"DNA vs RNA",s:"Explore: nucleotide · double helix · transcription",why:"เป็นการเปรียบเทียบ 2 โมเลกุล จึงวางลงผัง 4 มุม",q:[
 [["Nucleotide","phosphate + pentose sugar + base"],["Sugar","DNA = deoxyribose · RNA = ribose"]],
 [["DNA","เก็บข้อมูลพันธุกรรม · double helix"],["RNA 3 ชนิด","mRNA · tRNA · rRNA"]],
 [["Base","DNA ใช้ T · RNA ใช้ U"],["Carbon 2′","DNA มีแค่ H · RNA มี OH"]],
 [["จับคู่ผิด","A = T (2 H-bond) · G ≡ C (3 H-bond) ห้ามสลับ"],["ทิศสาย","antiparallel · สร้างใหม่ 5′→3′ เสมอ"]]]}
];
COG.s09=[
{t:"world",n:"เมือง lac operon",s:"หน้า 6–14",why:"การเปิดปิด gene มองไม่เห็น จึงให้เป็นรถที่มีเบรคกับคันเร่ง",setting:"Lac operon คือรถที่จะวิ่ง (สร้าง enzyme ย่อย lactose) ก็ต่อเมื่อปลดเบรคและเหยียบคันเร่งพร้อมกัน",places:[
 ["lock","ที่จอดรถ = operator","เบรค",[["Repressor (จาก lacI)","คนเหยียบเบรค","จับ operator · RNA polymerase วิ่งไม่ได้"],["Allolactose","คนมาปลดเบรค","จาก lactose · ดึง repressor หลุดจาก operator"]]],
 ["rocket","คันเร่ง = CAP site","คันเร่ง",[["CAP-cAMP","คนเหยียบคันเร่ง","glucose ต่ำ → cAMP สูง → ดึง RNA pol ให้เกาะแน่น"]]],
 ["truck","ถนน = structural genes","สินค้า 3 ชิ้น",[["lacZ","β-galactosidase","ย่อย lactose"],["lacY","permease","ขน lactose เข้าเซลล์"],["lacA","transacetylase","ยีนตัวที่ 3 ใน operon"]]],
 ["flag","กติกา","วิ่งเต็มที่เมื่อไร",[["มี lactose + glucose ต่ำ","สัญญาณไฟเขียว","ปลดเบรค + เหยียบคันเร่ง → สร้าง enzyme ปริมาณสูง"]]]]},
{t:"palace",n:"ขั้นทำ karyotype",s:"หน้า 22",why:"การทำ karyotype เป็นขั้นตอนตามลำดับ จึงเดินตามโต๊ะในห้องแลป",intro:"เดินผ่าน 5 โต๊ะในห้องแลป",stops:[
 ["drop","โต๊ะเจาะเลือด","หลอดเลือดสีแดงกับ lymphocyte","เจาะเลือดแยก lymphocyte (หรือ bone marrow · amniotic fluid)"],
 ["thermo","ตู้บ่ม","ตู้อุ่น 37 °C","เพาะเลี้ยงกับสารกระตุ้นการแบ่งเซลล์ 2–3 วัน"],
 ["clock","นาฬิกาหยุดเวลา","colchicine กดหยุดนาฬิกาตอน metaphase","Colchicine ทำลาย spindle · chromosome ค้างที่ metaphase"],
 ["river","อ่างน้ำ","น้ำกลั่นทำให้ chromosome กระจาย","สารละลายเจือจางให้ chromosome ไม่ทับกัน"],
 ["eye","กล้องจุลทรรศน์","แถบลายม้าลาย","ย้อม Giemsa เห็นแถบ แล้วจัดเรียงเป็นคู่ 7 กลุ่ม A–G"]]},
{t:"canvas",n:"ความผิดปกติของ chromosome",s:"หน้า 19, 25–33",why:"เป็นการจัดกลุ่มโรคตามชนิด chromosome จึงวางลงผัง 4 มุม",q:[
 [["Trisomy","เกิน 1 แท่ง รวม 47"],["Nondisjunction","chromosome แยกไม่ออกตอน meiosis"]],
 [["Autosome","Down +21 · Patau +13 · Edwards +18 · Cri-du-chat 5p−"],["Sex chromosome","Klinefelter XXY · Turner X · XXX · XYY"]],
 [["มี Y = ชายเสมอ","XXY ชาย · XO หญิง"],["แมลงหวี่ต่างจากคน","ใช้ X/A · XXY เป็นตัวเมีย"]],
 [["Down syndrome","ความเสี่ยงสูงขึ้นเมื่อแม่อายุมาก"],["Klinefelter · Turner","เป็นหมัน"]]]}
];
COG.s10=[
{t:"world",n:"บ้านของยีน",s:"Explore: ภาพรวม · Autosome · X และ Y · Mitochondria",why:"รูปแบบการถ่ายทอดขึ้นกับว่ายีนอยู่ที่ไหน จึงให้แต่ละที่อยู่เป็นบ้านในหมู่บ้าน",setting:"ยีนอยู่บ้านหลังไหน ก็ถ่ายทอดแบบนั้น: autosome · X · Y · mitochondria",places:[
 ["home","บ้าน autosome","ชายหญิงเท่ากัน",[["Thalassemia","คนแฝงตัว Aa","aa เป็นโรค · Aa × Aa ลูกเป็นโรค 1/4"],["ศีรษะล้าน","คนสองหน้า","Bb ชายล้าน หญิงไม่ล้าน (DHT)"]]],
 ["user","บ้าน X","ชายเป็นมากกว่า",[["Hemophilia","คนเลือดไม่หยุด","ขาด Factor VIII (A) หรือ IX (B)"],["G6PD deficiency","คนแพ้ oxidant","RBC แตกเมื่อเจอ Primaquine · Sulfonamides · ถั่วปากอ้า"]]],
 ["crown","บ้าน Y","มรดกสายผู้ชาย",[["Y-linked","มงกุฎของปู่","พ่อส่งให้ลูกชายทุกคน"]]],
 ["battery","บ้าน mitochondria","มรดกจากแม่",[["MELAS · MERRF · KSS","แบตเตอรี่เสีย","แม่ส่งให้ลูกทุกคน · ไม่ตามกฎ Mendel"]]]]},
{t:"palace",n:"Rh incompatibility",s:"Explore: Rh incompatibility",why:"เกิดเป็นลำดับเหตุการณ์ข้ามครรภ์ จึงเดินตามจุดแวะในโรงพยาบาล",intro:"เดิน 5 ห้องในโรงพยาบาล",stops:[
 ["user","ห้องฝากครรภ์","แม่ Rh⁻ (dd) อุ้มลูก Rh⁺ (Dd)","ลูกได้ allele D จากพ่อ"],
 ["shield","ห้องครรภ์แรก","รกเป็นกำแพงกั้น","ครรภ์แรกลูกมักปลอดภัย"],
 ["drop","ห้องคลอด","เลือดลูกหยดเข้าเลือดแม่","แม่สร้าง anti-D (IgG) + memory"],
 ["warn","ห้องครรภ์ที่สอง","anti-D ลอดกำแพงรกไปหาลูก","ลูก Rh⁺ คนถัดไปเกิด hemolysis (erythroblastosis fetalis)"],
 ["key","ห้องยา","เข็ม RhIG เป็นกุญแจล็อก","ให้ RhIG (anti-D) ป้องกันแม่สร้าง antibody"]]},
{t:"canvas",n:"กฎของ Mendel",s:"Explore: Law 1 · Law 2 · Multiple alleles",why:"เป็นการจัดกลุ่มกฎและอัตราส่วน จึงวางลงผัง 4 มุม",q:[
 [["Law 1 · Segregation","ยีนคู่แยกเข้า gamete เซลล์ละ 1"],["Law 2 · Independent assortment","ยีนต่างคู่รวมกลุ่มอิสระ"]],
 [["Monohybrid Ss × Ss","3 : 1"],["Dihybrid TtYy × TtYy","9 : 3 : 3 : 1"]],
 [["Codominance","Iᴬ Iᴮ → หมู่ AB"],["Multiple alleles","คนหนึ่งมีได้แค่ 2 allele"]],
 [["Mitochondrial","ไม่ทำตามกฎ Mendel"],["อ่านโจทย์","\"ในลูกชาย\" ต่างจาก \"จากลูกทั้งหมด\""]]]}
];
COG.s11=[
{t:"palace",n:"Mitosis 7 ระยะ",s:"สไลด์ 9–21",why:"mitosis เป็นลำดับขั้น จึงเดินตามจุดแวะในโรงละคร",intro:"เดินจากหลังเวทีถึงทางออก 7 จุด",stops:[
 ["box","หลังเวที = interphase","นักแสดงก๊อปชุดไว้ 2 ชุด","DNA จำลองแล้ว · chromosome มี 2 sister chromatids"],
 ["film","ม่านเปิด = prophase","เส้นด้ายม้วนเป็นแท่ง","chromatin ขดเป็น chromosome"],
 ["door","ประตูโรงพัง = prometaphase","nuclear envelope แตก spindle เข้ามาจับ","spindle จับ kinetochore"],
 ["users","ยืนเรียงหน้าเวที = metaphase","ทุกคนยืนเส้นเดียวกลางเวที","เรียงบน metaphase plate"],
 ["scissors","กรรไกรตัดเชือก = anaphase","ตัดเชือกที่ผูกคู่ แยกไปคนละฝั่ง","cohesin ถูกตัด · sister chromatid แยก"],
 ["home","สร้างห้องใหม่ = telophase","สร้างผนังห้องรอบแต่ละกลุ่ม","nuclear envelope กลับมา 2 ชุด"],
 ["scissors","แบ่งโรง = cytokinesis","แบ่งโรงละครเป็น 2 โรง","ได้ 2 เซลล์ที่เหมือนเดิม"]]},
{t:"world",n:"ด่านตรวจ cell cycle",s:"สไลด์ 10–12, 26–32",why:"การควบคุมการแบ่งเซลล์มองไม่เห็น จึงให้เป็นด่านตรวจบนถนน",setting:"Cell cycle คือถนนวงกลม G1 → S → G2 → M เซลล์ผ่านด่านได้เมื่อได้บัตรผ่านจาก CDK–Cyclin",places:[
 ["key","ด่าน G1","restriction point",[["CDK4/6 – Cyclin D","คนถือบัตรผ่าน","พาเซลล์ผ่าน G1 เข้า S"],["Palbociclib","คนยึดบัตร","ยับยั้ง CDK4/6 → เซลล์หยุดที่ G1"]]],
 ["shield","ป้อมตำรวจ","ผู้พิทักษ์ DNA",[["p53","ตำรวจ","DNA เสียหาย → หยุด cycle · ซ่อม · ซ่อมไม่ได้ส่งไป apoptosis"]]],
 ["rocket","ถนนพัง","มะเร็ง",[["Oncogene (c-myc, bcl-2)","คันเร่งค้าง","กระตุ้นให้แบ่งตลอด"],["Anti-oncogene (TP53, BRCA2)","เบรกแตก","เซลล์ผิดปกติรอดจาก apoptosis"]]],
 ["warn","รถดับเพลิง","การรักษา",[["Chemotherapy","ฉีดน้ำทั้งถนน","ทำลายเซลล์ที่แบ่งตัว · โดนรากผม เยื่อบุทางเดินอาหาร"],["Targeted therapy","สไนเปอร์","ออกฤทธิ์เฉพาะเป้าหมาย"]]]]},
{t:"canvas",n:"Apoptosis vs Necrosis",s:"สไลด์ 24–25",why:"เป็นการเปรียบเทียบเซลล์ตาย 2 แบบ จึงวางลงผัง 4 มุม",q:[
 [["Apoptosis","หดตัว · chromatin อัดแน่น · blebbing"],["Necrosis","บวม · mitochondria เสีย · membrane แตก"]],
 [["Apoptosis ทำไม","กำจัดเซลล์ที่ไม่ต้องการ ทีละเซลล์"],["Necrosis ตัวอย่าง","แผลเนื้อตาย"]],
 [["ATP","apoptosis ยังสร้าง ATP ได้ · necrosis ขาด ATP"],["แผลเป็น","apoptosis ไม่มี · necrosis มี"]],
 [["การอักเสบ","necrosis มี เพราะสารในเซลล์รั่ว"],["หลบ apoptosis","คือคุณสมบัติของเซลล์มะเร็ง"]]]}
];
COG.s12=[
{t:"palace",n:"Meiosis I และ II",s:"สไลด์ 10–26",why:"meiosis เป็นลำดับขั้น จึงเดินตามจุดแวะในงานเต้นรำ",intro:"เดิน 6 จุดในงานเต้นรำ",stops:[
 ["users","ห้องโถง = interphase","ทุกคนก๊อปตัวเอง","DNA จำลองใน S phase"],
 ["heart","จับคู่เต้น = zygotene","คู่แม่–พ่อจับมือแนบกัน","homolog เข้าคู่ (synapsis)"],
 ["scissors","แลกเครื่องประดับ = pachytene","คู่เต้นแลกสร้อยกัน","crossing over ที่ chiasma"],
 ["road","แยกคู่ = Meiosis I","คู่แยกไปคนละห้อง","Anaphase I แยก homolog · ได้ 2 เซลล์ (n)"],
 ["scissors","แยกฝาแฝด = Meiosis II","ฝาแฝดแยกจากกัน","Anaphase II แยก chromatid"],
 ["home","4 ห้องใหม่","ได้ 4 ห้องที่ไม่เหมือนกัน","ได้ 4 เซลล์ (n) พันธุกรรมต่างกัน"]]},
{t:"palace",n:"การเดินทางของไข่",s:"สไลด์ 36–42",why:"ไข่ตกถึงฝังตัวเป็นเส้นทางในร่างกาย จึงเดินตามจุดแวะ",intro:"เดินจากรังไข่ถึงมดลูก 6 จุด",stops:[
 ["sun","รังไข่","follicle โตเป็นบ้านไข่","estradiol สูงสุดกระตุ้น LH surge"],
 ["rocket","ไข่ตก","บ้านแตก ไข่ถูกปล่อย","ovulation ราววันที่ 14"],
 ["anchor","ปลายท่อนำไข่","มือ fimbriae โอบรับไข่","fimbriae พาไข่เข้าท่อนำไข่"],
 ["key","ท่อนำไข่","อสุจิใช้กุญแจ acrosome เจาะไข่","ปฏิสนธิ n + n = 2n"],
 ["circle","ระหว่างทาง","ลูกบอลแบ่งตัวเป็นช่อ","zygote → morula → blastocyst"],
 ["home","มดลูก","ฝังตัวในเยื่อบุนุ่ม","trophoblast ฝังใน endometrium → รก"]]},
{t:"canvas",n:"Spermatogenesis vs Oogenesis",s:"สไลด์ 28–39",why:"เป็นการเปรียบเทียบการสร้างเซลล์สืบพันธุ์ 2 เพศ จึงวางลงผัง 4 มุม",q:[
 [["Spermatogenesis","seminiferous tubule ในอัณฑะ"],["Oogenesis","รังไข่"]],
 [["เพศชาย","1 primary spermatocyte → 4 sperm"],["เพศหญิง","1 oogonium → ไข่ 1 + polar body 3"]],
 [["แบ่ง cytoplasm","ไข่แบ่งไม่เท่ากัน เก็บอาหารสะสมไว้"],["Primordial germ cell","มาจาก yolk sac · genital ridge 4–6 สัปดาห์"]],
 [["Polar body","สลายไป"],["Sperm","ต้องมี acrosome จึงเจาะไข่ได้"]]]}
];
COG.s13=[
{t:"world",n:"เมืองจุลินทรีย์",s:"สไลด์ 2–30",why:"การจัดหมวดจุลินทรีย์มีหลายกลุ่มที่มองไม่เห็น จึงให้แต่ละกลุ่มเป็นย่านในเมือง",setting:"เมืองแบ่งเป็นย่าน prokaryote กับ eukaryote ผนังเซลล์คือรั้วบ้านที่บอกว่าใครเป็นใคร",places:[
 ["tent","ย่านสุดขั้ว","Archaea",[["Archaea","นักผจญภัย","อยู่ที่สภาพเลวร้าย · ไม่มี peptidoglycan · antibiotic ทั่วไปไม่ได้ผล"]]],
 ["shield","ย่านแบคทีเรีย","Eubacteria",[["Gram +","รั้วไม้ทาสีม่วง","ติด crystal violet · บางชนิดสร้าง endospore"],["Gram −","รั้วเคลือบ LPS","ติด safranin O สีชมพู–แดง"],["Cyanobacteria","ชาวสวน","สังเคราะห์แสงได้"]]],
 ["factory","ย่านเชื้อรา","Fungi",[["ยีสต์","คนทำขนมปัง","เซลล์เดียว · แตกหน่อ · CO₂ + ethanol"],["รา","ช่างทอใย","เส้นใย hypha · สร้างสปอร์ · ผนัง chitin"]]],
 ["river","ย่านแม่น้ำ","Protista",[["Protozoa","นักว่ายน้ำ","แยกตามอวัยวะเคลื่อนที่: ขา–แส้–ขน–ไม่มี"],["Algae","สวนลอยน้ำ","มี chlorophyll a · สังเคราะห์แสง"]]]]},
{t:"canvas",n:"จุลินทรีย์ก่อโรคในอาหาร",s:"สไลด์ 18",why:"เป็นการจัดกลุ่มเชื้อตามแหล่งและอาการ จึงวางลงผัง 4 มุม",q:[
 [["S. aureus","สร้างพิษที่ทนความร้อน"],["C. botulinum","เจริญในที่ไม่มี O₂ · พิษ botulinum"]],
 [["แหล่ง S. aureus","มือ จมูกผู้ปรุง · นม ครีม สลัด"],["แหล่ง Salmonella","เนื้อดิบ สัตว์ปีก ไข่ นม อาหารทะเล"]],
 [["Salmonella","facultative anaerobe · ดีที่สุด 37 °C"],["E. coli","กลุ่ม coliform"]],
 [["C. botulinum","อาหารกระป๋อง หน่อไม้ปี๊บ · ทำลายระบบประสาท"],["อาการทั่วไป","คลื่นไส้ อาเจียน ท้องเสีย"]]]},
{t:"palace",n:"ไนโตรเจนจากอากาศสู่พืช",s:"สไลด์ 44",why:"การตรึงไนโตรเจนเป็นลำดับขั้น จึงเดินตามจุดแวะในไร่ถั่ว",intro:"เดิน 4 จุดในไร่ถั่ว",stops:[
 ["wind","ท้องฟ้า","อากาศเต็มไปด้วย N₂ ที่พืชหยิบไม่ได้","พืชใช้ N₂ ในอากาศโดยตรงไม่ได้"],
 ["home","ปมรากถั่ว","บ้านของ Rhizobium","Rhizobium อยู่ในปมราก (Azotobacter, cyanobacteria ก็ตรึงได้)"],
 ["magnet","โรงงานในปม","แปลง N₂ เป็นปุ๋ย","ตรึง N₂ → NH₃"],
 ["drop","ดินรอบราก","ปุ๋ยไหลไปให้ราก","NH₃ → NO₂⁻ → NO₃⁻ ที่พืชนำไปใช้"]]}
];
