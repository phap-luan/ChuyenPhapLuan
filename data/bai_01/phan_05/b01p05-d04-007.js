/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(an4)(zhao4)]</td><td id=\"m_audio_1\">[(zhe4)(zhong3)(guan1)(nian4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ke1)(xue2)]</td><td id=\"m_audio_4\">[(neng2)(fa1)(zhan3)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(neng2)(jin4)(bu4)]</td><td id=\"m_audio_7\">[(ma)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(an` trao`)</td><td id=\"m_yueyin_1\">(trưa`)(trủng)(coan- ni:en`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(khưa- xuế)</td><td id=\"m_yueyin_4\">(nấng)(fa- trản)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(nấng)(chin` pu`)</td><td id=\"m_yueyin_7\">(ma)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">按照</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">這</font>種觀念</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">科學</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">能</font>發展</td><td id=\"m_hanzi_5\">、</td><td id=\"m_hanzi_6\"><font color=\"#ec4899\">能</font>進步</td><td id=\"m_hanzi_7\">嗎</td><td id=\"m_hanzi_8\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">ànzhào</td><td id=\"m_pinyin_1\">zhè zhǒng guānniàn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">kēxué</td><td id=\"m_pinyin_4\">néng fāzhǎn</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">néng jìnbù</td><td id=\"m_pinyin_7\">ma</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">dựa theo</td><td id=\"m_nghia_1\">chủng quan niệm<font color=\"#ec4899\"> này</font></td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">khoa học</td><td id=\"m_nghia_4\"><font color=\"#ec4899\">có thể</font> phát triển</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\"><font color=\"#ec4899\">có thể</font> tiến bộ</td><td id=\"m_nghia_7\">không?</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>dựa theo chủng quan niệm này, khoa học có thể phát triển, có thể tiến bộ không</b></font><span style=\"font-size: 16px; font-weight: bold; color: #000000;\">?</span>\n          <span></span>\n        </p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Cứ chiểu theo cái quan niệm như thế [mà hành xử], khoa học thử hỏi có thể phát triển, có thể tiến bộ được không?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"按照","audio":"[(an4)(zhao4)]","pinyin":"ànzhào","yueyin":"(an` trao`)","nghia":"dựa theo"},{"hanzi":"這種觀念","audio":"[(zhe4)(zhong3)(guan1)(nian4)]","pinyin":"zhè zhǒng guānniàn","yueyin":"(trưa`)(trủng)(coan- ni:en`)","nghia":"chủng quan niệm này"},{"hanzi":"科學","audio":"[(ke1)(xue2)]","pinyin":"kēxué","yueyin":"(khưa- xuế)","nghia":"khoa học"},{"hanzi":"能發展","audio":"[(neng2)(fa1)(zhan3)]","pinyin":"néng fāzhǎn","yueyin":"(nấng)(fa- trản)","nghia":"có thể phát triển"},{"hanzi":"能進步","audio":"[(neng2)(jin4)(bu4)]","pinyin":"néng jìnbù","yueyin":"(nấng)(chin` pu`)","nghia":"có thể tiến bộ"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"không?"}]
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