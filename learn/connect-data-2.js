/* ∞ It all connected — content per chapter (facts taken from each chapter's own Explore pages) */
window.CXD={
s07:{
 title:"ทั้งบทคือการเดินทางของ glucose 1 โมเลกุล",
 map:[
  [["Glucose → 2 Pyruvate","glycolysis"],["Pyruvate → Acetyl-CoA","acetyl"],["Acetyl-CoA เข้า Krebs","krebs"]],
  [["NADH · FADH₂ ขน e⁻","atp"],["ETC ปั๊ม H⁺","etc"],["ATP synthase → 30–38 ATP","ledger"]],
  [["ไม่มี O₂","ferment"],["การหมักคืน NAD⁺","ferment"],["Lactic acid bacteria = probiotic","probiotics"]]
 ],
 steps:[
  {f:"ATP คือสกุลเงินพลังงาน: สลายพันธะฟอสเฟต ATP → ADP ได้ 7.3 kcal/mol เซลล์จึงต้องชาร์จ ADP กลับเป็น ATP ตลอดเวลา",go:[["atp","ATP"]],why:"ต้องมีแหล่งพลังงานมาชาร์จ เริ่มจาก glucose"},
  {f:"Glycolysis ใน cytosol: Glucose (6C) → 2 Pyruvate (3C) ได้ 2 ATP สุทธิ + 2 NADH ไม่ต้องใช้ O₂",go:[["glycolysis","1 ไกลโคไลซิส"]],why:"ถ้ามี O₂ pyruvate จะเข้า mitochondria"},
  {f:"Pyruvate (3C) เข้า matrix เสียคาร์บอน 1 อะตอมออกไปเป็น CO₂ กลายเป็น Acetyl-CoA (2C) และได้ NADH เพิ่ม",go:[["acetyl","2 Acetyl-CoA"]],why:"Acetyl-CoA คือตั๋วเข้าวัฏจักร"},
  {f:"Krebs cycle: Acetyl-CoA + oxaloacetate → citrate หมุน 1 รอบได้ 3 NADH · 1 FADH₂ · 1 GTP และหมุน 2 รอบต่อ glucose",go:[["krebs","3 เครบส์"]],why:"ATP ยังได้น้อย พลังงานส่วนใหญ่ฝากไว้ใน NADH กับ FADH₂"},
  {f:"ETC: NADH · FADH₂ ส่ง e⁻ ต่อกันจนถึง O₂ (ตัวรับสุดท้าย → H₂O) ระหว่างทางปั๊ม H⁺ แล้ว H⁺ ไหลกลับผ่าน ATP synthase (chemiosmosis)",go:[["etc","4 ETC"]],why:"นับรวมทั้งหมดได้กี่ ATP"},
  {f:"ตำราเดิม (NADH = 3, FADH₂ = 2) ได้ 38 ATP · Campbell (2.5 / 1.5) ได้ 30–32 ATP ต่อ glucose 1 โมเลกุล (ต่างกันตาม shuttle ที่ขน NADH จาก glycolysis)",go:[["ledger","นับ ATP"]],why:"แล้วไขมันกับโปรตีนล่ะ"},
  {f:"ไขมันและโปรตีนเข้าเส้นทางเดียวกันคนละจุด เช่น กรดอะมิโนถูกดึง NH₃ ออกแล้วเข้าที่ pyruvate, Acetyl-CoA หรือในวัฏจักร Krebs",go:[["nutrients","สารอาหารอื่น"]],why:"ทุกเส้นทางต้องใช้ O₂ ที่ปลาย ETC ถ้าขาด O₂"},
  {f:"ไม่มี O₂: ETC หยุด การหมักจึงคืน NAD⁺ ให้ glycolysis ทำงานต่อ ได้แค่ 2 ATP (กล้ามเนื้อ → lactate · ยีสต์ → ethanol + CO₂)",go:[["ferment","การหมัก"]],why:"จุลินทรีย์ที่หมักบางตัวมีประโยชน์ต่อร่างกาย"},
  {f:"Lactic acid bacteria ที่ใช้หมักอาหารหลายสายพันธุ์เป็น probiotic · probiotic + prebiotic = synbiotic",go:[["probiotics","โพรไบโอติก"]]}
 ],
 aha:"อาหารถูก<b>ดึง e⁻</b> ใส่ NADH · FADH₂ → e⁻ ถูก<b>ส่งต่อ</b>ให้ O₂ ระหว่างทางปั๊ม H⁺ → H⁺ ไหลกลับ<b>หมุน</b> ATP synthase เหมือนน้ำจากเขื่อนหมุนกังหัน · ขาด O₂ ก็เหลือแค่ glycolysis + การหมัก ซึ่งเป็นที่มาของโยเกิร์ตและ probiotic"
},
s08:{
 title:"จาก nucleotide 4 ตัว สู่ protein",
 map:[
  [["Nucleotide","ch1"],["Double helix A=T · G≡C","ch2"],["Replication แบบ semiconservative","ch4"]],
  [["Griffith · Chargaff","ch3"],["DNA คือสารพันธุกรรม","ch3"],["DNA → mRNA","ch5"],["mRNA → protein","ch6"]],
  [["Codon 3 base","ch6"],["ฝึกถอดรหัส","ch7"]]
 ],
 steps:[
  {f:"Nucleotide = phosphate + pentose sugar + base · DNA ใช้ deoxyribose กับ T ส่วน RNA ใช้ ribose กับ U",go:[["ch1","01 nucleotide"]],why:"nucleotide ต่อกันเป็นสาย แล้วจับคู่กัน"},
  {f:"Double helix: 2 สาย antiparallel จับคู่ A = T (2 H-bond) และ G ≡ C (3 H-bond)",go:[["ch2","02 double helix"]],why:"ใครพิสูจน์ว่า DNA คือสารพันธุกรรม"},
  {f:"Griffith: S ที่ตายด้วยความร้อน + R ที่มีชีวิต ทำให้หนูตาย (transformation) · Chargaff: A = T และ G = C เสมอ",go:[["ch3","03 ใครค้นพบ"]],why:"ถ้า DNA คือข้อมูล ต้องก๊อปได้ทุกครั้งที่แบ่งเซลล์"},
  {f:"Replication แบบ semiconservative: DNA polymerase ต่อได้แค่ปลาย 3′ จึงสร้าง 5′→3′ เสมอ leading strand สร้างต่อเนื่อง lagging strand เป็น Okazaki fragment",go:[["ch4","04 DNA replication"]],why:"เก็บข้อมูลได้แล้ว จะเอาข้อมูลไปใช้อย่างไร"},
  {f:"Transcription ใน nucleus: RNA polymerase อ่าน template 3′→5′ สร้าง mRNA 5′→3′ ใช้ U แทน T",go:[["ch5","05 transcription"]],why:"mRNA ออกไปหา ribosome"},
  {f:"Translation ใน cytoplasm: 3 base = 1 codon = 1 amino acid · tRNA ใช้ anticodon จับคู่ · เริ่มที่ AUG (Met) หยุดที่ UAA UAG UGA",go:[["ch6","06 translation"]],why:"ลองถอดรหัสเอง"},
  {f:"DNA template 3′ TAC… → mRNA 5′ AUG… → Met · anticodon เขียนเหมือน template แค่เปลี่ยน T เป็น U",go:[["ch7","07 ฝึกถอดรหัส"]]}
 ],
 aha:"DNA คือ<b>ตำราต้นฉบับ</b>ในห้องสมุด (nucleus) · replication = ถ่ายสำเนาทั้งเล่มก่อนแบ่งเซลล์ · transcription = ถ่ายเอกสารเฉพาะสูตรที่ใช้ (mRNA) · translation = ribosome ทำอาหารตามสูตร ได้ protein ที่กำหนดลักษณะ (one gene one polypeptide)"
},
s10:{
 title:"ยีนอยู่ตรงไหน ก็ถ่ายทอดแบบนั้น",
 map:[
  [["Law 1 แยกตัว","law1"],["Punnett square","law1"],["Aa × Aa → ลูกเป็นโรค 1/4","auto"]],
  [["ชายมี X ตัวเดียว","xlink"],["X-linked พบในชายมากกว่า","xlink"],["G6PD: RBC แตกเมื่อเจอ oxidant","g6pd"]],
  [["Mitochondria ของพ่อถูกทำลาย","mito"],["mtDNA มาจากแม่","mito"],["แม่ส่งให้ลูกทุกคน","mito"]]
 ],
 steps:[
  {f:"Law 1: ยีนอยู่เป็นคู่ ตอนสร้าง gamete แยกกันเข้าเซลล์ละ 1 ตัว แล้วกลับมาเข้าคู่ตอนปฏิสนธิ",go:[["law1","Law 1"]],why:"ถ้าดูหลายลักษณะพร้อมกัน"},
  {f:"Law 2: ยีนต่างคู่รวมกลุ่มอย่างอิสระ (TtYy → gamete 4 แบบ อย่างละ 1/4) · บางยีนมีหลาย allele เช่น ABO: Iᴬ = Iᴮ > i",go:[["law2","Law 2"],["abo","ABO"]],why:"ใช้เครื่องมือเดียวกันอธิบายโรค เริ่มที่ autosome"},
  {f:"Autosomal recessive (เช่น Thalassemia): aa เป็นโรค Aa เป็นพาหะที่ดูปกติ · Aa × Aa ลูกเป็นโรค 1/4 ชายหญิงโอกาสเท่ากัน",go:[["auto","Autosomal recessive"]],why:"ยีนบน autosome บางตัวสร้างปัญหาระหว่างแม่กับลูก"},
  {f:"Rh: แม่ Rh⁻ ตั้งครรภ์ลูก Rh⁺ ตอนคลอดเลือดลูกเข้าสู่แม่ แม่สร้าง anti-D (IgG) ครรภ์ถัดไปที่เป็น Rh⁺ anti-D จะผ่านรกไปทำลาย RBC ของลูก (hemolysis) · ป้องกันด้วย RhIG",go:[["rh","Rh"]],why:"ยีนบน autosome ยังแสดงออกต่างกันตามเพศได้"},
  {f:"Sex-influenced (ศีรษะล้าน): Bb ชายล้าน หญิงไม่ล้าน เพราะ androgen (DHT) ทำให้ B เป็นยีนเด่นในเพศชาย",go:[["sex","Sex-influenced"]],why:"ถ้ายีนอยู่บน X เอง"},
  {f:"X-linked recessive: ชายมี X ตัวเดียว ได้ allele ด้อยตัวเดียวก็เป็นโรค จึงพบในชายมากกว่า (Hemophilia · ตาบอดสี · DMD)",go:[["xlink","X-linked"]],why:"โรค X-linked ที่เกี่ยวกับยาโดยตรง"},
  {f:"G6PD deficiency: RBC สร้าง NADPH และ GSH ไม่พอ จึงแตกเมื่อเจอ oxidant เช่น Primaquine, Sulfonamides, ถั่วปากอ้า",go:[["g6pd","G6PD"]],why:"Y เล็กมาก แต่ส่งตรงสายผู้ชาย"},
  {f:"Y-linked: พ่อส่ง Y ให้ลูกชายทุกคน ลูกสาวไม่ได้รับ",go:[["ylink","Y-linked"]],why:"ยีนนอก nucleus ไม่ทำตามกฎของ Mendel"},
  {f:"Mitochondrial: ตอนปฏิสนธิ mitochondria ของ sperm ถูกทิ้งหรือถูกทำลาย mtDNA ใน zygote จึงมาจากไข่ของแม่ทั้งหมด แม่ส่งให้ลูกทุกคน (MELAS · MERRF · KSS)",go:[["mito","Mitochondrial"]]}
 ],
 aha:"ถามก่อนเสมอว่า<b>ยีนอยู่ที่ไหน</b>: autosome → ชายหญิงเท่ากัน · X → ชายเป็นมากกว่า · Y → พ่อส่งให้ลูกชาย · mitochondria → แม่ส่งให้ลูกทุกคน · แล้วใช้ Punnett square ของ Mendel คำนวณโอกาส"
},
s11:{
 title:"ชีวิตของเซลล์หนึ่งเซลล์ ตั้งแต่แบ่งจนแก่",
 map:[
  [["DNA ขดเป็น chromosome","dna"],["Mitosis ได้ 2 เซลล์เหมือนเดิม","mitosis"],["Telomere สั้นลงทุกครั้ง","aging"]],
  [["CDK–Cyclin คุม checkpoint","cycle"],["p53 หยุด cycle","cancer"],["Palbociclib ยับยั้ง CDK4/6","therapy"]],
  [["DNA เสียหาย","cancer"],["Apoptosis ไม่อักเสบ","death"],["หลบ apoptosis = มะเร็ง","cancer"]]
 ],
 steps:[
  {f:"DNA ขดรอบ histone เป็น nucleosome → chromatin → chromosome · somatic cell เป็น 2n ส่วน gamete เป็น n",go:[["dna","DNA → Chromosome"]],src:"สไลด์ 3–6",why:"ก่อนแบ่ง ต้องจำลอง DNA ให้ครบ"},
  {f:"Cell cycle: G1 → S (จำลอง DNA) → G2 → M · ผ่านแต่ละ checkpoint ได้เพราะ CDK จับคู่กับ Cyclin",go:[["cycle","Cell cycle"]],src:"สไลด์ 10–12",why:"ผ่าน checkpoint แล้วก็ถึงเวลาแบ่ง"},
  {f:"Mitosis: prophase → prometaphase → metaphase → anaphase (cohesin ถูกตัด sister chromatid แยก) → telophase → cytokinesis ได้ 2 เซลล์เหมือนเดิม",go:[["mitosis","Mitosis"]],src:"สไลด์ 13–21",why:"ถ้า DNA เสียหายระหว่างทาง"},
  {f:"DNA เสียหาย: p53 สั่งหยุด cell cycle เพื่อซ่อม ถ้าซ่อมไม่ได้ก็ส่งเซลล์ไป apoptosis",go:[["cancer","Cancer"]],src:"สไลด์ 26–28",why:"เซลล์ตายได้ 2 แบบ"},
  {f:"Apoptosis: เซลล์หดตัว แตกเป็น apoptotic bodies ให้ phagocyte กิน ไม่อักเสบ · Necrosis: เซลล์บวมแตก สารรั่ว อักเสบ",go:[["death","Cell death"]],src:"สไลด์ 24–25",why:"ถ้าเบรกแตกหรือคันเร่งค้าง"},
  {f:"มะเร็ง: oncogene (c-myc, bcl-2) = คันเร่งค้าง · anti-oncogene (TP53, BRCA2) เสีย = เบรกแตก เซลล์จึงแบ่งไม่หยุดและรอด apoptosis",go:[["cancer","Cancer"]],src:"สไลด์ 27",why:"ยาจึงเล็งที่จุดเดียวกันนี้"},
  {f:"Chemotherapy ทำลายเซลล์ที่กำลังแบ่ง จึงโดนรากผมและเยื่อบุทางเดินอาหารด้วย · Targeted therapy เช่น Palbociclib ยับยั้ง CDK4/6 ทำให้เซลล์หยุดที่ G1",go:[["therapy","การรักษามะเร็ง"]],src:"สไลด์ 11, 31–32",why:"เซลล์ปกติก็แบ่งได้ไม่สิ้นสุด"},
  {f:"Telomere ที่ปลาย chromosome สั้นลงทุกครั้งที่แบ่งเซลล์ จนเซลล์เข้าสู่ความชรา · Senolytics กำจัดเซลล์ชรา (senescent cell)",go:[["aging","Aging"]],src:"สไลด์ 23, 33–35"}
 ],
 aha:"<b>ขด</b> DNA → <b>ตรวจ</b>ที่ checkpoint → <b>แบ่ง</b> → <b>ตาย</b>อย่างเป็นระเบียบ หรือ<b>แก่</b>เมื่อ telomere หมด · มะเร็ง = ระบบตรวจกับระบบตายพัง · ยาแต่ละตัวเข้าไปแก้ตรงจุดที่พังนั้น"
},
s12:{
 title:"จาก 2n เหลือ n แล้วกลับเป็น 2n",
 map:[
  [["สืบพันธุ์แบบอาศัยเพศ","rep"],["Meiosis ได้ n","mei"],["ปฏิสนธิ กลับเป็น 2n","fert"]],
  [["Crossing over","mei"],["เซลล์ลูกพันธุกรรมต่างกัน","cmp"],["ลูกผันแปรจากพ่อแม่","rep"]],
  [["Estradiol → LH surge","cyc"],["ไข่ตก","egg"],["ปฏิสนธิ","fert"],["ฝังตัว","fert"],["ทารก","grow"]]
 ],
 steps:[
  {f:"สืบพันธุ์แบบอาศัยเพศ: สร้างเซลล์สืบพันธุ์ผ่าน meiosis แล้วผสมกัน ลูกจึงผันแปรจากพ่อแม่ (แบบไม่อาศัยเพศ ลูกเหมือนพ่อแม่ทุกประการ)",go:[["rep","การสืบพันธุ์"]],src:"สไลด์ 3–9",why:"ต้องลดโครโมโซมลงครึ่งหนึ่งก่อนผสม"},
  {f:"Meiosis แบ่ง 2 ครั้ง: Meiosis I แยก homolog · Meiosis II แยก chromatid ได้ 4 เซลล์ที่เป็น n",go:[["mei","Meiosis"]],src:"สไลด์ 10–26",why:"ระหว่างทางมีการสลับชิ้นส่วน"},
  {f:"Prophase I: homolog เข้าคู่ (synapsis) แลกชิ้นส่วนกัน (crossing over) เซลล์ลูกจึงต่างกัน ต่างจาก mitosis ที่ได้ 2 เซลล์เหมือนเดิม",go:[["mei","Meiosis"],["cmp","Mitosis vs Meiosis"]],src:"สไลด์ 10–13",why:"ชายกับหญิงใช้ meiosis ได้ผลต่างกัน"},
  {f:"Spermatogenesis ใน seminiferous tubule: spermatogonium → primary spermatocyte 1 เซลล์ ผ่าน meiosis ได้ sperm 4 เซลล์",go:[["sperm","อสุจิ"]],src:"สไลด์ 28–34",why:"ฝั่งหญิงได้ไข่แค่ 1 เซลล์"},
  {f:"Oogenesis: แบ่ง cytoplasm ไม่เท่ากันทั้ง 2 ครั้ง ได้ไข่ 1 เซลล์ที่เก็บอาหารสะสมไว้ + polar body 3 เซลล์",go:[["egg","ไข่ & Ovulation"]],src:"สไลด์ 35–39",why:"ไข่ตกเมื่อไร"},
  {f:"รอบเดือน 28 วัน: estradiol สูงสุดกระตุ้น LH พุ่งสูง → ไข่ตกราววันที่ 14 → corpus luteum สร้าง progesterone",go:[["cyc","รอบเดือน"]],src:"สไลด์ 36, 39, 49",why:"ไข่ตกแล้วไปเจออสุจิ"},
  {f:"ปฏิสนธิ: acrosome ที่หัวอสุจิเจาะไข่ n + n = 2n → morula → blastocyst ฝังตัวใน endometrium (trophoblast เจริญเป็นรก)",go:[["fert","ปฏิสนธิ & ฝังตัว"]],src:"สไลด์ 40–42",why:"จากนั้นเจริญเป็นทารก"},
  {f:"การเจริญ 3 ระยะ: ระยะไข่ตก → embryo (สัปดาห์ 3–8) → fetus (สัปดาห์ 8–40)",go:[["grow","การเจริญของทารก"]],src:"สไลด์ 42–48"}
 ],
 aha:"<b>Meiosis</b> ลด 2n เหลือ n และ<b>สับไพ่</b>ด้วย crossing over · <b>ปฏิสนธิ</b>รวม n + n กลับเป็น 2n · ฮอร์โมนรอบเดือนคือ<b>นาฬิกา</b>ที่นัดไข่กับอสุจิให้เจอกัน ลูกจึงมีโครโมโซมเท่าพ่อแม่ แต่ไม่เหมือนใคร"
},
s13:{
 title:"จัดหมวดให้ได้ ก็รู้ว่าจุลินทรีย์ทำอะไร",
 map:[
  [["จุลินทรีย์ 6 กลุ่ม","intro"],["Monera = prokaryote","arch"],["Archaea ไม่มี peptidoglycan","arch"]],
  [["Gram stain","gram"],["Gram + · Gram −","bact"],["ก่อโรคในอาหาร","path"]],
  [["Fungi · Protista","fungi"],["อาหารหมัก","ferm"],["เกษตร · การแพทย์","use"]]
 ],
 steps:[
  {f:"จุลินทรีย์ 6 กลุ่ม (virus, rickettsia, bacteria, fungi, algae, protozoa) พบได้ทุกที่ มีทั้งประโยชน์และโทษ",go:[["intro","จุลินทรีย์ & การจัดหมวดหมู่"]],src:"สไลด์ 2",why:"แยกพวก prokaryote ออกมาก่อน"},
  {f:"Monera = prokaryote: Archaea ผนังไม่มี peptidoglycan ไม่ไวต่อ antibiotic ที่ใช้กับแบคทีเรีย อยู่ในที่สภาพเลวร้าย · อีกสายคือ Eubacteria",go:[["arch","Monera: Archaea"]],src:"สไลด์ 6–7",why:"Eubacteria แยกต่อด้วยรูปร่างและการติดสี"},
  {f:"รูปร่าง coccus · bacillus · spirillum · Gram stain: Gram + ติด crystal violet (ม่วง) Gram − ติด safranin O (ชมพู–แดง)",go:[["gram","รูปร่าง & Gram stain"]],src:"สไลด์ 12–13",why:"ติดสีต่างกันเพราะผนังเซลล์ต่างกัน"},
  {f:"Gram + ผนัง peptidoglycan บางชนิดสร้าง endospore ทนสภาพแวดล้อม · Gram − มีชั้น lipopolysaccharide หุ้ม · Cyanobacteria สังเคราะห์แสงได้",go:[["bact","Eubacteria & Cyanobacteria"]],src:"สไลด์ 14–16",why:"บางชนิดปนมากับอาหารแล้วก่อโรค"},
  {f:"ก่อโรคในอาหาร: S. aureus ปนเปื้อนจากมือผู้ปรุงและสร้างพิษที่ทนความร้อน · Salmonella จากเนื้อดิบ ไข่ · C. botulinum เจริญในที่ไม่มี O₂ เช่น อาหารกระป๋อง หน่อไม้ปี๊บ",go:[["path","จุลินทรีย์ก่อโรคในอาหาร"]],src:"สไลด์ 18",why:"นอกจากแบคทีเรีย ยังมี eukaryote"},
  {f:"Fungi: eukaryote ผนัง chitin ยีสต์เป็นเซลล์เดียว รามีเส้นใย hypha สืบพันธุ์ด้วยสปอร์ · Protista: protozoa แยกตามอวัยวะเคลื่อนที่ ส่วน algae สังเคราะห์แสงได้",go:[["fungi","Fungi"],["prot","Protista"]],src:"สไลด์ 19–29",why:"จุลินทรีย์เหล่านี้ทำงานให้เราได้"},
  {f:"อาหารหมัก: lactic acid bacteria → โยเกิร์ต แหนม กิมจิ · ยีสต์ → CO₂ + ethanol (ขนมปัง ไวน์) · A. oryzae → โคจิ ซีอิ๊ว",go:[["ferm","อาหารหมัก"]],src:"สไลด์ 31–43",why:"ใช้ได้ไกลกว่าในครัว"},
  {f:"Rhizobium ตรึง N₂ เป็น NH₃ ให้พืช · จุลินทรีย์บำบัดน้ำเสีย · probiotic · พันธุวิศวกรรมให้แบคทีเรียสร้างอินซูลิน",go:[["use","เกษตร สิ่งแวดล้อม การแพทย์"]],src:"สไลด์ 44–47"}
 ],
 aha:"จัด<b>หมวด</b>ได้ → รู้<b>โครงสร้าง</b> (prokaryote หรือ eukaryote, ผนังเซลล์, Gram) → เดา<b>พฤติกรรม</b>ได้ ทั้งก่อโรค ทนยา และหมักอาหาร · เภสัชใช้ความรู้ชุดเดียวกันนี้เลือกยาฆ่าเชื้อ และใช้จุลินทรีย์ผลิตยา"
}
};
