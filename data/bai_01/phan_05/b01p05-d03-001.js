/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d03-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d03-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yi4)(tan2)(dao4)(qi4)(gong1)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(you3)(ren2)(jiang3)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(mei2)(you3)(bing4)]</td><td id=\"m_audio_5\">[(shei2)(lian4)(qi4)(gong1)]</td><td id=\"m_audio_6\">[(a)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(y`)(thán tao`)(ch'i` cung-)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(yẩu)(rấn)(chi:ảng)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(mấy yẩu)(ping`)</td><td id=\"m_yueyin_5\">(shấy)(li:en`)(ch'i` cung-)</td><td id=\"m_yueyin_6\">(a)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">一談到氣功</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">有人講</td><td id=\"m_hanzi_3\">:</td><td id=\"m_hanzi_4\">沒有病</td><td id=\"m_hanzi_5\">誰練氣功</td><td id=\"m_hanzi_6\">啊</td><td id=\"m_hanzi_7\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yì tándào qìgōng</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">yǒu rén jiǎng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">méiyǒu bìng</td><td id=\"m_pinyin_5\">shéi liàn qìgōng</td><td id=\"m_pinyin_6\">a</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vừa nói đến khí công</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">có người giảng</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">không có bệnh</td><td id=\"m_nghia_5\">ai luyện khí công</td><td id=\"m_nghia_6\">chứ</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vừa nói đến khí công, có người giảng: không có bệnh ai luyện khí công chứ?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Hễ đề cập đến khí công, liền có người nói: ‘Không bệnh hỏi ai luyện khí công?’</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"一談到氣功","audio":"[(yi4)(tan2)(dao4)(qi4)(gong1)]","pinyin":"yì tándào qìgōng","yueyin":"(y`)(thán tao`)(ch'i` cung-)","nghia":"vừa nói đến khí công"},{"hanzi":"有人講","audio":"[(you3)(ren2)(jiang3)]","pinyin":"yǒu rén jiǎng","yueyin":"(yẩu)(rấn)(chi:ảng)","nghia":"có người giảng"},{"hanzi":"沒有病","audio":"[(mei2)(you3)(bing4)]","pinyin":"méiyǒu bìng","yueyin":"(mấy yẩu)(ping`)","nghia":"không có bệnh"},{"hanzi":"誰練氣功","audio":"[(shei2)(lian4)(qi4)(gong1)]","pinyin":"shéi liàn qìgōng","yueyin":"(shấy)(li:en`)(ch'i` cung-)","nghia":"ai luyện khí công"},{"hanzi":"啊","audio":"[(a)]","pinyin":"a","yueyin":"(a)","nghia":"chứ"}]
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