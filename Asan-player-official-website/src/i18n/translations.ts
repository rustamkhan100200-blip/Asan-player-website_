import type { Locale } from '../types/platform';

export interface UiStrings {
  nav: {
    home: string;
    features: string;
    videoPlayer: string;
    musicPlayer: string;
    aiSubtitles: string;
    learningTools: string;
    mediaStudio: string;
    privacySecurity: string;
    screenshots: string;
    downloads: string;
    releases: string;
    faq: string;
    support: string;
    privacyPolicy: string;
    termsOfService: string;
    downloadCta: string;
  };
  common: {
    downloadForAndroid: string;
    downloadUnavailable: string;
    offlineBadge: string;
    onlineAiBadge: string;
    hybridBadge: string;
    verifiedRelease: string;
    externalSource: string;
    directDownloadLabel: string;
    noAccountRequired: string;
    size: string;
    version: string;
    releaseDate: string;
    minAndroid: string;
    sha256: string;
    notPublishedYet: string;
    exploreAllFeatures: string;
    viewReleaseHistory: string;
    learnMore: string;
    searchFeatures: string;
    allCategories: string;
    lightMode: string;
    darkMode: string;
    copied: string;
    copy: string;
    loading: string;
  };
  categories: Record<string, { label: string; subtitle: string }>;
  home: {
    eyebrow: string;
    heroNote: string;
    latestReleaseLabel: string;
    highlightsTitle: string;
    highlightsSubtitle: string;
    explorerPreviewTitle: string;
    explorerPreviewSubtitle: string;
    installTitle: string;
    installSubtitle: string;
    faqTitle: string;
    screenshotsTitle: string;
    screenshotsEmpty: string;
  };
  downloads: {
    title: string;
    subtitle: string;
    safeUpgradeTitle: string;
    safeUpgradeBody: string;
    installStepsTitle: string;
    steps: { title: string; detail: string }[];
    packageInfoTitle: string;
  };
}

export const UI_TRANSLATIONS: Record<Locale, UiStrings> = {
  en: {
    nav: {
      home: 'Home',
      features: 'All Features',
      videoPlayer: 'Video Player',
      musicPlayer: 'Music Player',
      aiSubtitles: 'AI Subtitles',
      learningTools: 'Learning Tools',
      mediaStudio: 'Media Studio',
      privacySecurity: 'Privacy & Vault',
      screenshots: 'Screenshots',
      downloads: 'Downloads',
      releases: 'Releases',
      faq: 'FAQ',
      support: 'Support',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      downloadCta: 'Download APK',
    },
    common: {
      downloadForAndroid: 'Download for Android',
      downloadUnavailable: 'APK Unavailable',
      offlineBadge: '100% Offline',
      onlineAiBadge: 'Internet & AI Service Required',
      hybridBadge: 'Offline + Optional AI',
      verifiedRelease: 'Official Android APK',
      externalSource: 'Direct Google Drive APK',
      directDownloadLabel: 'Direct Google Drive',
      noAccountRequired: 'No login required · Direct Android APK',
      size: 'APK Size',
      version: 'Version',
      releaseDate: 'Release Date',
      minAndroid: 'Compatibility',
      sha256: 'SHA-256 Checksum',
      notPublishedYet: 'Current Release',
      exploreAllFeatures: 'Explore All Features',
      viewReleaseHistory: 'Release History',
      learnMore: 'Details',
      searchFeatures: 'Search features, codecs, learning tools...',
      allCategories: 'All Categories',
      lightMode: 'Light Theme',
      darkMode: 'Dark Theme',
      copied: 'Copied',
      copy: 'Copy',
      loading: 'Loading...',
    },
    categories: {
      video: {
        label: 'Video Player',
        subtitle: 'Media3 / ExoPlayer decoding, touch gestures, speed & pitch control, A-B loop, PiP, and background audio.',
      },
      music: {
        label: 'Music Player',
        subtitle: 'Local music library, custom equalizer bands, Bass & Volume Boost, visualizer, and synchronized LRC lyrics.',
      },
      ai: {
        label: 'AI Subtitles & Translation',
        subtitle: 'Automatic subtitle generation and AI translation across English, Dari, and Pashto (requires internet).',
      },
      subtitles: {
        label: 'Subtitle Studio & RTL',
        subtitle: 'Offline SRT/VTT import & export, manual editing, timing sync, styling, and native RTL rendering.',
      },
      learning: {
        label: 'Learning Tools',
        subtitle: 'Scene Notebook with timestamps, Smart Timeline chapters, Learning Mode A-B sessions, and offline Scene Finder.',
      },
      media_studio: {
        label: 'Media Studio',
        subtitle: 'On-device Video to M4A audio extraction and precision MP4 video trimming without cloud uploads.',
      },
      privacy: {
        label: 'Privacy & Vault',
        subtitle: 'Hide personal videos in a PIN and Android biometric-protected Private Vault.',
      },
      file_management: {
        label: 'Library & Storage',
        subtitle: 'Smart Media Library, File Explorer, Media Inspector, SHA-256 Duplicate Finder, Recycle Bin, and local backup.',
      },
      personalization: {
        label: 'Personalization',
        subtitle: 'Warm Cinema dark/light themes, custom accent colors, toolbar customization, and EN/Dari/Pashto UI.',
      },
    },
    home: {
      eyebrow: 'Official Android Media Platform',
      heroNote: 'Direct Android APK download · No website account required',
      latestReleaseLabel: 'Latest Official Android Release',
      highlightsTitle: 'Engineered for Every Frame, Track, and Study Session',
      highlightsSubtitle:
        'Explore the complete Asan Player ecosystem—clearly distinguishing 100% offline playback utilities from internet-connected AI subtitle translation.',
      explorerPreviewTitle: 'Interactive Feature Catalog',
      explorerPreviewSubtitle: 'Filter capabilities by module or inspect offline vs online AI requirements.',
      installTitle: 'Direct Android Installation & Safe Upgrades',
      installSubtitle:
        'Install directly on Android 7.0+ devices and upgrade seamlessly without losing notes, playlists, or vault items.',
      faqTitle: 'Frequently Asked Questions',
      screenshotsTitle: 'Real Application Screenshots',
      screenshotsEmpty:
        'Real device screenshots can be added directly in the static site configuration file.',
    },
    downloads: {
      title: 'Android APK Download Center',
      subtitle:
        'Download the official Asan Player Android package directly without login. Upgrade over your existing installation to preserve all local libraries, notes, and playlists.',
      safeUpgradeTitle: 'Safe In-Place Upgrade Guarantee',
      safeUpgradeBody:
        'Never uninstall Asan Player before updating. Official signed updates share the same Android applicationId and signing certificate so Room databases, playlists, bookmarks, Scene Notebook notes, and preferences remain intact.',
      installStepsTitle: 'How to Install on Android',
      steps: [
        {
          title: '1. Download Official APK',
          detail: 'Tap "Download for Android" to save the official APK package directly to your device.',
        },
        {
          title: '2. Allow Installation from Browser',
          detail: 'Open the downloaded APK and grant "Allow from this source" if prompted by Android.',
        },
        {
          title: '3. Install or Update Directly',
          detail: 'Tap Install (or Update if already installed) without uninstalling your previous version.',
        },
        {
          title: '4. Grant Local Media Access',
          detail: 'Open Asan Player and approve Android Scoped Storage access to discover local videos and music.',
        },
      ],
      packageInfoTitle: 'Package & Compatibility Specifications',
    },
  },
  fa: {
    nav: {
      home: 'صفحه اصلی',
      features: 'همه امکانات',
      videoPlayer: 'پخش ویدیو',
      musicPlayer: 'پخش موزیک',
      aiSubtitles: 'زیرنویس هوشمند',
      learningTools: 'ابزار یادگیری',
      mediaStudio: 'استودیوی رسانه',
      privacySecurity: 'حریم خصوصی',
      screenshots: 'تصاویر برنامه',
      downloads: 'دانلودها',
      releases: 'تاریخچه نسخه‌ها',
      faq: 'سوالات متداول',
      support: 'پشتیبانی',
      privacyPolicy: 'سیاست حریم خصوصی',
      termsOfService: 'شرایط استفاده',
      downloadCta: 'دانلود APK',
    },
    common: {
      downloadForAndroid: 'دانلود برای اندروید',
      downloadUnavailable: 'لینک APK فعال نیست',
      offlineBadge: '۱۰۰٪ آفلاین',
      onlineAiBadge: 'نیازمند اینترنت و سرویس AI',
      hybridBadge: 'آفلاین + هوش مصنوعی اختیاری',
      verifiedRelease: 'نسخه رسمی اندروید',
      externalSource: 'لینک مستقیم گوگل درایو',
      directDownloadLabel: 'گوگل درایو مستقیم',
      noAccountRequired: 'بدون نیاز به ثبت‌نام · دانلود مستقیم اندروید',
      size: 'حجم فایل APK',
      version: 'نسخه',
      releaseDate: 'تاریخ انتشار',
      minAndroid: 'سازگاری اندروید',
      sha256: 'کد تأیید SHA-256',
      notPublishedYet: 'نسخه فعلی',
      exploreAllFeatures: 'مشاهده همه امکانات',
      viewReleaseHistory: 'تاریخچه نسخه‌ها',
      learnMore: 'جزئیات',
      searchFeatures: 'جستجو در امکانات، کدک‌ها، ابزارهای یادگیری...',
      allCategories: 'همه دسته‌ها',
      lightMode: 'تم روشن',
      darkMode: 'تم تاریک',
      copied: 'کپی شد',
      copy: 'کپی',
      loading: 'در حال بارگذاری...',
    },
    categories: {
      video: {
        label: 'پخش‌کننده ویدیو',
        subtitle: 'پخش با Media3 / ExoPlayer، ژست‌های لمسی، کنترل سرعت بدون تغییر صدا، تکرار A-B و تصویر در تصویر.',
      },
      music: {
        label: 'پخش‌کننده موزیک',
        subtitle: 'کتابخانه موزیک محلی، اکولایزر حرفه‌ای، تقویت بیس و صدا، ویژوالایزر و متن همگام LRC.',
      },
      ai: {
        label: 'زیرنویس هوشمند و ترجمه',
        subtitle: 'تولید خودکار زیرنویس و ترجمه هوش مصنوعی میان انگلیسی، دری و پشتو (نیازمند اینترنت).',
      },
      subtitles: {
        label: 'استودیوی زیرنویس و RTL',
        subtitle: 'ورود و خروج SRT/VTT، ویرایش دستی، همگام‌سازی زمان و نمایش دقیق راست‌به‌چپ.',
      },
      learning: {
        label: 'ابزارهای هوشمند یادگیری',
        subtitle: 'دفترچه صحنه با زمان دقیق، تایم‌لاین هوشمند، حالت یادگیری A-B و جستجوی آفلاین صحنه‌ها.',
      },
      media_studio: {
        label: 'استودیوی رسانه',
        subtitle: 'استخراج صوت M4A از ویدیو و برش دقیق کلیپ MP4 به صورت کاملاً محلی روی گوشی.',
      },
      privacy: {
        label: 'صندوق خصوصی و امنیت',
        subtitle: 'مخفی‌سازی ویدیوهای شخصی با رمز PIN و اثر انگشت / بیومتریک اندروید.',
      },
      file_management: {
        label: 'کتابخانه و مدیریت حافظه',
        subtitle: 'مرورگر پوشه‌ها، بازرس رسانه، یابنده فایل تکراری SHA-256، سطل بازیافت و پشتیبان‌گیری محلی.',
      },
      personalization: {
        label: 'شخصی‌سازی و تم‌ها',
        subtitle: 'طراحی Warm Cinema تاریک و روشن، رنگ‌های تاکیدی، تنظیم نوار ابزار و رابط دری/پشتو/انگلیسی.',
      },
    },
    home: {
      eyebrow: 'پلتفرم رسمی رسانه‌ای اندروید',
      heroNote: 'دانلود مستقیم APK اندروید · بدون نیاز به حساب کاربری',
      latestReleaseLabel: 'آخرین نسخه رسمی اندروید',
      highlightsTitle: 'ساخته‌شده برای هر فریم، هر آهنگ و هر جلسه یادگیری',
      highlightsSubtitle:
        'مجموعه کامل امکانات آسان پلیر را ببینید—با تفکیک شفاف میان ابزارهای ۱۰۰٪ آفلاین و ترجمه هوش مصنوعی آنلاین.',
      explorerPreviewTitle: 'کاوشگر تعاملی امکانات',
      explorerPreviewSubtitle: 'امکانات را بر اساس بخش فیلتر کنید و نیاز اینترنتی هر بخش را بررسی نمایید.',
      installTitle: 'نصب مستقیم روی اندروید و آپدیت بدون از دست رفتن داده‌ها',
      installSubtitle:
        'روی اندروید ۷.۰ و بالاتر نصب کنید و هنگام آپدیت بدون حذف نسخه قبلی تمام یادداشت‌ها و پلی‌لیست‌ها را حفظ نمایید.',
      faqTitle: 'سوالات متداول',
      screenshotsTitle: 'تصاویر واقعی برنامه',
      screenshotsEmpty:
        'تصاویر واقعی برنامه را می‌توان از طریق فایل پیکربندی ایستا اضافه کرد.',
    },
    downloads: {
      title: 'مرکز دانلود APK اندروید',
      subtitle:
        'فایل رسمی آسان پلیر را مستقیماً و بدون نیاز به ورود دانلود کنید. برای حفظ تمام داده‌ها، نسخه جدید را روی نسخه قبلی نصب کنید.',
      safeUpgradeTitle: 'تضمین آپدیت امن بدون حذف اطلاعات',
      safeUpgradeBody:
        'هرگز پیش از آپدیت، آسان پلیر را حذف (Uninstall) نکنید. نسخه‌های رسمی با شناسه برنامه و گواهی امضای یکسان منتشر می‌شوند تا پلی‌لیست‌ها، یادداشت‌ها و تنظیمات شما کاملاً حفظ شوند.',
      installStepsTitle: 'راهنمای نصب روی اندروید',
      steps: [
        {
          title: '۱. دانلود فایل رسمی APK',
          detail: 'دکمه «دانلود برای اندروید» را بزنید تا بسته نصب رسمی روی دستگاه ذخیره شود.',
        },
        {
          title: '۲. فعال‌سازی اجازه نصب از مرورگر',
          detail: 'فایل APK را باز کنید و در صورت درخواست اندروید گزینه «اجازه از این منبع» را فعال نمایید.',
        },
        {
          title: '۳. نصب یا به‌روزرسانی مستقیم',
          detail: 'بدون حذف نسخه قبلی روی نصب یا به‌روزرسانی بزنید تا داده‌های محلی حفظ شوند.',
        },
        {
          title: '۴. تأیید دسترسی رسانه‌های محلی',
          detail: 'آسان پلیر را باز کنید و دسترسی استاندارد حافظه اندروید را برای شناسایی ویدیوها و موزیک‌ها تأیید کنید.',
        },
      ],
      packageInfoTitle: 'مشخصات بسته و سازگاری اندروید',
    },
  },
  ps: {
    nav: {
      home: 'کورپاڼه',
      features: 'ټولې ځانګړتیاوې',
      videoPlayer: 'ویډیو پلییر',
      musicPlayer: 'میوزیک پلییر',
      aiSubtitles: 'هوښیار فرعي سرلیک',
      learningTools: 'د زده‌کړې وسیلې',
      mediaStudio: 'میډیا سټوډیو',
      privacySecurity: 'محرمیت او خزانه',
      screenshots: 'انځورونه',
      downloads: 'ډاونلوډ',
      releases: 'نسخې',
      faq: 'پوښتنې',
      support: 'ملاتړ',
      privacyPolicy: 'د محرمیت تګلاره',
      termsOfService: 'د کارونې شرایط',
      downloadCta: 'APK ډاونلوډ',
    },
    common: {
      downloadForAndroid: 'د انډرایډ لپاره ډاونلوډ',
      downloadUnavailable: 'APK چمتو نه دی',
      offlineBadge: '۱۰۰٪ آفلاین',
      onlineAiBadge: 'انټرنیټ او AI سرور اړین دی',
      hybridBadge: 'آفلاین + اختیاري AI',
      verifiedRelease: 'رسمي انډرایډ APK',
      externalSource: 'د ګوګل ډرایو مستقیم لینک',
      directDownloadLabel: 'مستقیم ګوګل ډرایو',
      noAccountRequired: 'حساب ته اړتیا نشته · مستقیم انډرایډ APK',
      size: 'د APK اندازه',
      version: 'نسخه',
      releaseDate: 'د خپرېدو نېټه',
      minAndroid: 'انډرایډ مطابقت',
      sha256: 'SHA-256 چک‌سم',
      notPublishedYet: 'اوسنۍ نسخه',
      exploreAllFeatures: 'ټولې ځانګړتیاوې وګورئ',
      viewReleaseHistory: 'د نسخو تاریخچه',
      learnMore: 'جزییات',
      searchFeatures: 'ځانګړتیاوې، کوډیکونه، د زده‌کړې وسیلې ولټوئ...',
      allCategories: 'ټولې برخې',
      lightMode: 'روښانه بڼه',
      darkMode: 'تیاره بڼه',
      copied: 'کاپي شو',
      copy: 'کاپي',
      loading: 'بارېږي...',
    },
    categories: {
      video: {
        label: 'ویډیو پلییر',
        subtitle: 'Media3 / ExoPlayer ډیکوډینګ، لمسي اشارې، د سرعت کنټرول، A-B تکرار او Picture-in-Picture.',
      },
      music: {
        label: 'میوزیک پلییر',
        subtitle: 'محلي میوزیک کتابتون، اکولایزر، باس او غږ پیاوړتیا، ویژوالایزر او همغږي LRC شعرونه.',
      },
      ai: {
        label: 'هوښیار فرعي سرلیک او ژباړه',
        subtitle: 'اتوماتیک فرعي سرلیکونه او د انګلیسي، دري او پښتو ترمنځ ژباړه (انټرنیټ اړین دی).',
      },
      subtitles: {
        label: 'د فرعي سرلیک سټوډیو او RTL',
        subtitle: 'آفلاین SRT/VTT واردول او صادرول، لاسي سمون، وخت برابرول او دقیق RTL ښودنه.',
      },
      learning: {
        label: 'د زده‌کړې هوښیارې وسیلې',
        subtitle: 'د صحنې کتابچه، هوښیار ټایم‌لاین، د زده‌کړې A-B حالت او د صحنو آفلاین لټون.',
      },
      media_studio: {
        label: 'میډیا سټوډیو',
        subtitle: 'په خپله وسیله کې له ویډیو څخه M4A غږ استخراج او د MP4 ویډیوګانو دقیق پرې کول.',
      },
      privacy: {
        label: 'محرمیت او خصوصي خزانه',
        subtitle: 'شخصي ویډیوګانې د PIN او انډرایډ بایومتریک قلف لاندې خوندي وساتئ.',
      },
      file_management: {
        label: 'کتابتون او حافظې مدیریت',
        subtitle: 'د فایلونو مدیر، میډیا پلټونکی، SHA-256 تکراري فایل موندونکی، سطل او محلي بیک‌اپ.',
      },
      personalization: {
        label: 'شخصي کول او تیمونه',
        subtitle: 'Warm Cinema تیاره او روښانه بڼې، د خوښې رنګونه، د کنټرول بار تنظیم او درې ژبې.',
      },
    },
    home: {
      eyebrow: 'د انډرایډ رسمي میډیا پلتفرم',
      heroNote: 'مستقیم انډرایډ APK ډاونلوډ · هیڅ حساب ته اړتیا نشته',
      latestReleaseLabel: 'وروستۍ رسمي انډرایډ نسخه',
      highlightsTitle: 'د هر فریم، هرې سندرې او هرې زده‌کړې لپاره جوړ شوی',
      highlightsSubtitle:
        'د اسان پلییر بشپړې ځانګړتیاوې وګورئ—د ۱۰۰٪ آفلاین وسیلو او انټرنیټي هوش مصنوعي ژباړې روښانه توپیر سره.',
      explorerPreviewTitle: 'د ځانګړتیاوو تعاملي کتلوګ',
      explorerPreviewSubtitle: 'برخې فلټر کړئ او وګورئ کومې وسیلې آفلاین یا آنلاین کار کوي.',
      installTitle: 'په انډرایډ کې مستقیم نصب او خوندي تازه کول',
      installSubtitle:
        'په انډرایډ ۷.۰ یا لوړو وسایلو کې یې نصب کړئ او پرته له معلوماتو له لاسه ورکولو تازه کړئ.',
      faqTitle: 'عامې پوښتنې',
      screenshotsTitle: 'د اپلیکیشن ریښتیني انځورونه',
      screenshotsEmpty:
        'د اپلیکیشن ریښتیني انځورونه د ثابت ترتیب فایل له لارې اضافه کېدلی شي.',
    },
    downloads: {
      title: 'د انډرایډ APK ډاونلوډ مرکز',
      subtitle:
        'د اسان پلییر رسمي انډرایډ APK پرته له ننوتلو مستقیم ډاونلوډ کړئ. د معلوماتو ساتلو لپاره نوی APK پر پخواني نصب کړئ.',
      safeUpgradeTitle: 'د معلوماتو ساتلو خوندي تازه کول',
      safeUpgradeBody:
        'د تازه کولو دمخه هیڅکله اسان پلییر مه حذف کوئ. رسمي لاسلیک شوې نسخې ورته applicationId او سند کاروي ترڅو ټول پلی‌لیسټونه او یادښتونه خوندي پاتې شي.',
      installStepsTitle: 'په انډرایډ کې د نصب لارښود',
      steps: [
        {
          title: '۱. رسمي APK ډاونلوډ کړئ',
          detail: '«د انډرایډ لپاره ډاونلوډ» تڼۍ ووهئ ترڅو رسمي APK ستاسو وسیله کې خوندي شي.',
        },
        {
          title: '۲. له براوزر څخه نصب ته اجازه ورکړئ',
          detail: 'فایل پرانیزئ او که انډرایډ غوښتنه وکړي «له دې سرچینې اجازه ورکړئ» فعال کړئ.',
        },
        {
          title: '۳. مستقیم نصب یا تازه کړئ',
          detail: 'د پخوانۍ نسخې له حذف کولو پرته نصب یا تازه کړئ.',
        },
        {
          title: '۴. محلي میډیا ته اجازه ورکړئ',
          detail: 'اسان پلییر پرانیزئ او محلي ویډیوګانو او موزیک ته د لاسرسي اجازه ورکړئ.',
        },
      ],
      packageInfoTitle: 'د اپلیکیشن او مطابقت مشخصات',
    },
  },
};
