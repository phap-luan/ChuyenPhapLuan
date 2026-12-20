/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-015",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-015)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jin2)(guan3)]</td><td id=\"m_audio_1\">[(qi4)(gong1)(shi1)]</td><td id=\"m_audio_2\">[(pu3)(ji2)(qi4)(gong1)(de)(yuan4)(wang4)]</td><td id=\"m_audio_3\">[(shi4)(hao3)(de)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(wei4)(guang3)(da4)(qun2)(zhong4)]</td><td id=\"m_audio_6\">[(qu1)(bing4)(jian4)(shen1)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chín)(coản)</td><td id=\"m_yueyin_1\">(ch'i` cung- shi*-)</td><td id=\"m_yueyin_2\">(p'ủ chí)(ch'i` cung-)(tơ)(doan` goang`)</td><td id=\"m_yueyin_3\">(shi*`)(hảo)(tơ)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(guây`)(coảng ta`)(ch'uýn trung`)</td><td id=\"m_yueyin_6\">(ch'uy- ping`)(chi:en` shân-)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">儘管</td><td id=\"m_hanzi_1\">氣功師</td><td id=\"m_hanzi_2\">普及氣功的願望</td><td id=\"m_hanzi_3\">是好<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">為廣大群眾</td><td id=\"m_hanzi_6\">祛病健身</td><td id=\"m_hanzi_7\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jǐnguǎn</td><td id=\"m_pinyin_1\">qìgōngshī</td><td id=\"m_pinyin_2\">pǔjí qìgōng de yuànwàng</td><td id=\"m_pinyin_3\">shì hǎo de</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">wèi guǎngdà qúnzhòng</td><td id=\"m_pinyin_6\">qūbìng jiànshēn</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">tẫn quản</td><td id=\"m_nghia_1\">khí công sư</td><td id=\"m_nghia_2\">phổ cập khí công về nguyện vọng</td><td id=\"m_nghia_3\">là tốt <font color=\"#3b82f6\">(de)</font></td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">vì quảng đại quần chúng</td><td id=\"m_nghia_6\">trừ bệnh kiện thân</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">tẫn quản khí công sư phổ cập khí công về nguyện vọng là tốt</font><font color=\"#3b82f6\"> (de)</font><font color=\"#000000\">, vì quảng đại quần chúng trừ bệnh kiện thân,</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mặc dù nguyện vọng phổ cập khí công của các khí công sư là tốt, vì để chữa bệnh khoẻ người cho quảng đại quần chúng,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"儘管","audio":"[(jin2)(guan3)]","pinyin":"jǐnguǎn","yueyin":"(chín)(coản)","nghia":"tẫn quản (mặc dù)"},{"hanzi":"氣功師","audio":"[(qi4)(gong1)(shi1)]","pinyin":"qìgōngshī","yueyin":"(ch'i` cung- shi*-)","nghia":"khí công sư"},{"hanzi":"普及氣功的願望","audio":"[(pu3)(ji2)(qi4)(gong1)(de)(yuan4)(wang4)]","pinyin":"pǔjí qìgōng de yuànwàng","yueyin":"(p'ủ chí)(ch'i` cung-)(tơ)(doan` goang`)","nghia":"phổ cập khí công về nguyện vọng"},{"hanzi":"是好的","audio":"[(shi4)(hao3)(de)]","pinyin":"shì hǎo de","yueyin":"(shi*`)(hảo)(tơ)","nghia":"là tốt (de)"},{"hanzi":"為廣大群眾","audio":"[(wei4)(guang3)(da4)(qun2)(zhong4)]","pinyin":"wèi guǎngdà qúnzhòng","yueyin":"(guây`)(coảng ta`)(ch'uýn trung`)","nghia":"vì quảng đại quần chúng"},{"hanzi":"祛病健身","audio":"[(qu1)(bing4)(jian4)(shen1)]","pinyin":"qūbìng jiànshēn","yueyin":"(ch'uy- ping`)(chi:en` shân-)","nghia":"trừ bệnh kiện thân"}]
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