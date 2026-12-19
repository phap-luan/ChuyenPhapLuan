/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-014",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-014)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ta1)]</td><td id=\"m_audio_1\">[(ye3)(shi4)]</td><td id=\"m_audio_2\">[(wu4)(zhi4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ren4)(he2)(dong1)(xi)]</td><td id=\"m_audio_5\">[(bu4)(dou1)(shi4)]</td><td id=\"m_audio_6\">[(you2)(wu4)(zhi4)(gou4)(cheng2)(de)]</td><td id=\"m_audio_7\">[(ma)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tha-)</td><td id=\"m_yueyin_1\">(yể)(shi*`)</td><td id=\"m_yueyin_2\">(u` tri*`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(rân` hứa)(tung- xi)</td><td id=\"m_yueyin_5\">(pu`)(tâu-)(shi*`)</td><td id=\"m_yueyin_6\">(yấu)(u` tri*`)(câu` tr'ấng)(tơ)</td><td id=\"m_yueyin_7\">(ma)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">它</td><td id=\"m_hanzi_1\">也是</td><td id=\"m_hanzi_2\">物質</td><td id=\"m_hanzi_3\">。</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">任何</font>東西</td><td id=\"m_hanzi_5\"><font color=\"#a855f7\">不</font>都是</td><td id=\"m_hanzi_6\">由物質構成<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_7\">嗎</td><td id=\"m_hanzi_8\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">tā</td><td id=\"m_pinyin_1\">yě shì</td><td id=\"m_pinyin_2\">wùzhì</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">rènhé dōngxi</td><td id=\"m_pinyin_5\">bù dōu shì</td><td id=\"m_pinyin_6\">yóu wùzhì gòuchéng de</td><td id=\"m_pinyin_7\">ma</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nó</td><td id=\"m_nghia_1\">cũng là</td><td id=\"m_nghia_2\">vật chất</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\"><font color=\"#ec4899\">bất kỳ </font>mọi thứ</td><td id=\"m_nghia_5\"><font color=\"#a855f7\">không phải</font> đều là</td><td id=\"m_nghia_6\">do vật chất cấu thành <font color=\"#3b82f6\">(de)</font></td><td id=\"m_nghia_7\">sao?</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">nó cũng là vật chất. bất kỳ mọi thứ không phải đều là do vật chất cấu thành </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\"> sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chúng cũng là vật chất. Cái nào là không do vật chất cấu thành?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"它","audio":"[(ta1)]","pinyin":"tā","yueyin":"(tha-)","nghia":"nó (chỉ khí công)"},{"hanzi":"也是","audio":"[(ye3)(shi4)]","pinyin":"yě shì","yueyin":"(yể)(shi*`)","nghia":"cũng là"},{"hanzi":"物質","audio":"[(wu4)(zhi4)]","pinyin":"wùzhì","yueyin":"(u` tri*`)","nghia":"vật chất"},{"hanzi":"任何東西","audio":"[(ren4)(he2)(dong1)(xi)]","pinyin":"rènhé dōngxi","yueyin":"(rân` hứa)(tung- xi)","nghia":"bất kỳ mọi thứ"},{"hanzi":"不都是","audio":"[(bu4)(dou1)(shi4)]","pinyin":"bù dōu shì","yueyin":"(pu`)(tâu-)(shi*`)","nghia":"không phải đều là"},{"hanzi":"由物質構成的","audio":"[(you2)(wu4)(zhi4)(gou4)(cheng2)(de)]","pinyin":"yóu wùzhì gòuchéng de","yueyin":"(yấu)(u` tri*`)(câu` tr'ấng)(tơ)","nghia":"do vật chất cấu thành (de)"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
  };

  window.renderContent = function(targetEditorId, targetTableId) {
    if (targetEditorId) {
      var editorEl = document.getElementById(targetEditorId);
      if (editorEl) editorEl.innerHTML = window.RENDER_PAYLOAD.editorHtml;
    }
    
    if (targetTableId) {
      var tableEl = document.getElementById(targetTableId);
      if (tableEl) {
        var html = '<table border="1" style="border-collapse: collapse; width: 100%;">';
        html += '<thead><tr><th>Hanzi</th><th>Audio</th><th>Pinyin</th><th>Yueyin</th><th>Nghĩa</th></tr></thead><tbody>';
        window.RENDER_PAYLOAD.tableData.forEach(function(item) {
          html += '<tr><td>' + item.hanzi + '</td><td>' + item.audio + '</td><td>' + item.pinyin + '</td><td>' + item.yueyin + '</td><td>' + item.nghia + '</td></tr>';
        });
        html += '</tbody></table>';
        tableEl.innerHTML = html;
      }
    }
  };

  document.addEventListener("DOMContentLoaded", function() {
    window.renderContent("rendered-editor", "rendered-table");
  });
})();