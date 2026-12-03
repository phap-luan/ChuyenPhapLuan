/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d02-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d02-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(xian4)(dai4)(ren2)]</td><td id=\"m_audio_1\">[(jian3)(zhi2)(dou1)(shi4)(zai4)]</td><td id=\"m_audio_2\">[(mo2)(fang3)]</td><td id=\"m_audio_3\">[(gu3)(ren2)(de)(yi4)(shu4)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(you2)(hen3)(gao1)(de)]</td><td id=\"m_audio_6\">[(xin1)(shang3)(jia4)(zhi2)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(xi:en` tai`)(rấn)</td><td id=\"m_yueyin_1\">(chi:ẻn trí*)(tâu-)(shi*`)(zai`)</td><td id=\"m_yueyin_2\">(múa fảng)</td><td id=\"m_yueyin_3\">(củ rấn)(tơ)(y` shu`)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(yấu)(hẩn)(cao-)(tơ)</td><td id=\"m_yueyin_6\">(xin- shảng)(chi:a` trí*)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">現代人</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">簡直</font>都是在</td><td id=\"m_hanzi_2\">模仿</td><td id=\"m_hanzi_3\">古人的<font color=\"#a855f7\">藝術</font></td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">有很高的</td><td id=\"m_hanzi_6\"><font color=\"#f97316\">欣賞</font>價值</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">xiàndài rén</td><td id=\"m_pinyin_1\">jiǎnzhí dōu shì zài</td><td id=\"m_pinyin_2\">mófǎng</td><td id=\"m_pinyin_3\">gǔrén de yìshù</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">yǒu hěn gāo de</td><td id=\"m_pinyin_6\">xīnshǎng jiàzhí</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">người hiện đại</td><td id=\"m_nghia_1\"><font color=\"#ec4899\">quả thực</font> đều là đang</td><td id=\"m_nghia_2\">mô phỏng</td><td id=\"m_nghia_3\">cổ nhân về <font color=\"#a855f7\">nghệ thuật</font></td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">có rất cao về</td><td id=\"m_nghia_6\"><font color=\"#f97316\">tán thưởng</font> giá trị</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>người hiện đại quả thực đều là đang mô phỏng cổ nhân về nghệ thuật, có rất cao về tán thưởng giá trị.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">con người hiện đại [dường như] chỉ là mô phỏng lại nghệ thuật của người xưa, [vốn] có giá trị thưởng thức rất sâu sắc.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"現代人","audio":"[(xian4)(dai4)(ren2)]","pinyin":"xiàndài rén","yueyin":"(xi:en` tai`)(rấn)","nghia":"người hiện đại"},{"hanzi":"簡直都是在","audio":"[(jian3)(zhi2)(dou1)(shi4)(zai4)]","pinyin":"jiǎnzhí dōu shì zài","yueyin":"(chi:ẻn trí*)(tâu-)(shi*`)(zai`)","nghia":"quả thực đều là đang"},{"hanzi":"模仿","audio":"[(mo2)(fang3)]","pinyin":"mófǎng","yueyin":"(múa fảng)","nghia":"mô phỏng"},{"hanzi":"古人的藝術","audio":"[(gu3)(ren2)(de)(yi4)(shu4)]","pinyin":"gǔrén de yìshù","yueyin":"(củ rấn)(tơ)(y` shu`)","nghia":"cổ nhân về nghệ thuật"},{"hanzi":"有很高的","audio":"[(you2)(hen3)(gao1)(de)]","pinyin":"yǒu hěn gāo de","yueyin":"(yấu)(hẩn)(cao-)(tơ)","nghia":"có rất cao về"},{"hanzi":"欣賞價值","audio":"[(xin1)(shang3)(jia4)(zhi2)]","pinyin":"xīnshǎng jiàzhí","yueyin":"(xin- shảng)(chi:a` trí*)","nghia":"tán thưởng giá trị"}]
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