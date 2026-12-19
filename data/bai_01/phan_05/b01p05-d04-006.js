/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(ge)(ren2)]</td><td id=\"m_audio_1\">[(ta1)(zi4)(ji3)]</td><td id=\"m_audio_2\">[(bu2)(zai4)(gao3)]</td><td id=\"m_audio_3\">[(mi2)(xin4)]</td><td id=\"m_audio_4\">[(ma)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(gao3)]</td><td id=\"m_audio_7\">[(wei2)(xin1)]</td><td id=\"m_audio_8\">[(ma)]</td><td id=\"m_audio_9\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa` cưa)(rấn)</td><td id=\"m_yueyin_1\">(tha-)(zư`* chỉ)</td><td id=\"m_yueyin_2\">(pú)(zai`)(cảo)</td><td id=\"m_yueyin_3\">(mí xin`)</td><td id=\"m_yueyin_4\">(ma)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(cảo)</td><td id=\"m_yueyin_7\">(guấy xin-)</td><td id=\"m_yueyin_8\">(ma)</td><td id=\"m_yueyin_9\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">這</font>個人</td><td id=\"m_hanzi_1\">他自己</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">不</font>在<font color=\"#a855f7\">搞</font></td><td id=\"m_hanzi_3\">迷信</td><td id=\"m_hanzi_4\">嗎</td><td id=\"m_hanzi_5\">?</td><td id=\"m_hanzi_6\"><font color=\"#a855f7\">搞</font></td><td id=\"m_hanzi_7\">唯心</td><td id=\"m_hanzi_8\">嗎</td><td id=\"m_hanzi_9\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhège rén</td><td id=\"m_pinyin_1\">tā zìjǐ</td><td id=\"m_pinyin_2\">bú zài gǎo</td><td id=\"m_pinyin_3\">míxìn</td><td id=\"m_pinyin_4\">ma</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">gǎo</td><td id=\"m_pinyin_7\">wéixīn</td><td id=\"m_pinyin_8\">ma</td><td id=\"m_pinyin_9\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cá nhân<font color=\"#ec4899\"> này</font></td><td id=\"m_nghia_1\">anh ta-bản thân</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">không phải</font> đang<font color=\"#a855f7\"> làm</font></td><td id=\"m_nghia_3\">mê tín</td><td id=\"m_nghia_4\">sao</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\"><font color=\"#a855f7\">làm</font></td><td id=\"m_nghia_7\">duy tâm</td><td id=\"m_nghia_8\">sao</td><td id=\"m_nghia_9\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">cá nhân này anh ta-bản thân không phải đang </font><font color=\"#a855f7\">làm</font><font color=\"#000000\"> mê tín sao? </font><font color=\"#a855f7\">làm</font><font color=\"#000000\"> duy tâm sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Người này chẳng phải tự mình làm mê tín? Làm duy tâm?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這個人","audio":"[(zhe4)(ge)(ren2)]","pinyin":"zhège rén","yueyin":"(trưa` cưa)(rấn)","nghia":"cá nhân này"},{"hanzi":"他自己","audio":"[(ta1)(zi4)(ji3)]","pinyin":"tā zìjǐ","yueyin":"(tha-)(zư`* chỉ)","nghia":"anh ta-bản thân"},{"hanzi":"不在搞","audio":"[(bu2)(zai4)(gao3)]","pinyin":"bú zài gǎo","yueyin":"(pú)(zai`)(cảo)","nghia":"không phải đang làm"},{"hanzi":"迷信","audio":"[(mi2)(xin4)]","pinyin":"míxìn","yueyin":"(mí xin`)","nghia":"mê tín"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"},{"hanzi":"搞","audio":"[(gao3)]","pinyin":"gǎo","yueyin":"(cảo)","nghia":"làm"},{"hanzi":"唯心","audio":"[(wei2)(xin1)]","pinyin":"wéixīn","yueyin":"(guấy xin-)","nghia":"duy tâm"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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