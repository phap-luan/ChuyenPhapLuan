/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d05-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d05-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dan4)(shi4)]</td><td id=\"m_audio_1\">[(ren3)(ye2)(you3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(shan4)(ye2)(you3)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(zhong4)(dian3)]</td><td id=\"m_audio_6\">[(luo4)(zai4)(zhen1)(shang4)]</td><td id=\"m_audio_7\">[(qu4)(xiu1)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tan` shi*`)</td><td id=\"m_yueyin_1\">(rẩn)(yế)(yẩu)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(shan`)(yế)(yẩu)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(trung` ti:ẻn)</td><td id=\"m_yueyin_6\">(lua`)(zai`)(trân-)(shang`)</td><td id=\"m_yueyin_7\">(ch'uy`)(xi:âu-)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">但是</td><td id=\"m_hanzi_1\">忍也有</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">善也有</td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">重點</td><td id=\"m_hanzi_6\">落<font color=\"#a855f7\">在</font>真<font color=\"#a855f7\">上</font></td><td id=\"m_hanzi_7\">去修</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dànshì</td><td id=\"m_pinyin_1\">rěn yě yǒu</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">shàn yě yǒu</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">zhòngdiǎn</td><td id=\"m_pinyin_6\">luò zài zhēn shàng</td><td id=\"m_pinyin_7\">qù xiū</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhưng</td><td id=\"m_nghia_1\">Nhẫn cũng có</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">Thiện cũng có</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">trọng điểm</td><td id=\"m_nghia_6\">rơi <font color=\"#a855f7\">ở trên</font> Chân</td><td id=\"m_nghia_7\">để tu</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">nhưng Nhẫn cũng có, Thiện cũng có, trọng điểm rơi </font><font color=\"#a855f7\">ở trên</font><font color=\"#000000\"> Chân để tu.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nhưng cũng có Nhẫn, cũng có Thiện; [còn] trọng điểm rơi vào tu Chân.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"但是","audio":"[(dan4)(shi4)]","pinyin":"dànshì","yueyin":"(tan` shi*`)","nghia":"nhưng"},{"hanzi":"忍也有","audio":"[(ren3)(ye2)(you3)]","pinyin":"rěn yě yǒu","yueyin":"(rẩn)(yế)(yẩu)","nghia":"Nhẫn cũng có"},{"hanzi":"善也有","audio":"[(shan4)(ye2)(you3)]","pinyin":"shàn yě yǒu","yueyin":"(shan`)(yế)(yẩu)","nghia":"Thiện cũng có"},{"hanzi":"重點","audio":"[(zhong4)(dian3)]","pinyin":"zhòngdiǎn","yueyin":"(trung` ti:ẻn)","nghia":"trọng điểm"},{"hanzi":"落在真上","audio":"[(luo4)(zai4)(zhen1)(shang4)]","pinyin":"luò zài zhēn shàng","yueyin":"(lua`)(zai`)(trân-)(shang`)","nghia":"rơi ở trên Chân"},{"hanzi":"去修","audio":"[(qu4)(xiu1)]","pinyin":"qù xiū","yueyin":"(ch'uy`)(xi:âu-)","nghia":"để tu"}]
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