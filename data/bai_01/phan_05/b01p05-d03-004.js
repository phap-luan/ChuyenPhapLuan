/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d03-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d03-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dou1)(jiang3)]</td><td id=\"m_audio_1\">[(qu1)(bing4)(jian4)(shen1)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(shei2)(ye3)(mei2)(you3)]</td><td id=\"m_audio_4\">[(wang3)(gao1)(ceng2)(ci4)(shang4)(jiang3)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tâu-)(chi:ảng)</td><td id=\"m_yueyin_1\">(ch'uy- ping`)(chi:en` shân-)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(shấy)(yể)(mấy yẩu)</td><td id=\"m_yueyin_4\">(goảng)(cao-)(s'ấng s'ư`)(shang`)(chi:ảng)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">都講</td><td id=\"m_hanzi_1\">祛病健身</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">誰也沒有</td><td id=\"m_hanzi_4\"><font color=\"#a855f7\">往</font>高層次<font color=\"#a855f7\">上</font><font color=\"#ec4899\">講</font></td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dōu jiǎng</td><td id=\"m_pinyin_1\">qūbìng jiànshēn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">shéi yě méiyǒu</td><td id=\"m_pinyin_4\">wǎng gāo céngcì shàng jiǎng</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đều giảng</td><td id=\"m_nghia_1\">trừ bệnh kiện thân</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">ai cũng không có</td><td id=\"m_nghia_4\"><font color=\"#a855f7\">hướng lên</font> cao tầng thứ <font color=\"#ec4899\">(để) giảng</font></td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đều giảng trừ bệnh kiện thân, ai cũng không có </font><font color=\"#a855f7\">hướng lên</font><font color=\"#000000\"> cao tầng thứ </font><font color=\"#64748b\"><i>(để)</i></font><font color=\"#ec4899\"> giảng</font><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">toàn giảng về chữa bệnh khoẻ người, không có ai giảng đến cao tầng cả.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"都講","audio":"[(dou1)(jiang3)]","pinyin":"dōu jiǎng","yueyin":"(tâu-)(chi:ảng)","nghia":"đều giảng"},{"hanzi":"祛病健身","audio":"[(qu1)(bing4)(jian4)(shen1)]","pinyin":"qūbìng jiànshēn","yueyin":"(ch'uy- ping`)(chi:en` shân-)","nghia":"trừ bệnh kiện thân"},{"hanzi":"誰也沒有","audio":"[(shei2)(ye3)(mei2)(you3)]","pinyin":"shéi yě méiyǒu","yueyin":"(shấy)(yể)(mấy yẩu)","nghia":"ai cũng không có"},{"hanzi":"往高層次上講","audio":"[(wang3)(gao1)(ceng2)(ci4)(shang4)(jiang3)]","pinyin":"wǎng gāo céngcì shàng jiǎng","yueyin":"(goảng)(cao-)(s'ấng s'ư`)(shang`)(chi:ảng)","nghia":"hướng lên cao tầng thứ (để) giảng"}]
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