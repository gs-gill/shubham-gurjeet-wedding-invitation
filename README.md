# Shubham & Gurjeet wedding invitation

This is a static wedding invitation site that can be hosted on GitHub Pages. Open `index.html` locally to preview it. All page files use relative paths, so the site also works in a GitHub Pages project repository.

The opening invitation uses the original scroll, floral decorations, palace motif, and petals from `styles.css`. The celebration cards use `royal-botanical-card.webp` with editable text overlaid by `royal-botanical.css`. The card artwork was created from the supplied visual reference; the Instagram interface and sample event details are not part of the website.

The date in the opening invitation opens a prefilled Google Calendar event for the wedding ceremony on 19 January 2027 at 11:00 pm India time. It uses a one-hour end time because no finish time was provided. Visitors review and save the event in their own calendar.

## Background music

`background-music.js` randomly starts with `aaj-sajeya.mp3` or `rab-ne-banaiyan-jodiyan.mp3`, then alternates between them. There is no visible player. It tries to play automatically when the page opens and retries on the visitor's first tap or key press if their browser blocks autoplay with sound. The MP3 files must remain beside `index.html` when publishing.

## Publish on GitHub Pages

1. Create a GitHub repository and copy the contents of this folder to its root.
2. Push the files to the repository's main branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/(root)**.
4. Open the URL GitHub displays after deployment.

## Add personal photos

Create an `assets/photos` folder and add optimized photos. Edit the `photos` array near the bottom of `script.js`, for example:

```js
const photos=['assets/photos/photo-1.jpg'];
```

The reel shows a photo carousel, but no photos were supplied for this invitation. The current gallery displays a placeholder. The upload control previews photos on a guest's device; it does not publish them. Wishes are saved only in the visitor's browser. Shared wishes and guest uploads require a database, storage, and moderation service such as Supabase.

## Event details to check

- Mehendi: 17 January 2027, 11:00 am onward, Indrasan Kutir.
- Haldi: 18 January 2027, 11:00 am onward, Indrasan Kutir.
- Reception: 19 January 2027, 7:00 pm onward, Luv Kush Marriage Hall.
- Wedding / Phera: 19 January 2027, 11:00 pm, Luv Kush Marriage Hall.

The Google Maps buttons use text searches for the addresses provided. Verify their destination before sharing the invitation. The celebration colour themes and descriptive lines are design copy, since those details were not supplied.
