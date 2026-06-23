# Хэрхэн өөрчлөх вэ?

Энэ сайт 3 файлтай: `index.html`, `style.css`, `script.js`. Зураг, дуу, текстийг солих бол доорхыг ашиглаарай.

## 1. Зураг солих (Gallery, хэсэг 4)
`index.html` дотор `gallery` section-д `<div class="g-placeholder">` бүрийг олж, дотор нь `<img src="зургийн-зам.jpg" alt="...">` нэмж эсвэл `style="--c1:..."` градиентийг арилгаад фон зураг тавьж болно. Жишээ:
```html
<figure class="g-item g-tall">
  <div class="g-placeholder">
    <img src="images/photo1.jpg" style="width:100%;height:100%;object-fit:cover;">
  </div>
  <figcaption>Анхны зураг хамтдаа</figcaption>
</figure>
```

## 2. Дуу холбох (Music, хэсэг 6)
`index.html` дотор:
```html
<audio id="audioPlayer" src="music/our-song.mp3"></audio>
```
`musicTitle`, `musicArtist` доторх текстийг солино.

## 3. Захидлын текст (Letter, хэсэг 7)
`index.html` дотор `.letter-scroll` доторх `<p>` бүрийг өөрийн үгээр солино.

## 4. Болзооны дэлгэрэнгүй (Invite, хэсэг 9)
`script.js` доторх `btnYes` click handler-т эсвэл шууд `index.html` доторх:
```html
<span class="detail-value" id="dateValue">[Огноо энд бичигдэх]</span>
<span class="detail-value" id="timeValue">[Цаг энд бичигдэх]</span>
<span class="detail-value" id="placeValue">[Байршил энд бичигдэх]</span>
```
эдгээрийг өөрийн жинхэнэ огноо, цаг, байршлаар бичнэ.

## 5. Одны мессежүүд (хэсэг 5)
`script.js` доторх `starMessages` массивыг өөрийн романтик өгүүлбэрүүдээр солино.

## 6. Өнгөний загвар
`style.css` файлын эхэнд байрлах `:root` хэсэгт бүх өнгө хувьсагч хэлбэрээр (`--rose`, `--gold`, `--bg-deep` гэх мэт) тодорхойлогдсон тул нэг газар солихоор бүх сайт даяар өөрчлөгдөнө.

Амжилт хүсье! 💛
