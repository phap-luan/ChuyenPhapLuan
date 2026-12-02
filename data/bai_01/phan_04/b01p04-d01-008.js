/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d01-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ran2)(hou4)]</td><td id=\"m_audio_1\">[(pa2)(shang4)(lu4)(di4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(you4)(pa2)(dao4)(shu4)(shang4)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(zai4)(xia4)(dao4)(di4)(shang4)]</td><td id=\"m_audio_6\">[(cheng2)(wei2)(yuan2)(ren2)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(rán hâu`)</td><td id=\"m_yueyin_1\">(p'á)(shang`)(lu` ti`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(yâu`)(p'á)(tao`)(shu`)(shang`)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(zai`)(xi:a`)(tao`)(ti`)(shang`)</td><td id=\"m_yueyin_6\">(tr'ấng guấy)(doán rấn)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">然後</td><td id=\"m_hanzi_1\">爬上陸地</td><td id=\"m_hanzi_2\">;</td><td id=\"m_hanzi_3\">又爬到樹上</td><td id=\"m_hanzi_4\">;</td><td id=\"m_hanzi_5\">再下到地上</td><td id=\"m_hanzi_6\">成為猿人</td><td id=\"m_hanzi_7\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">ránhòu</td><td id=\"m_pinyin_1\">pá shàng lùdì</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">yòu pá dào shù shàng</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">zài xià dào dì shàng</td><td id=\"m_pinyin_6\">chéngwéi yuánrén</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">sau đó</td><td id=\"m_nghia_1\">trèo lên lục địa</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">lại trèo được lên cây</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">lại xuống được trên đất</td><td id=\"m_nghia_6\">trở thành vượn người</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>sau đó trèo lên lục địa; lại trèo được lên cây; lại xuống được trên đất trở thành vượn người;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">sau đó bò lên lục địa, rồi leo lên cây, rồi lại quay xuống mặt đất thành người vượn,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"然後","audio":"[(ran2)(hou4)]","pinyin":"ránhòu","yueyin":"(rán hâu`)","nghia":"sau đó"},{"hanzi":"爬上陸地","audio":"[(pa2)(shang4)(lu4)(di4)]","pinyin":"pá shàng lùdì","yueyin":"(p'á)(shang`)(lu` ti`)","nghia":"trèo lên lục địa (陸地: lục địa, đất liền)"},{"hanzi":"又爬到樹上","audio":"[(you4)(pa2)(dao4)(shu4)(shang4)]","pinyin":"yòu pá dào shù shàng","yueyin":"(yâu`)(p'á)(tao`)(shu`)(shang`)","nghia":"lại trèo được lên cây"},{"hanzi":"再下到地上","audio":"[(zai4)(xia4)(dao4)(di4)(shang4)]","pinyin":"zài xià dào dì shàng","yueyin":"(zai`)(xi:a`)(tao`)(ti`)(shang`)","nghia":"lại xuống được trên đất"},{"hanzi":"成為猿人","audio":"[(cheng2)(wei2)(yuan2)(ren2)]","pinyin":"chéngwéi yuánrén","yueyin":"(tr'ấng guấy)(doán rấn)","nghia":"trở thành vượn người"}]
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