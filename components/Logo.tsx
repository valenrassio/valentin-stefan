// Las cinco formas del isotipo y, para pintarlas, el recorrido del pincel de cada una.
export const FORMAS = [
  { d: 'M357 120L479 245L602 120L479 310Z', pincel: 'M345 104L479 278L614 104', ancho: 120 },
  { d: 'M578 326C480 328 429 390 429 465C429 530 480 580 542 593C450 590 384 540 384 460C384 375 470 305 578 326Z', pincel: 'M588 320C470 312 406 385 406 463C406 535 465 588 552 597', ancho: 90 },
  { d: 'M384 834C480 832 530 770 530 695C530 630 480 580 418 570C510 570 576 625 576 702C576 785 490 855 384 834Z', pincel: 'M374 838C485 842 553 778 553 698C553 628 495 572 408 566', ancho: 90 },
  { d: 'M338 454C300 490 288 530 288 578C288 660 345 730 430 751C330 745 267 670 267 585C267 530 295 480 338 454Z', pincel: 'M344 446C283 490 277 530 277 581C277 664 338 737 440 755', ancho: 70 },
  { d: 'M530 397C610 420 671 480 671 565C671 615 655 655 622 695C665 665 692 620 692 562C692 470 620 405 530 397Z', pincel: 'M520 393C615 412 681 475 681 563C681 617 657 657 614 704', ancho: 70 },
]

export default function Logo({ alto }: { alto: number }) {
  return (
    <svg height={alto} width={Math.round((alto * 440) / 740)} viewBox="260 110 440 740" fill="currentColor" aria-hidden="true">
      {FORMAS.map((f) => <path key={f.d} d={f.d} />)}
    </svg>
  )
}
