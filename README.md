# Sheftechofficial Website

A fast, static website built with plain HTML, CSS and JavaScript.
No framework, no build step, no database. Open any page in a browser, or host the folder as it is
(GitHub Pages, Vercel, Netlify or any web host).

## Folder structure

    index.html                      Home
    mentorship.html                 1-on-1 Mentorship (booking pop-up form)
    services.html                   Our Services overview (9 service cards)
    ecommerce-setup.html            Service pages. Each has features, packages and a
    dropshipping-store.html         "Get Started" request pop-up form.
    shopify-design.html
    wordpress-design.html
    dropshipping-marketing.html
    sales-funnel.html
    social-media-marketing.html
    email-marketing.html
    seo.html
    portfolio.html                  Our Portfolio (category filters, enlarge picture)
    about.html                      About Us (story, values, team)
    contact.html                    Contact Us (message form)
    faq.html                        FAQ
    privacy-policy.html
    terms-of-service.html

    css/
      style.css                     Global styles used by EVERY page: base, header, menus,
                                    buttons, footer, WhatsApp chat window
      service.css                   Styles shared by the 9 service pages (package cards,
                                    feature icons, request pop-up form)
      pages/<page>.css              Styles for one page. Also holds that page's color
                                    variables (:root) and its banner picture
    js/
      script.js                     ALL JavaScript, in numbered blocks:
                                    1 Phone menu          5 Mentorship booking pop-up
                                    2 WhatsApp chat       6 Home partner-logo marquee
                                    3 Contact form        7 Portfolio filters
                                    4 Service request     8 Portfolio enlarge picture
                                    pop-up
                                    Each block only runs on the pages that contain its elements.
    images/                         All pictures (logo, banners, team, clients, portfolio)
    favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
    android-chrome-192x192.png, android-chrome-512x512.png, site.webmanifest
                                    Browser tab icon and phone home-screen icons
    sitemap.xml, robots.txt         For Google and other search engines (see "SEO" below)

### How a page loads its code
Every page links its styles in this order (the order matters):

    css/style.css  ->  css/service.css (service pages only)  ->  css/pages/<page>.css

and ends with  <script src="js/script.js" defer></script>.
A rule in a later file can override an earlier one, so keep the files in this order.

## Common edits

### Colors and fonts
The main color variables sit at the top of each  css/pages/<page>.css  inside  :root { ... } :
    --brand  #B9560B   orange buttons and highlights      --navy  #043b6b  dark blue
    --bg / --ink / --mute / --card   page, text and card colors (also set for dark mode)
The footer color is  #023C6A  (search  footer  in css/pages/<page>.css).
To change a color site-wide, use your editor's "Replace in Files".

### Details that repeat on every page (use "Replace in Files")

    Business email        Sheftechofficial@gmail.com
    Phone                 +234-9017-902-627   and   +2349017902627
    WhatsApp number       js/script.js, line  var WA='2348154611819'   (digits only)
    Instagram             https://instagram.com/sheftech.official
    Facebook              https://www.facebook.com/people/Sheftechofficial/61581014636862/
    X                     https://x.com/Sheftechoffical
    LinkedIn              https://linkedin.com/in/sheftechofficial
    Google Business       https://share.google/qdKYT1xJzvtbuDIK8
    Copyright year        2025 Sheftechofficial
    Address               Along Gbogban Ibadan Road, Osogbo

### Logo and favicon
- Header and footer logo: replace  images/logo.png  (transparent PNG, the S and P icon only, about 153 x 180).
  The size is set in each page header and footer by  style="height:52px"  and  style="height:60px"  on the logo image.
- Browser icon: replace the favicon files in the main folder (same names and sizes).

### Pictures
Put a new file in images/ with the same name to replace one. Banner pictures are the files that start
with  hero- . They are referenced from css/pages/<page>.css.

### Packages and prices
No prices are shown anywhere on the website. To show a price again, add
<div class="pr">$499.00</div> under the package name on a service page. On the Mentorship page the price
would go on the two "Book Your Mentorship Session" buttons and the "Book Session" button in the pop-up
(the booking message is built in js/script.js, block 5).

### Portfolio projects
In portfolio.html each project is one  <article class="pf" data-c="...">  block. Copy a block to add one.
data-c takes one or more of: shopify dropshipping ecommerce wordpress funnels marketing social seo
(the filter buttons use these words).

### Partner logos (Home)
index.html, the block with  id="mtk" . Add or remove the <img> tags. Keep  style="--h:NN"  (logo height).

### Adding a new page
1. Copy a similar page (for example faq.html) and its css/pages/faq.css, and rename both.
2. Change the  <link>  to the new css file, the title and the content.
3. Add the page to the menus: the desktop menu and the phone menu at the top of EVERY page, and the
   footer Quick Links (search for  href="faq.html"  to see all the places).

## SEO (search engine settings)
Every page has, inside its  <head> :
- a unique  <title>  and  <meta name="description">  (keep titles under about 65 characters and
  descriptions under about 160),
- a  <link rel="canonical">  with the full address of the page,
- Open Graph and Twitter tags, which control how a link looks when shared on Facebook, LinkedIn, WhatsApp
  and X. The picture is  images/og-image.jpg  (1200 x 630),
- structured data (JSON-LD, the  <script type="application/ld+json">  block). The Home, About and Contact
  pages describe the business (name, logo, address, phone, email, opening hours, social profiles, services,
  founder). Service pages describe the service, the FAQ page lists its questions, and inner pages have
  breadcrumbs.
Other files:  sitemap.xml  lists every page and  robots.txt  points search engines to it.

### When you change the web address (for example a new domain)
Replace  https://sheftechofficial.github.io  with the new address in ALL the files (use "Replace in Files"),
including sitemap.xml and robots.txt. Then submit the new sitemap in Google Search Console.

### When you edit a page
Update that page's  <title>,  description  and, if the content changes, the structured data in the same
head. Update the  <lastmod>  date of the page in sitemap.xml.

### Getting indexed by Google
1. Go to search.google.com/search-console and add the property  https://sheftechofficial.github.io/ .
2. Verify it (the HTML tag method works: paste the tag Google gives you into the <head> of index.html).
3. Open Sitemaps, and submit  sitemap.xml .
4. Keep the business details identical everywhere (name, address, phone) on the website, Google Business
   Profile, Facebook, Instagram and LinkedIn.

## Forms
- Contact form, service "Get Started" form and mentorship booking form open the visitor's email app with
  the message ready to send to the business email (see js/script.js blocks 3, 4 and 5).
- The WhatsApp button opens a chat with the number set in block 2.
- To receive form messages without the visitor's email app, connect a form service (for example Formspree)
  and change the  submit  handlers in those blocks.

## Putting the website online (GitHub Pages)
1. Open your repository on github.com.
2. Add file > Upload files. Drag in EVERYTHING from this folder, including the css, js and images folders.
3. Commit changes. Wait a minute or two, then open the site and press Ctrl + Shift + R.
Only changed files need to be uploaded again. Keep file and folder names exactly as they are (lower case).

## Notes for developers
- Mobile first and responsive. Breakpoints used: 600px, 860px (phone menu appears below 860px), 1180px.
- Dark mode is supported through  prefers-color-scheme  (variables in :root).
- No external libraries or fonts are loaded. Images are JPEG or PNG. The WhatsApp icon and all other icons
  are inline SVG.
- Accessibility: buttons have aria-labels, pop-ups close with Esc, focus styles are kept.
