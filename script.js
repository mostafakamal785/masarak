// تظليل القاعة أو المكتب المختار على الخريطة
function moveMark(item) {
  var m = document.getElementById("mark");
  m.style.left = item.x + "px";
  m.style.top = item.y + "px";
  m.style.width = (item.w - 8) + "px";
  m.style.height = (item.h - 8) + "px";
  m.style.display = "block";
}
function showItem(floor, i) {
  var item = floors[floor].items[i];
  moveMark(item);
  var html = "";
  if (item.kind == "office") {
    html = "<h2>مكتب رقم " + item.code + "</h2><p>" + item.type + "<br>الموقع: " + floors[floor].name + "</p><b>المدربات:</b><ul>";
    for (var k = 0; k < item.names.length; k++) {
      html += "<li>" + item.names[k] + "</li>";
    }
    html += "</ul>";
  } else {
    html = "<h2>قاعة رقم " + item.code + "</h2><p>النوع: " + item.type + "<br>الموقع: " + floors[floor].name + "</p>";
  }
  document.getElementById("info").innerHTML = html;
}
function showFromHash(floor) {
  var code = location.hash.replace("#", "");
  for (var i = 0; i < floors[floor].items.length; i++) {
    if (floors[floor].items[i].code == code) {
      showItem(floor, i);
    }
  }
}
function search() {
  var q = document.getElementById("q").value.toLowerCase().replace(/ /g, "");
  var box = document.getElementById("results");
  if (q.length < 2) {
    box.innerHTML = "";
    return;
  }
  var html = "";
  var count = 0;
  for (var f = 1; f <= 3; f++) {
    for (var i = 0; i < floors[f].items.length; i++) {
      var item = floors[f].items[i];
      var text = (item.code + " " + item.type + " " + item.names.join(" ")).toLowerCase().replace(/ /g, "");
      if (text.indexOf(q) != -1) {
        count++;
        html += "<a href='floor" + f + ".html#" + item.code + "'>" + item.code + " - " + floors[f].name + "</a>";
        if (item.names.length > 0) {
          html += " (" + item.names.join("، ") + ")";
        } else {
          html += " (" + item.type + ")";
        }
        html += "<br>";
      }
    }
  }
  if (count == 0) {
    html = "لا توجد نتائج";
  }
  box.innerHTML = html;
}
function checkForm() {
  var n = document.getElementById("uname").value;
  var e = document.getElementById("email").value;
  var m = document.getElementById("msg").value;
  if (n == "" || e == "" || m == "") {
    alert("فضلاً عبّئي جميع الحقول");
    return false;
  }
  if (e.indexOf("@") == -1) {
    alert("البريد الإلكتروني غير صحيح");
    return false;
  }
  alert("شكراً " + n + "، تم استلام رسالتك (نسخة عرض، لا تُرسل الرسالة)");
  return false;
}
