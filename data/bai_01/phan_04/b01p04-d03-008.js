/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(na4)(me)]</td><td id=\"m_audio_1\">[(ji3)(qian1)(wan4)(nian2)(qian2)]</td><td id=\"m_audio_2\">[(shi4)(shei2)]</td><td id=\"m_audio_3\">[(chuang4)(zao4)(le)]</td><td id=\"m_audio_4\">[(zhe4)(xie1)(wen2)(ming2)]</td><td id=\"m_audio_5\">[(ne)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(na` mơ)</td><td id=\"m_yueyin_1\">(chỉ)(ch'i:en-)(goan`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_2\">(shi*`)(shấy)</td><td id=\"m_yueyin_3\">(tr'oang` zao`)(lơ)</td><td id=\"m_yueyin_4\">(trưa` xi:ê-)(guấn míng)</td><td id=\"m_yueyin_5\">(nưa)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">那麼</td><td id=\"m_hanzi_1\">幾千萬年前</td><td id=\"m_hanzi_2\">是誰</td><td id=\"m_hanzi_3\">創造了</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">這</font>些文明</td><td id=\"m_hanzi_5\">呢</td><td id=\"m_hanzi_6\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">nàme</td><td id=\"m_pinyin_1\">jǐ qiān wàn nián qián</td><td id=\"m_pinyin_2\">shì shéi</td><td id=\"m_pinyin_3\">chuàngzào le</td><td id=\"m_pinyin_4\">zhèxiē wénmíng</td><td id=\"m_pinyin_5\">ne</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vậy thì</td><td id=\"m_nghia_1\">vài nghìn vạn năm trước</td><td id=\"m_nghia_2\">là ai</td><td id=\"m_nghia_3\">sáng tạo ra</td><td id=\"m_nghia_4\">những văn minh<font color=\"#ec4899\"> này</font></td><td id=\"m_nghia_5\">vậy</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vậy thì vài nghìn vạn năm trước là ai sáng tạo ra những văn minh này vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Từ hàng chục triệu năm trước thì hỏi ai đã sáng tạo ra những nền văn minh ấy?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"那麼","audio":"[(na4)(me)]","pinyin":"nàme","yueyin":"(na` mơ)","nghia":"vậy thì"},{"hanzi":"幾千萬年前","audio":"[(ji3)(qian1)(wan4)(nian2)(qian2)]","pinyin":"jǐ qiān wàn nián qián","yueyin":"(chỉ)(ch'i:en-)(goan`)(ni:én)(ch'i:én)","nghia":"vài nghìn vạn năm trước"},{"hanzi":"是誰","audio":"[(shi4)(shei2)]","pinyin":"shì shéi","yueyin":"(shi*`)(shấy)","nghia":"là ai"},{"hanzi":"創造了","audio":"[(chuang4)(zao4)(le)]","pinyin":"chuàngzào le","yueyin":"(tr'oang` zao`)(lơ)","nghia":"sáng tạo ra"},{"hanzi":"這些文明","audio":"[(zhe4)(xie1)(wen2)(ming2)]","pinyin":"zhèxiē wénmíng","yueyin":"(trưa` xi:ê-)(guấn míng)","nghia":"những văn minh này"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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