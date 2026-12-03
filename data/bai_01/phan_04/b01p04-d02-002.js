/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d02-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d02-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dou1)]</td><td id=\"m_audio_1\">[(yuan2)(yuan3)(de)(chao1)(chu1)]</td><td id=\"m_audio_2\">[(wo3)(men)(ren2)(lei4)(de)]</td><td id=\"m_audio_3\">[(wen2)(ming2)(li4)(shi3)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tâu-)</td><td id=\"m_yueyin_1\">(doán doản)(tơ)(tr'ao- tr'u-)</td><td id=\"m_yueyin_2\">(gủa mân)(rấn lây`)(tơ)</td><td id=\"m_yueyin_3\">(guấn míng)(li` shỉ*)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">都</td><td id=\"m_hanzi_1\">遠遠<font color=\"#ec4899\">的</font>超出</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">我們</font><font color=\"#3b82f6\">人類</font>的</td><td id=\"m_hanzi_3\">文明歷史</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dōu</td><td id=\"m_pinyin_1\">yuǎnyuǎn de chāochū</td><td id=\"m_pinyin_2\">wǒmen rénlèi de</td><td id=\"m_pinyin_3\">wénmíng lìshǐ</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đều</td><td id=\"m_nghia_1\">xa xa <font color=\"#ec4899\">mà</font> vượt khỏi</td><td id=\"m_nghia_2\"><font color=\"#3b82f6\">nhân loại</font><font color=\"#ec4899\"> chúng ta</font> về</td><td id=\"m_nghia_3\">văn minh lịch sử</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>đều xa xa mà vượt khỏi nhân loại chúng ta về văn minh lịch sử.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">[tuổi của chúng] vượt xa rất nhiều lịch sử nền văn minh nhân loại chúng ta.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"都","audio":"[(dou1)]","pinyin":"dōu","yueyin":"(tâu-)","nghia":"đều"},{"hanzi":"遠遠的超出","audio":"[(yuan2)(yuan3)(de)(chao1)(chu1)]","pinyin":"yuǎnyuǎn de chāochū","yueyin":"(doán doản)(tơ)(tr'ao- tr'u-)","nghia":"xa xa mà vượt khỏi (的 = 地)"},{"hanzi":"我們人類的","audio":"[(wo3)(men)(ren2)(lei4)(de)]","pinyin":"wǒmen rénlèi de","yueyin":"(gủa mân)(rấn lây`)(tơ)","nghia":"nhân loại chúng ta về"},{"hanzi":"文明歷史","audio":"[(wen2)(ming2)(li4)(shi3)]","pinyin":"wénmíng lìshǐ","yueyin":"(guấn míng)(li` shỉ*)","nghia":"văn minh lịch sử"}]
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