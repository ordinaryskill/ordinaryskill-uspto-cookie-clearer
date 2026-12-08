# OrdinarySkill USPTO Cookie Clearer

A small Chrome and Edge extension for removing cookies belonging to
`uspto.gov` and its subdomains, including HttpOnly and partitioned cookies.
It works from any page and does not send data anywhere.

## Why this exists

Stale cookies can break the USPTO's websites. Clearing the USPTO's cookies
fixes that. This extension clears cookies for `uspto.gov` and its subdomains
only, works from any page, and sends nothing anywhere.

## Install

Clone this repository onto the computer running the browser:

```bash
git clone https://github.com/ordinaryskill/ordinaryskill-uspto-cookie-clearer.git
```

1. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the cloned repository folder.
4. Pin **Clear USPTO Cookies** from the extensions menu if you want quick access.

Chrome or Edge version 130 or later is required. The folder must remain on the
computer running the browser.

## Update an unpacked copy

After pulling updates, run this command from the repository folder in Windows
Subsystem for Linux (WSL), with Python 3 installed:

```sh
sh ./update-unpacked-copy.sh
```

The script validates the manifest and copies the five extension files into
`OrdinarySkill\uspto-cookie-clearer` under the Windows local application data
folder. Select that folder when loading this copy as an unpacked extension.
After updating, click **Reload** on the browser's extensions page.
No service restart is needed.

## Use

Close open USPTO tabs, click the extension icon, then click **Clear USPTO
cookies**. Keep the popup open until it reports the result. The extension may
sign you out. It checks for remaining cookies after deletion; open pages can
create new cookies at any time.

The extension accesses only the current browser profile. To include its open
Incognito or InPrivate windows, open the extension's details in the extensions
page and turn on **Allow in Incognito** or **Allow in InPrivate**. Other browser
profiles must run the extension separately. Cookies for other domains, such as
third-party sign-in providers, are not removed.

Chrome may require a restart before an Incognito setting change takes effect.

## License

Copyright (C) 2026 Tilton Labs, LLC. Licensed under the GNU General Public
License, version 3 only (GPL-3.0-only). See [COPYING](COPYING) for the notice
and [LICENSE](LICENSE) for the full license text.
