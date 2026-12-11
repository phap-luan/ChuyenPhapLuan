/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d07-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d07-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhan4)(zai4)]</td><td id=\"m_audio_1\">[(wo3)(men)(gong1)(neng2)(de)(jiao3)(du4)(shang4)]</td><td id=\"m_audio_2\">[(qu4)(kan4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(jiu4)(shi4)]</td><td id=\"m_audio_5\">[(na4)(me)(an1)(pai2)(de)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tran`)(zai`)</td><td id=\"m_yueyin_1\">(gủa mân)(cung- nấng)(tơ)(chi:ảo tu`)(shang`)</td><td id=\"m_yueyin_2\">(ch'uy`)(khan`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(chi:âu`)(shi*`)</td><td id=\"m_yueyin_5\">(na` mơ)(an- p'ái)(tơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">站<font color=\"#ec4899\">在</font></td><td id=\"m_hanzi_1\">我們功能的角度<font color=\"#ec4899\">上</font></td><td id=\"m_hanzi_2\">去看</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">就是</td><td id=\"m_hanzi_5\">那麼<font color=\"#a855f7\">安排</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhàn zài</td><td id=\"m_pinyin_1\">wǒmen gōngnéng de jiǎodù shàng</td><td id=\"m_pinyin_2\">qù kàn</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">jiù shì</td><td id=\"m_pinyin_5\">nàme ānpái de</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đứng<font color=\"#ec4899\"> ở</font></td><td id=\"m_nghia_1\"><font color=\"#ec4899\">trên</font> chúng tôi công năng về góc độ</td><td id=\"m_nghia_2\">mà nhìn</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">chính là</td><td id=\"m_nghia_5\">như vậy <font color=\"#a855f7\">an bài</font> (de)</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">đứng ở trên chúng tôi công năng về góc độ mà nhìn, chính là như vậy an bài </font><font color=\"#3b82f6\" style=\"\"><i style=\"\">(de)</i></font><span style=\"color: rgb(0, 0, 0); font-weight: 700;\">.</span></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Đứng từ góc độ của công năng chúng tôi mà xét, thì chính là đã được an bài như vậy.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"站在","audio":"[(zhan4)(zai4)]","pinyin":"zhàn zài","yueyin":"(tran`)(zai`)","nghia":"đứng ở"},{"hanzi":"我們功能的角度上","audio":"[(wo3)(men)(gong1)(neng2)(de)(jiao3)(du4)(shang4)]","pinyin":"wǒmen gōngnéng de jiǎodù shàng","yueyin":"(gủa mân)(cung- nấng)(tơ)(chi:ảo tu`)(shang`)","nghia":"trên chúng tôi công năng về góc độ"},{"hanzi":"去看","audio":"[(qu4)(kan4)]","pinyin":"qù kàn","yueyin":"(ch'uy`)(khan`)","nghia":"mà nhìn"},{"hanzi":"就是","audio":"[(jiu4)(shi4)]","pinyin":"jiù shì","yueyin":"(chi:âu`)(shi*`)","nghia":"chính là"},{"hanzi":"那麼安排的","audio":"[(na4)(me)(an1)(pai2)(de)]","pinyin":"nàme ānpái de","yueyin":"(na` mơ)(an- p'ái)(tơ)","nghia":"như vậy an bài (de)"}]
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