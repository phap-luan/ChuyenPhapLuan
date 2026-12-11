/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d07-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d07-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ren2)(lei4)]</td><td id=\"m_audio_1\">[(fan2)(yan3)(de)(duo1)(le)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zui4)(hou4)]</td><td id=\"m_audio_4\">[(you4)(chu1)(xian4)(le)]</td><td id=\"m_audio_5\">[(wen2)(ming2)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(rấn lây`)</td><td id=\"m_yueyin_1\">(fán yẻn)(tơ)(tua-)(lơ)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(zuây` hâu`)</td><td id=\"m_yueyin_4\">(yâu`)(tr'u- xi:en`)(lơ)</td><td id=\"m_yueyin_5\">(guấn míng)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">人類</td><td id=\"m_hanzi_1\">繁衍<font color=\"#3b82f6\">的</font>多了</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">最後</td><td id=\"m_hanzi_4\">又出現了</td><td id=\"m_hanzi_5\">文明</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">rénlèi</td><td id=\"m_pinyin_1\">fányǎn de duō le</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zuìhòu</td><td id=\"m_pinyin_4\">yòu chūxiàn le</td><td id=\"m_pinyin_5\">wénmíng</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhân loại</td><td id=\"m_nghia_1\">sinh sôi <font color=\"#3b82f6\">được</font> nhiều rồi</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">cuối cùng</td><td id=\"m_nghia_4\">lại xuất hiện ra</td><td id=\"m_nghia_5\">văn minh</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nhân loại sinh sôi được nhiều rồi, cuối cùng lại xuất hiện ra văn minh.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nhân loại sinh sôi đông lên rồi cuối cùng xuất hiện nền văn minh.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"人類","audio":"[(ren2)(lei4)]","pinyin":"rénlèi","yueyin":"(rấn lây`)","nghia":"nhân loại"},{"hanzi":"繁衍的多了","audio":"[(fan2)(yan3)(de)(duo1)(le)]","pinyin":"fányǎn de duō le","yueyin":"(fán yẻn)(tơ)(tua-)(lơ)","nghia":"sinh sôi được nhiều rồi (的 = 得)"},{"hanzi":"最後","audio":"[(zui4)(hou4)]","pinyin":"zuìhòu","yueyin":"(zuây` hâu`)","nghia":"cuối cùng"},{"hanzi":"又出現了","audio":"[(you4)(chu1)(xian4)(le)]","pinyin":"yòu chūxiàn le","yueyin":"(yâu`)(tr'u- xi:en`)(lơ)","nghia":"lại xuất hiện ra"},{"hanzi":"文明","audio":"[(wen2)(ming2)]","pinyin":"wénmíng","yueyin":"(guấn míng)","nghia":"văn minh"}]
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