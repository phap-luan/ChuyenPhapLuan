/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d01-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dan4)(shi4)]</td><td id=\"m_audio_1\">[(bu4)(guan3)(zen3)(yang4)]</td><td id=\"m_audio_2\">[(qu4)(ren4shi)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(dou1)(mei2)(you3)(chao1)(chu1)]</td><td id=\"m_audio_5\">[(ren2)(lei4)(de)(wen2)(ming2)(li4)(shi3)]</td><td id=\"m_audio_6\">[(tai4)(duo1)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tan` shi*`)</td><td id=\"m_yueyin_1\">(pu` coản)(zẩn yang`)</td><td id=\"m_yueyin_2\">(ch'uy`)(rân` shi*)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(tâu-)(mấy yẩu)(tr'ao- tr'u-)</td><td id=\"m_yueyin_5\">(rấn lây`)(tơ)(guấn míng)(li` shỉ*)</td><td id=\"m_yueyin_6\">(thai`)(tua-)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">但是</td><td id=\"m_hanzi_1\">不管怎樣</td><td id=\"m_hanzi_2\">去認識</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">都沒有超出</td><td id=\"m_hanzi_5\">人類的文明歷史</td><td id=\"m_hanzi_6\">太多</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dànshì</td><td id=\"m_pinyin_1\">bùguǎn zěnyàng</td><td id=\"m_pinyin_2\">qù rènshi</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">dōu méiyǒu chāochū</td><td id=\"m_pinyin_5\">rénlèi de wénmíng lìshǐ</td><td id=\"m_pinyin_6\">tài duō</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhưng</td><td id=\"m_nghia_1\">bất quản thế nào</td><td id=\"m_nghia_2\">đi nhận thức</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đều không có vượt khỏi</td><td id=\"m_nghia_5\">nhân loại về văn minh lịch sử</td><td id=\"m_nghia_6\">quá nhiều</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nhưng bất quản thế nào đi nhận thức, đều không có vượt khỏi nhân loại về văn minh lịch sử quá nhiều.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nhưng nhận thức của họ dù thế nào đi nữa, nó cũng không vượt quá xa khỏi lịch sử nền văn minh của nhân loại.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"但是","audio":"[(dan4)(shi4)]","pinyin":"dànshì","yueyin":"(tan` shi*`)","nghia":"nhưng"},{"hanzi":"不管怎樣","audio":"[(bu4)(guan3)(zen3)(yang4)]","pinyin":"bùguǎn zěnyàng","yueyin":"(pu` coản)(zẩn yang`)","nghia":"bất quản thế nào"},{"hanzi":"去認識","audio":"[(qu4)(ren4shi)]","pinyin":"qù rènshi","yueyin":"(ch'uy`)(rân` shi*)","nghia":"đi nhận thức"},{"hanzi":"都沒有超出","audio":"[(dou1)(mei2)(you3)(chao1)(chu1)]","pinyin":"dōu méiyǒu chāochū","yueyin":"(tâu-)(mấy yẩu)(tr'ao- tr'u-)","nghia":"đều không có vượt khỏi"},{"hanzi":"人類的文明歷史","audio":"[(ren2)(lei4)(de)(wen2)(ming2)(li4)(shi3)]","pinyin":"rénlèi de wénmíng lìshǐ","yueyin":"(rấn lây`)(tơ)(guấn míng)(li` shỉ*)","nghia":"nhân loại về văn minh lịch sử"},{"hanzi":"太多","audio":"[(tai4)(duo1)]","pinyin":"tài duō","yueyin":"(thai`)(tua-)","nghia":"quá nhiều"}]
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