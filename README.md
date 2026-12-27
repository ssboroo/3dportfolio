# RAINY · Нэг ертөнц

[Бүтээл бүрийн харагдац ба технологи](SHOWCASE.md)
[Төлөвлөгөө](PLAN.md) · 24 бүтээл · Монгол / English

ZIP задлаад хавтсанд python -m http.server 8080 ажиллуулж http://localhost:8080 хаягаар үзнэ. Файлыг шууд нээхэд браузер WebGL texture ачаалахыг хориглож болох тул HTTP ашиглана.

Чирэх, гүйлгэх, ← → товчоор сонгоно. Дэлгэц дээр дарах эсвэл Бүтээлүүд цэснээс сонгож дэлгэрэнгүйг нээнэ. Esc дарж хаана. WebGL ажиллахгүй бол жагсаалт нээгдэнэ.

## Шалгалт

node smoke.cjs нь Three.js объектын бүтэц, өгөгдөл, навигацийг шалгана. DOM болон renderer-ийг орлуулдаг тул бодит браузерын туршилтыг тусад нь хийнэ.

## Эх сурвалж

Three.js r160 (THREE-LICENSE.txt). Санааны эхлэл [xlDuarte/web3d](https://github.com/xlDuarte/portfolio/tree/main/web3d). Энэ хувилбарын дүр болон орчныг scene.js дотор геометрээр бүтээв.

Үндсэн медиа нь хэрэглэгчийн 7 секундийн MP4, Rainymine Windows smoke, Rainy Explain Studio Preview, UB Delivery ба Хүлэг төслийн өөрсдийн тоглолтын кадр, тусгаарласан GitHub Actions туршилтын дэлгэцүүд. Rainy LLM нь корпус хянах HTML, CRM нь нэвтрэх хуудас. Зарим клиент офлайн өгөгдөлтэй, серверийн бүрэн ажиллагааг гэрчлэхгүй.

Chrome суусан орчинд npm install --no-save playwright-core@1.55.0 хийж HTTP серверээ асаагаад node browser.cjs ажиллуулна.

## Хэл ба удирдлага / Language and controls

EN эсвэл MN товчоор эхлэх видео, нүүр, жагсаалт эсвэл дэлгэрэнгүй хэсэгт хэлээ солино. Сонголтыг браузерт хадгална. Нэр, технологиор хайж болно. Аялал нь зургаан секунд тутамд дараагийн бүтээлд шилжинэ. Дэлгэрэнгүй хэсэг нээхэд аялал зогсоно.

Switch between English and Mongolian with EN or MN during the intro, in the scene, in search results or in project details. The browser remembers your preference. Search by project or technology. Tour advances every six seconds and stops when you open a project. Screenshots retain each application's original language.
