/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d07-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d07-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yong4)(wu4)(li3)(xue2)(jiang3)]</td><td id=\"m_audio_1\">[(wu4)(zhi4)(yun4)(dong4)]</td><td id=\"m_audio_2\">[(shi4)(you3)(gui1)(lv4)(de)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(yu3)(zhou4)(de)(yun4)(dong4)]</td><td id=\"m_audio_5\">[(ye3)(shi4)(yi2)(yang4)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yung`)(u` lỉ xuế)(chi:ảng)</td><td id=\"m_yueyin_1\">(u` tri*`)(duyn` tung`)</td><td id=\"m_yueyin_2\">(shi*`)(yẩu)(cuây- luy`)(tơ)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(ủy trâu`)(tơ)(duyn` tung`)</td><td id=\"m_yueyin_5\">(yể)(shi*`)(ý yang`)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">用物理學講</td><td id=\"m_hanzi_1\">物質運動</td><td id=\"m_hanzi_2\">是有規律<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">宇宙的運動</td><td id=\"m_hanzi_5\">也是一樣</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yòng wùlǐxué jiǎng</td><td id=\"m_pinyin_1\">wùzhì yùndòng</td><td id=\"m_pinyin_2\">shì yǒu guīlǜ de</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yǔzhòu de yùndòng</td><td id=\"m_pinyin_5\">yě shì yíyàng</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">dùng vật lý học (mà) giảng</td><td id=\"m_nghia_1\">vật chất vận động</td><td id=\"m_nghia_2\">là có quy luật (de)</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">vũ trụ về vận động</td><td id=\"m_nghia_5\">cũng là giống vậy</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">dùng vật lý học </font><font color=\"#64748b\" style=\"font-weight: bold;\"><i>(mà)</i></font><font color=\"#000000\" style=\"font-weight: bold;\"> giảng vật chất vận động là có quy luật </font><font color=\"#3b82f6\" style=\"\"><i style=\"\">(de)</i></font><font color=\"#000000\" style=\"font-weight: bold;\">, vũ trụ về vận động cũng là giống vậy.</font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Theo vật lý học giảng [thì] sự vận động của vật chất là có quy luật; sự vận động của vũ trụ cũng lại như thế.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"用物理學講","audio":"[(yong4)(wu4)(li3)(xue2)(jiang3)]","pinyin":"yòng wùlǐxué jiǎng","yueyin":"(yung`)(u` lỉ xuế)(chi:ảng)","nghia":"dùng vật lý học (mà) giảng"},{"hanzi":"物質運動","audio":"[(wu4)(zhi4)(yun4)(dong4)]","pinyin":"wùzhì yùndòng","yueyin":"(u` tri*`)(duyn` tung`)","nghia":"vật chất vận động"},{"hanzi":"是有規律的","audio":"[(shi4)(you3)(gui1)(lv4)(de)]","pinyin":"shì yǒu guīlǜ de","yueyin":"(shi*`)(yẩu)(cuây- luy`)(tơ)","nghia":"là có quy luật (de)"},{"hanzi":"宇宙的運動","audio":"[(yu3)(zhou4)(de)(yun4)(dong4)]","pinyin":"yǔzhòu de yùndòng","yueyin":"(ủy trâu`)(tơ)(duyn` tung`)","nghia":"vũ trụ về vận động"},{"hanzi":"也是一樣","audio":"[(ye3)(shi4)(yi2)(yang4)]","pinyin":"yě shì yíyàng","yueyin":"(yể)(shi*`)(ý yang`)","nghia":"cũng là giống vậy"}]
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