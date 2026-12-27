// أدوات تنسيق الصيغ الكيميائية والرياضية (تعمل دون إنترنت وتضمن اتجاه LTR داخل الصفحات العربية RTL)
window.C = {
  // صيغة كيميائية أو معادلة سطرية مضبوطة الاتجاه من اليسار لليمين
  f(html) {
    return `<span class="chem" dir="ltr">${html}</span>`;
  },
  // معادلة مركّبة تحتوي كسوراً أو أسهماً مضبوطة بالكامل LTR
  eq(html) {
    return `<span class="chem-eq" dir="ltr">${html}</span>`;
  },
  // كسر اعتيادي
  frac(num, den) {
    return `<span class="frac" dir="ltr"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  },
  // تمثيل نظير/عنصر بالعدد الكتلي والذري (A أعلى اليسار و Z أسفل اليسار)
  iso(A, Z, sym) {
    return `<span class="iso" dir="ltr"><span class="iso-nums"><span>${A}</span><span>${Z}</span></span><span class="iso-sym">${sym}</span></span>`;
  }
};
