// ─────────────────────────────────────────────────────────────
//  EDIT YOUR SITE HERE. Everything on the page comes from this file.
//  Wording and image paths are carried over from the original site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Julian Robinson",
  greeting: "Hi, my name is Julian",
  intro: "I am a software developer experienced in Java, Web Development, and AWS.",
  email: "julian.robinson2100@gmail.com",
  // Drop a PDF in /public (e.g. public/resume.pdf) and set this to "resume.pdf".
  // Leave as null to hide the Resume link.
  resume: null,
  links: [
    { label: "GitHub", url: "https://github.com/JulianRobinson/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/julian-r-78a036134/" },
  ],
};

// Image paths are relative to /public. Copy your old site's `images/` folder
// into `public/images/` and every path below will resolve.
export const bannerImage = "images/pic07.jpg";

// Each project gets its own page at  #/project/<slug>  and an entry in the nav dropdown.
//   blurb      – short text shown on the home page
//   tagline    – text under the title on the project page
//   sections   – headed paragraphs (Project Description, My Role, ...)
//   codeUrl    – optional "Click Here to See Code!" link
//   gallery    – screenshots: image, title, caption, optional link
export const projects = [
  {
    slug: "zoom-to-s3",
    title: "Zoom To S3",
    thumb: "images/Screenshots/ZoomToS3/zoom_to_s3_cover.png",
    blurb:
      "A nifty tool that helps save space on Zoom by utilizing the AWS SDK to upload recordings to Amazon Web Services S3.",
    subtitle: "Internal Command Line Tool",
    tagline:
      "A nifty tool that helps save space on Zoom by utilizing the AWS SDK to upload recordings to Amazon Web Services S3.",
    sections: [
      {
        heading: "Project Description",
        text:
          "A TypeScript command-line tool that downloads Zoom cloud recordings and transcripts through the Zoom API, uploads them to an Amazon S3 bucket with multipart uploads, and tracks every file in SQLite so nightly cron runs never upload the same recording twice.",
      },
      {
        heading: "My Role",
        text:
          "As the primary developer, I started by connecting the two integral APIs: Zoom Developer Platform API, and the AWS SDK for JavaScript. I obtained credentials for both, then specified an AWS bucket name and region. An important part of this was idempotency, as sometimes there will be overlap in the uploads. It's essential that we don't duplicate the recordings when uploading.",
      },
    ],
    gallery: [
      {
        image: "images/Screenshots/ZoomToS3/zoom_to_s3_codeSnippet.png",
        title: "Code Snippet",
        caption: "Basic structure of the Upload object",
        link: { label: "See code on GitHub", url: "https://github.com/360works/zoom-to-s3" },
      },
      {
        image: "images/Screenshots/ZoomToS3/zoom_to_s3_zoom_app.png",
        title: "Zoom App",
        caption:
          "Zoom Developer Dashboard app",
      },
    ],
  },
  {
    slug: "client-hosting-portal",
    title: "Client Hosting Portal",
    thumb: "images/Screenshots/HostingPortal/Home.png",
    blurb:
      "React and Next.JS based User-Friendly Interface for managing FileMaker Servers hosted with AWS.",
    subtitle: "Front-End: 360Works Cloud",
    tagline:
      "React and Next.JS based User-Friendly Interface for managing FileMaker Servers hosted with AWS.",
    sections: [
      {
        heading: "Project Description",
        text:
          "360Works Cloud is a commercial web platform that provides global FileMaker hosting services, data migration, and browser-based remote access solutions for businesses. The site functions as both a marketing site and a customer entry point, highlighting 360Works’ infrastructure, pricing, and product offerings.",
      },
      {
        heading: "My Role",
        text:
          "As one of the front-end developers, I transformed high-fidelity design mockups into responsive, production-ready React pages. My work focused on delivering a polished, performant user experience that adapts seamlessly across devices and screen sizes.",
      },
    ],
    gallery: [
      {
        image: "images/Screenshots/HostingPortal/Home.png",
        title: "Home",
        caption: "Home page of the website.",
        link: { label: "See it Live at 360works.cloud", url: "https://360works.cloud" },
      },
      {
        image: "images/Screenshots/HostingPortal/Dashboard.png",
        title: "Dashboard",
        caption:
          "This is the screen the user sees upon login. Easily accessible menus for navigation, and simple grid based design for quality of life.",
      },
      {
        image: "images/Screenshots/HostingPortal/Detail.png",
        title: "Detail View",
        caption:
          "Detail view of a client's server information. Provides a panel of buttons to perform server maintenance operations.",
      },
      {
        image: "images/Screenshots/HostingPortal/Skyscraper.png",
        title: "Skyscraper",
        caption: "List of Skyscraper users, including tools to manage their workstation.",
      },
    ],
  },
  {
    slug: "filezipper",
    title: "FileZipper",
    thumb: "images/pic02.jpg",
    blurb:
      "Command line utility built in Java for compressing and uploading a file to Amazon S3.",
    subtitle: "Back-End: File Compression and Uploader Tool",
    tagline:
      "A command-line tool built in Java that compresses a directory or file and streams it to a destination bucket on AWS S3.",
    sections: [
      {
        heading: "Project Description",
        text:
          "FileZipper is a command line tool that zips a file or folder/directory, then sends it using Java Streams to a specified Amazon Web Services Simple Storage Service bucket. It is cross-platform, and works in Linux/Unix, Mac OS, and Windows operating systems.",
      },
      {
        heading: "My Role",
        text:
          "As the sole developer of this tool, I leveraged preexisting internal libraries to build FileZipper. The logic for streaming was mostly completed, so my work included implementing a user-friendly system for accepting arguments, and a robust file/folder zipping method. This system is being reused in the 360Works.cloud backend to facilitate keeping records of FileMaker Server backups.",
      },
    ],
    // NOTE: your original site used A.png for all four of these. Swap in
    // the real screenshots when you have them (e.g. B.png, C.png, D.png).
    gallery: [
      {
        image: "images/Screenshots/FileZipper/A.png",
        title: "FileZipper Arguments",
        caption: "Example of how to kick off the tool.",
      },
      {
        image: "images/Screenshots/FileZipper/A.png",
        title: "In Progress",
        caption: "This is what the command-line user sees while the file is compressing and uploading.",
      },
      {
        image: "images/Screenshots/FileZipper/A.png",
        title: "Command Line Result",
        caption: "The output of the tool when the compression and upload operations are completed.",
      },
      {
        image: "images/Screenshots/FileZipper/A.png",
        title: "AWS S3 Result",
        caption: "The result of uploading to a specified S3 bucket.",
      },
    ],
  },
  {
    slug: "card-memory-game",
    title: "Card Memory Game",
    thumb: "images/Start.PNG",
    blurb: "Interactive card memory game built with JavaFX.",
    subtitle: null,
    tagline: "A memory card game built using Java FX.",
    codeUrl: "https://github.com/JulianRobinson/card-game",
    sections: [
      {
        heading: null,
        text:
          "The user is presented with a board of 8 pairs of cards. The user is tasked with getting 3 matches in a row in order to win the game. The user can quit using the button on the bottom left side of the window at any time. The user clicks two different cards, and the interface tells the user whether they made a match or not. The interface also keeps track of how many consecutive matches the user has made. See images below.",
      },
    ],
    gallery: [
      {
        image: "images/Start.PNG",
        title: "Start of Game",
        caption: "This image shows the starting point of the game, before the user clicks any cards.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/card-game" },
      },
      {
        image: "images/BeforeMatch.PNG",
        title: "Before a Match",
        caption:
          "This image shows what the board looks like after the user clicks a card, but before a match.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/card-game" },
      },
      {
        image: "images/Win.PNG",
        title: "Win Screen",
        caption:
          "This image shows the winning screen when the player successfully matches 3 pairs of cards.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/card-game" },
      },
    ],
  },
  {
    slug: "custom-shell",
    title: "Custom Shell",
    thumb: "images/myShellPrompt.png",
    blurb: "Custom Linux shell command line built in C++.",
    subtitle: null,
    tagline: "Custom Linux shell command line in C++.",
    codeUrl: "https://github.com/JulianRobinson/Custom-Shell",
    sections: [
      {
        heading: null,
        text:
          "Custom Linux Command Line Shell in C++. Takes in commands using the pipe \"|\" character and gives the output. Utilizes the dup2 and fork() functions to execute the commands given. When the user enters \"exit\" the program terminates.",
      },
    ],
    gallery: [
      {
        image: "images/myShellPrompt.png",
        title: "Shell Prompt",
        caption: "The shell prompts the user for input.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/Custom-Shell" },
      },
      {
        image: "images/CustomCommands.png",
        title: "Custom Commands Using Pipe",
        caption:
          "The user inputs commands that use the pipe character. Output is piped from one command to the next.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/Custom-Shell" },
      },
      {
        image: "images/myShellExit.png",
        title: "Exit Shell",
        caption: "To exit the shell, the user inputs the \"exit\" command.",
        link: { label: "See Code", url: "https://github.com/JulianRobinson/Custom-Shell" },
      },
    ],
  },
];
