/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(shi4)(jia1)(mou2)(ni2)]</td><td id=\"m_audio_1\">[(dang1)(shi2)(jiang3)(guo4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ta1)(zai4)]</td><td id=\"m_audio_4\">[(duo1)(shao)(yi4)(jie2)(zhi1)(qian2)]</td><td id=\"m_audio_5\">[(jiu4)(xiu1)(cheng2)(de2)(dao4)(le)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(shi*` chi:a-)(mấu ní)</td><td id=\"m_yueyin_1\">(tang- shí*)(chi:ảng cua`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(tha-)(zai`)</td><td id=\"m_yueyin_4\">(tua- shao)(y`)(chi:ế)(tri*- ch'i:én)</td><td id=\"m_yueyin_5\">(chi:âu`)(xi:âu- tr'ấng)(tứa tao`)(lơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">釋迦牟尼</td><td id=\"m_hanzi_1\">當時講過</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">他在</td><td id=\"m_hanzi_4\"><font color=\"#a855f7\">多少</font>億劫<font color=\"#ec4899\">之前</font></td><td id=\"m_hanzi_5\">就修成得道了</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">shìjiā móuní</td><td id=\"m_pinyin_1\">dāngshí jiǎngguò</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">tā zài</td><td id=\"m_pinyin_4\">duōshao yì jié zhīqián</td><td id=\"m_pinyin_5\">jiù xiūchéng dédào le</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">thích ca mâu ni</td><td id=\"m_nghia_1\">đương thời giảng qua</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">ông tại</td><td id=\"m_nghia_4\"><font color=\"#a855f7\">bao nhiêu</font> ức kiếp<font color=\"#ec4899\"> trước</font></td><td id=\"m_nghia_5\">là tu thành đắc đạo rồi</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>thích ca mâu ni đương thời giảng qua, ông tại bao nhiêu ức kiếp trước là tu thành đắc đạo rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Thích Ca Mâu Ni đương thời có giảng rằng, Ông đã tu thành đắc Đạo từ hàng ức kiếp về trước.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"釋迦牟尼","audio":"[(shi4)(jia1)(mou2)(ni2)]","pinyin":"shìjiā móuní","yueyin":"(shi*` chi:a-)(mấu ní)","nghia":"thích ca mâu ni"},{"hanzi":"當時講過","audio":"[(dang1)(shi2)(jiang3)(guo4)]","pinyin":"dāngshí jiǎngguò","yueyin":"(tang- shí*)(chi:ảng cua`)","nghia":"đương thời giảng qua"},{"hanzi":"他在","audio":"[(ta1)(zai4)]","pinyin":"tā zài","yueyin":"(tha-)(zai`)","nghia":"ông tại"},{"hanzi":"多少億劫之前","audio":"[(duo1)(shao)(yi4)(jie2)(zhi1)(qian2)]","pinyin":"duōshao yì jié zhīqián","yueyin":"(tua- shao)(y`)(chi:ế)(tri*- ch'i:én)","nghia":"bao nhiêu ức kiếp trước"},{"hanzi":"就修成得道了","audio":"[(jiu4)(xiu1)(cheng2)(de2)(dao4)(le)]","pinyin":"jiù xiūchéng dédào le","yueyin":"(chi:âu`)(xi:âu- tr'ấng)(tứa tao`)(lơ)","nghia":"là tu thành đắc đạo rồi"}]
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