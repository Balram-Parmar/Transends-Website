
export const features = [
    {
        icon: 'offline',
        title: 'Fully offline',
        text: 'No server, no cloud, no sign-in. Your files never leave the local network.',
    },
    {
        icon: 'discovery',
        title: 'Finds devices for you',
        text: 'Nearby computers appear on their own. There is no IP address to type in.',
    },
    {
        icon: 'parallel',
        title: 'Fast by design',
        text: 'Files are split into chunks and fetched in parallel to use the bandwidth your network has.',
    },
    {
        icon: 'secure',
        title: 'Encrypted in transit',
        text: 'Every transfer runs over a locally generated HTTPS connection between the two devices.',
    },
    {
        icon: 'limits',
        title: 'No limits',
        text: 'No file-size caps and no recompression. Files arrive exactly as you sent them.',
    },
    {
        icon: 'resilient',
        title: 'Recovers from hiccups',
        text: 'A failed chunk retries automatically instead of restarting the whole transfer.',
    },
];

export const steps = [
    {
        title: 'Discover',
        text: 'Each app announces itself on the network every second, so nearby devices show up right away.',
    },
    {
        title: 'Select',
        text: 'Click a device, then pick one or more files with your system file dialog.',
    },
    {
        title: 'Confirm',
        text: 'The other person sees the file list and chooses to accept or reject it.',
    },
    {
        title: 'Transfer',
        text: 'Bytes stream over HTTPS in parallel ranges, written straight to disk with live progress.',
    },
];

export const REPO_URL = 'https://github.com/Balram-Parmar/transend.ts';

const RELEASES_REPO = 'Balram-Parmar/transend.space';
export const RELEASES_URL = `https://github.com/${RELEASES_REPO}/releases`;
export const RELEASES_API =
    `https://api.github.com/repos/${RELEASES_REPO}/releases/latest`;
