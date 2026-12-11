/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d06-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d06-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(cong2)(chu1)(tu3)(wen2)(wu4)(kan4)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(dou1)(bu2)(shi4)]</td><td id=\"m_audio_3\">[(yi2)(ge4)(wen2)(ming2)(shi2)(qi1)]</td><td id=\"m_audio_4\">[(de)(chan3)(wu4)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(s'úng)(tr'u- thủ)(guấn u`)(khan`)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(tâu-)(pú)(shi*`)</td><td id=\"m_yueyin_3\">(ý)(cưa`)(guấn míng)(shí* ch'i-)</td><td id=\"m_yueyin_4\">(tơ)(tr'ản u`)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">從出土文物看</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">都不是</td><td id=\"m_hanzi_3\">一個文明時期</td><td id=\"m_hanzi_4\"><font color=\"#f97316\">的</font>產物</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">cóng chūtǔ wénwù kàn</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">dōu bú shì</td><td id=\"m_pinyin_3\">yí gè wénmíng shíqī</td><td id=\"m_pinyin_4\">de chǎnwù</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">từ xuất thổ văn vật (mà) nhìn</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">đều không phải</td><td id=\"m_nghia_3\">một văn minh thời kỳ</td><td id=\"m_nghia_4\">về sản vật</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">từ xuất thổ văn vật </font><font color=\"#64748b\"><i>(mà)</i></font><font color=\"#000000\"> nhìn, đều không phải một văn minh thời kỳ </font><font color=\"#f97316\">về</font><font color=\"#000000\"> sản vật.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khảo sát những văn vật khai quật được, [người ta] thấy rằng đều không là sản vật của một thời kỳ văn minh.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"從出土文物看","audio":"[(cong2)(chu1)(tu3)(wen2)(wu4)(kan4)]","pinyin":"cóng chūtǔ wénwù kàn","yueyin":"(s'úng)(tr'u- thủ)(guấn u`)(khan`)","nghia":"từ xuất thổ văn vật (mà) nhìn"},{"hanzi":"都不是","audio":"[(dou1)(bu2)(shi4)]","pinyin":"dōu bú shì","yueyin":"(tâu-)(pú)(shi*`)","nghia":"đều không phải"},{"hanzi":"一個文明時期","audio":"[(yi2)(ge4)(wen2)(ming2)(shi2)(qi1)]","pinyin":"yí gè wénmíng shíqī","yueyin":"(ý)(cưa`)(guấn míng)(shí* ch'i-)","nghia":"một văn minh thời kỳ"},{"hanzi":"的產物","audio":"[(de)(chan3)(wu4)]","pinyin":"de chǎnwù","yueyin":"(tơ)(tr'ản u`)","nghia":"về sản vật"}]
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