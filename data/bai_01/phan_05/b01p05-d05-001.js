/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi4)(gong1)]</td><td id=\"m_audio_1\">[(ji4)(ran2)]</td><td id=\"m_audio_2\">[(shi4)(gan4)(zhe4)(ge)(yong4)(de)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(wo3)(men)(wei4)(shen2)(me)]</td><td id=\"m_audio_5\">[(ba3)(ta1)(jiao4)(zuo4)]</td><td id=\"m_audio_6\">[(qi4)(gong1)]</td><td id=\"m_audio_7\">[(ne)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'i` cung-)</td><td id=\"m_yueyin_1\">(chi` rán)</td><td id=\"m_yueyin_2\">(shi*`)(can`)(trưa` cưa)(yung`)(tơ)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(gủa mân)(guây` shấn mơ)</td><td id=\"m_yueyin_5\">(pả)(tha-)(chi:ao` zua`)</td><td id=\"m_yueyin_6\">(ch'i` cung-)</td><td id=\"m_yueyin_7\">(nưa)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">氣功</td><td id=\"m_hanzi_1\">既然</td><td id=\"m_hanzi_2\">是幹這個<font color=\"#ec4899\">用</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">我們<font color=\"#a855f7\">為甚麼</font></td><td id=\"m_hanzi_5\">把它<font color=\"#ec4899\">叫作</font></td><td id=\"m_hanzi_6\">氣功</td><td id=\"m_hanzi_7\">呢</td><td id=\"m_hanzi_8\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qìgōng</td><td id=\"m_pinyin_1\">jìrán</td><td id=\"m_pinyin_2\">shì gàn zhège yòng de</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">wǒmen wèishénme</td><td id=\"m_pinyin_5\">bǎ tā jiàozuò</td><td id=\"m_pinyin_6\">qìgōng</td><td id=\"m_pinyin_7\">ne</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">khí công</td><td id=\"m_nghia_1\">nếu đã</td><td id=\"m_nghia_2\">là làm cái này <font color=\"#ec4899\">dùng</font> <font color=\"#3b82f6\">(de)</font></td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">chúng ta <font color=\"#a855f7\">vì sao</font></td><td id=\"m_nghia_5\">đem gọi <font color=\"#ec4899\">nó là</font></td><td id=\"m_nghia_6\">khí công</td><td id=\"m_nghia_7\">vậy</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">khí công nếu đã là làm cái này </font><font color=\"#ec4899\">dùng</font><font color=\"#000000\"> </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">, chúng ta vì sao đem gọi nó là khí công vậy?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khí công đã có tác dụng ấy, thì sao chúng ta lại gọi nó là ‘khí công’?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"既然","audio":"[(ji4)(ran2)]","pinyin":"jìrán","yueyin":"(chi` rán)","nghia":"nếu đã"},{"hanzi":"是幹這個用的","audio":"[(shi4)(gan4)(zhe4)(ge)(yong4)(de)]","pinyin":"shì gàn zhège yòng de","yueyin":"(shi*`)(can`)(trưa` cưa)(yung`)(tơ)","nghia":"là làm cái này dùng (de)"},{"hanzi":"我們為甚麼","audio":"[(wo3)(men)(wei4)(shen2)(me)]","pinyin":"wǒmen wèishénme","yueyin":"(gủa mân)(guây` shấn mơ)","nghia":"chúng ta vì sao"},{"hanzi":"把它叫作","audio":"[(ba3)(ta1)(jiao4)(zuo4)]","pinyin":"bǎ tā jiàozuò","yueyin":"(pả)(tha-)(chi:ao` zua`)","nghia":"đem gọi nó là"},{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy"}]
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