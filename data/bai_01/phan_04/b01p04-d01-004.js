/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d01-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you3)(de)(ren2)(jiang3)]</td><td id=\"m_audio_1\">[(you3)(wu3)(qian1)(nian2)(li4)(shi3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(he2)(wo3)(men)]</td><td id=\"m_audio_4\">[(zhong1)(hua2)(min2)(zu2)]</td><td id=\"m_audio_5\">[(wen2)(ming2)(li4)(shi3)]</td><td id=\"m_audio_6\">[(cha4)(bu4)(duo1)(shao3)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yẩu)(tơ)(rấn)(chi:ảng)</td><td id=\"m_yueyin_1\">(yẩu)(ủ ch'i:en-)(ni:én)(li` shỉ*)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(hứa)(gủa mân)</td><td id=\"m_yueyin_4\">(trung- hóa)(mín zú)</td><td id=\"m_yueyin_5\">(guấn míng)(li` shỉ*)</td><td id=\"m_yueyin_6\">(tr'a` pu`)(tua- shảo)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有的人講</td><td id=\"m_hanzi_1\">有五千年歷史</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">和我們</td><td id=\"m_hanzi_4\">中華民族</td><td id=\"m_hanzi_5\">文明歷史</td><td id=\"m_hanzi_6\">差不多少</td><td id=\"m_hanzi_7\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒu de rén jiǎng</td><td id=\"m_pinyin_1\">yǒu wǔqiān nián lìshǐ</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">hé wǒmen</td><td id=\"m_pinyin_4\">zhōnghuá mínzú</td><td id=\"m_pinyin_5\">wénmíng lìshǐ</td><td id=\"m_pinyin_6\">chàbù duōshǎo</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có người giảng</td><td id=\"m_nghia_1\">có 5000 năm lịch sử</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">với chúng ta</td><td id=\"m_nghia_4\">Trung Hoa dân tộc</td><td id=\"m_nghia_5\">văn minh lịch sử</td><td id=\"m_nghia_6\">chênh không bao nhiêu</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>có người giảng có 5000 năm lịch sử, với chúng ta Trung Hoa dân tộc văn minh lịch sử chênh không bao nhiêu;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">có vị giảng có lịch sử 5 nghìn năm, so với lịch sử nền văn minh của dân tộc Trung Hoa chúng ta thì không khác là mấy;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有的人講","audio":"[(you3)(de)(ren2)(jiang3)]","pinyin":"yǒu de rén jiǎng","yueyin":"(yẩu)(tơ)(rấn)(chi:ảng)","nghia":"có người giảng"},{"hanzi":"有五千年歷史","audio":"[(you3)(wu3)(qian1)(nian2)(li4)(shi3)]","pinyin":"yǒu wǔqiān nián lìshǐ","yueyin":"(yẩu)(ủ ch'i:en-)(ni:én)(li` shỉ*)","nghia":"có 5000 năm lịch sử"},{"hanzi":"和我們","audio":"[(he2)(wo3)(men)]","pinyin":"hé wǒmen","yueyin":"(hứa)(gủa mân)","nghia":"với chúng ta"},{"hanzi":"中華民族","audio":"[(zhong1)(hua2)(min2)(zu2)]","pinyin":"zhōnghuá mínzú","yueyin":"(trung- hóa)(mín zú)","nghia":"Trung Hoa dân tộc"},{"hanzi":"文明歷史","audio":"[(wen2)(ming2)(li4)(shi3)]","pinyin":"wénmíng lìshǐ","yueyin":"(guấn míng)(li` shỉ*)","nghia":"văn minh lịch sử"},{"hanzi":"差不多少","audio":"[(cha4)(bu4)(duo1)(shao3)]","pinyin":"chàbù duōshǎo","yueyin":"(tr'a` pu`)(tua- shảo)","nghia":"chênh không bao nhiêu"}]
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