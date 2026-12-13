/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-012",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-012)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yao4)(jiao4)(wo3)(hui2)(da2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(dang1)(ran2)]</td><td id=\"m_audio_3\">[(shi4)(ken3)(ding4)(de)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(ke3)(shi4)]</td><td id=\"m_audio_6\">[(bu4)(duo1)(jian4)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yao`)(chi:ao`)(gủa)(huấy tá)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(tang- rán)</td><td id=\"m_yueyin_3\">(shi*`)(khẩn ting`)(tơ)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(khửa shi*`)</td><td id=\"m_yueyin_6\">(pu`)(tua-)(chi:en`)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">要叫我回答</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">當然</td><td id=\"m_hanzi_3\">是肯定的</td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">可是</td><td id=\"m_hanzi_6\">不<font color=\"#ec4899\">多見</font></td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yào jiào wǒ huídá</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">dāngrán</td><td id=\"m_pinyin_3\">shì kěndìng de</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">kěshì</td><td id=\"m_pinyin_6\">bù duō jiàn</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nếu bảo tôi hồi đáp</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">đương nhiên</td><td id=\"m_nghia_3\">là khẳng định (de)</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">nhưng</td><td id=\"m_nghia_6\">không <font color=\"#ec4899\">thấy nhiều</font></td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nếu bảo tôi hồi đáp, đương nhiên là khẳng định (de), nhưng không thấy nhiều.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nếu yêu cầu tôi trả lời, [thì] đương nhiên là có, [nhưng] chẳng thể gặp nhiều.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"要叫我回答","audio":"[(yao4)(jiao4)(wo3)(hui2)(da2)]","pinyin":"yào jiào wǒ huídá","yueyin":"(yao`)(chi:ao`)(gủa)(huấy tá)","nghia":"nếu bảo tôi hồi đáp (trả lời)"},{"hanzi":"當然","audio":"[(dang1)(ran2)]","pinyin":"dāngrán","yueyin":"(tang- rán)","nghia":"đương nhiên"},{"hanzi":"是肯定的","audio":"[(shi4)(ken3)(ding4)(de)]","pinyin":"shì kěndìng de","yueyin":"(shi*`)(khẩn ting`)(tơ)","nghia":"là khẳng định (de)"},{"hanzi":"可是","audio":"[(ke3)(shi4)]","pinyin":"kěshì","yueyin":"(khửa shi*`)","nghia":"nhưng"},{"hanzi":"不多見","audio":"[(bu4)(duo1)(jian4)]","pinyin":"bù duō jiàn","yueyin":"(pu`)(tua-)(chi:en`)","nghia":"không thấy nhiều"}]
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