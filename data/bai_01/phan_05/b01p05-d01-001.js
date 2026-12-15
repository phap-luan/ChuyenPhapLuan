/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ji4)(ran2)]</td><td id=\"m_audio_1\">[(qi4)(gong1)]</td><td id=\"m_audio_2\">[(you3)(zhe4)(me)(jiu3)(yuan3)(de)(li4)(shi3)(le)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(dao4)(di3)]</td><td id=\"m_audio_5\">[(shi4)(gan4)(shen2)(me)(yong4)(de)]</td><td id=\"m_audio_6\">[(ne)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chi` rán)</td><td id=\"m_yueyin_1\">(ch'i` cung-)</td><td id=\"m_yueyin_2\">(yẩu)(trưa` mơ)(chi:ẩu doản)(tơ)(li` shỉ*)(lơ)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(tao` tỉ)</td><td id=\"m_yueyin_5\">(shi*`)(can`)(shấn mơ)(yung`)(tơ)</td><td id=\"m_yueyin_6\">(nưa)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">既然</td><td id=\"m_hanzi_1\">氣功</td><td id=\"m_hanzi_2\">有這麼<font color=\"#a855f7\">久遠</font>的歷史了</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">到底</td><td id=\"m_hanzi_5\">是幹甚麼<font color=\"#a855f7\">用</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_6\">呢</td><td id=\"m_hanzi_7\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jìrán</td><td id=\"m_pinyin_1\">qìgōng</td><td id=\"m_pinyin_2\">yǒu zhème jiǔyuǎn de lìshǐ le</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">dàodǐ</td><td id=\"m_pinyin_5\">shì gàn shénme yòng de</td><td id=\"m_pinyin_6\">ne</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đã là</td><td id=\"m_nghia_1\">khí công</td><td id=\"m_nghia_2\">có như vậy <font color=\"#a855f7\">lâu xa</font> về lịch sử rồi</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đến cùng</td><td id=\"m_nghia_5\">là làm cái gì dùng (de)</td><td id=\"m_nghia_6\">vậy</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đã là khí công có như vậy lâu xa về lịch sử rồi, rốt cuộc là làm cái gì </font><font color=\"#a855f7\">dùng</font><font color=\"#000000\"> </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\"> vậy?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khí công đã có lịch sử xa xưa đến như vậy, thì rốt cuộc nó có tác dụng gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"既然","audio":"[(ji4)(ran2)]","pinyin":"jìrán","yueyin":"(chi` rán)","nghia":"đã là (kí nhiên)"},{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"有這麼久遠的歷史了","audio":"[(you3)(zhe4)(me)(jiu3)(yuan3)(de)(li4)(shi3)(le)]","pinyin":"yǒu zhème jiǔyuǎn de lìshǐ le","yueyin":"(yẩu)(trưa` mơ)(chi:ẩu doản)(tơ)(li` shỉ*)(lơ)","nghia":"có như vậy lâu xa về lịch sử rồi"},{"hanzi":"到底","audio":"[(dao4)(di3)]","pinyin":"dàodǐ","yueyin":"(tao` tỉ)","nghia":"đến cùng (nghĩa đen: đến đáy)"},{"hanzi":"是幹甚麼用的","audio":"[(shi4)(gan4)(shen2)(me)(yong4)(de)]","pinyin":"shì gàn shénme yòng de","yueyin":"(shi*`)(can`)(shấn mơ)(yung`)(tơ)","nghia":"là làm cái gì dùng (de)"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy"},{"hanzi":"?","audio":"","pinyin":"","yueyin":"","nghia":""}]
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