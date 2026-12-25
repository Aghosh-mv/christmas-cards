(function () {
  var W = 1080, H = 1350;
  var SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Noto Serif", serif';
  var SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';
  var ART = { 1: 'art/1.jpg', 2: 'art/2.jpg', 3: 'art/3.jpg' };
  var images = {};
  var canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  var ctx = canvas.getContext('2d');
  var card = document.getElementById('card');
  var note = document.getElementById('note');
  var recent = [];
  var current = null;
  var dataUrl = '';

  function preload(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('art failed')); };
      img.src = src;
    });
  }

  function wrap(text, maxWidth) {
    var words = text.split(' ');
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var next = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function fit(text, maxWidth) {
    var sizes = [64, 60, 56, 52, 48, 44, 40, 36];
    for (var i = 0; i < sizes.length; i++) {
      ctx.font = '400 ' + sizes[i] + 'px ' + SERIF;
      var lines = wrap(text, maxWidth);
      if (lines.length <= 5) return { size: sizes[i], lines: lines };
    }
    ctx.font = '400 36px ' + SERIF;
    return { size: 36, lines: wrap(text, maxWidth) };
  }

  function draw(art, text) {
    ctx.fillStyle = '#f8f0e2';
    ctx.fillRect(0, 0, W, H);

    var margin = 56;
    var artW = W - margin * 2;
    var artH = Math.round(artW * 2 / 3);
    ctx.drawImage(art, margin, margin, artW, artH);
    ctx.strokeStyle = 'rgba(31,27,24,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(margin, margin, artW, artH);

    for (var i = 0; i < 5200; i++) {
      ctx.fillStyle = 'rgba(31,27,24,' + (Math.random() * 0.035) + ')';
      ctx.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
    }

    ctx.textAlign = 'center';
    var kickerY = margin + artH + 88;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '7px';
    ctx.fillStyle = '#b5402a';
    ctx.font = '600 25px ' + SANS;
    ctx.fillText('CHRISTMAS \u00b7 2026', W / 2, kickerY);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    var fitted = fit(text, 800);
    var lineHeight = Math.round(fitted.size * 1.28);
    var blockHeight = fitted.lines.length * lineHeight;
    var top = kickerY + 56;
    var bottom = H - 240;
    var blockTop = top + Math.max(0, (bottom - top - blockHeight) / 2);
    ctx.fillStyle = '#211b18';
    ctx.font = '400 ' + fitted.size + 'px ' + SERIF;
    for (var j = 0; j < fitted.lines.length; j++) {
      ctx.fillText(fitted.lines[j], W / 2, blockTop + j * lineHeight + fitted.size);
    }

    ctx.strokeStyle = 'rgba(31,27,24,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 90, H - 176);
    ctx.lineTo(W / 2 + 90, H - 176);
    ctx.stroke();

    ctx.fillStyle = '#6d625a';
    ctx.font = '400 27px ' + SANS;
    ctx.fillText('from Aghosh', W / 2, H - 120);
  }

  function show(next) {
    current = next;
    recent.push(next.text);
    if (recent.length > 40) recent.shift();
    var art = images[next.a] || images[1];
    if (!art) return;
    draw(art, next.text);
    dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    card.src = dataUrl;
    card.alt = next.text;
  }

  function pick() {
    var candidate = window.makeCard();
    for (var i = 0; i < 24; i++) {
      var isNew = recent.indexOf(candidate.text) < 0;
      if (isNew && (candidate.a !== (current ? current.a : 0) || i > 14)) return candidate;
      candidate = window.makeCard();
    }
    return candidate;
  }

  document.getElementById('next').addEventListener('click', function () {
    note.textContent = '';
    show(pick());
  });

  document.getElementById('save').addEventListener('click', function () {
    if (!dataUrl) return;
    var name = 'christmas-card.jpg';
    if (window.navigator && navigator.canShare) {
      try {
        canvas.toBlob(function (blob) {
          if (!blob) { download(); return; }
          var file = new File([blob], name, { type: 'image/jpeg' });
          if (navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file] }).then(function () {
              note.textContent = 'Sent.';
            }).catch(function () { download(); });
          } else {
            download();
          }
        }, 'image/jpeg', 0.92);
        return;
      } catch (e) { /* fall through */ }
    }
    download();

    function download() {
      try {
        var link = document.createElement('a');
        link.href = dataUrl;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        link.remove();
        note.textContent = 'Saved. If it did not save, press and hold the card.';
      } catch (e) {
        note.textContent = 'Press and hold the card, then save the image.';
      }
    }
  });

  var wanted = [1, 2, 3];
  Promise.all(wanted.map(function (n) {
    return preload(ART[n]).then(function (img) { images[n] = img; }).catch(function () {});
  })).then(function () {
    show(window.makeCard());
  });
})();
