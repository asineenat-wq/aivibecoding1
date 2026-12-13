/* ==========================================================================
   เคมี เล่ม 4 - 8 Detailed Topic-by-Topic Lesson Plans (6E + BCG Model)
   Chapter 10: 4 Plans (10.1-10.2, 10.3-10.4, 10.5-10.7, 10.8-10.9)
   Chapter 11: 4 Plans (11.1-11.2, 11.3, 11.4, 11.5)
   ========================================================================== */

(function () {
  const PLANS = [
    // ===================== CHAPTER 10 (4 PLANS) =====================
    {
      id: 'plan-1',
      ch: 'ch10',
      code: 'แผนที่ 1 • หัวข้อ 10.1–10.2',
      codeEn: 'Plan 1 • Topics 10.1–10.2',
      hoursTh: '2 ชั่วโมง (100 นาที)',
      hoursEn: '2 Hours (100 mins)',
      titleTh: 'ทฤษฎีกรด-เบส คู่กรด-เบส และสารกรด-เบสชีวภาพในชีวิตประจำวัน',
      titleEn: 'Acid-Base Theories, Conjugate Pairs & Bio-Based Acids/Bases',
      indicatorTh: 'ว 3.2 ม.5/1–2: ระบุและอธิบายกรด-เบสตามทฤษฎีอาร์เรเนียส เบรินสเตด-ลาวรี และลิวอิส พร้อมระบุคู่กรด-เบสได้',
      indicatorEn: 'IPST Standard: Classify acids/bases via Arrhenius, Brønsted-Lowry, and Lewis theories and identify conjugate pairs.',
      objectivesTh: '<strong>K:</strong> เปรียบเทียบทฤษฎีกรด-เบสทั้ง 3 ทฤษฎีและระบุคู่กรด-เบสได้ • <strong>P:</strong> ออกแบบสื่อจำแนกสารกรด-เบสชีวภาพในครัวเรือนได้ • <strong>A:</strong> เห็นคุณค่าการใช้สารธรรมชาติทดแทนสารเคมีรุนแรง',
      objectivesEn: '<strong>K:</strong> Compare all 3 acid-base theories and identify conjugate pairs • <strong>P:</strong> Design a household bio-acid/base classification guide • <strong>A:</strong> Value safe bio-derived alternatives over harsh chemicals.',
      bcgTh: '<strong>B (Bio):</strong> ศึกษากรดอินทรีย์ชีวภาพ (กรดซิตริกในมะนาว/น้ำส้มสายชูหมัก) • <strong>G (Green):</strong> เลือกใช้สารทำความสะอาดกรด-เบสอ่อนที่เป็นมิตรต่อสิ่งแวดล้อม',
      bcgEn: '<strong>B (Bio):</strong> Study bio-organic acids (citric acid in lemon, fermented vinegar) • <strong>G (Green):</strong> Promote eco-safe mild cleaners at home.',
      materialsTh: 'น้ำมะนาว, น้ำส้มสายชูหมัก, เบกกิ้งโซดา, กระดาษลิตมัส, บัตรคำสมการเคมี, การ์ตูนแอนิเมชันบทที่ 10 (ฉาก 1)',
      materialsEn: 'Lemon juice, fermented vinegar, baking soda, litmus paper, equation cards, Ch.10 Cartoon Ep.1 (Scene 1).',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'ชมการ์ตูนฉาก 1 “น้องกรดโยน H⁺ ให้น้องเบส” และตั้งคำถามจากสารในครัวเรือน: น้ำมะนาว น้ำส้มสายชูหมัก และเบกกิ้งโซดา มีสมบัติต่างกันอย่างไร? <span class="bcg-pill">B: Bio</span>', en: 'Watch Cartoon Scene 1 (Acid donates H⁺ to Base) and discuss household substances: lemon juice, vinegar, and baking soda. <span class="bcg-pill">B: Bio</span>' },
        { e: 'E2', name: 'Explore', min: 20, th: 'นักเรียนทดสอบสารละลายตัวอย่างด้วยกระดาษลิตมัส และสืบค้นสมการการถ่ายโอน H⁺ ของกรดอินทรีย์ชีวภาพเทียบกับกรดอนินทรีย์', en: 'Test sample solutions with litmus paper and investigate proton-transfer equations of bio-organic vs. mineral acids.' },
        { e: 'E3', name: 'Explain', min: 20, th: 'อภิปรายสรุปตารางเปรียบเทียบทฤษฎีอาร์เรเนียส เบรินสเตด-ลาวรี และลิวอิส พร้อมฝึกวงกลมจับคู่กรด-เบสและระบุสารแอมโฟเทอริก', en: 'Synthesize a comparison table of Arrhenius, Brønsted-Lowry, and Lewis theories; practice pairing conjugate acids/bases and amphoteric species.' },
        { e: 'E4', name: 'Engineer', min: 25, th: 'ออกแบบ <strong>“อินโฟกราฟิก/แผ่นพับสูตรน้ำยาทำความสะอาดสีเขียวจากกรด-เบสธรรมชาติ”</strong> (เช่น น้ำส้มสายชู+เบกกิ้งโซดาขจัดคราบ) พร้อมระบุสมการเคมี <span class="bcg-pill">B+G</span>', en: 'Design a <strong>“Green Household Cleaner Guide”</strong> using natural acids/bases (vinegar, citric acid, baking soda) with chemical explanations. <span class="bcg-pill">B+G</span>' },
        { e: 'E5', name: 'Enrich', min: 10, th: 'วิเคราะห์ข้อควรระวังในการผสมสารเคมีในบ้าน (เช่น ห้ามผสมน้ำยาล้างห้องน้ำกรดแก่กับน้ำยาฟอกขาว) เพื่อความปลอดภัยในชีวิตประจำวัน <span class="bcg-pill">G: Green</span>', en: 'Analyze safety rules against mixing harsh household chemicals (e.g., strong acid cleaners + bleach). <span class="bcg-pill">G: Green</span>' },
        { e: 'E6', name: 'Evaluate', min: 10, th: 'ตรวจใบงานจับคู่กรด-เบส ประเมินแผ่นพับสูตรสีเขียว และทำแบบฝึกหัด สสวท. ข้อ 1 ของบทที่ 10', en: 'Grade conjugate-pair worksheets, evaluate green cleaner guides, and solve Ch.10 IPST Exercise 1.' }
      ]
    },
    {
      id: 'plan-2',
      ch: 'ch10',
      code: 'แผนที่ 2 • หัวข้อ 10.3–10.4',
      codeEn: 'Plan 2 • Topics 10.3–10.4',
      hoursTh: '3 ชั่วโมง (150 นาที)',
      hoursEn: '3 Hours (150 mins)',
      titleTh: 'การแตกตัวของกรด-เบส (Ka, Kb, Kw) และไฮโดรลิซิสของเกลือเพื่อการเกษตรยั่งยืน',
      titleEn: 'Acid-Base Ionization (Ka, Kb, Kw) & Salt Hydrolysis for Sustainable Farming',
      indicatorTh: 'ว 3.2 ม.5/3–4: คำนวณค่าคงที่การแตกตัว ร้อยละการแตกตัว และอธิบายสมบัติกรด-เบสของสารละลายเกลือได้',
      indicatorEn: 'IPST Standard: Calculate ionization constants, % ionization, and predict salt solution pH via hydrolysis.',
      objectivesTh: '<strong>K:</strong> คำนวณ [H<sub>3</sub>O<sup>+</sup>], ร้อยละการแตกตัว และทำนายสมบัติเกลือได้ • <strong>P:</strong> ทดลองกิจกรรม สสวท. 10.2 และออกแบบแผนปรับสภาพดินด้วยเกลือ/แร่ธาตุได้ • <strong>A:</strong> ใส่ใจการใช้ปุ๋ยเคมีและเกลืออย่างสมดุล',
      objectivesEn: '<strong>K:</strong> Compute [H<sub>3</sub>O<sup>+</sup>], % ionization, and salt hydrolysis • <strong>P:</strong> Conduct IPST Lab 10.2 and design a soil-balancing plan • <strong>A:</strong> Promote balanced agricultural fertilizer use.',
      bcgTh: '<strong>B (Bio):</strong> ผลของ pH ดินต่อจุลินทรีย์และพืช • <strong>C (Circular):</strong> นำเถ้าถ่าน/เปลือกหอยบดกลับมาปรับสภาพดินเปรี้ยว • <strong>G (Green):</strong> ลดปุ๋ยเคมีตกค้าง',
      bcgEn: '<strong>B (Bio):</strong> Soil pH effects on crops/microbes • <strong>C (Circular):</strong> Reuse wood ash/crushed shells to treat acidic soil • <strong>G (Green):</strong> Reduce chemical fertilizer runoff.',
      materialsTh: 'สารละลาย NaCl, NH₄Cl, CH₃COONa, Na₂CO₃ (0.1 M), ยูนิเวอร์แซลอินดิเคเตอร์, หลอดทดลอง, ตัวอย่างดินโรงเรียน',
      materialsEn: '0.1 M NaCl, NH₄Cl, CH₃COONa, Na₂CO₃; universal indicator; test tubes; school garden soil samples.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'นำเสนอภาพแปลงผักที่เติบโตไม่ดีจากดินเปรี้ยวหลังใส่ปุ๋ยแอมโมเนียมซัลเฟตต่อเนื่อง ตั้งคำถามว่า “เกลือปุ๋ยทำให้ดินเป็นกรดได้อย่างไร?” <span class="bcg-pill">B: Bio</span>', en: 'Show a case of acidic soil caused by prolonged ammonium fertilizer use and ask: “How can a salt make soil acidic?” <span class="bcg-pill">B: Bio</span>' },
        { e: 'E2', name: 'Explore', min: 40, th: 'ปฏิบัติการ <strong>กิจกรรม สสวท. 10.1</strong> (วิเคราะห์ร้อยละการแตกตัวเมื่อเจือจาง) และ <strong>กิจกรรม สสวท. 10.2</strong> (ทดสอบสีเกลือ 4 ชนิดด้วยยูนิเวอร์แซลอินดิเคเตอร์)', en: 'Perform <strong>IPST Activity 10.1</strong> (dilution vs. % ionization) and <strong>IPST Lab 10.2</strong> (testing 4 salt solutions with universal indicator).' },
        { e: 'E3', name: 'Explain', min: 30, th: 'สรุปสมการไฮโดรลิซิสของ NH<sub>4</sub><sup>+</sup> (ให้ H<sub>3</sub>O<sup>+</sup>) และ CH<sub>3</sub>COO<sup>-</sup>, CO<sub>3</sub><sup>2-</sup> (ให้ OH<sup>-</sup>) รวมถึงความสัมพันธ์ K<sub>a</sub>·K<sub>b</sub> = K<sub>w</sub>', en: 'Explain hydrolysis equations for NH<sub>4</sub><sup>+</sup> (acidic) and CH<sub>3</sub>COO<sup>-</sup>/CO<sub>3</sub><sup>2-</sup> (basic), plus K<sub>a</sub>·K<sub>b</sub> = K<sub>w</sub>.' },
        { e: 'E4', name: 'Engineer', min: 35, th: 'ออกแบบ <strong>“สูตรปรับปรุงดินเปรี้ยวแบบหมุนเวียน”</strong> โดยทดสอบ pH ดินโรงเรียนแล้วเลือกใช้เปลือกไข่บด/เถ้าถ่าน (CaCO<sub>3</sub>/K<sub>2</sub>CO<sub>3</sub>) ปรับค่า pH ให้อยู่ช่วง 6.0–7.0 <span class="bcg-pill">B+C</span>', en: 'Design a <strong>“Circular Soil Amendment Mix”</strong> using crushed eggshells/wood ash to adjust school soil pH into the 6.0–7.0 target zone. <span class="bcg-pill">B+C</span>' },
        { e: 'E5', name: 'Enrich', min: 15, th: 'เปรียบเทียบผลกระทบระยะยาวของปุ๋ยเคมีกับปุ๋ยอินทรีย์ชีวภาพต่อสมดุลไอออนในดินและแหล่งน้ำชุมชน <span class="bcg-pill">G: Green</span>', en: 'Compare long-term ionic impacts of synthetic vs. organic bio-fertilizers on local waterways. <span class="bcg-pill">G: Green</span>' },
        { e: 'E6', name: 'Evaluate', min: 15, th: 'ตรวจผลการทดลองกิจกรรม 10.2 ประเมินแผนปรับสภาพดิน และทำแบบฝึกหัด สสวท. ข้อ 2–3 บทที่ 10', en: 'Assess Lab 10.2 reports, soil-treatment plans, and Ch.10 IPST Exercises 2–3.' }
      ]
    },
    {
      id: 'plan-3',
      ch: 'ch10',
      code: 'แผนที่ 3 • หัวข้อ 10.5–10.7',
      codeEn: 'Plan 3 • Topics 10.5–10.7',
      hoursTh: '3 ชั่วโมง (150 นาที)',
      hoursEn: '3 Hours (150 mins)',
      titleTh: 'อินดิเคเตอร์ธรรมชาติ ค่า pH และการไทเทรตเพื่อบำบัดน้ำเสียชุมชน',
      titleEn: 'Natural pH Indicators & Titration for Community Wastewater Treatment',
      indicatorTh: 'ว 3.2 ม.5/5–7: คำนวณค่า pH/pOH เขียนสมการสะเทิน และทำการไทเทรตเพื่อหาความเข้มข้นของสารละลายได้',
      indicatorEn: 'IPST Standard: Calculate pH/pOH, write neutralization equations, and determine molarity via titration.',
      objectivesTh: '<strong>K:</strong> คำนวณ pH และความเข้มข้นจากการไทเทรต (aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub>) ได้ • <strong>P:</strong> สกัดอินดิเคเตอร์ธรรมชาติและไทเทรตตามกิจกรรม สสวท. 10.3–10.4 ได้ • <strong>A:</strong> มีจิตสำนึกรักษาคุณภาพน้ำ',
      objectivesEn: '<strong>K:</strong> Solve pH and titration problems (aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub>) • <strong>P:</strong> Extract natural indicators and perform IPST Labs 10.3–10.4 • <strong>A:</strong> Demonstrate water stewardship.',
      bcgTh: '<strong>B (Bio):</strong> สกัดสารแอนโทไซยานินจากดอกอัญชัน/กะหล่ำปลีม่วง • <strong>C (Circular):</strong> บำบัดน้ำเสียให้เป็นกลางเพื่อนำกลับมารดน้ำต้นไม้ • <strong>G (Green):</strong> ลดสารอินดิเคเตอร์สังเคราะห์',
      bcgEn: '<strong>B (Bio):</strong> Extract anthocyanin from butterfly pea/red cabbage • <strong>C (Circular):</strong> Neutralize wastewater for plant irrigation • <strong>G (Green):</strong> Reduce synthetic dyes.',
      materialsTh: 'ดอกอัญชัน/กะหล่ำปลีม่วง, ชุดบิวเรตต์-ปิเปตต์, HCl ตัวอย่าง, NaOH 0.10 M, ฟีนอล์ฟทาลีน, เครื่องคำนวณ pH ในเว็บ',
      materialsEn: 'Butterfly pea/red cabbage, burette & pipette set, unknown HCl, 0.10 M NaOH, phenolphthalein, online pH Calculator.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'นำเสนอปัญหาน้ำทิ้งที่มีความเป็นกรด-เบสผิดปกติ ชมการ์ตูนฉาก 2–3 (สเกล pH & จุดยุติสีชมพู) แล้วตั้งโจทย์สร้างชุดตรวจและบำบัดน้ำ <span class="bcg-pill">G: Green</span>', en: 'Present a wastewater pH case, watch Cartoon Scenes 2–3, and introduce the testing & neutralization challenge. <span class="bcg-pill">G: Green</span>' },
        { e: 'E2', name: 'Explore', min: 40, th: 'สกัดอินดิเคเตอร์จากดอกอัญชัน/กะหล่ำปลีม่วงเทียบสี pH 1–14 และปฏิบัติการไทเทรต <strong>กิจกรรม สสวท. 10.3–10.4</strong> <span class="bcg-pill">B: Bio</span>', en: 'Extract butterfly pea/red cabbage indicators for a pH 1–14 color chart and conduct <strong>IPST Titration Labs 10.3–10.4</strong>. <span class="bcg-pill">B: Bio</span>' },
        { e: 'E3', name: 'Explain', min: 25, th: 'วิเคราะห์กราฟการไทเทรต จุดสมมูล vs จุดยุติ การเลือกอินดิเคเตอร์ และคำนวณความเข้มข้นกรดตัวอย่างพร้อมตรวจคำตอบด้วยเครื่องคำนวณ pH ในเว็บ', en: 'Analyze titration curves, equivalence vs. endpoint, indicator selection, and verify molarity calculations with the web pH tool.' },
        { e: 'E4', name: 'Engineer', min: 35, th: 'ออกแบบและสร้าง <strong>“กระดาษทดสอบ pH ชีวภาพ + ชุดปรับสภาพน้ำเสียขนาดจิ๋ว”</strong> ปรับน้ำกรดจำลองสู่ pH 6.5–7.5 เพื่อนำกลับไปรดน้ำต้นไม้ได้ <span class="bcg-pill">B+C+G</span>', en: 'Build a <strong>“Bio pH Test Strip + Mini Neutralization Filter”</strong> adjusting simulated acidic water to pH 6.5–7.5 for reuse. <span class="bcg-pill">B+C+G</span>' },
        { e: 'E5', name: 'Enrich', min: 20, th: 'ต่อยอดแนวคิดชุดทดสอบ pH ชีวภาพเป็นผลิตภัณฑ์ชุมชน (OTOP เชิงวิทยาศาสตร์) และนำไปตรวจคุณภาพน้ำในสระ/คลองใกล้โรงเรียน <span class="bcg-pill">B+C</span>', en: 'Explore scaling bio-indicator strips into a community eco-product and test local pond/canal water. <span class="bcg-pill">B+C</span>' },
        { e: 'E6', name: 'Evaluate', min: 15, th: 'ทดสอบความแม่นยำของชุดตรวจเทียบกับ pH มิเตอร์ ประเมินทักษะการไทเทรต และทำแบบฝึกหัด สสวท. ข้อ 4–5 บทที่ 10', en: 'Validate strip accuracy against a pH meter, assess titration skills, and complete Ch.10 IPST Exercises 4–5.' }
      ]
    },
    {
      id: 'plan-4',
      ch: 'ch10',
      code: 'แผนที่ 4 • หัวข้อ 10.8–10.9',
      codeEn: 'Plan 4 • Topics 10.8–10.9',
      hoursTh: '2 ชั่วโมง (100 นาที)',
      hoursEn: '2 Hours (100 mins)',
      titleTh: 'สารละลายบัฟเฟอร์กับการรักษาสมดุลระบบนิเวศน้ำและเกษตรไฮโดรโปนิกส์',
      titleEn: 'Buffer Solutions for Aquatic Ecosystems & Hydroponic Farming',
      indicatorTh: 'ว 3.2 ม.5/8–9: อธิบายสมบัติและองค์ประกอบของสารละลายบัฟเฟอร์ พร้อมยกตัวอย่างการประยุกต์ใช้ในชีวิตประจำวัน',
      indicatorEn: 'IPST Standard: Explain buffer composition, mechanism, and real-world biological/environmental applications.',
      objectivesTh: '<strong>K:</strong> อธิบายกลไกควบคุม pH ของบัฟเฟอร์และคำนวณด้วยสมการเฮนเดอร์สัน-ฮัสเซลบัลค์ได้ • <strong>P:</strong> ทดลองกิจกรรม สสวท. 10.5 และออกแบบระบบคุม pH น้ำเลี้ยงพืชได้ • <strong>A:</strong> เห็นความสำคัญของสมดุลธรรมชาติ',
      objectivesEn: '<strong>K:</strong> Explain buffer action and apply Henderson-Hasselbalch • <strong>P:</strong> Perform IPST Lab 10.5 and design a hydroponic pH control plan • <strong>A:</strong> Appreciate ecological balance.',
      bcgTh: '<strong>B (Bio):</strong> ระบบบัฟเฟอร์ในเลือด (H<sub>2</sub>CO<sub>3</sub>/HCO<sub>3</sub><sup>-</sup>) และสิ่งมีชีวิต • <strong>C (Circular):</strong> หมุนเวียนสารละลายธาตุอาหารไฮโดรโปนิกส์ • <strong>G (Green):</strong> ป้องกันภาวะน้ำเสียจากฝนกรด',
      bcgEn: '<strong>B (Bio):</strong> Blood buffer (H<sub>2</sub>CO<sub>3</sub>/HCO<sub>3</sub><sup>-</sup>) • <strong>C (Circular):</strong> Recirculating hydroponic nutrient water • <strong>G (Green):</strong> Acid-rain buffering.',
      materialsTh: 'น้ำกลั่น, CH₃COOH 0.1 M, CH₃COONa 0.1 M, HCl, NaOH, ยูนิเวอร์แซลอินดิเคเตอร์, การ์ตูนฉาก 4 (ซูเปอร์ฮีโร่บัฟเฟอร์)',
      materialsEn: 'Distilled water, 0.1 M CH₃COOH & CH₃COONa, HCl, NaOH, universal indicator, Cartoon Scene 4 (Superhero Buffer).',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'ชมการ์ตูนฉาก 4 “ซูเปอร์ฮีโร่บัฟเฟอร์” แล้วชวนคิด: “ทำไมเลือดมนุษย์จึงคุม pH ไว้ที่ 7.35–7.45 ได้ตลอดแม้เรากินอาหารรสเปรี้ยว?” <span class="bcg-pill">B: Bio</span>', en: 'Watch Cartoon Scene 4 (Superhero Buffer) and ask: “How does human blood stay at pH 7.35–7.45 even after acidic meals?” <span class="bcg-pill">B: Bio</span>' },
        { e: 'E2', name: 'Explore', min: 25, th: 'ปฏิบัติการ <strong>กิจกรรม สสวท. 10.5</strong> เปรียบเทียบสีและ pH ของน้ำกลั่นกับสารละลายผสม CH<sub>3</sub>COOH/CH<sub>3</sub>COONa เมื่อหยด HCl และ NaOH', en: 'Perform <strong>IPST Lab 10.5</strong> comparing distilled water vs. CH<sub>3</sub>COOH/CH<sub>3</sub>COONa when adding drops of HCl and NaOH.' },
        { e: 'E3', name: 'Explain', min: 15, th: 'เขียนสมการอธิบายการทำงานของคู่กรด-เบสในบัฟเฟอร์เมื่อรับ H<sub>3</sub>O<sup>+</sup> หรือ OH<sup>-</sup> และฝึกคำนวณ pH = pK<sub>a</sub> + log([เกลือ]/[กรด])', en: 'Write equations showing how buffer components neutralize added H<sub>3</sub>O<sup>+</sup> or OH<sup>-</sup> and practice Henderson-Hasselbalch calculations.' },
        { e: 'E4', name: 'Engineer', min: 25, th: 'ออกแบบ <strong>“แผนควบคุม pH สารละลายธาตุอาหารผักไฮโดรโปนิกส์แบบหมุนเวียน (pH 5.8–6.5)”</strong> โดยเลือกคู่บัฟเฟอร์ที่ปลอดภัยต่อพืช <span class="bcg-pill">B+C</span>', en: 'Design a <strong>“Recirculating Hydroponic pH Control Protocol (pH 5.8–6.5)”</strong> using plant-safe buffer pairs. <span class="bcg-pill">B+C</span>' },
        { e: 'E5', name: 'Enrich', min: 10, th: 'เชื่อมโยงสู่บทบาทของหินปูนธรรมชาติในการเป็นบัฟเฟอร์ปกป้องทะเลสาบจากฝนกรด <span class="bcg-pill">G: Green</span>', en: 'Connect to natural limestone buffering that protects lakes from acid rain. <span class="bcg-pill">G: Green</span>' },
        { e: 'E6', name: 'Evaluate', min: 10, th: 'ทำแบบฝึกหัด สสวท. ข้อ 6 และทำแบบทดสอบออนไลน์บทที่ 10 (8 ข้อ) ในหน้า Quiz', en: 'Solve Ch.10 IPST Exercise 6 and complete the 8-question Chapter 10 online quiz.' }
      ]
    },

    // ===================== CHAPTER 11 (4 PLANS) =====================
    {
      id: 'plan-5',
      ch: 'ch11',
      code: 'แผนที่ 5 • หัวข้อ 11.1–11.2',
      codeEn: 'Plan 5 • Topics 11.1–11.2',
      hoursTh: '3 ชั่วโมง (150 นาที)',
      hoursEn: '3 Hours (150 mins)',
      titleTh: 'เลขออกซิเดชัน ปฏิกิริยารีดอกซ์ และการดุลสมการรีดอกซ์ในธรรมชาติ',
      titleEn: 'Oxidation Numbers, Redox Reactions & Natural Antioxidants',
      indicatorTh: 'ว 3.2 ม.5/10–12: คำนวณเลขออกซิเดชัน ระบุปฏิกิริยารีดอกซ์ ตัวรีดิวซ์ ตัวออกซิไดส์ และดุลสมการรีดอกซ์ได้',
      indicatorEn: 'IPST Standard: Assign oxidation numbers, identify reducing/oxidizing agents, and balance redox equations.',
      objectivesTh: '<strong>K:</strong> หาเลขออกซิเดชันและดุลสมการรีดอกซ์ได้ทั้ง 2 วิธี • <strong>P:</strong> ทดลองกิจกรรม สสวท. 11.1–11.2 และทดสอบสารต้านออกซิเดชันชีวภาพได้ • <strong>A:</strong> รอบคอบและทำงานเป็นระบบ',
      objectivesEn: '<strong>K:</strong> Determine oxidation states and balance redox equations via both methods • <strong>P:</strong> Perform IPST Labs 11.1–11.2 and test bio-antioxidants • <strong>A:</strong> Practice systematic reasoning.',
      bcgTh: '<strong>B (Bio):</strong> ศึกษาสารต้านออกซิเดชันชีวภาพ (วิตามินซีในมะนาว/ฝรั่ง) ชะลอการเกิดสีน้ำตาลในผลไม้ • <strong>G (Green):</strong> ลดการใช้สารกันบูดสังเคราะห์',
      bcgEn: '<strong>B (Bio):</strong> Bio-antioxidants (vitamin C in citrus) preventing enzymatic browning • <strong>G (Green):</strong> Reduce synthetic food preservatives.',
      materialsTh: 'แผ่นโลหะ Mg, Zn, Fe, Cu, สารละลายซัลเฟต 0.1 M, ถาดหลุม, แอปเปิลฝานบาง, น้ำมะนาว, การ์ตูนบทที่ 11 ฉาก 1',
      materialsEn: 'Mg, Zn, Fe, Cu metals; 0.1 M sulfate solutions; well plates; sliced apples; lemon juice; Ch.11 Cartoon Scene 1.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'ชมการ์ตูนบทที่ 11 ฉาก 1 และสังเกตแอปเปิลที่เปลี่ยนเป็นสีน้ำตาลเมื่อสัมผัสอากาศ เทียบกับชิ้นที่ทาน้ำมะนาว ตั้งคำถามเกี่ยวกับการถ่ายโอนอิเล็กตรอน <span class="bcg-pill">B: Bio</span>', en: 'Watch Ch.11 Cartoon Scene 1 and compare browning of plain vs. lemon-coated apple slices to introduce electron transfer. <span class="bcg-pill">B: Bio</span>' },
        { e: 'E2', name: 'Explore', min: 40, th: 'ปฏิบัติการ <strong>กิจกรรม สสวท. 11.1 และ 11.2</strong> ทดลองคู่โลหะ Mg, Zn, Fe, Cu กับไอออนของโลหะเพื่อเรียงลำดับความแรงตัวรีดิวซ์และตัวออกซิไดส์', en: 'Conduct <strong>IPST Labs 11.1 &amp; 11.2</strong> testing Mg, Zn, Fe, Cu pairs to rank reducing and oxidizing strengths.' },
        { e: 'E3', name: 'Explain', min: 35, th: 'สรุปกฎหาเลขออกซิเดชัน หลัก “จ่าย-เพิ่ม-รีดิวซ์ / รับ-ลด-ออกซิไดส์” และฝึกดุลสมการรีดอกซ์ทั้งวิธีเลขออกซิเดชันและวิธีครึ่งปฏิกิริยา (ชมวิดีโอ Proj14 ประกอบ)', en: 'Summarize oxidation number rules (OIL RIG) and practice both oxidation-number and half-reaction balancing methods.' },
        { e: 'E4', name: 'Engineer', min: 30, th: 'ออกแบบการทดลองขนาดย่อม <strong>“สูตรสเปรย์ต้านออกซิเดชันชีวภาพจากผลไม้ท้องถิ่น”</strong> เพื่อยืดอายุผลไม้สดตัดแต่งโดยไม่ใช้สารเคมีสังเคราะห์ <span class="bcg-pill">B+G</span>', en: 'Design a <strong>“Bio-Antioxidant Fruit Spray”</strong> from local citrus extracts to prevent browning without synthetic preservatives. <span class="bcg-pill">B+G</span>' },
        { e: 'E5', name: 'Enrich', min: 15, th: 'เชื่อมโยงปฏิกิริยารีดอกซ์กับการหายใจระดับเซลล์ การสังเคราะห์ด้วยแสง และการบำบัดน้ำเสียด้วยออกซิเดชัน <span class="bcg-pill">B+G</span>', en: 'Connect redox chemistry to cellular respiration, photosynthesis, and oxidative wastewater treatment. <span class="bcg-pill">B+G</span>' },
        { e: 'E6', name: 'Evaluate', min: 15, th: 'ตรวจผลการดุลสมการรีดอกซ์ รายงานกิจกรรม 11.1–11.2 และทำแบบฝึกหัด สสวท. ข้อ 1–3 บทที่ 11', en: 'Check redox balancing work, Lab 11.1–11.2 tables, and Ch.11 IPST Exercises 1–3.' }
      ]
    },
    {
      id: 'plan-6',
      ch: 'ch11',
      code: 'แผนที่ 6 • หัวข้อ 11.3',
      codeEn: 'Plan 6 • Topic 11.3',
      hoursTh: '3 ชั่วโมง (150 นาที)',
      hoursEn: '3 Hours (150 mins)',
      titleTh: 'เซลล์กัลวานิก ศักย์ไฟฟ้ามาตรฐาน (E°) และแบตเตอรี่ชีวภาพจากวัสดุหมุนเวียน',
      titleEn: 'Galvanic Cells, Standard Potential (E°) & Circular Bio-Batteries',
      indicatorTh: 'ว 3.2 ม.5/13–15: เขียนแผนภาพเซลล์กัลวานิก อธิบายหน้าที่สะพานเกลือ และคำนวณค่า E°cell เพื่อทำนายการเกิดปฏิกิริยาได้',
      indicatorEn: 'IPST Standard: Write galvanic cell notation, explain salt bridges, and compute E°cell to predict spontaneity.',
      objectivesTh: '<strong>K:</strong> คำนวณ E°<sub>cell</sub> ระบุแอโนด-แคโทด และเขียนแผนภาพเซลล์ได้ • <strong>P:</strong> ต่อเซลล์กัลวานิก (กิจกรรม 11.3) และสร้างแบตเตอรี่ชีวภาพจ่ายไฟ LED ได้ • <strong>A:</strong> เห็นคุณค่าพลังงานสะอาด',
      objectivesEn: '<strong>K:</strong> Calculate E°<sub>cell</sub>, identify electrodes, and write cell notation • <strong>P:</strong> Perform IPST Lab 11.3 and build an LED-powering bio-battery • <strong>A:</strong> Value clean energy.',
      bcgTh: '<strong>B (Bio):</strong> ใช้น้ำมะนาว/น้ำส้มสายชูหมักเป็นอิเล็กโทรไลต์ชีวภาพ • <strong>C (Circular):</strong> ใช้กระป๋องอะลูมิเนียม/สายทองแดงเหลือใช้ทำขั้วไฟฟ้า • <strong>G (Green):</strong> ลดขยะถ่านไฟฉาย',
      bcgEn: '<strong>B (Bio):</strong> Citrus/vinegar bio-electrolytes • <strong>C (Circular):</strong> Reclaimed aluminum cans &amp; scrap copper wire • <strong>G (Green):</strong> Reduce disposable battery waste.',
      materialsTh: 'แผ่น Zn, Cu, Mg, Fe, สารละลาย 1 M, กระดาษกรองชุบ KNO₃, โวลต์มิเตอร์, น้ำมะนาว, หลอด LED, เครื่องคำนวณ E°cell ในเว็บ',
      materialsEn: 'Zn, Cu, Mg, Fe strips; 1 M solutions; KNO₃ salt bridge; voltmeter; lemon juice; LED; web E°cell Calculator.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'ชมการ์ตูนฉาก 2 “เซลล์กัลวานิกปลุกหลอดไฟ” และตั้งโจทย์ท้าทาย: “เราจะใช้ผลไม้รสเปรี้ยวและเศษโลหะสร้างไฟฟ้าเปิดหลอด LED ได้อย่างไร?” <span class="bcg-pill">B+C</span>', en: 'Watch Cartoon Scene 2 and pose the challenge: “How can citrus juice and scrap metals light up an LED?” <span class="bcg-pill">B+C</span>' },
        { e: 'E2', name: 'Explore', min: 40, th: 'ปฏิบัติการ <strong>กิจกรรม สสวท. 11.3</strong> ต่อเซลล์กัลวานิก Zn–Cu วัดความต่างศักย์ด้วยโวลต์มิเตอร์ และทดลองวัดแรงดันในอิเล็กโทรไลต์ชีวภาพ (น้ำมะนาว/น้ำเกลือ)', en: 'Perform <strong>IPST Lab 11.3</strong> (Zn–Cu galvanic cell voltage measurement) and test metal pairs in bio-electrolytes.' },
        { e: 'E3', name: 'Explain', min: 25, th: 'อธิบายความสัมพันธ์ E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> การเขียนแผนภาพเซลล์ หน้าที่สะพานเกลือ และตรวจสอบด้วย <a href="tools.html#ecell-calc">เครื่องคำนวณ E°cell</a>', en: 'Explain E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>, cell notation, salt bridge role, and verify with the web E°cell Calculator.' },
        { e: 'E4', name: 'Engineer', min: 40, th: 'ออกแบบและต่อวงจร <strong>“แบตเตอรี่ชีวภาพแบบอนุกรม”</strong> จากกระป๋องอะลูมิเนียมและลวดทองแดงเหลือใช้ให้ได้แรงดัน &ge; 2.0 V เพื่อเปิดหลอด LED <span class="bcg-pill">B+C+G</span>', en: 'Engineer a <strong>“Series Bio-Battery”</strong> from scrap aluminum cans and copper wire generating &ge; 2.0 V to light an LED. <span class="bcg-pill">B+C+G</span>' },
        { e: 'E5', name: 'Enrich', min: 15, th: 'เปรียบเทียบกำลังไฟฟ้าและข้อจำกัดของแบตเตอรี่ชีวภาพกับแบตเตอรี่เชิงพาณิชย์ในชีวิตประจำวัน <span class="bcg-pill">G: Green</span>', en: 'Compare power density and trade-offs between bio-batteries and commercial cells. <span class="bcg-pill">G: Green</span>' },
        { e: 'E6', name: 'Evaluate', min: 15, th: 'วัดค่าแรงดันไฟฟ้าของชิ้นงาน ประเมินตามเกณฑ์รูบริก และทำแบบฝึกหัด สสวท. ข้อ 4 บทที่ 11', en: 'Test prototype voltage output, score via engineering rubric, and complete Ch.11 IPST Exercise 4.' }
      ]
    },
    {
      id: 'plan-7',
      ch: 'ch11',
      code: 'แผนที่ 7 • หัวข้อ 11.4',
      codeEn: 'Plan 7 • Topic 11.4',
      hoursTh: '3 ชั่วโมง (150 นาที)',
      hoursEn: '3 Hours (150 mins)',
      titleTh: 'เซลล์อิเล็กโทรลิติก การชุบโลหะ และการป้องกันการผุกร่อนเพื่อยืดอายุวัสดุ',
      titleEn: 'Electrolytic Cells, Electroplating & Corrosion Prevention for Longevity',
      indicatorTh: 'ว 3.2 ม.5/16–17: อธิบายหลักการของเซลล์อิเล็กโทรลิติก การชุบโลหะ การแยกสลายด้วยไฟฟ้า และการป้องกันการผุกร่อนของโลหะ',
      indicatorEn: 'IPST Standard: Explain electrolytic cells, electroplating, electrolysis, and metal corrosion prevention.',
      objectivesTh: '<strong>K:</strong> เปรียบเทียบเซลล์กัลวานิกกับอิเล็กโทรลิติกและเขียนสมการที่ขั้วไฟฟ้าได้ • <strong>P:</strong> ทดลองกิจกรรม สสวท. 11.4–11.5 และออกแบบระบบป้องกันสนิมได้ • <strong>A:</strong> ตระหนักถึงการยืดอายุการใช้งานโลหะ',
      objectivesEn: '<strong>K:</strong> Contrast galvanic vs. electrolytic cells and write electrode equations • <strong>P:</strong> Perform IPST Labs 11.4–11.5 and design rust prevention • <strong>A:</strong> Value extending metal lifespans.',
      bcgTh: '<strong>C (Circular):</strong> ชุบฟื้นฟูและป้องกันสนิมเพื่อยืดอายุอุปกรณ์เหล็ก ลดขยะโลหะ • <strong>G (Green):</strong> จัดการสารละลายอิเล็กโทรไลต์หลังทดลองอย่างปลอดภัยไม่ปล่อยลงท่อ',
      bcgEn: '<strong>C (Circular):</strong> Restore and protect iron tools to extend lifespan and cut metal waste • <strong>G (Green):</strong> Safely recover/neutralize spent electrolytes.',
      materialsTh: 'ตะปูเหล็ก, แผ่น Zn, สารละลาย ZnSO₄ 0.5 M, KI 0.5 M, ขั้วแกรไฟต์, หลอดรูปตัวยู, แหล่งจ่ายไฟ DC 6V, การ์ตูนฉาก 3–4',
      materialsEn: 'Iron nails, Zn strips, 0.5 M ZnSO₄, 0.5 M KI, graphite rods, U-tube, 6V DC supply, Cartoon Scenes 3–4.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'ชมการ์ตูนบทที่ 11 ฉาก 3–4 (ชุบช้อนเงาวับ & ฮีโร่ Mg กันสนิม) และสำรวจชิ้นส่วนเหล็กที่เป็นสนิมรอบโรงเรียนเพื่อชวนคิดวิธีฟื้นฟูและป้องกัน <span class="bcg-pill">C: Circular</span>', en: 'Watch Cartoon Scenes 3–4 and inspect rusted iron fixtures around school to motivate restoration and protection. <span class="bcg-pill">C: Circular</span>' },
        { e: 'E2', name: 'Explore', min: 45, th: 'ปฏิบัติการ <strong>กิจกรรม สสวท. 11.4</strong> (ชุบตะปูเหล็กด้วยสังกะสี) และ <strong>กิจกรรม สสวท. 11.5</strong> (แยกสารละลาย KI ด้วยไฟฟ้า)', en: 'Conduct <strong>IPST Lab 11.4</strong> (zinc electroplating on an iron nail) and <strong>IPST Lab 11.5</strong> (electrolysis of aqueous KI).' },
        { e: 'E3', name: 'Explain', min: 25, th: 'เปรียบเทียบขั้วแอโนด/แคโทดระหว่างเซลล์กัลวานิกและอิเล็กโทรลิติก อธิบายสมการชุบโลหะและหลักการแคโทดิก (แอโนดเสียสละ)', en: 'Compare anode/cathode polarities in galvanic vs. electrolytic cells and explain plating and sacrificial anode equations.' },
        { e: 'E4', name: 'Engineer', min: 35, th: 'ออกแบบ <strong>“แผนป้องกันการผุกร่อนของโครงสร้างเหล็กในโรงเรียน/ชุมชน”</strong> (เช่น รั้วเหล็ก ท่อน้ำ เรือประมง) พร้อมคำนวณเลือกชนิดโลหะแอโนดเสียสละและวิธีบำบัดน้ำยาชุบ <span class="bcg-pill">C+G</span>', en: 'Design a <strong>“Community Iron Corrosion Protection Plan”</strong> selecting sacrificial anodes and safe electrolyte recovery steps. <span class="bcg-pill">C+G</span>' },
        { e: 'E5', name: 'Enrich', min: 15, th: 'ศึกษากระบวนการทำทองแดงให้บริสุทธิ์ด้วยไฟฟ้า (Electrorefining) เพื่อรีไซเคิลทองแดงจากขยะอิเล็กทรอนิกส์ <span class="bcg-pill">C: Circular</span>', en: 'Explore copper electrorefining for recovering pure copper from electronic waste. <span class="bcg-pill">C: Circular</span>' },
        { e: 'E6', name: 'Evaluate', min: 15, th: 'ตรวจคุณภาพผิวตะปูชุบสังกะสี ประเมินแผนป้องกันการผุกร่อน และทำแบบฝึกหัด สสวท. ข้อ 5–6 บทที่ 11', en: 'Inspect zinc-plated nail quality, evaluate corrosion plans, and complete Ch.11 IPST Exercises 5–6.' }
      ]
    },
    {
      id: 'plan-8',
      ch: 'ch11',
      code: 'แผนที่ 8 • หัวข้อ 11.5',
      codeEn: 'Plan 8 • Topic 11.5',
      hoursTh: '2 ชั่วโมง (100 นาที)',
      hoursEn: '2 Hours (100 mins)',
      titleTh: 'เทคโนโลยีเคมีไฟฟ้าสีเขียว: แบตเตอรี่ EV เซลล์เชื้อเพลิง และการรีไซเคิลแบตเตอรี่',
      titleEn: 'Green Electrochemical Tech: EV Batteries, Fuel Cells & Battery Recycling',
      indicatorTh: 'ว 3.2 ม.5/18: สืบค้นข้อมูลและนำเสนอตัวอย่างความก้าวหน้าทางเทคโนโลยีที่เกี่ยวข้องกับเคมีไฟฟ้าและผลกระทบต่อสิ่งแวดล้อม',
      indicatorEn: 'IPST Standard: Research and present advances in electrochemical technologies and their environmental impacts.',
      objectivesTh: '<strong>K:</strong> อธิบายหลักการทำงานของแบตเตอรี่ลิเทียมไอออน โซลิดสเตต และเซลล์เชื้อเพลิง H<sub>2</sub> ได้ • <strong>P:</strong> ออกแบบระบบคัดแยกและรีไซเคิลแบตเตอรี่ในโรงเรียนได้ • <strong>A:</strong> มีจิตสำนึกต่อสังคมคาร์บอนต่ำ (Net-Zero)',
      objectivesEn: '<strong>K:</strong> Explain Li-ion, solid-state batteries, and H<sub>2</sub> fuel cells • <strong>P:</strong> Design a school battery-recycling system • <strong>A:</strong> Embrace low-carbon sustainability.',
      bcgTh: '<strong>B (Bio):</strong> เซลล์เชื้อเพลิงชีวภาพ/ไฮโดรเจนสีเขียว • <strong>C (Circular):</strong> รีไซเคิลลิเทียม-โคบอลต์จากแบตเตอรี่เก่า • <strong>G (Green):</strong> ขับเคลื่อนพลังงานสะอาด Net-Zero',
      bcgEn: '<strong>B (Bio):</strong> Biofuel cells / green hydrogen • <strong>C (Circular):</strong> Lithium &amp; cobalt recovery • <strong>G (Green):</strong> Net-zero clean mobility.',
      materialsTh: 'ข่าว/กรณีศึกษาแบตเตอรี่รถยนต์ไฟฟ้า EV, ข้อมูลเซลล์เชื้อเพลิง H₂, กระดาษโปสเตอร์/Canva, กล่องรับทิ้งแบตเตอรี่จำลอง',
      materialsEn: 'EV battery case studies, H₂ fuel cell diagrams, poster/Canva tools, prototype battery drop-box.',
      steps: [
        { e: 'E1', name: 'Engage', min: 15, th: 'เปิดประเด็นข่าวรถยนต์ไฟฟ้า EV และกองขยะแบตเตอรี่ใช้แล้ว ตั้งคำถาม: “เมื่อแบตเตอรี่ EV หมดอายุ เราจะจัดการอย่างไรไม่ให้เกิดมลพิษ?” <span class="bcg-pill">C+G</span>', en: 'Discuss EV adoption alongside spent battery waste: “How do we manage end-of-life EV batteries without polluting?” <span class="bcg-pill">C+G</span>' },
        { e: 'E2', name: 'Explore', min: 20, th: 'แบ่งกลุ่มสืบค้น 4 เทคโนโลยี: (1) แบตเตอรี่ลิเทียมไอออน (2) โซลิดสเตต (3) เซลล์เชื้อเพลิงไฮโดรเจน (4) อิเล็กโทรไดอะลิซิสทำน้ำจืด', en: 'Group research on 4 technologies: Li-ion, solid-state batteries, H₂ fuel cells, and electrodialysis desalination.' },
        { e: 'E3', name: 'Explain', min: 15, th: 'แต่ละกลุ่มนำเสนอหลักการเคมีไฟฟ้า จุดเด่น ข้อจำกัด และผลกระทบต่อสิ่งแวดล้อมของเทคโนโลยีที่สืบค้น', en: 'Groups present the electrochemical principles, advantages, limitations, and environmental footprint of each tech.' },
        { e: 'E4', name: 'Engineer', min: 25, th: 'ออกแบบ <strong>“แคมเปญและต้นแบบจุดรับทิ้งแบตเตอรี่เพื่อรีไซเคิลในโรงเรียน (Zero E-Waste Station)”</strong> พร้อมขั้นตอนการแยกประเภทปลอดภัย <span class="bcg-pill">C+G</span>', en: 'Design a <strong>“School Zero E-Waste Battery Collection Station &amp; Campaign”</strong> with safe sorting steps. <span class="bcg-pill">C+G</span>' },
        { e: 'E5', name: 'Enrich', min: 15, th: 'อภิปรายแนวคิด Second-Life Battery (นำแบตเตอรี่ EV เก่ามาเก็บพลังงานโซลาร์เซลล์ในชุมชน) ตามหลักเศรษฐกิจหมุนเวียน <span class="bcg-pill">C+G</span>', en: 'Discuss Second-Life Batteries (repurposing aged EV packs for community solar storage) under the circular economy. <span class="bcg-pill">C+G</span>' },
        { e: 'E6', name: 'Evaluate', min: 10, th: 'ประเมินโปสเตอร์/ต้นแบบจุดรับทิ้งแบตเตอรี่ สะท้อนคิด BCG และทำแบบทดสอบออนไลน์บทที่ 11 (8 ข้อ) ในหน้า Quiz', en: 'Evaluate station prototypes, conduct BCG reflection, and complete the 8-question Chapter 11 online quiz.' }
      ]
    }
  ];

  function renderPlans(filter) {
    const host = document.getElementById('detailedPlansHost');
    const quickNav = document.getElementById('planQuickNav');
    if (!host) return;

    const en = document.documentElement.getAttribute('data-lang') === 'en';
    const filtered = PLANS.filter(function (p) {
      return filter === 'all' || p.ch === filter;
    });

    if (quickNav) {
      quickNav.innerHTML = filtered.map(function (p, i) {
        return '<a class="tb-btn" href="#' + p.id + '">' + (en ? 'Plan ' : 'แผนที่ ') + p.id.split('-')[1] + '</a>';
      }).join('');
    }

    host.innerHTML = filtered.map(function (p) {
      const tagClass = p.ch === 'ch10' ? 'tag-ch10' : 'tag-ch11';
      const stepsHtml = p.steps.map(function (s) {
        return (
          '<div class="step-6e-card">' +
            '<div class="step-6e-head">' +
              '<span class="e-badge">' + s.e + '</span>' +
              '<strong>' + s.name + '</strong>' +
              '<span style="font-size:0.8rem;color:var(--text-muted);">(' + s.min + (en ? ' mins' : ' นาที') + ')</span>' +
            '</div>' +
            '<p>' + (en ? s.en : s.th) + '</p>' +
          '</div>'
        );
      }).join('');

      return (
        '<article class="lesson-section plan-block" id="' + p.id + '" style="margin-bottom:2rem;">' +
          '<span class="chapter-tag ' + tagClass + '">' + (en ? p.codeEn : p.code) + ' • ' + (en ? p.hoursEn : p.hoursTh) + '</span>' +
          '<h2 style="border-bottom:none;padding-bottom:0;margin-bottom:0.65rem;">' + (en ? p.titleEn : p.titleTh) + '</h2>' +
          '<div class="table-wrap"><table><tbody>' +
            '<tr><th style="width:22%;">' + (en ? 'IPST Standard' : 'ผลการเรียนรู้ สสวท.') + '</th><td>' + (en ? p.indicatorEn : p.indicatorTh) + '</td></tr>' +
            '<tr><th>' + (en ? 'Objectives (K-P-A)' : 'จุดประสงค์ (K-P-A)') + '</th><td>' + (en ? p.objectivesEn : p.objectivesTh) + '</td></tr>' +
            '<tr><th>' + (en ? 'BCG Integration' : 'การบูรณาการ BCG') + '</th><td>' + (en ? p.bcgEn : p.bcgTh) + '</td></tr>' +
            '<tr><th>' + (en ? 'Materials / Media' : 'สื่อ / อุปกรณ์ / สารเคมี') + '</th><td>' + (en ? p.materialsEn : p.materialsTh) + '</td></tr>' +
          '</tbody></table></div>' +
          '<h3 style="margin-top:1.25rem;">' + (en ? '6E Instructional Activities (Integrated with BCG)' : 'ขั้นตอนการจัดกิจกรรมการเรียนรู้แบบ 6E ร่วมกับ BCG Model') + '</h3>' +
          '<div class="step-6e-grid">' + stepsHtml + '</div>' +
        '</article>'
      );
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const host = document.getElementById('detailedPlansHost');
    if (!host) return;

    let currentFilter = 'all';

    document.querySelectorAll('[data-plan-ch-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-plan-ch-filter]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-plan-ch-filter');
        renderPlans(currentFilter);
      });
    });

    const observer = new MutationObserver(function () {
      renderPlans(currentFilter);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

    renderPlans(currentFilter);
  });
})();
