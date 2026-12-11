# Lender policy review

**https://rahman-oxcel.github.io/lender-policy-review/**

The page is AES-256 encrypted ([StatiCrypt](https://github.com/robinmoisson/staticrypt)).
Ask Rahman for the password. This repo is public, so only the encrypted output ships;
the source stays local in `src/` (git-ignored).

## Rebuilding

Edit `src/template.html`, then:

```
node build.js
npx staticrypt src/review.html -p "<password>" -d build --remember 30 --template-title "Lender policy review" --template-instructions "Enter the password to open the review." --template-placeholder "Password" --template-button "Open the review" --template-remember "Remember me on this device for 30 days" --template-error "That password did not work." --template-color-primary "#0DA5F6" --template-color-secondary "#F5F6F8"
cp build/review.html index.html
```

Keep `.staticrypt.json` (the salt) so a rebuild with the same password keeps "remember me" working.
Never commit the plain page.
