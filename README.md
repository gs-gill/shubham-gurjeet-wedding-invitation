# Shubham & Gurjeet wedding invitation

This is a static wedding invitation site that can be hosted on GitHub Pages. Open `index.html` locally to preview it. All page files use relative paths, so the site also works in a GitHub Pages project repository.

The Silk & Thread design is in `silk.css`. The hero uses `silk-hero.png`; the three textile photographs use `silk-moments.png`. The invitation card opens when the guest activates “Tap to Open Invitation” with CSS animation and respects reduced motion settings. Celebration cards are horizontally scrollable and their text lives in `script.js`.

The date in the opening invitation opens a prefilled Google Calendar event for the wedding ceremony on 19 January 2027 at 11:00 pm India time. It uses a one-hour end time because no finish time was provided. Visitors review and save the event in their own calendar.

## Background music

`background-music.js` randomly starts with `aaj-sajeya.mp3` or `rab-ne-banaiyan-jodiyan.mp3`, then alternates between them. There is no visible player. It preloads silently and requests playback in the same gesture that opens the invitation. The MP3 files must remain beside `index.html` when publishing.

## Publish on GitHub Pages

1. Create a GitHub repository and copy the contents of this folder to its root.
2. Push the files to the repository's main branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/(root)**.
4. Open the URL GitHub displays after deployment.

## Photos and wishes

The three gallery images are wedding-inspired textile photographs, not personal photos. Added photos replace the textile preview and persist in IndexedDB in the same browser when storage is available. View gallery opens all saved photos. The wall displays the latest 100 public wishes from Firebase Realtime Database. Remove unwanted entries under wishes in the Firebase console. Earlier private wishes stay on the original device.

## Event details to check

- Mehendi: 17 January 2027, 11:00 am onward, Indrasan Kutir.
- Haldi: 18 January 2027, 11:00 am onward, Indrasan Kutir.
- Reception: 19 January 2027, 7:00 pm onward, Luv Kush Marriage Hall.
- Wedding / Phera: 19 January 2027, 11:00 pm, Luv Kush Marriage Hall.

Both venue cards use the supplied Google Maps links. Edit residence-map and hall-map in index.html to update both the venue and event links. The celebration descriptions are design copy, since those details were not supplied.

