/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d01-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(an4)(zhao4)]</td><td id=\"m_audio_1\">[(da2)(er3)(wen2)(jin4)(hua4)(lun4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ren2)(lei4)]</td><td id=\"m_audio_4\">[(cong2)(shui3)(sheng1)(zhi2)(wu4)]</td><td id=\"m_audio_5\">[(dao4)(shui3)(sheng1)(dong4)(wu4)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(an` trao`)</td><td id=\"m_yueyin_1\">(tá)(ở)(guấn)(chin` hoa` luân`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(rấn lây`)</td><td id=\"m_yueyin_4\">(s'úng)(shuẩy shâng-)(trí* u`)</td><td id=\"m_yueyin_5\">(tao`)(shuẩy shâng-)(tung` u`)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">按照</td><td id=\"m_hanzi_1\">達爾文進化論</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">人類</td><td id=\"m_hanzi_4\">從水生植物</td><td id=\"m_hanzi_5\">到水生動物</td><td id=\"m_hanzi_6\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">ànzhào</td><td id=\"m_pinyin_1\">dá'ěrwén jìnhuàlùn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">rénlèi</td><td id=\"m_pinyin_4\">cóng shuǐshēng zhíwù</td><td id=\"m_pinyin_5\">dào shuǐshēng dòngwù</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">dựa theo</td><td id=\"m_nghia_1\">Darwin tiến hóa luận</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">nhân loại</td><td id=\"m_nghia_4\">từ thủy sinh thực vật</td><td id=\"m_nghia_5\">đến thủy sinh động vật</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>dựa theo Darwin tiến hóa luận, nhân loại từ thủy sinh thực vật đến thủy sinh động vật;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chiểu theo thuyết tiến hoá của Darwin, thì nhân loại [xuất phát] từ thực vật dưới nước, rồi [thành] động vật dưới nước,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"按照","audio":"[(an4)(zhao4)]","pinyin":"ànzhào","yueyin":"(an` trao`)","nghia":"dựa theo"},{"hanzi":"達爾文進化論","audio":"[(da2)(er3)(wen2)(jin4)(hua4)(lun4)]","pinyin":"dá'ěrwén jìnhuàlùn","yueyin":"(tá)(ở)(guấn)(chin` hoa` luân`)","nghia":"Darwin tiến hóa luận"},{"hanzi":"人類","audio":"[(ren2)(lei4)]","pinyin":"rénlèi","yueyin":"(rấn lây`)","nghia":"nhân loại"},{"hanzi":"從水生植物","audio":"[(cong2)(shui3)(sheng1)(zhi2)(wu4)]","pinyin":"cóng shuǐshēng zhíwù","yueyin":"(s'úng)(shuẩy shâng-)(trí* u`)","nghia":"từ thủy sinh thực vật"},{"hanzi":"到水生動物","audio":"[(dao4)(shui3)(sheng1)(dong4)(wu4)]","pinyin":"dào shuǐshēng dòngwù","yueyin":"(tao`)(shuẩy shâng-)(tung` u`)","nghia":"đến thủy sinh động vật"}]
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