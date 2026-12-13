/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-014",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-014)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(chao1)(guo4)]</td><td id=\"m_audio_1\">[(zhen1)(zheng4)(de)(qi4)(gong1)]</td><td id=\"m_audio_2\">[(xu3)(duo1)(bei4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(zhen1)(jia3)(nan2)(bian4)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tr'ao- cua`)</td><td id=\"m_yueyin_1\">(trân- trâng`)(tơ)(ch'i` cung-)</td><td id=\"m_yueyin_2\">(xủy tua-)(pây`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(trân-)(chi:ả)(nán)(pi:en`)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">超過</td><td id=\"m_hanzi_1\">真正的氣功</td><td id=\"m_hanzi_2\">許多倍</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">真假難辨</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">chāoguò</td><td id=\"m_pinyin_1\">zhēnzhèng de qìgōng</td><td id=\"m_pinyin_2\">xǔduō bèi</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">zhēn jiǎ nán biàn</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vượt qua</td><td id=\"m_nghia_1\">chân chính về khí công</td><td id=\"m_nghia_2\">rất nhiều lần</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">thật giả khó (phân) biệt</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">vượt qua chân chính về khí công rất nhiều lần, thật giả khó </font><font color=\"#64748b\"><i>(phân)</i></font><font color=\"#000000\"> biệt.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">[số ấy] vượt xa khí công chân chính gấp bội; thật giả khó mà phân biệt được.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"超過","audio":"[(chao1)(guo4)]","pinyin":"chāoguò","yueyin":"(tr'ao- cua`)","nghia":"vượt qua"},{"hanzi":"真正的氣功","audio":"[(zhen1)(zheng4)(de)(qi4)(gong1)]","pinyin":"zhēnzhèng de qìgōng","yueyin":"(trân- trâng`)(tơ)(ch'i` cung-)","nghia":"chân chính về khí công"},{"hanzi":"許多倍","audio":"[(xu3)(duo1)(bei4)]","pinyin":"xǔduō bèi","yueyin":"(xủy tua-)(pây`)","nghia":"rất nhiều lần"},{"hanzi":"真假難辨","audio":"[(zhen1)(jia3)(nan2)(bian4)]","pinyin":"zhēn jiǎ nán biàn","yueyin":"(trân-)(chi:ả)(nán)(pi:en`)","nghia":"thật giả khó (phân) biệt"}]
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