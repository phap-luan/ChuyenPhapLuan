/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(ge)(guo2)(jia1)]</td><td id=\"m_audio_1\">[(bi3)(jiao4)(luo4)(hou4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zi4)(ji3)]</td><td id=\"m_audio_4\">[(bu4)(neng2)(gou4)(ti2)(lian4)(you2)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(ba3)(ta1)(chu1)(kou3)(dao4)]</td><td id=\"m_audio_7\">[(xian1)(jin4)(guo2)(jia1)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa` cưa)(cúa chi:a-)</td><td id=\"m_yueyin_1\">(pỉ chi:ao`)(lua` hâu`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(zư`* chỉ)</td><td id=\"m_yueyin_4\">(pu`)(nấng câu`)(thí li:en`)(yấu)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(pả)(tha-)(tr'u- khẩu)(tao`)</td><td id=\"m_yueyin_7\">(xi:en- chin`)(cúa chi:a-)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">這個國家</td><td id=\"m_hanzi_1\">比較落後</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">自己</td><td id=\"m_hanzi_4\">不能夠<font color=\"#ec4899\">提煉</font>鈾</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">把它<font color=\"#ec4899\">出口</font>到</td><td id=\"m_hanzi_7\">先進國家</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhège guójiā</td><td id=\"m_pinyin_1\">bǐjiào luòhòu</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zìjǐ</td><td id=\"m_pinyin_4\">bù nénggòu tíliàn yóu</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">bǎ tā chūkǒu dào</td><td id=\"m_pinyin_7\">xiānjìn guójiā</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cái quốc gia này</td><td id=\"m_nghia_1\">tương đối lạc hậu</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">tự mình</td><td id=\"m_nghia_4\">không thể <font color=\"#ec4899\">đề luyện </font>Do</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">đem nó <font color=\"#ec4899\">xuất khẩu</font> sang</td><td id=\"m_nghia_7\">tiên tiến quốc gia</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>cái quốc gia này tương đối lạc hậu, tự mình không thể đề luyện Do, đem nó xuất khẩu sang tiên tiến quốc gia.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">nước này có phần lạc hậu, tự mình không thể chiết luyện uranium, [nên phải] xuất khẩu [quặng] sang những nước tiên tiến.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這個國家","audio":"[(zhe4)(ge)(guo2)(jia1)]","pinyin":"zhège guójiā","yueyin":"(trưa` cưa)(cúa chi:a-)","nghia":"cái quốc gia này"},{"hanzi":"比較落後","audio":"[(bi3)(jiao4)(luo4)(hou4)]","pinyin":"bǐjiào luòhòu","yueyin":"(pỉ chi:ao`)(lua` hâu`)","nghia":"tương đối lạc hậu"},{"hanzi":"自己","audio":"[(zi4)(ji3)]","pinyin":"zìjǐ","yueyin":"(zư`* chỉ)","nghia":"tự mình"},{"hanzi":"不能夠提煉鈾","audio":"[(bu4)(neng2)(gou4)(ti2)(lian4)(you2)]","pinyin":"bù nénggòu tíliàn yóu","yueyin":"(pu`)(nấng câu`)(thí li:en`)(yấu)","nghia":"không thể đề luyện Do (tinh luyện uranium)"},{"hanzi":"把它出口到","audio":"[(ba3)(ta1)(chu1)(kou3)(dao4)]","pinyin":"bǎ tā chūkǒu dào","yueyin":"(pả)(tha-)(tr'u- khẩu)(tao`)","nghia":"đem nó xuất khẩu sang"},{"hanzi":"先進國家","audio":"[(xian1)(jin4)(guo2)(jia1)]","pinyin":"xiānjìn guójiā","yueyin":"(xi:en- chin`)(cúa chi:a-)","nghia":"tiên tiến quốc gia"}]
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