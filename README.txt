CALEKIT starter website — version 1

Files:
- index.html: website structure and page content
- styles.css: responsive visual design
- app.js: English / Traditional Chinese switch and product search

How to publish with GitHub + Netlify:
1. Open your GitHub repository named calekit-store.
2. Choose Add file > Upload files.
3. Upload index.html, styles.css, app.js and README.txt (upload the files, not the ZIP).
4. Commit changes to the main branch.
5. In Netlify, choose Add new site > Import an existing project.
6. Connect GitHub, select calekit-store.
7. Build command: leave blank.
8. Publish directory: .
9. Deploy.

Important:
This is a static first-stage homepage. The sample products are demonstrations only.
There is no real checkout, order storage, admin login, product upload system, Stripe or PayPal integration yet.
Do not add Stripe secret keys, PayPal secrets, FileLu S5 secret keys, or passwords to this repository.
The next development stage is a secure product database and admin area, then server-side payment integration.
