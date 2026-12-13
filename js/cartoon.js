/* ==========================================================================
   เคมี เล่ม 4 - Interactive Cartoon Animation Video Player (Offline + Voiceover)
   Episode 1: Chapter 10 Acids & Bases (4 Animated Scenes)
   Episode 2: Chapter 11 Electrochemistry (4 Animated Scenes)
   ========================================================================== */

(function () {
  const EPISODES = {
    ch10: {
      titleTh: 'ตอนที่ 1: การผจญภัยของน้องโปรตอน H⁺ กับแก๊งกรด-เบส',
      titleEn: 'Ep. 1: Adventures of Proton H⁺ & The Acid-Base Squad',
      scenes: [
        {
          labelTh: 'ฉาก 1/4 • ทฤษฎีกรด-เบส & คู่กรด-เบส',
          labelEn: 'Scene 1/4 • Acid-Base & Conjugate Pairs',
          subTitleTh: 'น้องกรด HA แบ่งปันน้องโปรตอน H⁺ ให้น้องเบส B!',
          subTitleEn: 'Acid HA donates Proton H⁺ to Base B!',
          textTh: 'ตามทฤษฎีเบรินสเตด-ลาวรี “กรดคือผู้ให้โปรตอน (H⁺)” และ “เบสคือผู้รับโปรตอน (H⁺)” เมื่อน้องกรดโยน H⁺ ให้น้องเบส น้องกรดจะกลายเป็นคู่เบส (A⁻) ส่วนน้องเบสจะกลายเป็นคู่กรด (BH⁺)',
          textEn: 'In Brønsted-Lowry theory, acids donate a proton (H⁺) and bases accept it. Acid HA becomes conjugate base A⁻, while base B becomes conjugate acid BH⁺!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<rect width="640" height="360" fill="transparent"/>' +
              '<ellipse cx="320" cy="312" rx="260" ry="18" fill="rgba(15,23,42,0.08)"/>' +
              '<!-- Acid Character (Left) -->' +
              '<g class="anim-float">' +
                '<circle cx="155" cy="215" r="58" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>' +
                '<circle cx="137" cy="202" r="7" fill="#fff"/><circle cx="139" cy="202" r="3.5" fill="#0f172a"/>' +
                '<circle cx="173" cy="202" r="7" fill="#fff"/><circle cx="175" cy="202" r="3.5" fill="#0f172a"/>' +
                '<path d="M 140 232 Q 155 245 170 232" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
                '<rect x="96" y="112" width="120" height="32" rx="16" fill="#fff" stroke="#ef4444" stroke-width="2.5"/>' +
                '<text x="156" y="133" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626" font-family="Prompt,sans-serif">HA (กรด/Acid)</text>' +
              '</g>' +
              '<!-- Jumping Proton H+ -->' +
              '<g class="anim-hop">' +
                '<circle cx="205" cy="185" r="24" fill="#facc15" stroke="#ca8a04" stroke-width="3.5"/>' +
                '<text x="205" y="191" text-anchor="middle" font-size="16" font-weight="bold" fill="#713f12" font-family="Prompt,sans-serif">H⁺</text>' +
              '</g>' +
              '<!-- Base Character (Right) -->' +
              '<g class="anim-float" style="animation-delay:0.5s">' +
                '<circle cx="485" cy="215" r="58" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/>' +
                '<circle cx="467" cy="202" r="7" fill="#fff"/><circle cx="465" cy="202" r="3.5" fill="#0f172a"/>' +
                '<circle cx="503" cy="202" r="7" fill="#fff"/><circle cx="501" cy="202" r="3.5" fill="#0f172a"/>' +
                '<path d="M 468 232 Q 485 248 502 232" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
                '<rect x="425" y="112" width="120" height="32" rx="16" fill="#fff" stroke="#3b82f6" stroke-width="2.5"/>' +
                '<text x="485" y="133" text-anchor="middle" font-size="14" font-weight="bold" fill="#1d4ed8" font-family="Prompt,sans-serif">B (เบส/Base)</text>' +
              '</g>' +
              '<text x="320" y="64" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a" font-family="Prompt,sans-serif">HA + B  ⇌  A⁻ + BH⁺</text>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 2/4 • แก๊งบีกเกอร์สเกล pH สีรุ้ง',
          labelEn: 'Scene 2/4 • Rainbow pH Beaker Friends',
          subTitleTh: 'จำง่าย ๆ: pH น้อย = กรด (แดง-ส้ม), pH 7 = กลาง (เขียว), pH มาก = เบส (ฟ้า-ม่วง)',
          subTitleEn: 'Low pH = Acid (Red/Orange), pH 7 = Neutral (Green), High pH = Base (Blue/Purple)',
          textTh: 'ยิ่งมีน้อง H₃O⁺ มาก ค่า pH ยิ่งต่ำและสารละลายยิ่งเป็นกรดแรง! ที่อุณหภูมิ 25 °C ค่า pH + pOH = 14 เสมอ น้ำบริสุทธิ์อยู่ตรงกลางที่ pH 7 สีเขียวสดใส',
          textEn: 'More H₃O⁺ means lower pH and stronger acidity. At 25 °C, pH + pOH = 14, with pure neutral water right in the middle at pH 7 (green)!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<defs><linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs>' +
              '<rect x="70" y="45" width="500" height="18" rx="9" fill="url(#phGrad)"/>' +
              '<text x="70" y="36" font-size="13" font-weight="bold" fill="#dc2626" font-family="Prompt,sans-serif">pH 0 (กรดแก่)</text>' +
              '<text x="320" y="36" text-anchor="middle" font-size="13" font-weight="bold" fill="#16a34a" font-family="Prompt,sans-serif">pH 7 (กลาง)</text>' +
              '<text x="570" y="36" text-anchor="end" font-size="13" font-weight="bold" fill="#6d28d9" font-family="Prompt,sans-serif">pH 14 (เบสแก่)</text>' +
              '<!-- Acid Beaker -->' +
              '<g class="anim-float">' +
                '<rect x="95" y="135" width="110" height="135" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="4"/>' +
                '<rect x="101" y="185" width="98" height="79" rx="8" fill="#ef4444"/>' +
                '<circle cx="132" cy="215" r="5" fill="#fff"/><circle cx="168" cy="215" r="5" fill="#fff"/>' +
                '<path d="M 138 238 Q 150 230 162 238" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
                '<text x="150" y="300" text-anchor="middle" font-size="15" font-weight="bold" fill="#dc2626" font-family="Prompt,sans-serif">pH 2 • น้ำมะนาว</text>' +
              '</g>' +
              '<!-- Neutral Beaker -->' +
              '<g class="anim-float" style="animation-delay:0.4s">' +
                '<rect x="265" y="135" width="110" height="135" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>' +
                '<rect x="271" y="185" width="98" height="79" rx="8" fill="#22c55e"/>' +
                '<circle cx="302" cy="215" r="5" fill="#fff"/><circle cx="338" cy="215" r="5" fill="#fff"/>' +
                '<path d="M 306 234 Q 320 245 334 234" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
                '<text x="320" y="300" text-anchor="middle" font-size="15" font-weight="bold" fill="#16a34a" font-family="Prompt,sans-serif">pH 7 • น้ำบริสุทธิ์</text>' +
              '</g>' +
              '<!-- Base Beaker -->' +
              '<g class="anim-float" style="animation-delay:0.8s">' +
                '<rect x="435" y="135" width="110" height="135" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' +
                '<rect x="441" y="185" width="98" height="79" rx="8" fill="#7c3aed"/>' +
                '<circle cx="472" cy="215" r="5" fill="#fff"/><circle cx="508" cy="215" r="5" fill="#fff"/>' +
                '<path d="M 476 234 Q 490 245 504 234" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
                '<text x="490" y="300" text-anchor="middle" font-size="15" font-weight="bold" fill="#7c3aed" font-family="Prompt,sans-serif">pH 12 • น้ำสบู่</text>' +
              '</g>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 3/4 • ปิ๊ง! จุดยุติการไทเทรตสีชมพู',
          labelEn: 'Scene 3/4 • Pink Titration Endpoint!',
          subTitleTh: 'หยดเบสทีละนิดจนกรด-เบสพอดีกันที่จุดสมมูล (aCₐVₐ = bCᵦVᵦ)',
          subTitleEn: 'Dropwise addition until neutralization hits the pink endpoint!',
          textTh: 'เมื่อค่อย ๆ หยดสารละลายมาตรฐาน NaOH จากบิวเรตต์ลงในขวดรูปกรวยที่มีกรดและฟีนอล์ฟทาลีน น้อง H⁺ กับ OH⁻ จะจับมือกันเป็นน้ำ H₂O พอดีกันเป๊ะ สารละลายจะเปลี่ยนเป็นสีชมพูอ่อนคงที่!',
          textEn: 'Adding NaOH dropwise from the burette neutralizes H⁺ with OH⁻ into H₂O. At the endpoint, phenolphthalein turns a delicate persistent pink!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<!-- Burette -->' +
              '<rect x="306" y="20" width="28" height="125" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>' +
              '<rect x="312" y="45" width="16" height="94" fill="#38bdf8"/>' +
              '<polygon points="313,145 327,145 320,162" fill="#0284c7"/>' +
              '<!-- Animated Drop -->' +
              '<circle class="anim-drip" cx="320" cy="170" r="8" fill="#38bdf8"/>' +
              '<!-- Erlenmeyer Flask -->' +
              '<path d="M 294 218 L 346 218 L 392 315 Q 396 325 384 325 L 256 325 Q 244 325 248 315 Z" fill="#fce7f3" stroke="#db2777" stroke-width="4"/>' +
              '<path d="M 271 270 L 369 270 L 388 317 Q 390 321 384 321 L 256 321 Q 250 321 252 317 Z" fill="#f472b6" class="anim-glow"/>' +
              '<circle cx="304" cy="296" r="4.5" fill="#fff"/><circle cx="336" cy="296" r="4.5" fill="#fff"/>' +
              '<path d="M 310 308 Q 320 316 330 308" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
              '<text x="475" y="130" text-anchor="middle" font-size="15" font-weight="bold" fill="#0284c7" font-family="Prompt,sans-serif">NaOH จากบิวเรตต์</text>' +
              '<text x="485" y="285" text-anchor="middle" font-size="15" font-weight="bold" fill="#db2777" font-family="Prompt,sans-serif">จุดยุติสีชมพูอ่อน!</text>' +
              '<text x="145" y="285" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a" font-family="Prompt,sans-serif">aCₐVₐ = bCᵦVᵦ</text>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 4/4 • ซูเปอร์ฮีโร่บัฟเฟอร์พิทักษ์ pH!',
          labelEn: 'Scene 4/4 • Superhero Buffer Protects pH!',
          subTitleTh: 'สารละลายบัฟเฟอร์ช่วยคุมค่า pH ให้คงที่ แม้เติมกรดหรือเบสเล็กน้อย',
          subTitleEn: 'Buffers act like a shield to keep pH steady!',
          textTh: 'สารละลายบัฟเฟอร์ (เช่น CH₃COOH + CH₃COO⁻ หรือบัฟเฟอร์ในเลือดมนุษย์) ทำหน้าที่เหมือนฮีโร่ถือโล่! ถ้ามีกรด H⁺ บุกมา คู่เบสจะรีบจับไว้ ถ้ามีเบส OH⁻ บุกมา กรดอ่อนจะรีบสะเทิน ทำให้ค่า pH แทบไม่เปลี่ยนเลย',
          textEn: 'A buffer pair (like CH₃COOH / CH₃COO⁻ or human blood buffer) acts like a superhero shield—neutralizing small additions of H⁺ or OH⁻ so pH stays almost constant!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<!-- Shield Hero in Center -->' +
              '<g class="anim-float">' +
                '<path d="M 320 65 L 415 105 L 405 220 Q 395 275 320 305 Q 245 275 235 220 L 225 105 Z" fill="#10b981" stroke="#047857" stroke-width="5"/>' +
                '<circle cx="298" cy="170" r="7" fill="#fff"/><circle cx="342" cy="170" r="7" fill="#fff"/>' +
                '<path d="M 296 202 Q 320 220 344 202" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>' +
                '<text x="320" y="132" text-anchor="middle" font-size="17" font-weight="bold" fill="#fff" font-family="Prompt,sans-serif">BUFFER</text>' +
                '<text x="320" y="255" text-anchor="middle" font-size="14" font-weight="bold" fill="#ecfdf5" font-family="Prompt,sans-serif">pH คงที่!</text>' +
              '</g>' +
              '<!-- Incoming Acid & Base deflected -->' +
              '<g class="anim-glow">' +
                '<circle cx="120" cy="175" r="32" fill="#ef4444"/><text x="120" y="181" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff" font-family="Prompt,sans-serif">+H⁺</text>' +
                '<circle cx="520" cy="175" r="32" fill="#6366f1"/><text x="520" y="181" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff" font-family="Prompt,sans-serif">+OH⁻</text>' +
              '</g>' +
              '<text x="320" y="340" text-anchor="middle" font-size="15" font-weight="bold" fill="#047857" font-family="Prompt,sans-serif">pH = pKₐ + log([เกลือ] / [กรดอ่อน])</text>' +
            '</svg>'
        }
      ]
    },
    ch11: {
      titleTh: 'ตอนที่ 2: ภารกิจวิ่งผลัดอิเล็กตรอน e⁻ ในเซลล์ไฟฟ้า',
      titleEn: 'Ep. 2: Electron e⁻ Relay Mission in Electrochemistry',
      scenes: [
        {
          labelTh: 'ฉาก 1/4 • รีดอกซ์: จ่าย-เพิ่ม-รีดิวซ์ / รับ-ลด-ออกซิไดส์',
          labelEn: 'Scene 1/4 • Redox: OIL RIG!',
          subTitleTh: 'น้อง Zn จอมพลังส่งลูกบอลอิเล็กตรอน 2e⁻ ให้น้อง Cu²⁺!',
          subTitleEn: 'Mighty Zn passes 2 electrons to Cu²⁺!',
          textTh: 'ในปฏิกิริยารีดอกซ์ น้องสังกะสี (Zn) เสียอิเล็กตรอน 2 ตัว เลขออกซิเดชันเพิ่มจาก 0 เป็น +2 (ออกซิเดชัน = ตัวรีดิวซ์) ส่วนน้อง Cu²⁺ รับ 2e⁻ เลขออกซิเดชันลดจาก +2 เป็น 0 (รีดักชัน = ตัวออกซิไดส์)',
          textEn: 'In Zn + Cu²⁺ → Zn²⁺ + Cu, zinc loses 2 electrons (oxidized, reducing agent) while Cu²⁺ gains 2 electrons (reduced, oxidizing agent)!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<g class="anim-float">' +
                '<circle cx="155" cy="210" r="58" fill="#64748b" stroke="#334155" stroke-width="4"/>' +
                '<circle cx="137" cy="198" r="7" fill="#fff"/><circle cx="173" cy="198" r="7" fill="#fff"/>' +
                '<path d="M 140 226 Q 155 238 170 226" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
                '<text x="155" y="132" text-anchor="middle" font-size="15" font-weight="bold" fill="#334155" font-family="Prompt,sans-serif">Zn → Zn²⁺ (ตัวรีดิวซ์)</text>' +
              '</g>' +
              '<g class="anim-hop">' +
                '<circle cx="205" cy="180" r="24" fill="#38bdf8" stroke="#0284c7" stroke-width="3.5"/>' +
                '<text x="205" y="186" text-anchor="middle" font-size="15" font-weight="bold" fill="#fff" font-family="Prompt,sans-serif">2e⁻</text>' +
              '</g>' +
              '<g class="anim-float" style="animation-delay:0.5s">' +
                '<circle cx="485" cy="210" r="58" fill="#d97706" stroke="#92400e" stroke-width="4"/>' +
                '<circle cx="467" cy="198" r="7" fill="#fff"/><circle cx="503" cy="198" r="7" fill="#fff"/>' +
                '<path d="M 468 226 Q 485 240 502 226" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
                '<text x="485" y="132" text-anchor="middle" font-size="15" font-weight="bold" fill="#b45309" font-family="Prompt,sans-serif">Cu²⁺ → Cu (ตัวออกซิไดส์)</text>' +
              '</g>' +
              '<text x="320" y="60" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a" font-family="Prompt,sans-serif">Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)</text>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 2/4 • เซลล์กัลวานิกปลุกหลอดไฟให้สว่าง!',
          labelEn: 'Scene 2/4 • Galvanic Cell Lights Up!',
          subTitleTh: 'น้อง e⁻ วิ่งจากแอโนด (Zn) ไปแคโทด (Cu) ผลิตไฟฟ้าได้ +1.10 V!',
          subTitleEn: 'Electrons race from Anode (Zn) to Cathode (Cu), producing +1.10 V!',
          textTh: 'ในเซลล์กัลวานิก ปฏิกิริยาเคมีเกิดเองได้! อิเล็กตรอนวิ่งจากขั้วแอโนด (−) ไปขั้วแคโทด (+) ทำให้หลอดไฟสว่างจ้า โดยมีน้องสะพานเกลือคอยส่งไอออนรักษาสมดุลประจุไม่ให้วงจรดับ',
          textEn: 'A galvanic cell converts chemical energy into electricity spontaneously! Electrons flow from anode (−) to cathode (+), while the salt bridge keeps charges balanced.',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<rect x="75" y="175" width="150" height="135" rx="12" fill="rgba(148,163,184,0.22)" stroke="#475569" stroke-width="3.5"/>' +
              '<rect x="415" y="175" width="150" height="135" rx="12" fill="rgba(56,189,248,0.28)" stroke="#0284c7" stroke-width="3.5"/>' +
              '<rect x="118" y="140" width="28" height="130" rx="4" fill="#64748b"/>' +
              '<rect x="494" y="140" width="28" height="130" rx="4" fill="#d97706"/>' +
              '<path d="M 185 215 L 185 132 Q 185 118 199 118 L 441 118 Q 455 118 455 132 L 455 215" fill="none" stroke="#10b981" stroke-width="14" stroke-linecap="round"/>' +
              '<path d="M 132 140 L 132 68 L 508 68 L 508 140" fill="none" stroke="#0284c7" stroke-width="4"/>' +
              '<!-- Glowing Bulb -->' +
              '<circle cx="320" cy="68" r="30" fill="#fef08a" stroke="#eab308" stroke-width="4" class="anim-glow"/>' +
              '<text x="320" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="#854d0e" font-family="Prompt,sans-serif">+1.10V</text>' +
              '<!-- Moving electron -->' +
              '<circle class="anim-flow" cx="125" cy="112" r="11" fill="#0ea5e9"/>' +
              '<text x="150" y="335" text-anchor="middle" font-size="14" font-weight="bold" fill="#475569" font-family="Prompt,sans-serif">แอโนด (−) Zn</text>' +
              '<text x="490" y="335" text-anchor="middle" font-size="14" font-weight="bold" fill="#b45309" font-family="Prompt,sans-serif">แคโทด (+) Cu</text>' +
              '<text x="320" y="152" text-anchor="middle" font-size="13" font-weight="bold" fill="#047857" font-family="Prompt,sans-serif">สะพานเกลือ</text>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 3/4 • ชุบช้อนเงาวับด้วยเซลล์อิเล็กโทรลิติก',
          labelEn: 'Scene 3/4 • Electroplating a Shiny Spoon!',
          subTitleTh: 'ต่อชิ้นงานไว้ที่แคโทด (−) เพื่อให้ไอออนโลหะวิ่งมาเกาะเคลือบผิว!',
          subTitleEn: 'Connect the object to the Cathode (−) so metal ions plate onto it!',
          textTh: 'เซลล์อิเล็กโทรลิติกใช้ไฟฟ้าจากแบตเตอรี่ขับเคลื่อนปฏิกิริยาเคมี! อยากชุบช้อนเหล็กด้วยเงินหรือสังกะสี ต้องต่อช้อนไว้ที่ขั้วลบ (แคโทด) เพื่อดึงดูดไอออนบวกของโลหะมารับ e⁻ แล้วเคลือบจนเงางาม',
          textEn: 'Electrolytic cells use DC power to drive electroplating! Connect the spoon to the negative cathode (−) so metal cations reduce and coat its surface smoothly.',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<rect x="135" y="150" width="370" height="170" rx="16" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="4"/>' +
              '<!-- DC Battery -->' +
              '<rect x="268" y="34" width="104" height="44" rx="10" fill="#1e293b"/>' +
              '<text x="320" y="61" text-anchor="middle" font-size="14" font-weight="bold" fill="#facc15" font-family="Prompt,sans-serif">DC 6V (− / +)</text>' +
              '<path d="M 268 56 L 210 56 L 210 175" fill="none" stroke="#2563eb" stroke-width="4"/>' +
              '<path d="M 372 56 L 430 56 L 430 175" fill="none" stroke="#ef4444" stroke-width="4"/>' +
              '<!-- Spoon (Cathode -) -->' +
              '<g class="anim-glow">' +
                '<rect x="204" y="175" width="12" height="70" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
                '<ellipse cx="210" cy="268" rx="22" ry="30" fill="#e2e8f0" stroke="#3b82f6" stroke-width="4"/>' +
              '</g>' +
              '<!-- Metal Bar (Anode +) -->' +
              '<rect x="414" y="175" width="32" height="120" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="3"/>' +
              '<!-- Ion moving to spoon -->' +
              '<text x="320" y="242" text-anchor="middle" font-size="16" font-weight="bold" fill="#0284c7" font-family="Prompt,sans-serif">← Ag⁺ / Zn²⁺ เคลือบผิว</text>' +
              '<text x="210" y="344" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb" font-family="Prompt,sans-serif">แคโทด (−) ชิ้นงานที่ชุบ</text>' +
              '<text x="430" y="344" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626" font-family="Prompt,sans-serif">แอโนด (+) โลหะชุบ</text>' +
            '</svg>'
        },
        {
          labelTh: 'ฉาก 4/4 • ฮีโร่แมกนีเซียม (Mg) พิทักษ์ท่อเหล็กจากสนิม!',
          labelEn: 'Scene 4/4 • Hero Magnesium Stops Iron Rust!',
          subTitleTh: 'วิธีแคโทดิก: ใช้โลหะที่ E° ต่ำกว่า (Mg หรือ Zn) เสียสละผุกร่อนแทนเหล็ก',
          subTitleEn: 'Cathodic Protection: Lower-E° Mg/Zn oxidizes sacrificially to save iron!',
          textTh: 'เพราะน้องแมกนีเซียม (E° = -2.37 V) ให้อิเล็กตรอนเก่งกว่าเหล็ก (E° = -0.44 V) เมื่อผูกติดกันใต้ดิน น้อง Mg จะเสียสละจ่าย e⁻ แทน ทำให้ท่อเหล็กปลอดภัยไร้สนิม!',
          textEn: 'Because Mg (E° = -2.37 V) oxidizes more easily than iron (E° = -0.44 V), attaching Mg blocks supplies electrons to the iron pipe so it stays rust-free!',
          svg:
            '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">' +
              '<!-- Iron Pipe -->' +
              '<rect x="330" y="150" width="240" height="76" rx="14" fill="#64748b" stroke="#334155" stroke-width="4"/>' +
              '<text x="450" y="195" text-anchor="middle" font-size="18" font-weight="bold" fill="#fff" font-family="Prompt,sans-serif">ท่อเหล็ก (Fe) ปลอดภัย!</text>' +
              '<!-- Sacrificial Mg Hero -->' +
              '<g class="anim-float">' +
                '<rect x="90" y="138" width="118" height="100" rx="18" fill="#10b981" stroke="#047857" stroke-width="4"/>' +
                '<circle cx="132" cy="176" r="6" fill="#fff"/><circle cx="166" cy="176" r="6" fill="#fff"/>' +
                '<path d="M 134 202 Q 149 216 164 202" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
                '<text x="149" y="124" text-anchor="middle" font-size="15" font-weight="bold" fill="#047857" font-family="Prompt,sans-serif">ฮีโร่ Mg (แอโนดเสียสละ)</text>' +
              '</g>' +
              '<path d="M 208 188 L 330 188" stroke="#0ea5e9" stroke-width="5" stroke-dasharray="10,6"/>' +
              '<text x="268" y="174" text-anchor="middle" font-size="15" font-weight="bold" fill="#0284c7" font-family="Prompt,sans-serif">ส่ง e⁻ →</text>' +
              '<text x="320" y="302" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f172a" font-family="Prompt,sans-serif">E°(Mg) = -2.37 V  &lt;  E°(Fe) = -0.44 V</text>' +
            '</svg>'
        }
      ]
    }
  };

  function speakText(text, lang) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'th-TH';
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function mountPlayer(container) {
    const epId = container.getAttribute('data-cartoon-episode');
    const ep = EPISODES[epId];
    if (!ep) return;

    let idx = 0;
    let playing = false;
    let voiceOn = true;
    let timer = null;

    function getLang() {
      return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'th';
    }

    function stopPlay() {
      playing = false;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      stopSpeech();
      render();
    }

    function startPlay() {
      playing = true;
      render();
      const en = getLang() === 'en';
      if (voiceOn) {
        speakText(en ? ep.scenes[idx].textEn : ep.scenes[idx].textTh, en ? 'en' : 'th');
      }
      timer = setInterval(function () {
        if (idx < ep.scenes.length - 1) {
          idx++;
          render();
          const isEn = getLang() === 'en';
          if (voiceOn) {
            speakText(isEn ? ep.scenes[idx].textEn : ep.scenes[idx].textTh, isEn ? 'en' : 'th');
          }
        } else {
          stopPlay();
        }
      }, 7500);
    }

    function render() {
      const en = getLang() === 'en';
      const sc = ep.scenes[idx];
      const pct = Math.round(((idx + 1) / ep.scenes.length) * 100);

      const sceneBtns = ep.scenes.map(function (_, i) {
        return '<button type="button" class="c-btn' + (i === idx ? ' active' : '') + '" data-sc="' + i + '">' + (i + 1) + '</button>';
      }).join('');

      container.innerHTML =
        '<div class="cartoon-stage">' +
          '<span class="cartoon-scene-badge">' + (en ? sc.labelEn : sc.labelTh) + '</span>' +
          sc.svg +
        '</div>' +
        '<div class="cartoon-progress-wrap"><div class="cartoon-progress-bar" style="width:' + pct + '%"></div></div>' +
        '<div class="cartoon-subtitle">' +
          '<strong>' + (en ? sc.subTitleEn : sc.subTitleTh) + '</strong>' +
          '<span>' + (en ? sc.textEn : sc.textTh) + '</span>' +
        '</div>' +
        '<div class="cartoon-controls">' +
          '<div class="cartoon-btn-row">' +
            '<button type="button" class="c-btn primary" data-act="toggle">' +
              (playing ? (en ? '⏸️ Pause' : '⏸️ หยุดชั่วคราว') : (en ? '▶️ Play Cartoon' : '▶️ เล่นการ์ตูน')) +
            '</button>' +
            '<button type="button" class="c-btn" data-act="prev">' + (en ? '⏮️ Prev' : '⏮️ ก่อนหน้า') + '</button>' +
            '<button type="button" class="c-btn" data-act="next">' + (en ? 'Next ⏭️' : 'ถัดไป ⏭️') + '</button>' +
            '<button type="button" class="c-btn" data-act="voice">' +
              (voiceOn ? (en ? '🔊 Voice: ON' : '🔊 เสียงพากย์: เปิด') : (en ? '🔇 Voice: OFF' : '🔇 เสียงพากย์: ปิด')) +
            '</button>' +
          '</div>' +
          '<div class="cartoon-btn-row">' +
            '<span style="font-size:0.78rem;color:var(--text-muted);">' + (en ? 'Scene:' : 'ฉาก:') + '</span>' +
            sceneBtns +
          '</div>' +
        '</div>';

      container.querySelector('[data-act="toggle"]').addEventListener('click', function () {
        if (playing) stopPlay();
        else {
          if (idx === ep.scenes.length - 1) idx = 0;
          startPlay();
        }
      });

      container.querySelector('[data-act="prev"]').addEventListener('click', function () {
        stopPlay();
        idx = (idx - 1 + ep.scenes.length) % ep.scenes.length;
        render();
        if (voiceOn) {
          const isEn = getLang() === 'en';
          speakText(isEn ? ep.scenes[idx].textEn : ep.scenes[idx].textTh, isEn ? 'en' : 'th');
        }
      });

      container.querySelector('[data-act="next"]').addEventListener('click', function () {
        stopPlay();
        idx = (idx + 1) % ep.scenes.length;
        render();
        if (voiceOn) {
          const isEn = getLang() === 'en';
          speakText(isEn ? ep.scenes[idx].textEn : ep.scenes[idx].textTh, isEn ? 'en' : 'th');
        }
      });

      container.querySelector('[data-act="voice"]').addEventListener('click', function () {
        voiceOn = !voiceOn;
        if (!voiceOn) stopSpeech();
        render();
      });

      container.querySelectorAll('[data-sc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopPlay();
          idx = parseInt(btn.getAttribute('data-sc'), 10);
          render();
          if (voiceOn) {
            const isEn = getLang() === 'en';
            speakText(isEn ? ep.scenes[idx].textEn : ep.scenes[idx].textTh, isEn ? 'en' : 'th');
          }
        });
      });
    }

    // Re-render when language attribute changes
    const observer = new MutationObserver(function () {
      render();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-cartoon-episode]').forEach(mountPlayer);
  });
})();
