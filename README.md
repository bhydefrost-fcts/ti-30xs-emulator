# TI-30XS Emulator

An on-screen calculator that looks and works like the TI-30XS MultiView, for demonstrating
calculations on a ClearTouch board, a Chromebook or a PC.

Live address: https://bhydefrost-fcts.github.io/ti-30xs-emulator/

This is an unofficial classroom tool. It is not made or endorsed by Texas Instruments.
"TI-30XS MultiView" is a trademark of Texas Instruments.

## Put it on GitHub Pages (first time)

1. Unzip the download. Open the `ti-30xs-emulator` folder so you can see `index.html`.
2. Go to https://github.com/new
3. Repository name: `ti-30xs-emulator` (exactly that). Choose **Public**. Click **Create repository**.
4. On the next page click the link **uploading an existing file**.
5. Select everything inside the folder (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md`
   and the `icons` folder) and drag it all onto the page. Drag the `icons` folder itself, not the
   pictures inside it. Do not drag the outer folder or the zip.
6. Wait for the uploads to finish, then click **Commit changes**.
7. Click **Settings** (top of the repository), then **Pages** (left side).
8. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
9. Wait a minute or two, then open https://bhydefrost-fcts.github.io/ti-30xs-emulator/

## Install it

Open the address in Chrome or Edge and click **Install app** (or the install icon in the address
bar). Open it once while online; after that it works without internet.

## Update it later

In the repository click **Add file > Upload files**, drag in the changed files and click
**Commit changes**. Each device shows the new version the second time it is opened.

## Using it

- **Class view** (wide screens): a large copy of the calculator screen and a list of the keys you
  press. Use the buttons to hide it, swap sides, clear the list or go full screen.
- **Yellow calculator / White calculator** switches between the yellow school edition and the
  standard white one. Each device remembers your choice.
- The calculator remembers its mode, history, variables and lists. To start fresh press
  **on** and **clear** together, or **2nd [reset] 2**.
- Arrow keys and **delete** repeat when held.

Computer keyboard: digits, `+ - * / ^ ( ) .`, Enter, Backspace = delete, Esc = clear, arrow keys,
`n` = (-), `f` = n/d, `q` = x squared, `r` = square root, `p` = pi, `s` `c` `t` = sin cos tan,
`l` = log, `x` = variable, `e` = x10^n, `a` = ans, `d` = answer toggle, `m` = mode.

## Differences from the real calculator

- It does not turn itself off after five minutes.
- Answers are worked to 13 digits, but the last hidden digits can differ from the real one.
- `rand` gives different random numbers from a real TI, even with the same seed.
- TI's guidebook does not say exactly when very small decimals switch to scientific notation or how
  large a fraction can get before it becomes a decimal. Those limits are close guesses.

## Saved data

Everything this app saves starts with `ti-30xs-emulator-`, and `sw.js` deletes only caches
that start with that name, so it does not disturb other apps on the same web address.
