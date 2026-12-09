/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-012",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-012)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you3)(de)]</td><td id=\"m_audio_1\">[(na2)(zhe)]</td><td id=\"m_audio_2\">[(yan1)(dou3)(yi2)(yang4)(de)(dong1)(xi1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(you3)(de)]</td><td id=\"m_audio_5\">[(na2)(zhe)]</td><td id=\"m_audio_6\">[(wen2)(ming2)(gun4)]</td><td id=\"m_audio_7\"></td><td id=\"m_audio_8\">[(dai4)(zhe)(mao4)(zi)]</td><td id=\"m_audio_9\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yẩu)(tơ)</td><td id=\"m_yueyin_1\">(ná trơ)</td><td id=\"m_yueyin_2\">(yen- tẩu)(ý yang`)(tơ)(tung- xi)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(yẩu)(tơ)</td><td id=\"m_yueyin_5\">(ná trơ)</td><td id=\"m_yueyin_6\">(guấn míng cuân`)</td><td id=\"m_yueyin_7\"></td><td id=\"m_yueyin_8\">(tai` trơ)(mao` zư)</td><td id=\"m_yueyin_9\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有的</td><td id=\"m_hanzi_1\">拿著</td><td id=\"m_hanzi_2\"><font color=\"#3b82f6\">煙斗</font><font color=\"#ec4899\">一樣</font>的東西</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">有的</td><td id=\"m_hanzi_5\">拿著</td><td id=\"m_hanzi_6\">文明棍</td><td id=\"m_hanzi_7\">,</td><td id=\"m_hanzi_8\">戴著<font color=\"#f97316\">帽子</font></td><td id=\"m_hanzi_9\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒu de</td><td id=\"m_pinyin_1\">názhe</td><td id=\"m_pinyin_2\">yāndǒu yíyàng de dōngxi</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yǒu de</td><td id=\"m_pinyin_5\">názhe</td><td id=\"m_pinyin_6\">wénmínggùn</td><td id=\"m_pinyin_7\"></td><td id=\"m_pinyin_8\">dàizhe màozi</td><td id=\"m_pinyin_9\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có người</td><td id=\"m_nghia_1\">đang cầm</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">giống như</font> <font color=\"#3b82f6\">tẩu thuốc</font> về đồ vật</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">có người</td><td id=\"m_nghia_5\">đang cầm</td><td id=\"m_nghia_6\">văn minh côn</td><td id=\"m_nghia_7\"></td><td id=\"m_nghia_8\">đang đội <font color=\"#f97316\">mũ</font></td><td id=\"m_nghia_9\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>có người đang cầm giống như tẩu thuốc về đồ vật, có người đang cầm văn minh côn, đang đội mũ.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Có người tay cầm thứ như cái tẩu thuốc, có người cầm ba-toong, có người đội mũ.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有的","audio":"[(you3)(de)]","pinyin":"yǒu de","yueyin":"(yẩu)(tơ)","nghia":"có người (viết tắt của 有的人)"},{"hanzi":"拿著","audio":"[(na2)(zhe)]","pinyin":"názhe","yueyin":"(ná trơ)","nghia":"đang cầm"},{"hanzi":"煙斗一樣的東西","audio":"[(yan1)(dou3)(yi2)(yang4)(de)(dong1)(xi1)]","pinyin":"yāndǒu yíyàng de dōngxi","yueyin":"(yen- tẩu)(ý yang`)(tơ)(tung- xi)","nghia":"giống như tẩu thuốc về đồ vật"},{"hanzi":"有的","audio":"[(you3)(de)]","pinyin":"yǒu de","yueyin":"(yẩu)(tơ)","nghia":"có người (viết tắt của 有的人)"},{"hanzi":"拿著","audio":"[(na2)(zhe)]","pinyin":"názhe","yueyin":"(ná trơ)","nghia":"đang cầm"},{"hanzi":"文明棍","audio":"[(wen2)(ming2)(gun4)]","pinyin":"wénmínggùn","yueyin":"(guấn míng cuân`)","nghia":"văn minh côn (gậy ba-toong)"},{"hanzi":"戴著帽子","audio":"[(dai4)(zhe)(mao4)(zi)]","pinyin":"dàizhe màozi","yueyin":"(tai` trơ)(mao` zư)","nghia":"đang đội mũ"}]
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