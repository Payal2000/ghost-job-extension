# 👻 Ghost Job Filter

A Chrome extension that filters out ghost jobs, reposted listings, and low-quality job posts on LinkedIn.

## Features

- **No Salary Filter** - Flags jobs without salary information
- **Age Filter** - Flags jobs older than configured threshold (14/30/60 days)
- **Repost Detection** - Warns when jobs are repeatedly reposted (ghost job indicator)
- **Experience Mismatch** - Flags contradictions between job title and requirements

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `ghost-job-extension` folder
5. The extension icon will appear in your toolbar

## Usage

1. Navigate to [LinkedIn Jobs](https://www.linkedin.com/jobs/)
2. Click the extension icon to open settings
3. Toggle filters on/off as needed
4. Choose display mode: "Show with badge" or "Hide completely"
5. Configure age threshold (14, 30, or 60 days)

## How It Works

The extension scans job listings on LinkedIn and applies filters in real-time:

- **No Salary**: Checks for salary elements in job cards
- **Age**: Parses "Posted X days ago" text and compares to threshold
- **Repost**: Tracks job fingerprints (company + title) over time
- **Experience Mismatch**: Compares job level keywords to years required

Flagged jobs are either hidden completely or shown with warning badges, depending on your display mode preference.

## Statistics

View session and all-time statistics in the popup:
- Jobs scanned
- Jobs filtered
- Breakdown by filter type

## Settings

All settings are stored locally in your browser. You can:
- Enable/disable individual filters
- Adjust age threshold
- Switch between badge and hide modes
- Clear history and statistics

## Troubleshooting

**Extension not working?**
- Ensure you're on a LinkedIn jobs page (`linkedin.com/jobs/*`)
- Check that the extension is enabled in the popup
- Refresh the LinkedIn page

**Filters not detecting jobs?**
- LinkedIn's DOM structure may have changed
- Check browser console for errors
- Try disabling and re-enabling the extension

**Storage issues?**
- Clear history if storage is full
- Extension automatically cleans up jobs older than 90 days

## Development

The extension uses:
- Manifest V3
- Chrome Storage API
- Content Scripts for DOM manipulation
- Service Worker for background tasks

No external dependencies required.

## License

MIT License

