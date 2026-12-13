/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-015",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-015)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhen1)(zheng4)(de)(qi4)(gong1)]</td><td id=\"m_audio_1\">[(bu2)(tai4)(rong2)(yi4)]</td><td id=\"m_audio_2\">[(bian4)(bie2)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ye3)(bu2)(tai4)(rong2)(yi4)]</td><td id=\"m_audio_5\">[(zhao3)(dao4)(de)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trân- trâng`)(tơ)(ch'i` cung-)</td><td id=\"m_yueyin_1\">(pú)(thai`)(rúng y`)</td><td id=\"m_yueyin_2\">(pi:en` pi:ế)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(yể)(pú)(thai`)(rúng y`)</td><td id=\"m_yueyin_5\">(trảo tao`)(tơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">真正的氣功</td><td id=\"m_hanzi_1\">不太<font color=\"#ec4899\">容易</font></td><td id=\"m_hanzi_2\">辨別</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">也不太<font color=\"#ec4899\">容易</font></td><td id=\"m_hanzi_5\">找到<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhēnzhèng de qìgōng</td><td id=\"m_pinyin_1\">bú tài róngyì</td><td id=\"m_pinyin_2\">biànbié</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yě bú tài róngyì</td><td id=\"m_pinyin_5\">zhǎodào de</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">chân chính về khí công</td><td id=\"m_nghia_1\">không quá <font color=\"#ec4899\">dễ dàng</font></td><td id=\"m_nghia_2\">phân biệt</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">cũng không quá <font color=\"#ec4899\">dễ dàng</font></td><td id=\"m_nghia_5\">tìm thấy <font color=\"#3b82f6\">được</font></td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>chân chính về khí công không quá dễ dàng phân biệt, cũng không quá dễ dàng tìm thấy được.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khí công chân chính không dễ phân biệt được, cũng không dễ mà tìm được đâu.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"真正的氣功","audio":"[(zhen1)(zheng4)(de)(qi4)(gong1)]","pinyin":"zhēnzhèng de qìgōng","yueyin":"(trân- trâng`)(tơ)(ch'i` cung-)","nghia":"chân chính về khí công"},{"hanzi":"不太容易","audio":"[(bu2)(tai4)(rong2)(yi4)]","pinyin":"bú tài róngyì","yueyin":"(pú)(thai`)(rúng y`)","nghia":"không quá dễ dàng"},{"hanzi":"辨別","audio":"[(bian4)(bie2)]","pinyin":"biànbié","yueyin":"(pi:en` pi:ế)","nghia":"phân biệt, biện biệt"},{"hanzi":"也不太容易","audio":"[(ye3)(bu2)(tai4)(rong2)(yi4)]","pinyin":"yě bú tài róngyì","yueyin":"(yể)(pú)(thai`)(rúng y`)","nghia":"cũng không quá dễ dàng"},{"hanzi":"找到的","audio":"[(zhao3)(dao4)(de)]","pinyin":"zhǎodào de","yueyin":"(trảo tao`)(tơ)","nghia":"tìm thấy được"}]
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