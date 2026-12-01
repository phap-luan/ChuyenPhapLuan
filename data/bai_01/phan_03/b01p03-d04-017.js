/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-017",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-017)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(dan1)(wei4)(li3)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(zai4)(she4)(hui4)(shang4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(you3)(de)(ren2)]</td><td id=\"m_audio_5\">[(ke3)(neng2)(shuo1)(ni3)(huai4)]</td><td id=\"m_audio_6\"></td><td id=\"m_audio_7\">[(ni3)(ke3)(bu4)(yi2)(ding4)]</td><td id=\"m_audio_8\">[(zhen1)(huai4)]</td><td id=\"m_audio_9\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(tan- guây`)(lỉ)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(zai`)(shưa` huây`)(shang`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(yẩu)(tơ)(rấn)</td><td id=\"m_yueyin_5\">(khửa)(nấng)(shua-)(nỉ)(hoai`)</td><td id=\"m_yueyin_6\"></td><td id=\"m_yueyin_7\">(nỉ)(khửa)(pu`)(ý ting`)</td><td id=\"m_yueyin_8\">(trân-)(hoai`)</td><td id=\"m_yueyin_9\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#a855f7\">在</font>單位<font color=\"#a855f7\">裏</font></td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\"><font color=\"#a855f7\">在</font>社會<font color=\"#a855f7\">上</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">有的人</td><td id=\"m_hanzi_5\">可能說你壞</td><td id=\"m_hanzi_6\">,</td><td id=\"m_hanzi_7\">你可不一定</td><td id=\"m_hanzi_8\">真壞</td><td id=\"m_hanzi_9\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài dānwèi lǐ</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">zài shèhuì shàng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yǒu de rén</td><td id=\"m_pinyin_5\">kěnéng shuō nǐ huài</td><td id=\"m_pinyin_6\"></td><td id=\"m_pinyin_7\">nǐ kě bù yídìng</td><td id=\"m_pinyin_8\">zhēn huài</td><td id=\"m_pinyin_9\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#a855f7\">ở trong</font> đơn vị</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\"><font color=\"#a855f7\">ở trên</font> xã hội</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">có người</td><td id=\"m_nghia_5\">có thể nói bạn xấu</td><td id=\"m_nghia_6\"></td><td id=\"m_nghia_7\">bạn có thể không nhất định</td><td id=\"m_nghia_8\">thật xấu</td><td id=\"m_nghia_9\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ở trong đơn vị, ở trên xã hội, có người có thể nói bạn xấu, bạn có thể không nhất định thật xấu;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Trong đơn vị [công tác], hoặc ngoài xã hội, có người có thể nói chư vị xấu, [nhưng] chư vị không nhất định đúng là xấu;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在單位裏","audio":"[(zai4)(dan1)(wei4)(li3)]","pinyin":"zài dānwèi lǐ","yueyin":"(zai`)(tan- guây`)(lỉ)","nghia":"ở trong đơn vị"},{"hanzi":"在社會上","audio":"[(zai4)(she4)(hui4)(shang4)]","pinyin":"zài shèhuì shàng","yueyin":"(zai`)(shưa` huây`)(shang`)","nghia":"ở trên xã hội"},{"hanzi":"有的人","audio":"[(you3)(de)(ren2)]","pinyin":"yǒu de rén","yueyin":"(yẩu)(tơ)(rấn)","nghia":"có người"},{"hanzi":"可能說你壞","audio":"[(ke3)(neng2)(shuo1)(ni3)(huai4)]","pinyin":"kěnéng shuō nǐ huài","yueyin":"(khửa)(nấng)(shua-)(nỉ)(hoai`)","nghia":"có thể nói bạn xấu"},{"hanzi":"你可不一定","audio":"[(ni3)(ke3)(bu4)(yi2)(ding4)]","pinyin":"nǐ kě bù yídìng","yueyin":"(nỉ)(khửa)(pu`)(ý ting`)","nghia":"bạn có thể không nhất định"},{"hanzi":"真壞","audio":"[(zhen1)(huai4)]","pinyin":"zhēn huài","yueyin":"(trân-)(hoai`)","nghia":"thật xấu"}]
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