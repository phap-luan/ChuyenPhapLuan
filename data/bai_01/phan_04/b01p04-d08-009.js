/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-009",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-009)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ta1)(hai2)(you3)(shi1)(fu4)]</td><td id=\"m_audio_1\">[(deng2)(deng3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(dou1)(shi4)]</td><td id=\"m_audio_4\">[(duo1)(shao)(yi4)(jie2)(zhi1)(qian2)]</td><td id=\"m_audio_5\">[(xiu1)(lian4)(de2)(dao4)(de)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tha-)(hái)(yẩu)(shi*- fu`)</td><td id=\"m_yueyin_1\">(tấng tẩng)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(tâu-)(shi*`)</td><td id=\"m_yueyin_4\">(tua- shao)(y`)(chi:ế)(tri*- ch'i:én)</td><td id=\"m_yueyin_5\">(xi:âu- li:en`)(tứa tao`)(tơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">他還有師父</td><td id=\"m_hanzi_1\">等等</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">都是</td><td id=\"m_hanzi_4\">多少億劫<font color=\"#ec4899\">之前</font></td><td id=\"m_hanzi_5\">修煉得道的</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">tā hái yǒu shīfù</td><td id=\"m_pinyin_1\">děngděng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">dōu shì</td><td id=\"m_pinyin_4\">duōshao yì jié zhīqián</td><td id=\"m_pinyin_5\">xiūliàn dédào de</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ông còn có sư phụ</td><td id=\"m_nghia_1\">v.v.</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">đều là</td><td id=\"m_nghia_4\">bao nhiêu ức kiếp <font color=\"#ec4899\">trước</font></td><td id=\"m_nghia_5\">tu luyện đắc đạo (de)</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ông còn có sư phụ v.v., đều là bao nhiêu ức kiếp trước tu luyện đắc đạo (de).</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Ông cũng lại có sư phụ, v.v. tất cả đã từng tu luyện đắc Đạo từ hằng bao nhiêu ức kiếp.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"他還有師父","audio":"[(ta1)(hai2)(you3)(shi1)(fu4)]","pinyin":"tā hái yǒu shīfù","yueyin":"(tha-)(hái)(yẩu)(shi*- fu`)","nghia":"ông còn có sư phụ"},{"hanzi":"等等","audio":"[(deng2)(deng3)]","pinyin":"děngděng","yueyin":"(tấng tẩng)","nghia":"v.v."},{"hanzi":"都是","audio":"[(dou1)(shi4)]","pinyin":"dōu shì","yueyin":"(tâu-)(shi*`)","nghia":"đều là"},{"hanzi":"多少億劫之前","audio":"[(duo1)(shao)(yi4)(jie2)(zhi1)(qian2)]","pinyin":"duōshao yì jié zhīqián","yueyin":"(tua- shao)(y`)(chi:ế)(tri*- ch'i:én)","nghia":"bao nhiêu ức kiếp trước"},{"hanzi":"修煉得道的","audio":"[(xiu1)(lian4)(de2)(dao4)(de)]","pinyin":"xiūliàn dédào de","yueyin":"(xi:âu- li:en`)(tứa tao`)(tơ)","nghia":"tu luyện đắc đạo (de)"}]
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