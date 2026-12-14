// Unique English SEO copy per tool. Written for English readers, not a line-by-line translation.
// Same rule as tools-id.ts: describe only what the tool really does.
import type { ToolContent } from './tools-id.js';
import * as wave2A from './content-w2-a.js';
import * as wave2B from './content-w2-b.js';
import * as wave2C from './content-w2-c.js';
import * as wave2D from './content-w2-d.js';

const baseContentEn: Record<string, ToolContent> = {
    merge: {
        title: 'Merge PDF Online Free, No Upload | Merah Putih',
        description:
            'Combine several PDF files into one, reorder them, or pick only certain pages. Free, no watermark, and processed in your browser without uploading.',
        h1: 'Merge PDF Online',
        intro:
            'Merge PDF joins several PDF files into one tidy document, for example an ID scan, a diploma, and a cover letter that must be submitted as a single file. Everything runs inside your browser, so your files are never sent to a server.',
        steps: [
            'Choose two or more PDF files from your device, or drag them onto the upload box.',
            'Reorder the files by dragging the handle icon on each row. The top file becomes the start of the merged document.',
            'Optional: type a range such as 1-3, 5 in the Pages field if you only want those pages. Leave it empty to use every page.',
            'Press Merge PDF and download the result.',
        ],
        sections: [
            {
                heading: 'Two ways to merge',
                body: 'File Mode joins whole documents, or selected page ranges from each one, in the order you set. Page Mode shows a thumbnail of every page from the PDFs you picked and lets you drag them into any order. It is the better choice when pages from different documents need to be interleaved.',
            },
            {
                heading: 'Handy for application and admin paperwork',
                body: 'Job portals, scholarship forms, and government services often accept only a single PDF. Merging your supporting documents on your own device means personal data such as ID numbers and addresses never leaves your phone or laptop. If the merged file is larger than the portal allows, continue with the Compress PDF tool.',
            },
            {
                heading: 'Tips for a clean result',
                body: 'Name your files in order before selecting them, check page orientation, and make sure none of the files is password-protected; locked PDFs must be unlocked first. For very large documents on a phone with little memory, merge in stages so the browser does not run out of RAM.',
            },
        ],
        faq: [
            { q: 'Are my files uploaded to a server?', a: 'No. The merge happens entirely in your browser, so sensitive documents stay on your device.' },
            { q: 'Is there a file limit or a watermark?', a: 'There is no sign-up, daily quota, or watermark. The practical limit is your device’s memory.' },
            { q: 'How do I merge only certain pages?', a: 'In File Mode, enter a range such as 1-3, 5 in the Pages field of each file. Or use Page Mode to pick and order pages visually.' },
            { q: 'Can I change the file order after choosing them?', a: 'Yes. Drag the handle icon on a row to move that file before you press Merge PDF.' },
            { q: 'Why did my PDF fail to merge?', a: 'The usual causes are a password-protected or damaged file. Unlock it first with the Unlock PDF tool, then try again.' },
        ],
        related: ['split', 'compress', 'organize', 'rotate'],
    },

    split: {
        title: 'Split PDF Online: Extract Pages You Need | Merah Putih',
        description:
            'Split a PDF by page range, odd or even pages, or save every page as its own file in a ZIP. Free and 100% in your browser with no upload.',
        h1: 'Split PDF Online',
        intro:
            'Split PDF pulls the pages you need out of a document and saves them as a new file. Use it to cut a chapter from a book, grab the signature page of a contract, or break a large document into parts that are easy to email.',
        steps: [
            'Choose a PDF file from your device. Its page count appears right away.',
            'Pick a split mode: page range, odd or even pages, every page separately, or select pages visually.',
            'Fill in the details, for example 1-3, 7, 12-15 in range mode, or tap the page thumbnails in visual mode.',
            'Press Split PDF and download the result.',
        ],
        sections: [
            {
                heading: 'Four ways to split',
                body: 'Range mode accepts single numbers and hyphenated ranges separated by commas, so you can collect several sections at once. Odd or even mode produces one PDF with only the odd pages or only the even pages. The every-page mode creates one file per page and bundles them in a ZIP archive. Visual mode shows thumbnails so you simply tap the pages you want.',
            },
            {
                heading: 'When this is useful',
                body: 'Many online forms limit the number of pages or the file size. Splitting out only the pages that are requested, such as an ID page and a signature page, means you share as little information as possible. Local processing also means contracts or medical records do not have to be entrusted to a third-party service.',
            },
            {
                heading: 'Things to keep in mind',
                body: 'Page numbers follow the physical order of the file, not the numbers printed on the pages. A password-protected PDF must be unlocked first. In visual mode, a document with hundreds of pages needs a moment and some memory to build the thumbnails, so use range mode if your device is limited.',
            },
        ],
        faq: [
            { q: 'What is the right format for a page range?', a: 'Separate items with commas and use a hyphen for ranges, for example 1-3, 7, 12-15. Numbers must be within the document’s page count.' },
            { q: 'Can I split every page into its own file?', a: 'Yes. Choose the every-page mode and the results are downloaded together as one ZIP archive.' },
            { q: 'Does the PDF quality change after splitting?', a: 'Pages are copied as they are into the new document, so text and images are not recompressed.' },
            { q: 'Is my document sent to a server?', a: 'No. All processing happens in your browser and the file is never uploaded.' },
            { q: 'What if the result is still too large?', a: 'Run the result through Compress PDF to shrink it further.' },
        ],
        related: ['merge', 'compress', 'organize', 'extract-pages'],
    },

    compress: {
        title: 'Compress PDF Online: Reduce File Size | Merah Putih',
        description:
            'Shrink a PDF for job portals, scholarship forms, or email. Four compression levels, processed in your browser with no upload and no watermark.',
        h1: 'Compress PDF Online',
        intro:
            'Compress PDF makes a file smaller so it fits an upload limit on an application portal or in an email. You choose the compression level and the method that suits your document, then compare the size before and after. Everything runs on your own device.',
        steps: [
            'Choose the PDF you want to make smaller.',
            'Pick a Compression Level: High Quality, Balanced (recommended), Smallest Size, or Extreme.',
            'Pick an Algorithm: Vector for text-heavy PDFs, or Photon for scans and complex images.',
            'Press Compress PDF, check the before and after sizes, and download the result.',
        ],
        sections: [
            {
                heading: 'Vector or Photon: which one?',
                body: 'Vector keeps the document structure, so text stays selectable and searchable, and it reduces the images inside. Photon renders every page to an image and rebuilds the PDF from those images. It can be much smaller for scanned documents or complex drawings, but text in the result can no longer be selected.',
            },
            {
                heading: 'Choosing a compression level',
                body: 'Start with Balanced. If the file is still above the portal limit, step up to Smallest Size, and use Extreme only as a last resort because image quality drops noticeably. Choose High Quality when the document will be printed or fine image detail matters. Always look at the result before uploading it.',
            },
            {
                heading: 'Applications, scholarships, and job portals',
                body: 'Official portals often set strict size limits for each document. Because compression runs locally, your diploma, transcript, and ID do not have to be uploaded to another site just to be shrunk. If the file barely gets smaller, it is usually because it was already compressed or consists mostly of text.',
            },
        ],
        faq: [
            { q: 'How much smaller will my PDF get?', a: 'It depends on the content. Documents full of photos or scans often shrink a lot, while mostly-text or already compressed PDFs shrink only a little. A size summary appears when the process finishes.' },
            { q: 'Will the quality drop?', a: 'Image compression always costs some quality. Balanced and High Quality keep pages comfortable to read, while Extreme lowers quality clearly.' },
            { q: 'Why can’t I select text after compressing?', a: 'That happens with the Photon algorithm because pages are turned into images. Choose Vector if you need to keep the text.' },
            { q: 'Is there a watermark or a file-size limit?', a: 'There is no watermark and no quota. The limit is your device’s memory, so very large files are best handled on a laptop.' },
            { q: 'Is my file uploaded?', a: 'No. Compression runs entirely in your browser and the file never leaves your device.' },
        ],
        related: ['merge', 'split', 'pdf-to-jpg', 'jpg-to-pdf'],
    },

    'pdf-to-jpg': {
        title: 'PDF to JPG Online: Turn Pages Into Images | Merah Putih',
        description:
            'Convert every page of a PDF into a high-resolution JPG and download them all in one ZIP. Free, no watermark, processed in your browser with no upload.',
        h1: 'PDF to JPG Online',
        intro:
            'PDF to JPG converts each page of a PDF into a JPG image that is easy to share in a chat app, paste into a presentation, or upload to a form that only accepts pictures. All pages are packed into one ZIP file, and the whole process happens in your browser.',
        steps: [
            'Choose a PDF file from your device.',
            'Press Download All as ZIP.',
            'Wait while each page is rendered. Progress is shown while it runs.',
            'Open the ZIP you downloaded. Every page is saved as page_1.jpg, page_2.jpg, and so on.',
        ],
        sections: [
            {
                heading: 'Image quality',
                body: 'Each page is rendered at 2x its original size and saved as a JPG at 90 percent quality. That keeps text sharp on screen and good enough for printing at normal document sizes. JPG is lossy, so avoid re-saving the result over and over, which would lower the quality further.',
            },
            {
                heading: 'When to turn a PDF into images',
                body: 'Some portals accept only photos or images while your document is a PDF. A JPG is also easier to drop into a Word file, a slide deck, or a message. If you only need a few pages, split them out first with the Split PDF tool so the ZIP does not contain pictures you will not use.',
            },
            {
                heading: 'A note about long documents',
                body: 'Rendering pages as images takes memory, especially for documents with hundreds of pages or very large page sizes. On a phone with limited RAM, convert long documents in parts. The text in the result is part of the picture, so it can no longer be selected or searched.',
            },
        ],
        faq: [
            { q: 'Are all pages converted at once?', a: 'Yes. The tool converts every page and packs them into one ZIP. For selected pages only, split the PDF first.' },
            { q: 'What are the files called?', a: 'Pages are numbered page_1.jpg, page_2.jpg, and so on, inside converted_images.zip.' },
            { q: 'Is the quality good enough to print?', a: 'Pages are rendered at 2x with 90 percent JPG quality, which is sharp enough to read and to print at common document sizes.' },
            { q: 'Is my document uploaded to a server?', a: 'No. Your browser does the rendering and the file never leaves your device.' },
            { q: 'What if I need another image format?', a: 'Converters for PNG, WebP, BMP, and TIFF are not on the English site yet.' },
        ],
        related: ['jpg-to-pdf', 'split', 'compress', 'ocr-pdf'],
    },

    'jpg-to-pdf': {
        title: 'JPG to PDF Online: Combine Photos Into a PDF | Merah Putih',
        description:
            'Turn one or many JPG photos into a single PDF. Handy for ID cards, diplomas, and application documents. Free, no upload, no watermark.',
        h1: 'JPG to PDF Online',
        intro:
            'JPG to PDF combines one or more photos into a single PDF document. It is practical when you photograph paperwork with your phone camera and need to send it as a PDF, such as an ID card, a diploma, or a payment receipt. The conversion runs in your browser and your photos are not uploaded.',
        steps: [
            'Choose one or more JPG images from your gallery or storage. You can add more with the Add Files button.',
            'Check the list of files, and remove them all if you want to start over.',
            'Press Convert to PDF.',
            'Download the PDF. Each image becomes one page.',
        ],
        sections: [
            {
                heading: 'One image, one page',
                body: 'Every photo is placed on its own page, and the page size matches the image so nothing gets cropped. Page order follows the order of the images you selected, so pick the photos in sequence or give the files numbered names before choosing them.',
            },
            {
                heading: 'For applications and paperwork',
                body: 'Many portals ask for PDFs while all you have is a camera photo. Photos of ID cards, family cards, and diplomas contain sensitive personal data, so converting them on your own device lowers the risk of a leak. If the resulting PDF is too big for the portal, shrink it with the Compress PDF tool.',
            },
            {
                heading: 'Getting a good result',
                body: 'Photograph documents in good light and straight on so the text is easy to read. Very high-resolution photos create large PDFs, so use a medium camera setting if there is a file-size limit. This tool accepts JPG or JPEG; PNG, WebP, and HEIC converters are not available on the English site yet.',
            },
        ],
        faq: [
            { q: 'How many images can I combine?', a: 'The service sets no limit. The limit is your device’s memory, especially with very high-resolution photos.' },
            { q: 'Can I control the page order?', a: 'Pages follow the order of the images you choose. Use numbered file names or select them in sequence for a tidy result.' },
            { q: 'Which image formats are supported?', a: 'JPG or JPEG. Other formats such as PNG, WebP, HEIC, BMP, and TIFF are not supported by this tool.' },
            { q: 'Are my photos uploaded?', a: 'No. The PDF is built in your browser and your photos are not sent to a server.' },
            { q: 'What if the PDF is too large?', a: 'Run it through Compress PDF, or reduce the photo resolution before converting.' },
        ],
        related: ['pdf-to-jpg', 'merge', 'compress', 'organize'],
    },

    'sign-pdf': {
        title: 'Sign PDF Online: Draw, Type, or Upload | Merah Putih',
        description:
            'Add your signature to a PDF by drawing, typing your name, or uploading an image. Place it on any page. Free, no upload, no watermark.',
        h1: 'Sign PDF Online',
        intro:
            'Sign PDF lets you sign a document right in your browser, with no printing and scanning. Create a signature with your finger or mouse, type your name in a handwriting style, or upload an image of your signature, then place it on any page.',
        steps: [
            'Choose the PDF you want to sign.',
            'Create a signature on the Draw, Type, or Upload tab and press Save Signature. You can pick a color and, in Type mode, a font style and size.',
            'Tap a saved signature to select it, then tap the spot on the page to place it. Drag it to move it, and switch pages with the page navigation.',
            'Press Apply Signature & Download PDF.',
        ],
        sections: [
            {
                heading: 'Three ways to create a signature',
                body: 'Draw mode suits a wet-ink style signature on a touch screen or with a mouse, with a color choice and a clear button if you want to start again. Type mode turns your name into stylized handwriting with several fonts and sizes. Upload mode accepts a PNG image of a signature you have prepared, such as a scanned signature on a transparent background.',
            },
            {
                heading: 'Saved signatures and flexible placement',
                body: 'Signatures you save appear in a list, so you can reuse them on several pages of the same document. After placing one, you can still drag it until it sits exactly right. This helps with contracts, statements, permission forms, and approval sheets.',
            },
            {
                heading: 'What you should know',
                body: 'This tool places an image of your signature on the PDF page. The result is not a certified electronic signature backed by a digital certificate, so for documents that legally require a certified signature, follow the requirements of the recipient. Because everything is local, your signature image is never stored on a server.',
            },
        ],
        faq: [
            { q: 'Is this signature legally binding?', a: 'The tool places a picture of your signature on the document. It is not a certified electronic signature. Whether it is accepted depends on the party requesting the document.' },
            { q: 'Can I sign more than one page?', a: 'Yes. Move between pages with the page navigation and place a signature on each page that needs one.' },
            { q: 'What format should an uploaded signature be?', a: 'Use a PNG image. One with a transparent background looks cleanest over the document text.' },
            { q: 'Is my signature stored on a server?', a: 'No. The signature is created and applied entirely in your browser, and the saved list only exists while the page is open.' },
            { q: 'How do I move a signature I already placed?', a: 'Drag it to a new position before you press Apply Signature & Download PDF.' },
        ],
        related: ['merge', 'compress', 'encrypt', 'add-page-numbers'],
    },

    rotate: {
        title: 'Rotate PDF Online: Fix Sideways Pages | Merah Putih',
        description:
            'Rotate sideways or upside-down PDF pages left or right, one page at a time or all at once. Free, no upload, and your file downloads right away.',
        h1: 'Rotate PDF Online',
        intro:
            'Rotate PDF fixes pages that are upside down or facing sideways, usually because a document was scanned in the wrong orientation. You can rotate a single page or the whole document at once, then save the result as a new PDF on your own device.',
        steps: [
            'Choose a PDF file. Thumbnails of all pages appear.',
            'Tap the rotate button on any page that needs fixing. Each tap turns the page by 90 degrees.',
            'To rotate the whole document, use Rotate All Left or Rotate All Right under Bulk Actions.',
            'Press Save Rotation and download the PDF.',
        ],
        sections: [
            {
                heading: 'Rotate one page or every page',
                body: 'Scanned documents are often mixed: some pages upright, some sideways. That is why the tool shows a preview of each page and lets you rotate them individually. When the entire document faces the wrong way, the bulk actions turn every page with one tap.',
            },
            {
                heading: 'Preview before you save',
                body: 'Rotation changes show up straight away on the thumbnails, so you can confirm every page is upright before saving. Pages you do not rotate are left untouched. The turn is added to the page’s existing orientation setting; it does not change the content or quality of the page.',
            },
            {
                heading: 'Tips for large documents',
                body: 'Building thumbnails for a document with hundreds of pages uses quite a bit of memory. If your device is slow, work with a smaller document, or pull out the part that needs rotating with Split PDF and merge it back with Merge PDF. When you are done, open the download in your PDF reader and scroll through once more, because a page you missed will not have been fixed.',
            },
        ],
        faq: [
            { q: 'Does rotating reduce quality?', a: 'No. Only the page’s orientation setting changes. Text and images are not re-rendered or compressed.' },
            { q: 'Can I rotate only some pages?', a: 'Yes. Tap the rotate button on the pages you want, and the others stay as they were.' },
            { q: 'How far does each turn go?', a: 'Each tap rotates the page 90 degrees. Tap several times for 180 or 270 degrees.' },
            { q: 'Is my file uploaded to a server?', a: 'No. Everything is processed in your browser.' },
            { q: 'What if my PDF is password-protected?', a: 'Unlock it first with the Unlock PDF tool, then rotate its pages.' },
        ],
        related: ['organize', 'delete-pages', 'merge', 'split'],
    },

    'delete-pages': {
        title: 'Delete PDF Pages Online, Quick and Free | Merah Putih',
        description:
            'Remove pages or page ranges from a PDF, such as 2, 4-6, 9. Free, no watermark, and processed in your browser with no upload.',
        h1: 'Delete PDF Pages Online',
        intro:
            'Delete Pages removes the pages you do not need from a PDF, for example blank pages, outdated attachments, or pages containing personal details you would rather not share. Type the page numbers, then download the cleaned-up PDF.',
        steps: [
            'Choose a PDF file. The page count appears below the input box.',
            'Type the page numbers to delete. Separate them with commas and use a hyphen for ranges, for example 2, 4-6, 9.',
            'Press Delete Pages & Download.',
            'Check the downloaded file to make sure only the intended pages are gone.',
        ],
        sections: [
            {
                heading: 'Page number format',
                body: 'You can enter a single page, several pages, or a range. For example 2, 4-6, 9 deletes page 2, pages 4 through 6, and page 9. Numbers refer to the order of pages in the file starting at 1, not to numbers printed on the page. The tool will not delete every page, because a document needs to keep some content.',
            },
            {
                heading: 'Tidy a document before sharing it',
                body: 'Before you send a document you might want to drop a cover page, an identity page, or an attachment that is not relevant. Deleting pages locally means the original does not have to pass through another service. The result is a new copy; the original file on your device is not changed.',
            },
            {
                heading: 'Alternatives that may fit better',
                body: 'If you want to remove many pages and keep only a few, Extract Pages or Split PDF will be faster. If you would rather see each page while deleting and reordering, use Organize Pages, which shows thumbnails.',
            },
        ],
        faq: [
            { q: 'Does my original file change?', a: 'No. You get a new file and the original stays intact on your device.' },
            { q: 'How do I enter many pages at once?', a: 'Separate them with commas and use a hyphen for ranges, for example 2, 4-6, 9.' },
            { q: 'Can I delete every page?', a: 'No. The document must keep at least one page.' },
            { q: 'Is my document sent to a server?', a: 'No. Deleting pages happens in your browser.' },
            { q: 'Can I see the pages before deleting?', a: 'Use the Organize Pages tool, which shows a thumbnail of every page with a delete button.' },
        ],
        related: ['organize', 'extract-pages', 'split', 'merge'],
    },

    organize: {
        title: 'Organize PDF Pages: Reorder and Delete | Merah Putih',
        description:
            'Rearrange PDF pages by drag and drop and delete the ones you do not need. See a thumbnail of every page. Free and 100% in your browser.',
        h1: 'Organize PDF Pages Online',
        intro:
            'Organize Pages shows every page of a PDF as a thumbnail you can drag to a new position. Pages you do not need can be removed with a single tap. It is a good way to straighten out a scanned document whose pages are out of order before you send it.',
        steps: [
            'Choose a PDF file and wait for the page thumbnails to appear.',
            'Drag and drop thumbnails to move pages to a new position.',
            'Tap the cross on any page you want to remove.',
            'Press Save Changes and download the reordered PDF.',
        ],
        sections: [
            {
                heading: 'Reorder visually',
                body: 'Unlike typing page numbers, you can see what is on each page and move it directly. That helps when a document was scanned out of sequence, or when an attachment has to go to the end. The final order matches the order of the thumbnails at the moment you press save.',
            },
            {
                heading: 'Delete pages while you arrange',
                body: 'Each thumbnail has a delete button, so tidying and removing pages happens in one step. The result is a new PDF; the original is not touched. If a page needs turning, use Rotate PDF, and to combine other documents use Merge PDF.',
            },
            {
                heading: 'Working with long documents',
                body: 'Thumbnails are made by rendering each page, so a very long document needs more time and memory. On a phone, split it into smaller parts first. If you move a page by mistake, just drag it back to where it was; changes are only locked in when you press save and download the result.',
            },
        ],
        faq: [
            { q: 'Can I rotate pages in this tool?', a: 'This tool focuses on page order and deletion. To rotate pages, use Rotate PDF.' },
            { q: 'How do I move a page?', a: 'Drag the page thumbnail and drop it where you want it.' },
            { q: 'Does the original file change?', a: 'No. Your changes are saved as a new file.' },
            { q: 'Do the thumbnails reduce the quality of the result?', a: 'No. Thumbnails are only a preview. Pages in the final file are copied as they are from the original.' },
            { q: 'Is my document uploaded?', a: 'No. Everything is processed in your browser.' },
        ],
        related: ['rotate', 'delete-pages', 'merge', 'extract-pages'],
    },

    encrypt: {
        title: 'Protect PDF With a Password Online | Merah Putih',
        description:
            'Protect a PDF with a password so only people who know it can open the file. Processed in your browser with no upload. Read the note about image-based output.',
        h1: 'Protect PDF With a Password',
        intro:
            'Protect PDF creates a password-protected copy of your document so its contents cannot be opened without the password. It is useful before emailing a sensitive file or storing it in cloud storage. Processing happens on your device, so neither the password nor the document is sent anywhere.',
        steps: [
            'Choose the PDF you want to protect.',
            'Type a strong password in the field provided and store it somewhere safe.',
            'Press Lock & Download and wait while each page is processed.',
            'Open the download to confirm the PDF asks for the password.',
        ],
        sections: [
            {
                heading: 'Important: the result is made of images',
                body: 'To make a secure file, this tool converts every page into an image and rebuilds a protected PDF from those images. As a result, text in the output cannot be selected or searched, and links cannot be tapped. File size can also differ from the original. Keep your original if you still need searchable text.',
            },
            {
                heading: 'Choosing a strong password',
                body: 'Use a mix of letters, numbers, and symbols at least twelve characters long, or a long passphrase that is easy for you to remember. Avoid birthdays, your own name, or phone numbers. Nobody can recover the password, including us, because it is never sent to a server. If you forget it, the document cannot be reopened.',
            },
            {
                heading: 'When to protect a PDF',
                body: 'Protect files that hold financial data, contracts, medical records, or identity documents before sending them by email or chat. Share the password through a different channel than the file itself. To remove the password from a PDF you own, use the Unlock PDF tool.',
            },
        ],
        faq: [
            { q: 'Why can’t I select text in the protected PDF?', a: 'Because every page is turned into an image before the file is locked. That is how this tool produces a protected file. Keep the original if you need the text.' },
            { q: 'Is my password sent to a server?', a: 'No. The password and the document are only processed in your browser.' },
            { q: 'What if I forget the password?', a: 'It cannot be recovered because it is not stored anywhere. Keep it in a password manager.' },
            { q: 'How do I open the protected PDF later?', a: 'Use the Unlock PDF tool and enter the password you set.' },
            { q: 'Does the file size change?', a: 'It can. Because pages become images, the result may be larger or smaller than the original depending on the content.' },
        ],
        related: ['decrypt', 'compress', 'merge', 'split'],
    },

    decrypt: {
        title: 'Unlock PDF Online: Remove the Password | Merah Putih',
        description:
            'Remove password protection from a PDF you own by entering its password. Processed in your browser with no upload. Read the note about image-based output.',
        h1: 'Unlock PDF Online',
        intro:
            'Unlock PDF creates a copy of a locked document without a password, as long as you know the password. That way you do not have to type it every time you open a file you use often. Everything is done in your browser and nothing is sent to a server.',
        steps: [
            'Choose the locked PDF file.',
            'Enter the PDF’s password in the field provided.',
            'Press Unlock & Download and wait while each page is processed.',
            'Download the result, which opens without a password.',
        ],
        sections: [
            {
                heading: 'You must know the password',
                body: 'This tool is not for guessing or cracking passwords. You need to enter the correct password, and if it is wrong the process will not run. Use it only for documents that are yours or that you are entitled to access.',
            },
            {
                heading: 'The result is made of images',
                body: 'Every page is rendered as an image and rebuilt into a new PDF with no protection. Because of that, text in the result cannot be selected or searched, and image quality follows the compression used. If you need searchable text again, run the OCR PDF tool on the result.',
            },
            {
                heading: 'When this is useful',
                body: 'Banks, agencies, and employers often send password-protected documents such as payslips or account statements. After opening one you may want to merge, split, or sign it, and some tools need a PDF with no protection. Unlock first, then continue with the other tools.',
            },
        ],
        faq: [
            { q: 'Can this open a PDF without the password?', a: 'No. You must enter the correct password. The tool only removes protection from documents whose password you know.' },
            { q: 'Why can’t I select text in the result?', a: 'Because pages are rendered as images. Use the OCR PDF tool if you want the text to be searchable again.' },
            { q: 'Is my password sent to a server?', a: 'No. The password is only used in your browser to open the document.' },
            { q: 'Does the original locked file change?', a: 'No. You get a new copy without a password and the original stays locked.' },
            { q: 'Will the file size change?', a: 'Probably. Because pages become images, the result can differ in size from the original.' },
        ],
        related: ['encrypt', 'ocr-pdf', 'merge', 'compress'],
    },

    'ocr-pdf': {
        title: 'OCR PDF Online: Make Scans Searchable | Merah Putih',
        description:
            'Turn a scanned PDF into one whose text can be searched and copied, with support for many languages. Runs in your browser, so your file is never uploaded.',
        h1: 'OCR PDF Online',
        intro:
            'OCR PDF recognizes the text in scanned documents or photos and produces a PDF whose text can be searched and copied. You can also download the recognized text as a .txt file. Text recognition runs in your browser, so your document is not uploaded.',
        steps: [
            'Choose a scanned PDF file.',
            'Tick one or more languages that appear in the document. Choosing the right language greatly affects accuracy.',
            'Adjust the advanced settings if needed: Standard, High, or Ultra resolution, image binarization, and an allowed-characters list.',
            'Press Start OCR, follow the per-page progress, then download the searchable PDF or the .txt text.',
        ],
        sections: [
            {
                heading: 'Tuning recognition quality',
                body: 'Standard resolution is the fastest, while High and Ultra capture more detail for small print or blurry scans at the cost of longer processing. Binarization boosts contrast, which suits faded scans. The allowed-characters list limits recognition to specific characters, for example digits only for a document full of numbers.',
            },
            {
                heading: 'About language data',
                body: 'The OCR engine needs language data. The first time you use a language, its data is downloaded from a content delivery network (CDN), so you need an internet connection at that moment. Only the language data is downloaded; your document is never uploaded. The resulting PDF works best for text in Latin alphabets such as English and Indonesian.',
            },
            {
                heading: 'Tips and limits',
                body: 'Accuracy depends on the quality of the scan: straight pages, good contrast, and enough resolution give the best results. OCR on a document of dozens of pages needs time and a fair amount of memory, so on a phone it is safer to process a few pages at a time. Check the output, especially numbers and names, because text recognition is never perfect.',
            },
        ],
        faq: [
            { q: 'Is my document uploaded for processing?', a: 'No. Recognition runs in your browser. Only the OCR language data is downloaded from a CDN the first time you use it.' },
            { q: 'Which languages are supported?', a: 'More than one hundred, including English and Indonesian. You can select several languages at once.' },
            { q: 'What is the difference between the PDF and the .txt file?', a: 'The PDF keeps the original look with an added text layer you can search and copy, while the .txt file contains only the recognized text.' },
            { q: 'Why are some letters wrong?', a: 'Scan quality, language choice, and resolution all matter. Try a higher resolution, turn on binarization, and make sure the selected languages match the document.' },
            { q: 'How long does it take?', a: 'It depends on the number of pages, the resolution, and your device’s speed. Per-page progress is shown while it runs.' },
        ],
        related: ['compress', 'decrypt', 'merge', 'split'],
    },

    'extract-pages': {
        title: 'Extract PDF Pages Into Separate Files | Merah Putih',
        description:
            'Pull specific pages out of a PDF and save each one as its own PDF in a ZIP archive. Free, no upload, processed in your browser.',
        h1: 'Extract PDF Pages Online',
        intro:
            'Extract Pages takes the pages you specify from a PDF and saves them as separate PDF files. Each selected page becomes its own file, and everything is bundled into one ZIP archive. It is ideal for turning important sheets into individual documents.',
        steps: [
            'Choose a PDF file. Its page count is shown.',
            'Type the pages to extract, for example 2, 4-6, 9.',
            'Press Extract & Download ZIP.',
            'Open the archive. Each page is saved as page-2.pdf, page-4.pdf, and so on.',
        ],
        sections: [
            {
                heading: 'One page, one file',
                body: 'Unlike Split PDF, which can produce a single document containing several pages, this tool creates a separate file for every selected page. File names follow the original page number, for example page-5.pdf, so they are easy to recognize. A range such as 4-6 is treated as pages 4, 5, and 6, each becoming its own file.',
            },
            {
                heading: 'An example',
                body: 'You have several letters combined in one PDF and want to send each to a different recipient. Or one scan holds a stack of receipts that each need to be filed separately. Extracting the matching pages saves you from sending pages that are not relevant. Because the output is a ZIP of many files, unpack the archive on your device before attaching one of the files to an email or portal.',
            },
            {
                heading: 'When another tool fits better',
                body: 'If you want several pages to stay together in one document, use Split PDF with the page range mode. To remove certain pages and keep the rest, use Delete Pages. All of these run locally in your browser, so your document is not uploaded.',
            },
        ],
        faq: [
            { q: 'What is inside the ZIP archive?', a: 'One PDF for every page you selected, named page-N.pdf after the original page number.' },
            { q: 'How do I enter the pages to extract?', a: 'Separate them with commas and use a hyphen for ranges, for example 2, 4-6, 9.' },
            { q: 'How is this different from Split PDF?', a: 'Split PDF can gather selected pages into one new document, while Extract Pages creates one file per page.' },
            { q: 'Does the page quality change?', a: 'No. Pages are copied as they are into the new files.' },
            { q: 'Is my document uploaded?', a: 'No. All processing happens in your browser.' },
        ],
        related: ['split', 'delete-pages', 'organize', 'merge'],
    },

    'add-page-numbers': {
        title: 'Add Page Numbers to PDF Online | Merah Putih',
        description:
            'Add page numbers to a PDF and choose the position, format, size, and color. Free, no watermark, processed in your browser with no upload.',
        h1: 'Add Page Numbers to PDF',
        intro:
            'Page Numbers adds numbering to every page of a PDF, which is handy for papers, reports, application packets, and merged documents that have none. You choose the position, format, size, and color, then download the numbered PDF.',
        steps: [
            'Choose a PDF file.',
            'Pick the position of the number: bottom or top, and left, center, or right.',
            'Pick the format, either 1, 2, 3 or Page 1/N, 2/N, then set the font size and text color.',
            'Press Add Page Numbers and download the result.',
        ],
        sections: [
            {
                heading: 'Flexible position and format',
                body: 'Six positions cover bottom center, bottom left, bottom right, top center, top left, and top right. The simple format writes just the number, while the Page 1/N format also shows the total page count, for example 3 / 20. Font size and color are adjustable so the number stays readable without covering your content.',
            },
            {
                heading: 'Numbering a merged document',
                body: 'Page numbers work best once a document is finished. Merge your files first with Merge PDF, tidy the order, and then add numbers so the sequence is consistent from start to end. This is a good fit for application packets, reports, and attachments that must be numbered.',
            },
            {
                heading: 'Things to watch for',
                body: 'Numbers are placed in the page margin, so if a document has very narrow margins or text running to the edge, a number can sit close to the content. Check the result before sharing it. Numbering starts at the first page and never changes your original file. The first number is always 1 on the first page, so if you do not want a cover page counted, split the cover off first and merge it back after numbering.',
            },
        ],
        faq: [
            { q: 'Can I choose where the number goes?', a: 'Yes. There are six positions: bottom or top, each with left, center, or right.' },
            { q: 'Which numbering formats are available?', a: 'Plain numbers (1, 2, 3...) and numbers with the total (Page 1/N, 2/N...).' },
            { q: 'Can I change the size and color of the numbers?', a: 'Yes. Font size and text color can be set before the numbers are added.' },
            { q: 'Is there a watermark on the result?', a: 'No watermark. Only the page numbers are added to the document.' },
            { q: 'Is my document uploaded to a server?', a: 'No. All processing happens in your browser.' },
        ],
        related: ['merge', 'organize', 'compress', 'sign-pdf'],
    },

    'edit-metadata': {
        title: 'Edit PDF Metadata: Title, Author, Keywords | Merah Putih',
        description:
            'Change the title, author, subject, keywords, and creator application of a PDF. Free, no upload, processed right in your browser.',
        h1: 'Edit PDF Metadata Online',
        intro:
            'Edit Metadata changes the information stored inside a PDF, such as the title, author, subject, keywords, and creator application. PDF readers, search engines, and archive systems use metadata to recognize a document. You can tidy it up or clear fields you would rather not share.',
        steps: [
            'Choose a PDF file. The metadata fields fill in with the existing values.',
            'Edit Title, Author, Subject, Keywords (comma-separated), and Creator Application as needed.',
            'Empty a field if you want to clear its contents.',
            'Save and download the updated PDF.',
        ],
        sections: [
            {
                heading: 'Why metadata matters',
                body: 'The title in metadata is often shown in the browser tab and in document lists, while the author and keywords help with searching on your computer or in an archive. Clean metadata makes a document look professional. Default metadata, on the other hand, can reveal a computer name or an application you did not mean to show.',
            },
            {
                heading: 'A note on automatic fields',
                body: 'The library used to read and save PDFs can update the Producer field and the creation and modification dates by itself when a file is loaded. Those values may therefore differ from what you typed. To check the final metadata accurately, open the downloaded file’s properties in your PDF reader.',
            },
            {
                heading: 'Stripping metadata before sharing',
                body: 'If your goal is privacy, emptying the author and creator application fields is a useful step. To clear everything at once, empty every field before saving. Processing runs in your browser, so your document does not have to be sent to another service.',
            },
        ],
        faq: [
            { q: 'Which metadata can I change?', a: 'The title, author, subject, keywords, creator application, and producer can be edited in the fields provided.' },
            { q: 'How do I remove a metadata value?', a: 'Empty the matching field before saving.' },
            { q: 'Why do the dates or producer still change?', a: 'The PDF library may update the Producer field and the dates automatically when a file is loaded. Open the file’s properties in your PDF reader to check the final result.' },
            { q: 'How do I separate keywords?', a: 'Use commas, for example report, finance, 2026.' },
            { q: 'Is my document uploaded to a server?', a: 'No. All processing happens in your browser.' },
        ],
        related: ['encrypt', 'merge', 'compress', 'sign-pdf'],
    },
    'md-to-pdf': {
        title: 'Markdown to PDF Online Free, No Upload | Merah Putih',
        description:
            'Convert Markdown notes into a clean multi-page PDF with A4 or Letter size, portrait or landscape orientation, and custom margins right in your browser.',
        h1: 'Markdown to PDF Online',
        intro:
            'Markdown to PDF turns your technical notes, project documentation, or article drafts written in Markdown into a print-ready PDF document. All rendering happens locally inside your browser without sending your writing to any remote server.',
        steps: [
            'Pick a page format (A4 or Letter), orientation (Portrait or Landscape), and preferred margin width.',
            'Type or paste your Markdown content into the editor, including headings (#, ##, ###), bullet lists, blockquotes, and code blocks.',
            'Click Create PDF from Markdown to generate the document.',
            'Download the resulting PDF file with crisp, selectable vector text.',
        ],
        sections: [
            {
                heading: 'Supports common Markdown syntax',
                body: 'The converter recognizes nested headings, bulleted lists, blockquotes, horizontal dividers, and fenced code blocks rendered in a monospace font. Long paragraphs wrap automatically within your chosen margins and flow smoothly onto new pages.',
            },
            {
                heading: 'Built for documentation and study notes',
                body: 'Developers, students, and technical writers often draft specifications or daily logs in Markdown. When you need to share those notes as a uniform PDF that looks identical on every device, this tool produces a clean vector PDF without opening a word processor.',
            },
            {
                heading: 'Private by design on your device',
                body: 'Because page layout and PDF generation run purely in JavaScript inside your browser, confidential drafts, internal architecture notes, and personal journals never leave your computer or phone. You can convert as many documents as you like with no sign-up, daily quota, or watermark added to the final file.',
            },
        ],
        faq: [
            { q: 'Is my Markdown text uploaded to a server?', a: 'No. Conversion runs entirely in your browser, keeping your drafts completely private.' },
            { q: 'Can readers select and copy text from the generated PDF?', a: 'Yes. The PDF uses standard vector fonts, so all text remains sharp, selectable, and searchable.' },
            { q: 'Which page sizes and margins are available?', a: 'You can choose A4 or Letter in Portrait or Landscape orientation, along with Normal, Narrow, or Wide margins.' },
            { q: 'Does it support multi-page documents?', a: 'Yes. Whenever your content exceeds one page, additional pages are added automatically.' },
        ],
        related: ['txt-to-pdf', 'pdf-to-markdown', 'merge', 'compress'],
    },
    'scan-to-pdf': {
        title: 'Scan to PDF Online Free, No Upload | Merah Putih',
        description:
            'Turn camera photos or scanned document images into a PDF file directly in your browser. Fast, private, and free with no watermark or server upload.',
        h1: 'Scan to PDF Online',
        intro:
            'Scan to PDF makes it simple to turn photos of paper documents—such as receipts, signed forms, letters, or ID cards—into a standard PDF file. On mobile devices, tapping the upload box lets you capture a photo directly with your camera or pick one from your gallery.',
        steps: [
            'Tap the upload box to open your phone camera or select a scanned image from your device.',
            'Verify that the document photo is clear and none of the edges are cut off.',
            'Click Create PDF from Scan to build the document.',
            'Download the generated scanned.pdf file, ready to share or merge with other files.',
        ],
        sections: [
            {
                heading: 'Quick paperwork without extra apps',
                body: 'When a portal or colleague asks for a receipt or signed slip as a PDF, you do not need to install a dedicated scanner app. Snap a well-lit photo and convert it straight into a portable PDF inside your browser.',
            },
            {
                heading: 'Handles common image formats cleanly',
                body: 'Alongside standard JPEG and PNG photos, modern browser-supported formats such as WebP are automatically normalized before embedding, matching each PDF page precisely to the original image dimensions.',
            },
            {
                heading: 'Optimize or combine right after scanning',
                body: 'High-resolution phone cameras can produce large files. If the resulting PDF exceeds an upload limit on a portal or email attachment, shrink it with Compress PDF or combine multiple scans using Merge PDF. Everything stays local in your browser so sensitive paperwork never leaves your device.',
            },
        ],
        faq: [
            { q: 'Can I take a photo directly with my phone camera?', a: 'Yes. On mobile browsers, tapping the file picker offers an option to capture directly using your camera.' },
            { q: 'Are my scanned photos sent to any server?', a: 'No. Every image is processed locally on your device and never leaves your browser.' },
            { q: 'Why is the PDF file size relatively large?', a: 'Modern phone cameras capture high-resolution images. Run the output through Compress PDF if you need a smaller file.' },
            { q: 'How do I combine multiple scanned pages into one PDF?', a: 'You can use Image to PDF to pack multiple photos at once, or join separate scans with Merge PDF.' },
        ],
        related: ['image-to-pdf', 'jpg-to-pdf', 'compress', 'merge'],
    },
    'word-to-pdf': {
        title: 'Word to PDF Online Free (.docx), No Upload | Merah Putih',
        description:
            'Convert Microsoft Word (.docx) documents into selectable PDF files right in your browser. Free, fast, private, and requires no server upload.',
        h1: 'Word to PDF Online',
        intro:
            'Word to PDF converts Microsoft Word .docx documents into portable PDF files directly inside your browser. Because nothing is uploaded to a remote server, sensitive contracts, resumes, and internal reports stay strictly on your device.',
        steps: [
            'Select a .docx Word document from your computer or mobile device.',
            'Wait briefly for the file to load and the action button to become active.',
            'Click Preview & Convert to generate the PDF document.',
            'Save the resulting PDF file with crisp, selectable vector text.',
        ],
        sections: [
            {
                heading: 'Reads .docx paragraphs, headings, and lists',
                body: 'The tool unpacks the .docx archive in browser memory, parses the underlying document XML, recognizes heading styles (Heading 1–3), paragraphs, and bullet lists, and lays them out onto A4 pages with automatic line wrapping, clear spacing, and clean multi-page pagination.',
            },
            {
                heading: 'Produces compact, searchable PDFs',
                body: 'Unlike converters that flatten pages into heavy bitmaps, this tool renders standard vector fonts so the output file remains lightweight and every word can still be highlighted, copied, or searched in any PDF reader.',
            },
            {
                heading: 'Best suited for text-focused documents',
                body: 'Client-side conversion works best for letters, essays, contracts, meeting notes, and text reports. Complex Word layouts containing nested tables, charts, or embedded graphics are not rendered, keeping the conversion fast, lightweight, and 100% local without relying on external document servers.',
            },
        ],
        faq: [
            { q: 'Which Word file format is supported?', a: 'This tool supports modern Microsoft Word files with the .docx extension.' },
            { q: 'Is my Word document uploaded to an external server?', a: 'No. Unpacking the .docx archive and building the PDF happen 100% locally in your browser.' },
            { q: 'Can I copy and search text in the output PDF?', a: 'Yes. All text is written as vector text, so it remains fully selectable and searchable.' },
            { q: 'Why are older .doc files not supported?', a: 'Legacy binary .doc files use a different format from XML-based .docx files. Save the document as .docx first before converting.' },
        ],
        related: ['txt-to-pdf', 'md-to-pdf', 'merge', 'compress'],
    },
    'pdf-to-markdown': {
        title: 'PDF to Markdown Online Free, No Upload | Merah Putih',
        description:
            'Extract text from any PDF into a structured Markdown (.md) file directly in your browser. Fast, free, and 100% private with no server upload.',
        h1: 'PDF to Markdown Online',
        intro:
            'PDF to Markdown extracts readable text from a PDF file and formats it into a clean Markdown (.md) document ready for VS Code, Obsidian, Notion, or Git repositories. Everything runs locally in your browser without uploading your PDF.',
        steps: [
            'Choose the PDF file you want to extract text from on your device.',
            'Click Convert to Markdown once the file has finished loading.',
            'Wait while each page is scanned and structured into Markdown blocks.',
            'Download the resulting .md file and open it in your favorite Markdown editor.',
        ],
        sections: [
            {
                heading: 'Automatic heading and page-break detection',
                body: 'Beyond dumping plain text, the extractor groups text fragments by vertical line position and font size. Larger headings are automatically prefixed with # or ##, bullet items become Markdown lists, and each PDF page is separated by a horizontal rule.',
            },
            {
                heading: 'Ideal for research notes and documentation',
                body: 'When you receive technical manuals, academic papers, or text-based reports that you want to summarize or reorganize in a Markdown knowledge base, this tool saves time compared to manual copy-pasting.',
            },
            {
                heading: 'Note on scanned PDFs',
                body: 'Text extraction requires an embedded text layer in the PDF. If your file is a camera scan or image-only PDF without selectable text, run it through the OCR PDF tool first so the words become readable. Once exported to .md, you can edit your notes and turn them back into a PDF anytime with Markdown to PDF.',
            },
        ],
        faq: [
            { q: 'Are images and tables extracted into Markdown?', a: 'No. This conversion focuses on extracting text content and paragraph structure into Markdown.' },
            { q: 'What if my PDF is a scanned image?', a: 'Scanned PDFs lack a text layer. Use the OCR PDF tool first to recognize the text, then convert to Markdown.' },
            { q: 'Is my PDF uploaded to a remote server?', a: 'No. All text extraction runs locally inside your browser.' },
            { q: 'Which apps can open the downloaded .md file?', a: 'Any plain-text editor, VS Code, Obsidian, Notion, or Git-based documentation platform can open .md files.' },
        ],
        related: ['md-to-pdf', 'ocr-pdf', 'txt-to-pdf', 'view-metadata'],
    },
};

export const toolContentEn: Record<string, ToolContent> = {
    ...baseContentEn,
    ...wave2A.contentEn,
    ...wave2B.contentEn,
    ...wave2C.contentEn,
    ...wave2D.contentEn,
};
