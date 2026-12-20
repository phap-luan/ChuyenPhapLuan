/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-020",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-020)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi4)(gong1)]</td><td id=\"m_audio_1\">[(zhi3)(shi4)]</td><td id=\"m_audio_2\">[(wei4)(le)(fu2)(he2)]</td><td id=\"m_audio_3\">[(xian4)(dai4)(ren2)]</td><td id=\"m_audio_4\">[(de)(si1)(xiang3)(yi4)(shi2)]</td><td id=\"m_audio_5\">[(qi3)(de)]</td><td id=\"m_audio_6\">[(xin1)(ming2)(ci2)]</td><td id=\"m_audio_7\">[(er2)(yi3)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'i` cung-)</td><td id=\"m_yueyin_1\">(trỉ* shi*`)</td><td id=\"m_yueyin_2\">(guây` lơ)(fú hứa)</td><td id=\"m_yueyin_3\">(xi:en` tai`)(rấn)</td><td id=\"m_yueyin_4\">(tơ)(sư- xi:ảng)(y` shí*)</td><td id=\"m_yueyin_5\">(ch'ỉ)(tơ)</td><td id=\"m_yueyin_6\">(xin-)(míng s'ứ)</td><td id=\"m_yueyin_7\">(ớ ỷ)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">氣功</td><td id=\"m_hanzi_1\">只是</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">為了</font>符合</td><td id=\"m_hanzi_3\">現代人</td><td id=\"m_hanzi_4\">的思想意識</td><td id=\"m_hanzi_5\">起<font color=\"#a855f7\">的</font></td><td id=\"m_hanzi_6\">新名詞</td><td id=\"m_hanzi_7\">而已</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qìgōng</td><td id=\"m_pinyin_1\">zhǐshì</td><td id=\"m_pinyin_2\">wèile fúhé</td><td id=\"m_pinyin_3\">xiàndài rén</td><td id=\"m_pinyin_4\">de sīxiǎng yìshí</td><td id=\"m_pinyin_5\">qǐ de</td><td id=\"m_pinyin_6\">xīn míngcí</td><td id=\"m_pinyin_7\">éryǐ</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">khí công</td><td id=\"m_nghia_1\">chỉ là</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">vì để</font> phù hợp</td><td id=\"m_nghia_3\">hiện đại nhân</td><td id=\"m_nghia_4\">về tư tưởng ý thức</td><td id=\"m_nghia_5\">(mà) khởi<font color=\"#3b82f6\"> </font><font color=\"#a855f7\">ra</font></td><td id=\"m_nghia_6\">tân danh từ</td><td id=\"m_nghia_7\">mà thôi</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">khí công chỉ là vì để phù hợp hiện đại nhân về tư tưởng ý thức </font><font color=\"#64748b\"><i>(mà)</i></font><font color=\"#000000\"> khởi ra tân danh từ mà thôi.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">‘Khí công’ chỉ là danh từ mới đặt ra cho phù hợp với ý thức tư tưởng của con người hiện đại mà thôi.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"只是","audio":"[(zhi3)(shi4)]","pinyin":"zhǐshì","yueyin":"(trỉ* shi*`)","nghia":"chỉ là"},{"hanzi":"為了符合","audio":"[(wei4)(le)(fu2)(he2)]","pinyin":"wèile fúhé","yueyin":"(guây` lơ)(fú hứa)","nghia":"vì để phù hợp"},{"hanzi":"現代人","audio":"[(xian4)(dai4)(ren2)]","pinyin":"xiàndài rén","yueyin":"(xi:en` tai`)(rấn)","nghia":"hiện đại nhân"},{"hanzi":"的思想意識","audio":"[(de)(si1)(xiang3)(yi4)(shi2)]","pinyin":"de sīxiǎng yìshí","yueyin":"(tơ)(sư- xi:ảng)(y` shí*)","nghia":"về tư tưởng ý thức"},{"hanzi":"起的","audio":"[(qi3)(de)]","pinyin":"qǐ de","yueyin":"(ch'ỉ)(tơ)","nghia":"(mà) khởi ra"},{"hanzi":"新名詞","audio":"[(xin1)(ming2)(ci2)]","pinyin":"xīn míngcí","yueyin":"(xin-)(míng s'ứ)","nghia":"tân danh từ"},{"hanzi":"而已","audio":"[(er2)(yi3)]","pinyin":"éryǐ","yueyin":"(ớ ỷ)","nghia":"mà thôi"}]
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