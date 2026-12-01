/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d05-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d05-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(fo2)(jia1)]</td><td id=\"m_audio_1\">[(zhong4)(dian3)]</td><td id=\"m_audio_2\">[(luo4)(zai4)]</td><td id=\"m_audio_3\">[(zhen1)(shan4)(ren3)(de)(shan4)(shang4)]</td><td id=\"m_audio_4\">[(qu4)(xiu1)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(fúa chi:a-)</td><td id=\"m_yueyin_1\">(trung` ti:ẻn)</td><td id=\"m_yueyin_2\">(lua`)(zai`)</td><td id=\"m_yueyin_3\">(trân-)(shan`)(rẩn)(tơ)(shan`)(shang`)</td><td id=\"m_yueyin_4\">(ch'uy`)(xi:âu-)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">佛家</td><td id=\"m_hanzi_1\">重點</td><td id=\"m_hanzi_2\">落<font color=\"#a855f7\">在</font></td><td id=\"m_hanzi_3\">真、善、忍的善<font color=\"#a855f7\">上</font></td><td id=\"m_hanzi_4\">去修</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">fójiā</td><td id=\"m_pinyin_1\">zhòngdiǎn</td><td id=\"m_pinyin_2\">luò zài</td><td id=\"m_pinyin_3\">zhēn shàn rěn de shàn shàng</td><td id=\"m_pinyin_4\">qù xiū</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">Phật gia</td><td id=\"m_nghia_1\">trọng điểm</td><td id=\"m_nghia_2\">rơi<font color=\"#a855f7\"> ở</font></td><td id=\"m_nghia_3\"><font color=\"#a855f7\">trên </font>Chân, Thiện, Nhẫn về Thiện</td><td id=\"m_nghia_4\">để tu</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">Phật gia trọng điểm rơi </font><font color=\"#a855f7\">ở trên</font><font color=\"#000000\"> Chân, Thiện, Nhẫn về Thiện để tu.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Trọng điểm của Phật gia rơi vào tu Thiện của Chân-Thiện-Nhẫn.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"佛家","audio":"[(fo2)(jia1)]","pinyin":"fójiā","yueyin":"(fúa chi:a-)","nghia":"Phật gia"},{"hanzi":"重點","audio":"[(zhong4)(dian3)]","pinyin":"zhòngdiǎn","yueyin":"(trung` ti:ẻn)","nghia":"trọng điểm"},{"hanzi":"落在","audio":"[(luo4)(zai4)]","pinyin":"luò zài","yueyin":"(lua`)(zai`)","nghia":"rơi ở"},{"hanzi":"真、善、忍的善上","audio":"[(zhen1)(shan4)(ren3)(de)(shan4)(shang4)]","pinyin":"zhēn shàn rěn de shàn shàng","yueyin":"(trân-)(shan`)(rẩn)(tơ)(shan`)(shang`)","nghia":"trên Chân, Thiện, Nhẫn về Thiện"},{"hanzi":"去修","audio":"[(qu4)(xiu1)]","pinyin":"qù xiū","yueyin":"(ch'uy`)(xi:âu-)","nghia":"để tu"}]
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