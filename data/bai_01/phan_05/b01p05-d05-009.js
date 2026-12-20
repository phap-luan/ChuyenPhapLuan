/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-009",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-009)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(wo3)(men)(bu4)(jiang3)(qi4)(gong1)]</td><td id=\"m_audio_1\">[(ta1)(de)]</td><td id=\"m_audio_2\">[(shi3)(qian2)(wen2)(hua4)(de)(ming2)(zi)]</td><td id=\"m_audio_3\">[(jiao4)(shen2)(me)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(gủa mân)(pu`)(chi:ảng)(ch'i` cung-)</td><td id=\"m_yueyin_1\">(tha-)(tơ)</td><td id=\"m_yueyin_2\">(shỉ* ch'i:én)(guấn hoa`)(tơ)(míng zư)</td><td id=\"m_yueyin_3\">(chi:ao`)(shấn mơ)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">我們不講氣功</td><td id=\"m_hanzi_1\">它的</td><td id=\"m_hanzi_2\">史前文化的<font color=\"#ec4899\">名字</font></td><td id=\"m_hanzi_3\">叫甚麼</td><td id=\"m_hanzi_4\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">wǒmen bù jiǎng qìgōng</td><td id=\"m_pinyin_1\">tā de</td><td id=\"m_pinyin_2\">shǐqián wénhuà de míngzi</td><td id=\"m_pinyin_3\">jiào shénme</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">chúng tôi không giảng khí công</td><td id=\"m_nghia_1\">nó về</td><td id=\"m_nghia_2\">tiền sử văn hóa-<font color=\"#ec4899\">danh tự</font></td><td id=\"m_nghia_3\">gọi là cái gì</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">chúng tôi không giảng khí công </font><font color=\"#f97316\">nó</font><font color=\"#000000\"> về tiền sử văn hóa-</font><font color=\"#ec4899\">danh tự</font><font color=\"#000000\"> gọi là cái gì,</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chúng tôi sẽ không đề cập đến những tên của khí công thời văn hoá tiền sử gọi là gì;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"我們不講氣功","audio":"[(wo3)(men)(bu4)(jiang3)(qi4)(gong1)]","pinyin":"wǒmen bù jiǎng qìgōng","yueyin":"(gủa mân)(pu`)(chi:ảng)(ch'i` cung-)","nghia":"chúng tôi không giảng khí công"},{"hanzi":"它的","audio":"[(ta1)(de)]","pinyin":"tā de","yueyin":"(tha-)(tơ)","nghia":"nó về"},{"hanzi":"史前文化的名字","audio":"[(shi3)(qian2)(wen2)(hua4)(de)(ming2)(zi)]","pinyin":"shǐqián wénhuà de míngzi","yueyin":"(shỉ* ch'i:én)(guấn hoa`)(tơ)(míng zư)","nghia":"tiền sử văn hóa-danh tự"},{"hanzi":"叫甚麼","audio":"[(jiao4)(shen2)(me)]","pinyin":"jiào shénme","yueyin":"(chi:ao`)(shấn mơ)","nghia":"gọi là cái gì"}]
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