/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(shi4)]</td><td id=\"m_audio_1\">[(er4)(shi2)(yi4)(nian2)(qian2)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ta1)(yun4)(zhuan3)(le)]</td><td id=\"m_audio_4\">[(wu3)(shi2)(wan4)(nian2)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(shi*`)</td><td id=\"m_yueyin_1\">(ơ` shí*)(y`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(tha-)(duyn` troản)(lơ)</td><td id=\"m_yueyin_4\">(ủ shí*)(goan`)(ni:én)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">是</td><td id=\"m_hanzi_1\">二十億年前</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">它運轉<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_4\">五十萬年</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">shì</td><td id=\"m_pinyin_1\">èrshí yì nián qián</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">tā yùnzhuǎn le</td><td id=\"m_pinyin_4\">wǔshí wàn nián</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">là</td><td id=\"m_nghia_1\">hai mươi ức năm trước</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">nó <font color=\"#ec4899\">đã</font> vận chuyển</td><td id=\"m_nghia_4\">năm mươi vạn năm</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>là hai mươi ức năm trước, nó đã vận chuyển năm mươi vạn năm.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Vào 2 tỷ năm trước; nó đã được vận hành 50 vạn năm.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"是","audio":"[(shi4)]","pinyin":"shì","yueyin":"(shi*`)","nghia":"là"},{"hanzi":"二十億年前","audio":"[(er4)(shi2)(yi4)(nian2)(qian2)]","pinyin":"èrshí yì nián qián","yueyin":"(ơ` shí*)(y`)(ni:én)(ch'i:én)","nghia":"hai mươi ức năm trước (2 tỷ)"},{"hanzi":"它運轉了","audio":"[(ta1)(yun4)(zhuan3)(le)]","pinyin":"tā yùnzhuǎn le","yueyin":"(tha-)(duyn` troản)(lơ)","nghia":"nó đã vận chuyển (vận hành, hoạt động)"},{"hanzi":"五十萬年","audio":"[(wu3)(shi2)(wan4)(nian2)]","pinyin":"wǔshí wàn nián","yueyin":"(ủ shí*)(goan`)(ni:én)","nghia":"năm mươi vạn năm"}]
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