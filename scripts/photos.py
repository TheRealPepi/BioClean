"""Extract the original embedded assets, in PDF order. Run from the repo root."""
import pathlib
import pymupdf as pdf

directory = pathlib.Path('.catalog-cache')
directory.mkdir(exist_ok=True)
doc = pdf.open('BIOCLEAN CATALOGO 2027.pdf')
for page in doc:
    n = page.number + 1
    if n in [2,3,4,5,6,11,17,27,30,39,52,56,63,80,88,93,102,112]:
        continue
    masks = {i[0]:i[1] for i in page.get_images()}
    ids = []
    for i in page.get_image_info(xrefs=True):
        ref = i['xref']
        if (i['width'], i['height']) in [(240,240),(2200,400)] or ref in ids:
            continue
        ids.append(ref)
        pix = pdf.Pixmap(doc,ref)
        if masks.get(ref):
            pix = pdf.Pixmap(pix, pdf.Pixmap(doc,masks[ref]))
        pix.save(str(directory/f"{n}-{len(ids)}.png"))
