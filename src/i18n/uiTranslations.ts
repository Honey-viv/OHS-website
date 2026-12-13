import type { ProjectCategory } from '../data/siteData';
import type { PageId } from '../utils/navigation';
import type { Language } from './types';

export interface UiTranslations {
  brand: {
    companyName: string;
    ownerName: string;
    ownerTitle: string;
    tagline: string;
    liveLogoAria: string;
    staticLogoAria: string;
    goHomeAria: string;
  };
  navbar: {
    links: Record<PageId, string>;
    contactCta: string;
    currentPageBadge: string;
    switchToLight: string;
    switchToDark: string;
    openMenu: string;
    closeMenu: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
    languageLabel: string;
  };
  home: {
    heroHeadlinePrefix: string;
    heroHeadlineAccent: string;
    heroIntro: string;
    exploreServices: string;
    contactUs: string;
    quickDeskJump: string;
    coreDirectoryEyebrow: string;
    coreDirectoryHeading: string;
    viewFullDirectory: string;
    carouselRegionAria: string;
    carouselProgressAria: string;
    carouselTablistAria: string;
    carouselShowServiceAria: (num: string, title: string) => string;
    carouselExploreDetails: string;
    carouselRequestWork: string;
    carouselPrevAria: string;
    carouselNextAria: string;
    afterHoursBullet1: string;
    afterHoursBullet2: string;
    afterHoursHeading: string;
    afterHoursBody: string;
    afterHoursCta: string;
    whyChooseEyebrow: string;
    whyChooseHeading: string;
    bottomBannerHeading: string;
    bottomBannerBody: string;
    meetTheTeam: string;
    call: string;
    whatsapp: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    missionHeading: string;
    missionP1: string;
    missionP2Before: string;
    missionP2Brand: string;
    missionP2After: string;
    missionBullets: [string, string, string, string];
    whyNameHeading: string;
    whyNameBody: string;
    proprietorLabel: string;
    founderEyebrow: string;
    founderQuote: string;
    founderP1: string;
    founderP2: string;
    founderP3Before: string;
    founderP3Highlight: string;
    founderP3After: string;
    connectWithUs: string;
    teamEyebrow: string;
    teamHeading: string;
    teamIntro: string;
    operationsLeadLabel: string;
    valuesEyebrow: string;
    valuesHeading: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    jumpButton: string;
    jumpMenuAria: (current: string) => string;
    quickDirectoryTitle: string;
    quickDirectorySubtitle: string;
    quickDirectoryAria: string;
    serviceSectionsAria: string;
    serviceLabelPrefix: string;
    whatIsIncluded: string;
    checklistPrompt: string;
    whatsappForService: string;
    contactUs: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    intro: string;
    filterAria: string;
    categoryLabels: Record<ProjectCategory, string>;
    viewDeliverables: string;
    requestSimilar: string;
    closeDetailsAria: string;
    deliverablesHeading: string;
    outcomePrefix: string;
    close: string;
    requestSimilarWork: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    intro: string;
    feedbackEyebrow: string;
    reviewsHeading: string;
    ratingSummary: string;
    starsAria: (rating: number) => string;
    shareEyebrow: string;
    shareHeading: string;
    shareIntro: string;
    nameLabel: string;
    namePlaceholder: string;
    roleLabel: string;
    rolePlaceholder: string;
    serviceLabel: string;
    ratingLabel: string;
    quoteLabel: string;
    quotePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    submittedSuccess: string;
    pendingBadge: string;
    faqEyebrow: string;
    faqHeading: string;
    faqIntro: string;
    bottomPromptHeading: string;
    bottomPromptBody: string;
    contactUs: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    directChannelsEyebrow: string;
    supportBadgeSuffix: string;
    channelsHeading: string;
    phoneWhatsappLabel: string;
    whatsapp: string;
    callNow: string;
    emailAddressLabel: string;
    operatingHoursLabel: string;
    instantInquiryEyebrow: string;
    quickWhatsAppHeading: string;
    quickWhatsAppIntro: string;
    openWhatsAppHidden: string;
    yourNameLabel: string;
    yourNamePlaceholder: string;
    selectServiceLabel: string;
    sendToDeskLabel: string;
    shortMessageLabel: string;
    shortMessagePlaceholder: string;
    submitButton: string;
    readyHeading: (desk: string) => string;
    readyPreparedFor: string;
    readyFallbackHint: string;
    openPreFilledChat: string;
    visitOfficesEyebrow: string;
    locationsHeading: string;
    getDirections: string;
    viewOnMap: string;
    officeMapsHeading: string;
    twoLocationsBadge: string;
    selectMapAria: string;
    validationErrors: {
      fullName: string;
      service: string;
      message: string;
    };
  };
  footer: {
    aboutBeforeOwner: string;
    pagesHeading: string;
    coreServicesHeading: string;
    contactLocationsHeading: string;
    phoneWhatsappLabel: string;
    emailLabel: string;
    headOfficeLabel: string;
    branchOfficeLabel: string;
    websiteLabel: string;
    proprietorPrefix: string;
  };
  floating: {
    panelAria: string;
    quickInquiry: string;
    closePanelAria: string;
    whatsapp: string;
    call: string;
    toggleOpenAria: string;
    toggleCloseAria: string;
    buttonLabel: string;
  };
  auth: {
    signInButton: string;
    accountMenuAria: (email: string) => string;
    reminderAria: string;
    reminderMessage: string;
    reminderCta: string;
    reminderDismissAria: string;
    dropdownAria: string;
    tabListAria: string;
    signInTab: string;
    createAccountTab: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPasswordAria: string;
    hidePasswordAria: string;
    submitButton: string;
    signedInLabel: string;
    savedInquiriesHint: string;
    viewProfileButton: string;
    adminPortalButton: string;
    signOutButton: string;
    signedInToast: (email: string) => string;
    signedOutToast: string;
    dismissToastAria: string;
    forgotPasswordLink: string;
    resetHeading: string;
    resetSendIntro: string;
    resetVerifyIntro: string;
    sendResetCodeButton: string;
    sendingResetCodeButton: string;
    otpLabel: string;
    otpPlaceholder: string;
    newPasswordLabel: string;
    newPasswordPlaceholder: string;
    resetPasswordButton: string;
    resettingPasswordButton: string;
    backToSignIn: string;
    resendCodeButton: string;
    validation: {
      usernameRequired: string;
      usernameTooShort: string;
      emailRequired: string;
      emailInvalid: string;
      passwordRequired: string;
      passwordTooShort: string;
    };
  };
  profile: {
    eyebrow: string;
    heading: string;
    intro: string;
    signedOutTitle: string;
    signedOutBody: string;
    signedOutCta: string;
    memberSinceLabel: string;
    totalRequestsLabel: string;
    activeRequestsLabel: string;
    resolvedRequestsLabel: string;
    detailsHeading: string;
    detailsIntro: string;
    phoneLabel: string;
    phonePlaceholder: string;
    preferredOfficeLabel: string;
    officeNoneOption: string;
    officeGurugramOption: string;
    officeHimachalOption: string;
    saveProfileButton: string;
    savingProfileButton: string;
    profileSavedMessage: string;
    securityHeading: string;
    securityIntro: string;
    currentPasswordLabel: string;
    newPasswordLabel: string;
    updatePasswordButton: string;
    updatingPasswordButton: string;
    passwordUpdatedMessage: string;
    inquiriesHeading: string;
    inquiriesIntro: string;
    newInquiryButton: string;
    filterAll: string;
    statusNew: string;
    statusContacted: string;
    statusInProgress: string;
    statusResolved: string;
    statusClosed: string;
    statusDescNew: string;
    statusDescContacted: string;
    statusDescInProgress: string;
    statusDescResolved: string;
    statusDescClosed: string;
    inquiryIdLabel: string;
    submittedLabel: string;
    updatedLabel: string;
    assignedToTeamLabel: string;
    loadingInquiries: string;
    emptyInquiriesTitle: string;
    emptyInquiriesBody: string;
    emptyInquiriesCta: string;
    deskLabel: string;
    followUpWhatsapp: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiTranslations> = {
  en: {
    brand: {
      companyName: 'Odd Hours Solutions',
      ownerName: 'Mr. Satish Jarial',
      ownerTitle: 'Founder & Owner',
      tagline: 'COMMITMENT WITH EXCELLENCE',
      liveLogoAria: 'Odd Hours Solutions live 24×07×365 clock logo',
      staticLogoAria: 'Odd Hours Solutions 24×07×365 logo',
      goHomeAria: 'Odd Hours Solutions — Go to Home',
    },
    navbar: {
      links: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        projects: 'Projects',
        testimonials: 'Reviews & FAQ',
        contact: 'Contact',
        profile: 'My Profile',
        admin: 'Admin',
      },
      contactCta: 'Contact Us',
      currentPageBadge: 'Current',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      languageSwitcherAria: 'Switch website language',
      languageLabel: 'Language',
    },
    home: {
      heroHeadlinePrefix: 'Commitment with',
      heroHeadlineAccent: 'Excellence',
      heroIntro:
        'Odd Hours Solutions is your dependable neighborhood center for online portal service, career counselling, accurate typing work, accounting service, and custom school/college projects—backed by responsive, 24×07×365 support.',
      exploreServices: 'Explore Services',
      contactUs: 'Contact Us',
      quickDeskJump: 'QUICK DESK JUMP',
      coreDirectoryEyebrow: 'Core Service Directory',
      coreDirectoryHeading: 'Five specialized services under one roof.',
      viewFullDirectory: 'View Full Directory',
      carouselRegionAria: 'Core Services Slider',
      carouselProgressAria: 'Active service slide progress',
      carouselTablistAria: 'Choose a service slide',
      carouselShowServiceAria: (num, title) => `Show service ${num}: ${title}`,
      carouselExploreDetails: 'Explore Details',
      carouselRequestWork: 'Request Work',
      carouselPrevAria: 'Previous service',
      carouselNextAria: 'Next service',
      afterHoursBullet1: 'Clear checklist before you visit',
      afterHoursBullet2: 'Direct tracking with Mr. Satish Jarial',
      afterHoursHeading: 'Need help outside standard office hours?',
      afterHoursBody:
        'Whether it is a late-evening portal deadline, an urgent school or college project, or month-end business records, message us anytime and we will guide you on the exact documents needed.',
      afterHoursCta: 'Contact Us Now',
      whyChooseEyebrow: 'Why Choose Odd Hours Solutions',
      whyChooseHeading: 'Built around accuracy, punctuality, and human guidance.',
      bottomBannerHeading:
        'Ready to get your documentation, project, or counselling started?',
      bottomBannerBody:
        'Call or WhatsApp either of our 24×07×365 desks directly, or send a Quick WhatsApp Message from our Contact Us page.',
      meetTheTeam: 'Meet the Team',
      call: 'Call',
      whatsapp: 'WhatsApp',
    },
    about: {
      eyebrow: 'About Odd Hours Solutions',
      heading:
        'Dependable academic, citizen, and business support—built on personal accountability.',
      intro:
        'Odd Hours Solutions was founded with a straightforward purpose: to deliver 24×07×365 support across Gurugram and Himachal Pradesh—giving students, residents, and local entrepreneurs a trustworthy single desk where essential paperwork, guidance, and creative school work are completed with care and zero guesswork.',
      missionHeading: 'Our Mission',
      missionP1:
        'Navigating online government portals, preparing neat school projects, keeping shop accounts tidy, or choosing an academic stream after board exams can quickly become stressful—especially when deadlines fall outside standard business hours.',
      missionP2Before: 'At ',
      missionP2Brand: 'Odd Hours Solutions',
      missionP2After:
        ', we combine technical precision with genuine personal attention. From verifying every field on a citizen certificate to guiding a student through college applications, we stand behind every single submission that leaves our desk.',
      missionBullets: [
        'Online portal service & citizen documentation',
        'Structured student & job career counselling',
        'Error-free typing & professional formatting',
        'Small-business bookkeeping & school models',
      ],
      whyNameHeading: 'Why the name “Odd Hours Solutions”?',
      whyNameBody:
        'Real life does not always follow a 10-to-5 clock. Recruitment portals close at midnight, school practicals are announced on short notice, and shop owners only find time to review accounts after closing their shutters. Our name reflects our commitment to being dependable when others have already closed for the day.',
      proprietorLabel: 'PROPRIETOR',
      founderEyebrow: 'Founder’s Message',
      founderQuote:
        '“Good work is measured by the peace of mind it gives the person walking out our door.”',
      founderP1:
        'Welcome to Odd Hours Solutions. Over the years, I saw how frequently students missed opportunities due to confusing counselling timelines, residents faced repeated rejections over tiny clerical mistakes on online forms, and small business owners struggled to keep routine paperwork organized.',
      founderP2:
        'I started this center so every visitor—whether a Class 8 student needing a thoughtful science model, a graduate planning their career path, or a local citizen applying for an essential government certificate—receives unhurried, accurate, and dependable service.',
      founderP3Before: 'Our promise of ',
      founderP3Highlight: 'Commitment with Excellence',
      founderP3After:
        ' is personal. Thank you for trusting us with your important milestones and everyday documentation.',
      connectWithUs: 'Connect With Us',
      teamEyebrow: 'The People Behind Our Support',
      teamHeading: 'Meet Our Team',
      teamIntro:
        'A dedicated operations and coordination team ensuring every client request is tracked, verified, and completed on schedule.',
      operationsLeadLabel: 'Operations Lead',
      valuesEyebrow: 'Core Values & Standards',
      valuesHeading: 'The principles behind every assignment we take on.',
    },
    services: {
      eyebrow: 'Full Service Directory',
      heading: 'Every service we offer, clearly structured.',
      intro:
        'Use the Quick Service Directory to jump directly to online portal service, career counselling, typing work, accounting service, or school/college projects.',
      jumpButton: 'Jump',
      jumpMenuAria: (current) => `Jump to service menu (current: ${current})`,
      quickDirectoryTitle: 'Quick Service Directory',
      quickDirectorySubtitle: 'Select any category to locate work immediately.',
      quickDirectoryAria: 'Quick Service Directory',
      serviceSectionsAria: 'Service sections',
      serviceLabelPrefix: 'Service',
      whatIsIncluded: 'What Is Included',
      checklistPrompt:
        'Need a document checklist first? Message us directly on WhatsApp 24×07×365.',
      whatsappForService: 'WhatsApp for This Service',
      contactUs: 'Contact Us',
    },
    projects: {
      eyebrow: 'Projects & Work Showcase',
      heading:
        'Representative work across school projects, typing, and client support.',
      intro:
        'Browse sample deliverables we prepare for students, job seekers, residents, and local businesses. Select any highlight to inspect its deliverables.',
      filterAria: 'Filter showcase work by category',
      categoryLabels: {
        All: 'All',
        'School Projects': 'School Projects',
        'Typing & Documentation': 'Typing & Documentation',
        'Counselling & Support': 'Counselling & Support',
      },
      viewDeliverables: 'View Deliverables',
      requestSimilar: 'Request Similar',
      closeDetailsAria: 'Close project details',
      deliverablesHeading: 'Deliverables Prepared',
      outcomePrefix: 'Outcome:',
      close: 'Close',
      requestSimilarWork: 'Request Similar Work',
    },
    testimonials: {
      eyebrow: 'Trusted by students, families, and local business owners',
      heading: 'Reviews & FAQ',
      intro:
        'Read what clients say about working with Odd Hours Solutions, and find quick answers about documents, turnaround times, and booking.',
      feedbackEyebrow: 'Verified Client Feedback',
      reviewsHeading: 'Client & Student Reviews',
      ratingSummary: '5.0 average rating across 6 featured reviews',
      starsAria: (rating) => `${rating} out of 5 stars`,
      shareEyebrow: 'Share Your Experience',
      shareHeading: 'Leave a Verified Review',
      shareIntro:
        'Only signed-in clients can submit a review, and every review is verified before appearing publicly.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      roleLabel: 'Role / City (optional)',
      rolePlaceholder: 'e.g. Student, Gurugram',
      serviceLabel: 'Service Used',
      ratingLabel: 'Rating',
      quoteLabel: 'Your Review',
      quotePlaceholder: 'Share how Odd Hours Solutions helped you (min. 10 characters)...',
      submitButton: 'Submit Review for Verification',
      submittingButton: 'Submitting...',
      submittedSuccess:
        'Thank you! Your review has been saved and will appear publicly once verified.',
      pendingBadge: 'Pending Verification',
      faqEyebrow: 'Common Questions',
      faqHeading: 'Frequently Asked Questions',
      faqIntro:
        'Clear details on 24×07×365 support, online portal documents, project timelines, and career counselling appointments.',
      bottomPromptHeading: 'Still have a specific question about your paperwork?',
      bottomPromptBody:
        'Send us a quick service request and we will reply with the exact checklist.',
      contactUs: 'Contact Us',
    },
    contact: {
      eyebrow: 'Direct Contact & Locations',
      heading: 'Connect directly with our 24×07×365 desk via Phone or WhatsApp.',
      intro:
        'Reach Mr. Satish Jarial and our support team anytime for online portal service, career counselling, typing work, accounting service, or school/college projects.',
      directChannelsEyebrow: 'Direct Channels',
      supportBadgeSuffix: 'Support',
      channelsHeading: 'Call, WhatsApp, or Email Us',
      phoneWhatsappLabel: 'Phone & WhatsApp (Owner & Customer Support)',
      whatsapp: 'WhatsApp',
      callNow: 'Call Now',
      emailAddressLabel: 'Email Address',
      operatingHoursLabel: 'Operating Hours',
      instantInquiryEyebrow: 'Instant WhatsApp Inquiry',
      quickWhatsAppHeading: 'Quick WhatsApp Message',
      quickWhatsAppIntro:
        'Enter your name, pick a service, and write a brief note—opens directly in WhatsApp with your details pre-filled.',
      openWhatsAppHidden: 'Open WhatsApp',
      yourNameLabel: 'Your Name',
      yourNamePlaceholder: 'Enter your name',
      selectServiceLabel: 'Select Service',
      sendToDeskLabel: 'Send To Desk',
      shortMessageLabel: 'Short Message',
      shortMessagePlaceholder:
        'Briefly mention your document, project topic, or preferred timing...',
      submitButton: 'Send Quick WhatsApp Message',
      readyHeading: (desk) => `WhatsApp message ready for ${desk}`,
      readyPreparedFor: 'Prepared for',
      readyFallbackHint: 'If WhatsApp did not open automatically, tap below:',
      openPreFilledChat: 'Open Pre-Filled WhatsApp Chat',
      visitOfficesEyebrow: 'Visit Our Offices',
      locationsHeading: 'Gurugram & Himachal Pradesh',
      getDirections: 'Get Directions',
      viewOnMap: 'View on Map ↓',
      officeMapsHeading: 'Office Location Maps',
      twoLocationsBadge: '2 Locations',
      selectMapAria: 'Select office location map',
      validationErrors: {
        fullName: 'Please enter your name (at least 2 characters).',
        service: 'Please select the service you need.',
        message: 'Please enter a brief message (at least 5 characters).',
      },
    },
    footer: {
      aboutBeforeOwner:
        '24×07×365 online portal service, career counselling, typing work, accounting service, and school/college projects owned by ',
      pagesHeading: 'Pages',
      coreServicesHeading: 'Core Services',
      contactLocationsHeading: 'Contact & Locations',
      phoneWhatsappLabel: 'Phone / WhatsApp (24×07×365):',
      emailLabel: 'Email:',
      headOfficeLabel: 'Head Office (Gurugram):',
      branchOfficeLabel: 'Branch (Himachal Pradesh):',
      websiteLabel: 'Website:',
      proprietorPrefix: 'Proprietor:',
    },
    floating: {
      panelAria: 'Quick inquiry options',
      quickInquiry: 'Quick Inquiry',
      closePanelAria: 'Close quick inquiry options',
      whatsapp: 'WhatsApp',
      call: 'Call',
      toggleOpenAria: 'Open WhatsApp and Call quick inquiry',
      toggleCloseAria: 'Close WhatsApp and Call menu',
      buttonLabel: 'WhatsApp / Call',
    },
    auth: {
      signInButton: 'Sign In',
      accountMenuAria: (email) => `Account menu for ${email}`,
      reminderAria: 'Sign in reminder',
      reminderMessage:
        'Sign in with your email to save inquiries & get faster 24×07×365 updates.',
      reminderCta: 'Sign In Now',
      reminderDismissAria: 'Dismiss sign-in reminder',
      dropdownAria: 'Sign in or create account',
      tabListAria: 'Account action',
      signInTab: 'Sign In',
      createAccountTab: 'Create Account',
      usernameLabel: 'Username',
      usernamePlaceholder: 'Enter your name or username',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter password (min. 6 chars)',
      showPasswordAria: 'Show password',
      hidePasswordAria: 'Hide password',
      submitButton: 'Continue with Email',
      signedInLabel: 'Signed in',
      savedInquiriesHint:
        'Your email is ready for faster 24×07×365 inquiry updates.',
      viewProfileButton: 'My Profile & Requests',
      adminPortalButton: 'Admin Dashboard',
      signOutButton: 'Sign Out',
      signedInToast: (email) => `Signed in as ${email}`,
      signedOutToast: 'Signed out successfully',
      dismissToastAria: 'Dismiss notification',
      forgotPasswordLink: 'Forgot password?',
      resetHeading: 'Reset Password',
      resetSendIntro: 'Enter your registered email to receive a 6-digit verification code.',
      resetVerifyIntro: 'Enter the 6-digit code sent to your email and choose a new password.',
      sendResetCodeButton: 'Send Reset Code',
      sendingResetCodeButton: 'Sending Code...',
      otpLabel: '6-Digit Code',
      otpPlaceholder: 'Enter 6-digit code',
      newPasswordLabel: 'New Password',
      newPasswordPlaceholder: 'Enter new password (min. 6 chars)',
      resetPasswordButton: 'Reset Password',
      resettingPasswordButton: 'Resetting...',
      backToSignIn: 'Back to Sign In',
      resendCodeButton: 'Resend code',
      validation: {
        usernameRequired: 'Please enter a username.',
        usernameTooShort: 'Username must be at least 2 characters.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        passwordRequired: 'Please enter your password.',
        passwordTooShort: 'Password must be at least 6 characters.',
      },
    },
    profile: {
      eyebrow: '06 · CUSTOMER ACCOUNT',
      heading: 'My Profile & Service Requests',
      intro:
        'Manage your account details, preferred OHS desk, and track every service inquiry submitted from your account.',
      signedOutTitle: 'Sign in to view your profile',
      signedOutBody:
        'Create an account or sign in to view your saved profile details and track your 24×07×365 service requests.',
      signedOutCta: 'Sign In / Create Account',
      memberSinceLabel: 'Member Since',
      totalRequestsLabel: 'Total Requests',
      activeRequestsLabel: 'Active',
      resolvedRequestsLabel: 'Resolved',
      detailsHeading: 'Personal Details',
      detailsIntro: 'Keep your name, WhatsApp number, and preferred branch up to date.',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+91 98XXX XXXXX',
      preferredOfficeLabel: 'Preferred Office',
      officeNoneOption: 'No preference',
      officeGurugramOption: 'Head Office — Gurugram',
      officeHimachalOption: 'Branch — Himachal Pradesh',
      saveProfileButton: 'Save Changes',
      savingProfileButton: 'Saving...',
      profileSavedMessage: 'Profile updated successfully.',
      securityHeading: 'Account Security',
      securityIntro: 'Update your account password anytime.',
      currentPasswordLabel: 'Current Password',
      newPasswordLabel: 'New Password (min. 6 chars)',
      updatePasswordButton: 'Update Password',
      updatingPasswordButton: 'Updating...',
      passwordUpdatedMessage: 'Password updated successfully.',
      inquiriesHeading: 'My Service Requests',
      inquiriesIntro: 'Live status of inquiries sent through Odd Hours Solutions.',
      newInquiryButton: 'New Request',
      filterAll: 'All',
      statusNew: 'New',
      statusContacted: 'Contacted',
      statusInProgress: 'In Progress',
      statusResolved: 'Resolved',
      statusClosed: 'Closed',
      statusDescNew: 'Request received',
      statusDescContacted: 'OHS team has contacted you',
      statusDescInProgress: 'Your request is being processed',
      statusDescResolved: 'Your request has been completed',
      statusDescClosed: 'Request closed',
      inquiryIdLabel: 'Inquiry ID',
      submittedLabel: 'Submitted',
      updatedLabel: 'Updated',
      assignedToTeamLabel: 'Assigned to OHS Specialist',
      loadingInquiries: 'Loading your service requests...',
      emptyInquiriesTitle: 'No service requests yet',
      emptyInquiriesBody:
        'When you submit an inquiry from Contact or Services, it will appear here with live status tracking.',
      emptyInquiriesCta: 'Request a Service',
      deskLabel: 'Desk',
      followUpWhatsapp: 'Follow up on WhatsApp',
    },
  },

  pa: {
    brand: {
      companyName: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼',
      ownerName: 'ਸ੍ਰੀ ਸਤੀਸ਼ ਜਰਿਆਲ',
      ownerTitle: 'ਸੰਸਥਾਪਕ ਅਤੇ ਮਾਲਕ',
      tagline: 'ਉੱਤਮਤਾ ਨਾਲ ਵਚਨਬੱਧਤਾ',
      liveLogoAria: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਲਾਈਵ 24×07×365 ਘੜੀ ਲੋਗੋ',
      staticLogoAria: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ 24×07×365 ਲੋਗੋ',
      goHomeAria: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ — ਹੋਮ ਪੇਜ ਤੇ ਜਾਓ',
    },
    navbar: {
      links: {
        home: 'ਹੋਮ',
        about: 'ਸਾਡੇ ਬਾਰੇ',
        services: 'ਸੇਵਾਵਾਂ',
        projects: 'ਪ੍ਰੋਜੈਕਟ',
        testimonials: 'ਸਮੀਖਿਆਵਾਂ ਅਤੇ FAQ',
        contact: 'ਸੰਪਰਕ',
        profile: 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ',
        admin: 'ਐਡਮਿਨ',
      },
      contactCta: 'ਸੰਪਰਕ ਕਰੋ',
      currentPageBadge: 'ਮੌਜੂਦਾ',
      switchToLight: 'ਲਾਈਟ ਮੋਡ ਵਿੱਚ ਬਦਲੋ',
      switchToDark: 'ਡਾਰਕ ਮੋਡ ਵਿੱਚ ਬਦਲੋ',
      openMenu: 'ਨੇਵੀਗੇਸ਼ਨ ਮੇਨੂ ਖੋਲ੍ਹੋ',
      closeMenu: 'ਨੇਵੀਗੇਸ਼ਨ ਮੇਨੂ ਬੰਦ ਕਰੋ',
      primaryNavAria: 'ਮੁੱਖ ਨੇਵੀਗੇਸ਼ਨ',
      mobileNavAria: 'ਮੋਬਾਈਲ ਨੇਵੀਗੇਸ਼ਨ',
      languageSwitcherAria: 'ਵੈੱਬਸਾਈਟ ਦੀ ਭਾਸ਼ਾ ਬਦਲੋ',
      languageLabel: 'ਭਾਸ਼ਾ',
    },
    home: {
      heroHeadlinePrefix: 'ਵਚਨਬੱਧਤਾ ਨਾਲ',
      heroHeadlineAccent: 'ਉੱਤਮਤਾ',
      heroIntro:
        'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਆਨਲਾਈਨ ਪੋਰਟਲ ਸੇਵਾ, ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ, ਸਟੀਕ ਟਾਈਪਿੰਗ ਕੰਮ, ਅਕਾਊਂਟਿੰਗ ਸੇਵਾ ਅਤੇ ਸਕੂਲ/ਕਾਲਜ ਪ੍ਰੋਜੈਕਟਾਂ ਲਈ ਤੁਹਾਡਾ ਭਰੋਸੇਯੋਗ ਕੇਂਦਰ ਹੈ—ਜੋ 24×07×365 ਸਹਾਇਤਾ ਨਾਲ ਹਮੇਸ਼ਾ ਤਿਆਰ ਰਹਿੰਦਾ ਹੈ।',
      exploreServices: 'ਸੇਵਾਵਾਂ ਦੇਖੋ',
      contactUs: 'ਸੰਪਰਕ ਕਰੋ',
      quickDeskJump: 'ਤੁਰੰਤ ਸੇਵਾ ਚੁਣੋ',
      coreDirectoryEyebrow: 'ਮੁੱਖ ਸੇਵਾ ਡਾਇਰੈਕਟਰੀ',
      coreDirectoryHeading: 'ਇੱਕੋ ਛੱਤ ਹੇਠ ਪੰਜ ਵਿਸ਼ੇਸ਼ ਸੇਵਾਵਾਂ।',
      viewFullDirectory: 'ਪੂਰੀ ਡਾਇਰੈਕਟਰੀ ਦੇਖੋ',
      carouselRegionAria: 'ਮੁੱਖ ਸੇਵਾਵਾਂ ਸਲਾਈਡਰ',
      carouselProgressAria: 'ਮੌਜੂਦਾ ਸੇਵਾ ਸਲਾਈਡ ਪ੍ਰਗਤੀ',
      carouselTablistAria: 'ਸੇਵਾ ਸਲਾਈਡ ਚੁਣੋ',
      carouselShowServiceAria: (num, title) => `ਸੇਵਾ ${num} ਦਿਖਾਓ: ${title}`,
      carouselExploreDetails: 'ਵੇਰਵੇ ਦੇਖੋ',
      carouselRequestWork: 'ਕੰਮ ਲਈ ਬੇਨਤੀ ਕਰੋ',
      carouselPrevAria: 'ਪਿਛਲੀ ਸੇਵਾ',
      carouselNextAria: 'ਅਗਲੀ ਸੇਵਾ',
      afterHoursBullet1: 'ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਪੱਸ਼ਟ ਦਸਤਾਵੇਜ਼ ਸੂਚੀ',
      afterHoursBullet2: 'ਸ੍ਰੀ ਸਤੀਸ਼ ਜਰਿਆਲ ਨਾਲ ਸਿੱਧੀ ਨਿਗਰਾਨੀ',
      afterHoursHeading: 'ਕੀ ਆਮ ਦਫ਼ਤਰੀ ਸਮੇਂ ਤੋਂ ਬਾਅਦ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?',
      afterHoursBody:
        'ਭਾਵੇਂ ਦੇਰ ਸ਼ਾਮ ਦੀ ਪੋਰਟਲ ਡੈੱਡਲਾਈਨ ਹੋਵੇ, ਜ਼ਰੂਰੀ ਸਕੂਲ ਜਾਂ ਕਾਲਜ ਪ੍ਰੋਜੈਕਟ ਹੋਵੇ, ਜਾਂ ਮਹੀਨੇ ਦੇ ਅੰਤ ਦੇ ਵਪਾਰਕ ਰਿਕਾਰਡ ਹੋਣ, ਕਿਸੇ ਵੀ ਸਮੇਂ ਸਾਨੂੰ ਸੁਨੇਹਾ ਭੇਜੋ ਅਤੇ ਅਸੀਂ ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਬਾਰੇ ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ ਦੇਵਾਂਗੇ।',
      afterHoursCta: 'ਹੁਣੇ ਸੰਪਰਕ ਕਰੋ',
      whyChooseEyebrow: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਕਿਉਂ ਚੁਣੋ',
      whyChooseHeading: 'ਸ਼ੁੱਧਤਾ, ਸਮੇਂ ਦੀ ਪਾਬੰਦੀ ਅਤੇ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ ਉੱਤੇ ਆਧਾਰਿਤ।',
      bottomBannerHeading:
        'ਕੀ ਆਪਣੇ ਦਸਤਾਵੇਜ਼, ਪ੍ਰੋਜੈਕਟ ਜਾਂ ਕਾਊਂਸਲਿੰਗ ਦੀ ਸ਼ੁਰੂਆਤ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ?',
      bottomBannerBody:
        'ਸਾਡੇ ਕਿਸੇ ਵੀ 24×07×365 ਡੈਸਕ ਉੱਤੇ ਸਿੱਧਾ ਕਾਲ ਜਾਂ ਵਟਸਐਪ ਕਰੋ, ਜਾਂ ਸਾਡੇ ਸੰਪਰਕ ਪੰਨੇ ਤੋਂ ਤੁਰੰਤ ਵਟਸਐਪ ਸੁਨੇਹਾ ਭੇਜੋ।',
      meetTheTeam: 'ਸਾਡੀ ਟੀਮ ਨੂੰ ਮਿਲੋ',
      call: 'ਕਾਲ ਕਰੋ',
      whatsapp: 'ਵਟਸਐਪ',
    },
    about: {
      eyebrow: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਬਾਰੇ',
      heading:
        'ਭਰੋਸੇਯੋਗ ਵਿੱਦਿਅਕ, ਨਾਗਰਿਕ ਅਤੇ ਵਪਾਰਕ ਸਹਾਇਤਾ—ਨਿੱਜੀ ਜ਼ਿੰਮੇਵਾਰੀ ਉੱਤੇ ਆਧਾਰਿਤ।',
      intro:
        'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਦੀ ਸਥਾਪਨਾ ਇੱਕ ਸਪੱਸ਼ਟ ਉਦੇਸ਼ ਨਾਲ ਕੀਤੀ ਗਈ ਸੀ: ਗੁਰੂਗ੍ਰਾਮ ਅਤੇ ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼ ਵਿੱਚ 24×07×365 ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਨਾ—ਤਾਂ ਜੋ ਵਿਦਿਆਰਥੀਆਂ, ਨਿਵਾਸੀਆਂ ਅਤੇ ਸਥਾਨਕ ਕਾਰੋਬਾਰੀਆਂ ਨੂੰ ਇੱਕ ਭਰੋਸੇਮੰਦ ਕੇਂਦਰ ਮਿਲੇ ਜਿੱਥੇ ਜ਼ਰੂਰੀ ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ, ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਰਚਨਾਤਮਕ ਸਕੂਲ ਕੰਮ ਪੂਰੀ ਸਾਵਧਾਨੀ ਨਾਲ ਪੂਰੇ ਕੀਤੇ ਜਾਣ।',
      missionHeading: 'ਸਾਡਾ ਮਿਸ਼ਨ',
      missionP1:
        'ਆਨਲਾਈਨ ਸਰਕਾਰੀ ਪੋਰਟਲ ਭਰਨਾ, ਸਾਫ਼-ਸੁਥਰੇ ਸਕੂਲ ਪ੍ਰੋਜੈਕਟ ਤਿਆਰ ਕਰਨਾ, ਦੁਕਾਨ ਦੇ ਖਾਤੇ ਵਿਵਸਥਿਤ ਰੱਖਣਾ, ਜਾਂ ਬੋਰਡ ਪ੍ਰੀਖਿਆਵਾਂ ਤੋਂ ਬਾਅਦ ਸਹੀ ਸਟ੍ਰੀਮ ਚੁਣਨਾ ਤਣਾਅਪੂਰਨ ਹੋ ਸਕਦਾ ਹੈ—ਖ਼ਾਸ ਕਰਕੇ ਜਦੋਂ ਅੰਤਿਮ ਮਿਤੀਆਂ ਆਮ ਕੰਮਕਾਜੀ ਸਮੇਂ ਤੋਂ ਬਾਹਰ ਹੋਣ।',
      missionP2Before: '',
      missionP2Brand: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼',
      missionP2After:
        ' ਵਿਖੇ ਅਸੀਂ ਤਕਨੀਕੀ ਸ਼ੁੱਧਤਾ ਅਤੇ ਨਿੱਜੀ ਧਿਆਨ ਦਾ ਸੁਮੇਲ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਾਂ। ਨਾਗਰਿਕ ਸਰਟੀਫਿਕੇਟ ਦੇ ਹਰ ਖੇਤਰ ਦੀ ਜਾਂਚ ਤੋਂ ਲੈ ਕੇ ਵਿਦਿਆਰਥੀ ਨੂੰ ਕਾਲਜ ਦਾਖਲੇ ਤੱਕ ਸੇਧ ਦੇਣ ਤੱਕ, ਅਸੀਂ ਆਪਣੇ ਡੈਸਕ ਤੋਂ ਜਾਣ ਵਾਲੇ ਹਰ ਕੰਮ ਦੀ ਪੂਰੀ ਜ਼ਿੰਮੇਵਾਰੀ ਲੈਂਦੇ ਹਾਂ।',
      missionBullets: [
        'ਆਨਲਾਈਨ ਪੋਰਟਲ ਸੇਵਾ ਅਤੇ ਨਾਗਰਿਕ ਦਸਤਾਵੇਜ਼',
        'ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਨੌਕਰੀ ਲੱਭਣ ਵਾਲਿਆਂ ਲਈ ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ',
        'ਗਲਤੀ-ਰਹਿਤ ਟਾਈਪਿੰਗ ਅਤੇ ਪੇਸ਼ੇਵਰ ਫਾਰਮੈਟਿੰਗ',
        'ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਦੀ ਬੁੱਕਕੀਪਿੰਗ ਅਤੇ ਸਕੂਲ ਮਾਡਲ',
      ],
      whyNameHeading: '“ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼” ਨਾਮ ਕਿਉਂ?',
      whyNameBody:
        'ਅਸਲ ਜ਼ਿੰਦਗੀ ਹਮੇਸ਼ਾ 10 ਤੋਂ 5 ਦੇ ਸਮੇਂ ਅਨੁਸਾਰ ਨਹੀਂ ਚੱਲਦੀ। ਭਰਤੀ ਪੋਰਟਲ ਅੱਧੀ ਰਾਤ ਨੂੰ ਬੰਦ ਹੁੰਦੇ ਹਨ, ਸਕੂਲ ਪ੍ਰੈਕਟੀਕਲ ਥੋੜ੍ਹੇ ਸਮੇਂ ਦੇ ਨੋਟਿਸ ਉੱਤੇ ਐਲਾਨੇ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਦੁਕਾਨਦਾਰਾਂ ਨੂੰ ਦੁਕਾਨ ਬੰਦ ਕਰਨ ਤੋਂ ਬਾਅਦ ਹੀ ਖਾਤੇ ਦੇਖਣ ਦਾ ਸਮਾਂ ਮਿਲਦਾ ਹੈ। ਸਾਡਾ ਨਾਮ ਉਸ ਸਮੇਂ ਭਰੋਸੇਯੋਗ ਰਹਿਣ ਦੀ ਸਾਡੀ ਵਚਨਬੱਧਤਾ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ ਜਦੋਂ ਬਾਕੀ ਸਭ ਬੰਦ ਹੋ ਚੁੱਕੇ ਹੁੰਦੇ ਹਨ।',
      proprietorLabel: 'ਮਾਲਕ',
      founderEyebrow: 'ਸੰਸਥਾਪਕ ਦਾ ਸੁਨੇਹਾ',
      founderQuote:
        '“ਚੰਗੇ ਕੰਮ ਦੀ ਪਛਾਣ ਉਸ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਤੋਂ ਹੁੰਦੀ ਹੈ ਜੋ ਸਾਡੇ ਦਰਵਾਜ਼ੇ ਤੋਂ ਬਾਹਰ ਜਾਣ ਵਾਲੇ ਵਿਅਕਤੀ ਨੂੰ ਮਿਲਦੀ ਹੈ।”',
      founderP1:
        'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਸਾਲਾਂ ਦੌਰਾਨ ਮੈਂ ਦੇਖਿਆ ਕਿ ਕਿਵੇਂ ਵਿਦਿਆਰਥੀ ਉਲਝਣ ਭਰੇ ਕਾਊਂਸਲਿੰਗ ਸਮਾਂ-ਸਾਰਣੀਆਂ ਕਾਰਨ ਮੌਕੇ ਗੁਆ ਦਿੰਦੇ ਹਨ, ਨਿਵਾਸੀਆਂ ਨੂੰ ਆਨਲਾਈਨ ਫਾਰਮਾਂ ਵਿੱਚ ਛੋਟੀਆਂ ਗਲਤੀਆਂ ਕਾਰਨ ਵਾਰ-ਵਾਰ ਰੱਦ ਹੋਣ ਦਾ ਸਾਹਮਣਾ ਕਰਨਾ ਪੈਂਦਾ ਹੈ, ਅਤੇ ਛੋਟੇ ਕਾਰੋਬਾਰੀ ਰੋਜ਼ਾਨਾ ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ ਨੂੰ ਸੰਭਾਲਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਮਹਿਸੂਸ ਕਰਦੇ ਹਨ।',
      founderP2:
        'ਮੈਂ ਇਹ ਕੇਂਦਰ ਇਸ ਲਈ ਸ਼ੁਰੂ ਕੀਤਾ ਤਾਂ ਜੋ ਹਰ ਆਉਣ ਵਾਲੇ ਨੂੰ—ਭਾਵੇਂ ਉਹ ਅੱਠਵੀਂ ਜਮਾਤ ਦਾ ਵਿਦਿਆਰਥੀ ਹੋਵੇ ਜਿਸਨੂੰ ਵਿਗਿਆਨ ਮਾਡਲ ਚਾਹੀਦਾ ਹੋਵੇ, ਕੋਈ ਗ੍ਰੈਜੂਏਟ ਜੋ ਆਪਣੇ ਕਰੀਅਰ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੋਵੇ, ਜਾਂ ਕੋਈ ਸਥਾਨਕ ਨਾਗਰਿਕ ਜੋ ਜ਼ਰੂਰੀ ਸਰਕਾਰੀ ਸਰਟੀਫਿਕੇਟ ਲਈ ਅਰਜ਼ੀ ਦੇ ਰਿਹਾ ਹੋਵੇ—ਬਿਨਾਂ ਕਾਹਲੀ ਦੇ, ਸਹੀ ਅਤੇ ਭਰੋਸੇਯੋਗ ਸੇਵਾ ਮਿਲੇ।',
      founderP3Before: 'ਸਾਡਾ ',
      founderP3Highlight: 'ਉੱਤਮਤਾ ਨਾਲ ਵਚਨਬੱਧਤਾ',
      founderP3After:
        ' ਦਾ ਵਾਅਦਾ ਨਿੱਜੀ ਹੈ। ਆਪਣੇ ਮਹੱਤਵਪੂਰਨ ਪੜਾਵਾਂ ਅਤੇ ਰੋਜ਼ਾਨਾ ਦਸਤਾਵੇਜ਼ਾਂ ਲਈ ਸਾਡੇ ਉੱਤੇ ਭਰੋਸਾ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ।',
      connectWithUs: 'ਸਾਡੇ ਨਾਲ ਜੁੜੋ',
      teamEyebrow: 'ਸਾਡੀ ਸਹਾਇਤਾ ਦੇ ਪਿੱਛੇ ਦੇ ਲੋਕ',
      teamHeading: 'ਸਾਡੀ ਟੀਮ ਨੂੰ ਮਿਲੋ',
      teamIntro:
        'ਇੱਕ ਸਮਰਪਿਤ ਸੰਚਾਲਨ ਅਤੇ ਤਾਲਮੇਲ ਟੀਮ ਜੋ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ ਹਰ ਗਾਹਕ ਦੀ ਬੇਨਤੀ ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾਵੇ ਅਤੇ ਸਮੇਂ ਸਿਰ ਪੂਰੀ ਕੀਤੀ ਜਾਵੇ।',
      operationsLeadLabel: 'ਸੰਚਾਲਨ ਮੁਖੀ',
      valuesEyebrow: 'ਮੁੱਖ ਕਦਰਾਂ-ਕੀਮਤਾਂ ਅਤੇ ਮਾਪਦੰਡ',
      valuesHeading: 'ਹਰ ਕੰਮ ਦੇ ਪਿੱਛੇ ਸਾਡੇ ਅਸੂਲ।',
    },
    services: {
      eyebrow: 'ਪੂਰੀ ਸੇਵਾ ਡਾਇਰੈਕਟਰੀ',
      heading: 'ਸਾਡੀ ਹਰ ਸੇਵਾ, ਸਪੱਸ਼ਟ ਅਤੇ ਵਿਵਸਥਿਤ ਰੂਪ ਵਿੱਚ।',
      intro:
        'ਆਨਲਾਈਨ ਪੋਰਟਲ ਸੇਵਾ, ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ, ਟਾਈਪਿੰਗ ਕੰਮ, ਅਕਾਊਂਟਿੰਗ ਸੇਵਾ ਜਾਂ ਸਕੂਲ/ਕਾਲਜ ਪ੍ਰੋਜੈਕਟਾਂ ਉੱਤੇ ਸਿੱਧਾ ਜਾਣ ਲਈ ਤੁਰੰਤ ਸੇਵਾ ਡਾਇਰੈਕਟਰੀ ਦੀ ਵਰਤੋਂ ਕਰੋ।',
      jumpButton: 'ਚੁਣੋ',
      jumpMenuAria: (current) => `ਸੇਵਾ ਮੇਨੂ ਉੱਤੇ ਜਾਓ (ਮੌਜੂਦਾ: ${current})`,
      quickDirectoryTitle: 'ਤੁਰੰਤ ਸੇਵਾ ਡਾਇਰੈਕਟਰੀ',
      quickDirectorySubtitle: 'ਤੁਰੰਤ ਕੰਮ ਲੱਭਣ ਲਈ ਕੋਈ ਵੀ ਸ਼੍ਰੇਣੀ ਚੁਣੋ।',
      quickDirectoryAria: 'ਤੁਰੰਤ ਸੇਵਾ ਡਾਇਰੈਕਟਰੀ',
      serviceSectionsAria: 'ਸੇਵਾ ਭਾਗ',
      serviceLabelPrefix: 'ਸੇਵਾ',
      whatIsIncluded: 'ਇਸ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ',
      checklistPrompt:
        'ਕੀ ਪਹਿਲਾਂ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ ਚਾਹੀਦੀ ਹੈ? 24×07×365 ਸਿੱਧਾ ਵਟਸਐਪ ਉੱਤੇ ਸੁਨੇਹਾ ਭੇਜੋ।',
      whatsappForService: 'ਇਸ ਸੇਵਾ ਲਈ ਵਟਸਐਪ ਕਰੋ',
      contactUs: 'ਸੰਪਰਕ ਕਰੋ',
    },
    projects: {
      eyebrow: 'ਪ੍ਰੋਜੈਕਟ ਅਤੇ ਕੰਮ ਦੀ ਝਲਕ',
      heading:
        'ਸਕੂਲ ਪ੍ਰੋਜੈਕਟਾਂ, ਟਾਈਪਿੰਗ ਅਤੇ ਗਾਹਕ ਸਹਾਇਤਾ ਵਿੱਚ ਸਾਡੇ ਕੰਮ ਦੀਆਂ ਉਦਾਹਰਨਾਂ।',
      intro:
        'ਵਿਦਿਆਰਥੀਆਂ, ਨੌਕਰੀ ਲੱਭਣ ਵਾਲਿਆਂ, ਨਿਵਾਸੀਆਂ ਅਤੇ ਸਥਾਨਕ ਕਾਰੋਬਾਰਾਂ ਲਈ ਤਿਆਰ ਕੀਤੇ ਨਮੂਨਾ ਕੰਮ ਦੇਖੋ। ਪੂਰੇ ਵੇਰਵੇ ਦੇਖਣ ਲਈ ਕਿਸੇ ਵੀ ਪ੍ਰੋਜੈਕਟ ਉੱਤੇ ਕਲਿੱਕ ਕਰੋ।',
      filterAria: 'ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਕੰਮ ਫਿਲਟਰ ਕਰੋ',
      categoryLabels: {
        All: 'ਸਾਰੇ',
        'School Projects': 'ਸਕੂਲ ਪ੍ਰੋਜੈਕਟ',
        'Typing & Documentation': 'ਟਾਈਪਿੰਗ ਅਤੇ ਦਸਤਾਵੇਜ਼',
        'Counselling & Support': 'ਕਾਊਂਸਲਿੰਗ ਅਤੇ ਸਹਾਇਤਾ',
      },
      viewDeliverables: 'ਵੇਰਵੇ ਦੇਖੋ',
      requestSimilar: 'ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਕੰਮ ਮੰਗੋ',
      closeDetailsAria: 'ਪ੍ਰੋਜੈਕਟ ਵੇਰਵੇ ਬੰਦ ਕਰੋ',
      deliverablesHeading: 'ਤਿਆਰ ਕੀਤੇ ਗਏ ਕੰਮ',
      outcomePrefix: 'ਨਤੀਜਾ:',
      close: 'ਬੰਦ ਕਰੋ',
      requestSimilarWork: 'ਇਸ ਤਰ੍ਹਾਂ ਦੇ ਕੰਮ ਲਈ ਬੇਨਤੀ ਕਰੋ',
    },
    testimonials: {
      eyebrow: 'ਵਿਦਿਆਰਥੀਆਂ, ਪਰਿਵਾਰਾਂ ਅਤੇ ਸਥਾਨਕ ਕਾਰੋਬਾਰੀਆਂ ਦਾ ਭਰੋਸਾ',
      heading: 'ਸਮੀਖਿਆਵਾਂ ਅਤੇ FAQ',
      intro:
        'ਪੜ੍ਹੋ ਕਿ ਗਾਹਕ ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਨਾਲ ਕੰਮ ਕਰਨ ਬਾਰੇ ਕੀ ਕਹਿੰਦੇ ਹਨ, ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ, ਸਮੇਂ ਅਤੇ ਬੁਕਿੰਗ ਬਾਰੇ ਤੁਰੰਤ ਜਵਾਬ ਲੱਭੋ।',
      feedbackEyebrow: 'ਪ੍ਰਮਾਣਿਤ ਗਾਹਕ ਰਾਏ',
      reviewsHeading: 'ਗਾਹਕ ਅਤੇ ਵਿਦਿਆਰਥੀ ਸਮੀਖਿਆਵਾਂ',
      ratingSummary: '6 ਪ੍ਰਮੁੱਖ ਸਮੀਖਿਆਵਾਂ ਵਿੱਚ 5.0 ਔਸਤ ਰੇਟਿੰਗ',
      starsAria: (rating) => `5 ਵਿੱਚੋਂ ${rating} ਸਿਤਾਰੇ`,
      shareEyebrow: 'ਆਪਣਾ ਅਨੁਭਵ ਸਾਂਝਾ ਕਰੋ',
      shareHeading: 'ਪ੍ਰਮਾਣਿਤ ਸਮੀਖਿਆ ਦਿਓ',
      shareIntro:
        'ਸਿਰਫ਼ ਸਾਈਨ-ਇਨ ਕੀਤੇ ਗਾਹਕ ਹੀ ਸਮੀਖਿਆ ਭੇਜ ਸਕਦੇ ਹਨ, ਅਤੇ ਪ੍ਰਕਾਸ਼ਿਤ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਸਮੀਖਿਆ ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
      nameLabel: 'ਤੁਹਾਡਾ ਨਾਮ',
      namePlaceholder: 'ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ',
      roleLabel: 'ਭੂਮਿਕਾ / ਸ਼ਹਿਰ (ਵਿਕਲਪਿਕ)',
      rolePlaceholder: 'ਜਿਵੇਂ ਵਿਦਿਆਰਥੀ, ਗੁਰੂਗ੍ਰਾਮ',
      serviceLabel: 'ਵਰਤੀ ਗਈ ਸੇਵਾ',
      ratingLabel: 'ਰੇਟਿੰਗ',
      quoteLabel: 'ਤੁਹਾਡੀ ਸਮੀਖਿਆ',
      quotePlaceholder: 'ਦੱਸੋ ਕਿ ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਨੇ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕੀਤੀ (ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰ)...',
      submitButton: 'ਜਾਂਚ ਲਈ ਸਮੀਖਿਆ ਭੇਜੋ',
      submittingButton: 'ਭੇਜੀ ਜਾ ਰਹੀ ਹੈ...',
      submittedSuccess:
        'ਧੰਨਵਾਦ! ਤੁਹਾਡੀ ਸਮੀਖਿਆ ਸੁਰੱਖਿਅਤ ਹੋ ਗਈ ਹੈ ਅਤੇ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਦਿਖਾਈ ਦੇਵੇਗੀ।',
      pendingBadge: 'ਜਾਂਚ ਅਧੀਨ',
      faqEyebrow: 'ਆਮ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ',
      faqHeading: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ (FAQ)',
      faqIntro:
        '24×07×365 ਸਹਾਇਤਾ, ਆਨਲਾਈਨ ਪੋਰਟਲ ਦਸਤਾਵੇਜ਼ਾਂ, ਪ੍ਰੋਜੈਕਟ ਸਮੇਂ ਅਤੇ ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ ਮੁਲਾਕਾਤਾਂ ਬਾਰੇ ਸਪੱਸ਼ਟ ਜਾਣਕਾਰੀ।',
      bottomPromptHeading: 'ਕੀ ਤੁਹਾਡੇ ਦਸਤਾਵੇਜ਼ਾਂ ਬਾਰੇ ਅਜੇ ਵੀ ਕੋਈ ਖਾਸ ਸਵਾਲ ਹੈ?',
      bottomPromptBody:
        'ਸਾਨੂੰ ਇੱਕ ਤੁਰੰਤ ਸੇਵਾ ਬੇਨਤੀ ਭੇਜੋ ਅਤੇ ਅਸੀਂ ਤੁਹਾਨੂੰ ਸਹੀ ਦਸਤਾਵੇਜ਼ ਸੂਚੀ ਭੇਜਾਂਗੇ।',
      contactUs: 'ਸੰਪਰਕ ਕਰੋ',
    },
    contact: {
      eyebrow: 'ਸਿੱਧਾ ਸੰਪਰਕ ਅਤੇ ਪਤੇ',
      heading: 'ਫ਼ੋਨ ਜਾਂ ਵਟਸਐਪ ਰਾਹੀਂ ਸਾਡੇ 24×07×365 ਡੈਸਕ ਨਾਲ ਸਿੱਧਾ ਜੁੜੋ।',
      intro:
        'ਆਨਲਾਈਨ ਪੋਰਟਲ ਸੇਵਾ, ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ, ਟਾਈਪਿੰਗ ਕੰਮ, ਅਕਾਊਂਟਿੰਗ ਸੇਵਾ ਜਾਂ ਸਕੂਲ/ਕਾਲਜ ਪ੍ਰੋਜੈਕਟਾਂ ਲਈ ਕਿਸੇ ਵੀ ਸਮੇਂ ਸ੍ਰੀ ਸਤੀਸ਼ ਜਰਿਆਲ ਅਤੇ ਸਾਡੀ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      directChannelsEyebrow: 'ਸਿੱਧੇ ਮਾਧਿਅਮ',
      supportBadgeSuffix: 'ਸਹਾਇਤਾ',
      channelsHeading: 'ਸਾਨੂੰ ਕਾਲ, ਵਟਸਐਪ ਜਾਂ ਈਮੇਲ ਕਰੋ',
      phoneWhatsappLabel: 'ਫ਼ੋਨ ਅਤੇ ਵਟਸਐਪ (ਮਾਲਕ ਅਤੇ ਗਾਹਕ ਸਹਾਇਤਾ)',
      whatsapp: 'ਵਟਸਐਪ',
      callNow: 'ਹੁਣੇ ਕਾਲ ਕਰੋ',
      emailAddressLabel: 'ਈਮੇਲ ਪਤਾ',
      operatingHoursLabel: 'ਕੰਮਕਾਜ ਦਾ ਸਮਾਂ',
      instantInquiryEyebrow: 'ਤੁਰੰਤ ਵਟਸਐਪ ਪੁੱਛਗਿੱਛ',
      quickWhatsAppHeading: 'ਤੁਰੰਤ ਵਟਸਐਪ ਸੁਨੇਹਾ',
      quickWhatsAppIntro:
        'ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ, ਸੇਵਾ ਚੁਣੋ ਅਤੇ ਸੰਖੇਪ ਸੁਨੇਹਾ ਲਿਖੋ—ਤੁਹਾਡੇ ਵੇਰਵਿਆਂ ਸਮੇਤ ਸਿੱਧਾ ਵਟਸਐਪ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗਾ।',
      openWhatsAppHidden: 'ਵਟਸਐਪ ਖੋਲ੍ਹੋ',
      yourNameLabel: 'ਤੁਹਾਡਾ ਨਾਮ',
      yourNamePlaceholder: 'ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ',
      selectServiceLabel: 'ਸੇਵਾ ਚੁਣੋ',
      sendToDeskLabel: 'ਡੈਸਕ ਚੁਣੋ',
      shortMessageLabel: 'ਸੰਖੇਪ ਸੁਨੇਹਾ',
      shortMessagePlaceholder:
        'ਆਪਣੇ ਦਸਤਾਵੇਜ਼, ਪ੍ਰੋਜੈਕਟ ਵਿਸ਼ੇ ਜਾਂ ਢੁਕਵੇਂ ਸਮੇਂ ਬਾਰੇ ਸੰਖੇਪ ਵਿੱਚ ਲਿਖੋ...',
      submitButton: 'ਤੁਰੰਤ ਵਟਸਐਪ ਸੁਨੇਹਾ ਭੇਜੋ',
      readyHeading: (desk) => `${desk} ਲਈ ਵਟਸਐਪ ਸੁਨੇਹਾ ਤਿਆਰ ਹੈ`,
      readyPreparedFor: 'ਤਿਆਰ ਕੀਤਾ ਗਿਆ:',
      readyFallbackHint: 'ਜੇ ਵਟਸਐਪ ਆਪਣੇ ਆਪ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ, ਤਾਂ ਹੇਠਾਂ ਕਲਿੱਕ ਕਰੋ:',
      openPreFilledChat: 'ਪਹਿਲਾਂ ਤੋਂ ਭਰੀ ਵਟਸਐਪ ਚੈਟ ਖੋਲ੍ਹੋ',
      visitOfficesEyebrow: 'ਸਾਡੇ ਦਫ਼ਤਰਾਂ ਵਿੱਚ ਆਓ',
      locationsHeading: 'ਗੁਰੂਗ੍ਰਾਮ ਅਤੇ ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼',
      getDirections: 'ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਲਓ',
      viewOnMap: 'ਨਕਸ਼ੇ ਤੇ ਦੇਖੋ ↓',
      officeMapsHeading: 'ਦਫ਼ਤਰ ਦੇ ਨਕਸ਼ੇ',
      twoLocationsBadge: '2 ਟਿਕਾਣੇ',
      selectMapAria: 'ਦਫ਼ਤਰ ਦਾ ਨਕਸ਼ਾ ਚੁਣੋ',
      validationErrors: {
        fullName: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 2 ਅੱਖਰ)।',
        service: 'ਕਿਰਪਾ ਕਰਕੇ ਲੋੜੀਂਦੀ ਸੇਵਾ ਚੁਣੋ।',
        message: 'ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਸੰਖੇਪ ਸੁਨੇਹਾ ਲਿਖੋ (ਘੱਟੋ-ਘੱਟ 5 ਅੱਖਰ)।',
      },
    },
    footer: {
      aboutBeforeOwner:
        '24×07×365 ਆਨਲਾਈਨ ਪੋਰਟਲ ਸੇਵਾ, ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ, ਟਾਈਪਿੰਗ ਕੰਮ, ਅਕਾਊਂਟਿੰਗ ਸੇਵਾ ਅਤੇ ਸਕੂਲ/ਕਾਲਜ ਪ੍ਰੋਜੈਕਟ—ਮਾਲਕ: ',
      pagesHeading: 'ਪੰਨੇ',
      coreServicesHeading: 'ਮੁੱਖ ਸੇਵਾਵਾਂ',
      contactLocationsHeading: 'ਸੰਪਰਕ ਅਤੇ ਪਤੇ',
      phoneWhatsappLabel: 'ਫ਼ੋਨ / ਵਟਸਐਪ (24×07×365):',
      emailLabel: 'ਈਮੇਲ:',
      headOfficeLabel: 'ਮੁੱਖ ਦਫ਼ਤਰ (ਗੁਰੂਗ੍ਰਾਮ):',
      branchOfficeLabel: 'ਸ਼ਾਖਾ ਦਫ਼ਤਰ (ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼):',
      websiteLabel: 'ਵੈੱਬਸਾਈਟ:',
      proprietorPrefix: 'ਮਾਲਕ:',
    },
    floating: {
      panelAria: 'ਤੁਰੰਤ ਪੁੱਛਗਿੱਛ ਵਿਕਲਪ',
      quickInquiry: 'ਤੁਰੰਤ ਪੁੱਛਗਿੱਛ',
      closePanelAria: 'ਤੁਰੰਤ ਪੁੱਛਗਿੱਛ ਵਿਕਲਪ ਬੰਦ ਕਰੋ',
      whatsapp: 'ਵਟਸਐਪ',
      call: 'ਕਾਲ',
      toggleOpenAria: 'ਵਟਸਐਪ ਅਤੇ ਕਾਲ ਤੁਰੰਤ ਪੁੱਛਗਿੱਛ ਖੋਲ੍ਹੋ',
      toggleCloseAria: 'ਵਟਸਐਪ ਅਤੇ ਕਾਲ ਮੇਨੂ ਬੰਦ ਕਰੋ',
      buttonLabel: 'ਵਟਸਐਪ / ਕਾਲ',
    },
    auth: {
      signInButton: 'ਸਾਈਨ ਇਨ',
      accountMenuAria: (email) => `${email} ਲਈ ਖਾਤਾ ਮੇਨੂ`,
      reminderAria: 'ਸਾਈਨ ਇਨ ਯਾਦ-ਦਹਾਨੀ',
      reminderMessage:
        'ਪੁੱਛਗਿੱਛਾਂ ਸੁਰੱਖਿਅਤ ਕਰਨ ਅਤੇ ਤੇਜ਼ 24×07×365 ਅੱਪਡੇਟ ਲਈ ਆਪਣੀ ਈਮੇਲ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ।',
      reminderCta: 'ਹੁਣੇ ਸਾਈਨ ਇਨ ਕਰੋ',
      reminderDismissAria: 'ਸਾਈਨ ਇਨ ਯਾਦ-ਦਹਾਨੀ ਬੰਦ ਕਰੋ',
      dropdownAria: 'ਸਾਈਨ ਇਨ ਕਰੋ ਜਾਂ ਖਾਤਾ ਬਣਾਓ',
      tabListAria: 'ਖਾਤਾ ਵਿਕਲਪ',
      signInTab: 'ਸਾਈਨ ਇਨ',
      createAccountTab: 'ਖਾਤਾ ਬਣਾਓ',
      usernameLabel: 'ਯੂਜ਼ਰਨੇਮ',
      usernamePlaceholder: 'ਆਪਣਾ ਨਾਮ ਜਾਂ ਯੂਜ਼ਰਨੇਮ ਦਰਜ ਕਰੋ',
      emailLabel: 'ਈਮੇਲ',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'ਪਾਸਵਰਡ',
      passwordPlaceholder: 'ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰ)',
      showPasswordAria: 'ਪਾਸਵਰਡ ਦਿਖਾਓ',
      hidePasswordAria: 'ਪਾਸਵਰਡ ਲੁਕਾਓ',
      submitButton: 'ਈਮੇਲ ਨਾਲ ਅੱਗੇ ਵਧੋ',
      signedInLabel: 'ਸਾਈਨ ਇਨ ਕੀਤਾ ਗਿਆ',
      savedInquiriesHint:
        'ਤੁਹਾਡੀ ਈਮੇਲ ਤੇਜ਼ 24×07×365 ਪੁੱਛਗਿੱਛ ਅੱਪਡੇਟ ਲਈ ਤਿਆਰ ਹੈ।',
      viewProfileButton: 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਬੇਨਤੀਆਂ',
      adminPortalButton: 'ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ',
      signOutButton: 'ਸਾਈਨ ਆਊਟ',
      signedInToast: (email) => `${email} ਵਜੋਂ ਸਾਈਨ ਇਨ ਕੀਤਾ ਗਿਆ`,
      signedOutToast: 'ਸਫਲਤਾਪੂਰਵਕ ਸਾਈਨ ਆਊਟ ਕੀਤਾ ਗਿਆ',
      dismissToastAria: 'ਸੂਚਨਾ ਬੰਦ ਕਰੋ',
      forgotPasswordLink: 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
      resetHeading: 'ਪਾਸਵਰਡ ਰੀਸੈਟ ਕਰੋ',
      resetSendIntro: '6-ਅੰਕਾਂ ਦਾ ਕੋਡ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੀ ਰਜਿਸਟਰਡ ਈਮੇਲ ਦਰਜ ਕਰੋ।',
      resetVerifyIntro: 'ਈਮੇਲ ਵਿੱਚ ਆਇਆ 6-ਅੰਕਾਂ ਦਾ ਕੋਡ ਅਤੇ ਨਵਾਂ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।',
      sendResetCodeButton: 'ਰੀਸੈਟ ਕੋਡ ਭੇਜੋ',
      sendingResetCodeButton: 'ਕੋਡ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
      otpLabel: '6-ਅੰਕਾਂ ਦਾ ਕੋਡ',
      otpPlaceholder: '6-ਅੰਕਾਂ ਦਾ ਕੋਡ ਦਰਜ ਕਰੋ',
      newPasswordLabel: 'ਨਵਾਂ ਪਾਸਵਰਡ',
      newPasswordPlaceholder: 'ਨਵਾਂ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰ)',
      resetPasswordButton: 'ਪਾਸਵਰਡ ਰੀਸੈਟ ਕਰੋ',
      resettingPasswordButton: 'ਰੀਸੈਟ ਹੋ ਰਿਹਾ ਹੈ...',
      backToSignIn: 'ਸਾਈਨ ਇਨ ਤੇ ਵਾਪਸ ਜਾਓ',
      resendCodeButton: 'ਕੋਡ ਦੁਬਾਰਾ ਭੇਜੋ',
      validation: {
        usernameRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਯੂਜ਼ਰਨੇਮ ਦਰਜ ਕਰੋ।',
        usernameTooShort: 'ਯੂਜ਼ਰਨੇਮ ਘੱਟੋ-ਘੱਟ 2 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
        emailRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।',
        emailInvalid: 'ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਸਹੀ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।',
        passwordRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।',
        passwordTooShort: 'ਪਾਸਵਰਡ ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
      },
    },
    profile: {
      eyebrow: '06 · ਗਾਹਕ ਖਾਤਾ',
      heading: 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਸੇਵਾ ਬੇਨਤੀਆਂ',
      intro:
        'ਆਪਣੇ ਖਾਤੇ ਦੇ ਵੇਰਵੇ, ਤਰਜੀਹੀ OHS ਦਫ਼ਤਰ ਪ੍ਰਬੰਧਿਤ ਕਰੋ, ਅਤੇ ਆਪਣੇ ਖਾਤੇ ਤੋਂ ਭੇਜੀ ਹਰ ਸੇਵਾ ਪੁੱਛਗਿੱਛ ਦੀ ਸਥਿਤੀ ਦੇਖੋ।',
      signedOutTitle: 'ਆਪਣਾ ਪ੍ਰੋਫਾਈਲ ਦੇਖਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ',
      signedOutBody:
        'ਆਪਣੇ ਪ੍ਰੋਫਾਈਲ ਵੇਰਵੇ ਅਤੇ 24×07×365 ਸੇਵਾ ਬੇਨਤੀਆਂ ਦੇਖਣ ਲਈ ਖਾਤਾ ਬਣਾਓ ਜਾਂ ਸਾਈਨ ਇਨ ਕਰੋ।',
      signedOutCta: 'ਸਾਈਨ ਇਨ / ਖਾਤਾ ਬਣਾਓ',
      memberSinceLabel: 'ਮੈਂਬਰ ਬਣੇ',
      totalRequestsLabel: 'ਕੁੱਲ ਬੇਨਤੀਆਂ',
      activeRequestsLabel: 'ਸਰਗਰਮ',
      resolvedRequestsLabel: 'ਹੱਲ ਹੋਈਆਂ',
      detailsHeading: 'ਨਿੱਜੀ ਵੇਰਵੇ',
      detailsIntro: 'ਆਪਣਾ ਨਾਮ, ਵਟਸਐਪ ਨੰਬਰ ਅਤੇ ਤਰਜੀਹੀ ਸ਼ਾਖਾ ਅੱਪਡੇਟ ਰੱਖੋ।',
      phoneLabel: 'ਫ਼ੋਨ / ਵਟਸਐਪ ਨੰਬਰ',
      phonePlaceholder: '+91 98XXX XXXXX',
      preferredOfficeLabel: 'ਤਰਜੀਹੀ ਦਫ਼ਤਰ',
      officeNoneOption: 'ਕੋਈ ਤਰਜੀਹ ਨਹੀਂ',
      officeGurugramOption: 'ਮੁੱਖ ਦਫ਼ਤਰ — ਗੁਰੂਗ੍ਰਾਮ',
      officeHimachalOption: 'ਸ਼ਾਖਾ — ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼',
      saveProfileButton: 'ਤਬਦੀਲੀਆਂ ਸੁਰੱਖਿਅਤ ਕਰੋ',
      savingProfileButton: 'ਸੁਰੱਖਿਅਤ ਹੋ ਰਿਹਾ ਹੈ...',
      profileSavedMessage: 'ਪ੍ਰੋਫਾਈਲ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਿਆ।',
      securityHeading: 'ਖਾਤਾ ਸੁਰੱਖਿਆ',
      securityIntro: 'ਕਿਸੇ ਵੀ ਸਮੇਂ ਆਪਣਾ ਪਾਸਵਰਡ ਬਦਲੋ।',
      currentPasswordLabel: 'ਮੌਜੂਦਾ ਪਾਸਵਰਡ',
      newPasswordLabel: 'ਨਵਾਂ ਪਾਸਵਰਡ (ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰ)',
      updatePasswordButton: 'ਪਾਸਵਰਡ ਅੱਪਡੇਟ ਕਰੋ',
      updatingPasswordButton: 'ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ...',
      passwordUpdatedMessage: 'ਪਾਸਵਰਡ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਿਆ।',
      inquiriesHeading: 'ਮੇਰੀਆਂ ਸੇਵਾ ਬੇਨਤੀਆਂ',
      inquiriesIntro: 'ਔਡ ਆਵਰਜ਼ ਸੋਲਿਊਸ਼ਨਜ਼ ਰਾਹੀਂ ਭੇਜੀਆਂ ਪੁੱਛਗਿੱਛਾਂ ਦੀ ਲਾਈਵ ਸਥਿਤੀ।',
      newInquiryButton: 'ਨਵੀਂ ਬੇਨਤੀ',
      filterAll: 'ਸਭ',
      statusNew: 'ਨਵੀਂ',
      statusContacted: 'ਸੰਪਰਕ ਕੀਤਾ',
      statusInProgress: 'ਕਾਰਜ ਅਧੀਨ',
      statusResolved: 'ਹੱਲ ਹੋਈ',
      statusClosed: 'ਬੰਦ',
      statusDescNew: 'ਬੇਨਤੀ ਪ੍ਰਾਪਤ ਹੋਈ',
      statusDescContacted: 'OHS ਟੀਮ ਨੇ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕੀਤਾ ਹੈ',
      statusDescInProgress: 'ਤੁਹਾਡੀ ਬੇਨਤੀ ਤੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ',
      statusDescResolved: 'ਤੁਹਾਡੀ ਬੇਨਤੀ ਪੂਰੀ ਹੋ ਗਈ ਹੈ',
      statusDescClosed: 'ਬੇਨਤੀ ਬੰਦ ਕੀਤੀ ਗਈ',
      inquiryIdLabel: 'ਬੇਨਤੀ ID',
      submittedLabel: 'ਭੇਜੀ ਗਈ',
      updatedLabel: 'ਅੱਪਡੇਟ',
      assignedToTeamLabel: 'OHS ਮਾਹਿਰ ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ',
      loadingInquiries: 'ਤੁਹਾਡੀਆਂ ਸੇਵਾ ਬੇਨਤੀਆਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...',
      emptyInquiriesTitle: 'ਅਜੇ ਕੋਈ ਸੇਵਾ ਬੇਨਤੀ ਨਹੀਂ',
      emptyInquiriesBody:
        'ਜਦੋਂ ਤੁਸੀਂ ਸੰਪਰਕ ਜਾਂ ਸੇਵਾਵਾਂ ਤੋਂ ਪੁੱਛਗਿੱਛ ਭੇਜੋਗੇ, ਤਾਂ ਉਹ ਇੱਥੇ ਲਾਈਵ ਸਥਿਤੀ ਨਾਲ ਦਿਖਾਈ ਦੇਵੇਗੀ।',
      emptyInquiriesCta: 'ਸੇਵਾ ਦੀ ਬੇਨਤੀ ਕਰੋ',
      deskLabel: 'ਡੈਸਕ',
      followUpWhatsapp: 'ਵਟਸਐਪ ਤੇ ਫਾਲੋ-ਅੱਪ ਕਰੋ',
    },
  },

  hi: {
    brand: {
      companyName: 'ऑड आवर्स सॉल्यूशंस',
      ownerName: 'श्री सतीश जरियाल',
      ownerTitle: 'संस्थापक एवं स्वामी',
      tagline: 'उत्कृष्टता के साथ प्रतिबद्धता',
      liveLogoAria: 'ऑड आवर्स सॉल्यूशंस लाइव 24×07×365 घड़ी लोगो',
      staticLogoAria: 'ऑड आवर्स सॉल्यूशंस 24×07×365 लोगो',
      goHomeAria: 'ऑड आवर्स सॉल्यूशंस — होम पेज पर जाएं',
    },
    navbar: {
      links: {
        home: 'होम',
        about: 'हमारे बारे में',
        services: 'सेवाएं',
        projects: 'प्रोजेक्ट्स',
        testimonials: 'समीक्षाएं व FAQ',
        contact: 'संपर्क',
        profile: 'मेरी प्रोफ़ाइल',
        admin: 'एडमिन',
      },
      contactCta: 'संपर्क करें',
      currentPageBadge: 'वर्तमान',
      switchToLight: 'लाइट मोड में बदलें',
      switchToDark: 'डार्क मोड में बदलें',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
      primaryNavAria: 'मुख्य नेविगेशन',
      mobileNavAria: 'मोबाइल नेविगेशन',
      languageSwitcherAria: 'वेबसाइट की भाषा बदलें',
      languageLabel: 'भाषा',
    },
    home: {
      heroHeadlinePrefix: 'प्रतिबद्धता के साथ',
      heroHeadlineAccent: 'उत्कृष्टता',
      heroIntro:
        'ऑड आवर्स सॉल्यूशंस ऑनलाइन पोर्टल सेवा, करियर काउंसलिंग, सटीक टाइपिंग कार्य, अकाउंटिंग सेवा और स्कूल/कॉलेज प्रोजेक्ट्स के लिए आपका विश्वसनीय केंद्र है—जो 24×07×365 सहायता के साथ सदैव तत्पर है।',
      exploreServices: 'सेवाएं देखें',
      contactUs: 'संपर्क करें',
      quickDeskJump: 'त्वरित सेवा चुनें',
      coreDirectoryEyebrow: 'मुख्य सेवा निर्देशिका',
      coreDirectoryHeading: 'एक ही छत के नीचे पांच विशेषज्ञ सेवाएं।',
      viewFullDirectory: 'पूरी निर्देशिका देखें',
      carouselRegionAria: 'मुख्य सेवाएं स्लाइडर',
      carouselProgressAria: 'सक्रिय सेवा स्लाइड प्रगति',
      carouselTablistAria: 'सेवा स्लाइड चुनें',
      carouselShowServiceAria: (num, title) => `सेवा ${num} देखें: ${title}`,
      carouselExploreDetails: 'विवरण देखें',
      carouselRequestWork: 'कार्य का अनुरोध करें',
      carouselPrevAria: 'पिछली सेवा',
      carouselNextAria: 'अगली सेवा',
      afterHoursBullet1: 'आने से पहले स्पष्ट दस्तावेज़ सूची',
      afterHoursBullet2: 'श्री सतीश जरियाल के साथ सीधी निगरानी',
      afterHoursHeading: 'क्या सामान्य कार्यालय समय के बाहर मदद चाहिए?',
      afterHoursBody:
        'चाहे देर शाम की पोर्टल समय-सीमा हो, ज़रूरी स्कूल या कॉलेज प्रोजेक्ट हो, या माह के अंत का व्यावसायिक रिकॉर्ड हो—किसी भी समय हमें संदेश भेजें और हम आवश्यक दस्तावेज़ों का सही मार्गदर्शन देंगे।',
      afterHoursCta: 'अभी संपर्क करें',
      whyChooseEyebrow: 'ऑड आवर्स सॉल्यूशंस क्यों चुनें',
      whyChooseHeading: 'सटीकता, समय की पाबंदी और व्यक्तिगत मार्गदर्शन पर आधारित।',
      bottomBannerHeading:
        'क्या अपने दस्तावेज़, प्रोजेक्ट या काउंसलिंग की शुरुआत करने के लिए तैयार हैं?',
      bottomBannerBody:
        'हमारे किसी भी 24×07×365 डेस्क पर सीधे कॉल या व्हाट्सएप करें, या हमारे संपर्क पृष्ठ से त्वरित व्हाट्सएप संदेश भेजें।',
      meetTheTeam: 'हमारी टीम से मिलें',
      call: 'कॉल करें',
      whatsapp: 'व्हाट्सएप',
    },
    about: {
      eyebrow: 'ऑड आवर्स सॉल्यूशंस के बारे में',
      heading:
        'विश्वसनीय शैक्षणिक, नागरिक और व्यावसायिक सहायता—व्यक्तिगत जिम्मेदारी पर आधारित।',
      intro:
        'ऑड आवर्स सॉल्यूशंस की स्थापना एक स्पष्ट उद्देश्य के साथ की गई थी: गुरुग्राम और हिमाचल प्रदेश में 24×07×365 सहायता प्रदान करना—ताकि विद्यार्थियों, नागरिकों और स्थानीय व्यवसायियों को एक विश्वसनीय केंद्र मिले जहाँ आवश्यक कागज़ी कार्य, मार्गदर्शन और रचनात्मक स्कूल कार्य पूरी सावधानी से पूरे किए जाएं।',
      missionHeading: 'हमारा मिशन',
      missionP1:
        'ऑनलाइन सरकारी पोर्टल भरना, साफ-सुथरे स्कूल प्रोजेक्ट बनाना, दुकान के खाते व्यवस्थित रखना, या बोर्ड परीक्षा के बाद सही स्ट्रीम चुनना तनावपूर्ण हो सकता है—विशेषकर जब समय-सीमा सामान्य कामकाजी घंटों के बाहर हो।',
      missionP2Before: '',
      missionP2Brand: 'ऑड आवर्स सॉल्यूशंस',
      missionP2After:
        ' में हम तकनीकी सटीकता और सच्चे व्यक्तिगत ध्यान को एक साथ जोड़ते हैं। नागरिक प्रमाण-पत्र के हर विवरण की जांच से लेकर छात्र को कॉलेज आवेदन में मार्गदर्शन देने तक, हम अपने डेस्क से जाने वाले हर कार्य की पूरी जिम्मेदारी लेते हैं।',
      missionBullets: [
        'ऑनलाइन पोर्टल सेवा एवं नागरिक दस्तावेज़ीकरण',
        'विद्यार्थियों व नौकरी तलाशने वालों के लिए करियर काउंसलिंग',
        'त्रुटि-रहित टाइपिंग एवं प्रोफेशनल फॉर्मेटिंग',
        'छोटे व्यवसायों की बहीखाता सेवा एवं स्कूल मॉडल',
      ],
      whyNameHeading: '“ऑड आवर्स सॉल्यूशंस” नाम क्यों?',
      whyNameBody:
        'वास्तविक जीवन हमेशा 10 से 5 की घड़ी के अनुसार नहीं चलता। भर्ती पोर्टल आधी रात को बंद होते हैं, स्कूल प्रैक्टिकल कम समय के नोटिस पर घोषित होते हैं, और दुकानदार शटर बंद करने के बाद ही खातों की समीक्षा कर पाते हैं। हमारा नाम उस समय भरोसेमंद रहने की प्रतिबद्धता को दर्शाता है जब अन्य कार्यालय बंद हो चुके होते हैं।',
      proprietorLabel: 'स्वामी',
      founderEyebrow: 'संस्थापक का संदेश',
      founderQuote:
        '“अच्छे कार्य की पहचान उस मानसिक शांति से होती है जो हमारे दरवाज़े से बाहर निकलने वाले व्यक्ति को मिलती है।”',
      founderP1:
        'ऑड आवर्स सॉल्यूशंस में आपका स्वागत है। वर्षों के अनुभव में मैंने देखा कि कैसे विद्यार्थी उलझन भरी काउंसलिंग तिथियों के कारण अवसर खो देते हैं, नागरिकों को ऑनलाइन फॉर्म की छोटी लिपिकीय गलतियों से बार-बार अस्वीकृति झेलनी पड़ती है, और छोटे व्यवसायी नियमित कागज़ी कार्य को व्यवस्थित रखने में कठिनाई महसूस करते हैं।',
      founderP2:
        'मैंने यह केंद्र इसलिए शुरू किया ताकि हर आगंतुक—चाहे वह कक्षा 8 का छात्र हो जिसे विज्ञान मॉडल चाहिए, कोई स्नातक जो अपने करियर की योजना बना रहा हो, या कोई स्थानीय नागरिक जो आवश्यक सरकारी प्रमाण-पत्र के लिए आवेदन कर रहा हो—बिना जल्दबाज़ी के, सटीक और विश्वसनीय सेवा प्राप्त करे।',
      founderP3Before: 'हमारा ',
      founderP3Highlight: 'उत्कृष्टता के साथ प्रतिबद्धता',
      founderP3After:
        ' का वादा व्यक्तिगत है। अपने महत्वपूर्ण पड़ावों और दैनिक दस्तावेज़ों के लिए हम पर भरोसा करने हेतु धन्यवाद।',
      connectWithUs: 'हमसे जुड़ें',
      teamEyebrow: 'हमारी सहायता के पीछे के लोग',
      teamHeading: 'हमारी टीम से मिलें',
      teamIntro:
        'एक समर्पित संचालन और समन्वय टीम जो सुनिश्चित करती है कि प्रत्येक ग्राहक का अनुरोध समय पर जांचा और पूरा किया जाए।',
      operationsLeadLabel: 'संचालन प्रमुख',
      valuesEyebrow: 'मूल मूल्य एवं मानक',
      valuesHeading: 'प्रत्येक कार्य के पीछे हमारे सिद्धांत।',
    },
    services: {
      eyebrow: 'संपूर्ण सेवा निर्देशिका',
      heading: 'हमारी प्रत्येक सेवा, स्पष्ट और सुव्यवस्थित रूप में।',
      intro:
        'ऑनलाइन पोर्टल सेवा, करियर काउंसलिंग, टाइपिंग कार्य, अकाउंटिंग सेवा या स्कूल/कॉलेज प्रोजेक्ट्स पर सीधे जाने के लिए त्वरित सेवा निर्देशिका का उपयोग करें।',
      jumpButton: 'चुनें',
      jumpMenuAria: (current) => `सेवा मेनू पर जाएं (वर्तमान: ${current})`,
      quickDirectoryTitle: 'त्वरित सेवा निर्देशिका',
      quickDirectorySubtitle: 'तुरंत कार्य खोजने के लिए कोई भी श्रेणी चुनें।',
      quickDirectoryAria: 'त्वरित सेवा निर्देशिका',
      serviceSectionsAria: 'सेवा अनुभाग',
      serviceLabelPrefix: 'सेवा',
      whatIsIncluded: 'इसमें क्या शामिल है',
      checklistPrompt:
        'क्या पहले दस्तावेज़ों की सूची चाहिए? 24×07×365 सीधे व्हाट्सएप पर संदेश भेजें।',
      whatsappForService: 'इस सेवा के लिए व्हाट्सएप करें',
      contactUs: 'संपर्क करें',
    },
    projects: {
      eyebrow: 'प्रोजेक्ट्स एवं कार्य झलक',
      heading:
        'स्कूल प्रोजेक्ट्स, टाइपिंग और ग्राहक सहायता में हमारे कार्य के उदाहरण।',
      intro:
        'विद्यार्थियों, नौकरी तलाशने वालों, नागरिकों और स्थानीय व्यवसायों के लिए तैयार किए गए नमूना कार्य देखें। पूर्ण विवरण देखने के लिए किसी भी प्रोजेक्ट पर क्लिक करें।',
      filterAria: 'श्रेणी के अनुसार कार्य फ़िल्टर करें',
      categoryLabels: {
        All: 'सभी',
        'School Projects': 'स्कूल प्रोजेक्ट्स',
        'Typing & Documentation': 'टाइपिंग व दस्तावेज़',
        'Counselling & Support': 'काउंसलिंग व सहायता',
      },
      viewDeliverables: 'विवरण देखें',
      requestSimilar: 'ऐसा कार्य मांगें',
      closeDetailsAria: 'प्रोजेक्ट विवरण बंद करें',
      deliverablesHeading: 'तैयार किए गए कार्य',
      outcomePrefix: 'परिणाम:',
      close: 'बंद करें',
      requestSimilarWork: 'ऐसे कार्य का अनुरोध करें',
    },
    testimonials: {
      eyebrow: 'विद्यार्थियों, परिवारों और स्थानीय व्यवसायियों का भरोसा',
      heading: 'समीक्षाएं व FAQ',
      intro:
        'पढ़ें कि ग्राहक ऑड आवर्स सॉल्यूशंस के साथ काम करने के बारे में क्या कहते हैं, और दस्तावेज़ों, समय तथा बुकिंग से जुड़े त्वरित उत्तर जानें।',
      feedbackEyebrow: 'प्रमाणित ग्राहक प्रतिक्रिया',
      reviewsHeading: 'ग्राहक एवं विद्यार्थी समीक्षाएं',
      ratingSummary: '6 प्रमुख समीक्षाओं में 5.0 औसत रेटिंग',
      starsAria: (rating) => `5 में से ${rating} सितारे`,
      shareEyebrow: 'अपना अनुभव साझा करें',
      shareHeading: 'सत्यापित समीक्षा लिखें',
      shareIntro:
        'केवल साइन-इन किए हुए ग्राहक ही समीक्षा भेज सकते हैं, और सार्वजनिक रूप से दिखने से पहले हर समीक्षा की जांच की जाती है।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'अपना नाम दर्ज करें',
      roleLabel: 'भूमिका / शहर (वैकल्पिक)',
      rolePlaceholder: 'जैसे विद्यार्थी, गुरुग्राम',
      serviceLabel: 'उपयोग की गई सेवा',
      ratingLabel: 'रेटिंग',
      quoteLabel: 'आपकी समीक्षा',
      quotePlaceholder: 'बताएं कि ऑड आवर्स सॉल्यूशंस ने आपकी कैसे मदद की (न्यूनतम 10 अक्षर)...',
      submitButton: 'सत्यापन के लिए समीक्षा भेजें',
      submittingButton: 'भेजी जा रही है...',
      submittedSuccess:
        'धन्यवाद! आपकी समीक्षा सहेज ली गई है और सत्यापन के बाद दिखाई देगी।',
      pendingBadge: 'सत्यापन लंबित',
      faqEyebrow: 'सामान्य प्रश्न',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      faqIntro:
        '24×07×365 सहायता, ऑनलाइन पोर्टल दस्तावेज़, प्रोजेक्ट समय-सीमा और करियर काउंसलिंग अपॉइंटमेंट पर स्पष्ट जानकारी।',
      bottomPromptHeading: 'क्या आपके कागज़ी कार्य से जुड़ा कोई विशेष प्रश्न है?',
      bottomPromptBody:
        'हमें एक त्वरित सेवा अनुरोध भेजें और हम आपको सटीक दस्तावेज़ सूची भेजेंगे।',
      contactUs: 'संपर्क करें',
    },
    contact: {
      eyebrow: 'सीधा संपर्क एवं स्थान',
      heading: 'फ़ोन या व्हाट्सएप के माध्यम से हमारे 24×07×365 डेस्क से सीधे जुड़ें।',
      intro:
        'ऑनलाइन पोर्टल सेवा, करियर काउंसलिंग, टाइपिंग कार्य, अकाउंटिंग सेवा या स्कूल/कॉलेज प्रोजेक्ट्स के लिए किसी भी समय श्री सतीश जरियाल और हमारी टीम से संपर्क करें।',
      directChannelsEyebrow: 'सीधे संपर्क माध्यम',
      supportBadgeSuffix: 'सहायता',
      channelsHeading: 'हमें कॉल, व्हाट्सएप या ईमेल करें',
      phoneWhatsappLabel: 'फ़ोन व व्हाट्सएप (स्वामी एवं ग्राहक सहायता)',
      whatsapp: 'व्हाट्सएप',
      callNow: 'अभी कॉल करें',
      emailAddressLabel: 'ईमेल पता',
      operatingHoursLabel: 'कार्य समय',
      instantInquiryEyebrow: 'त्वरित व्हाट्सएप पूछताछ',
      quickWhatsAppHeading: 'त्वरित व्हाट्सएप संदेश',
      quickWhatsAppIntro:
        'अपना नाम लिखें, सेवा चुनें और संक्षिप्त संदेश दर्ज करें—आपके विवरण के साथ सीधे व्हाट्सएप में खुलेगा।',
      openWhatsAppHidden: 'व्हाट्सएप खोलें',
      yourNameLabel: 'आपका नाम',
      yourNamePlaceholder: 'अपना नाम दर्ज करें',
      selectServiceLabel: 'सेवा चुनें',
      sendToDeskLabel: 'डेस्क चुनें',
      shortMessageLabel: 'संक्षिप्त संदेश',
      shortMessagePlaceholder:
        'अपने दस्तावेज़, प्रोजेक्ट विषय या सुविधाजनक समय का संक्षिप्त विवरण लिखें...',
      submitButton: 'त्वरित व्हाट्सएप संदेश भेजें',
      readyHeading: (desk) => `${desk} के लिए व्हाट्सएप संदेश तैयार है`,
      readyPreparedFor: 'तैयार किया गया:',
      readyFallbackHint: 'यदि व्हाट्सएप अपने आप नहीं खुला, तो नीचे क्लिक करें:',
      openPreFilledChat: 'पहले से भरी व्हाट्सएप चैट खोलें',
      visitOfficesEyebrow: 'हमारे कार्यालयों में पधारें',
      locationsHeading: 'गुरुग्राम एवं हिमाचल प्रदेश',
      getDirections: 'दिशा-निर्देश पाएं',
      viewOnMap: 'मानचित्र पर देखें ↓',
      officeMapsHeading: 'कार्यालय स्थान मानचित्र',
      twoLocationsBadge: '2 स्थान',
      selectMapAria: 'कार्यालय का मानचित्र चुनें',
      validationErrors: {
        fullName: 'कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।',
        service: 'कृपया आवश्यक सेवा चुनें।',
        message: 'कृपया एक संक्षिप्त संदेश लिखें (कम से कम 5 अक्षर)।',
      },
    },
    footer: {
      aboutBeforeOwner:
        '24×07×365 ऑनलाइन पोर्टल सेवा, करियर काउंसलिंग, टाइपिंग कार्य, अकाउंटिंग सेवा और स्कूल/कॉलेज प्रोजेक्ट्स—स्वामी: ',
      pagesHeading: 'पृष्ठ',
      coreServicesHeading: 'मुख्य सेवाएं',
      contactLocationsHeading: 'संपर्क एवं स्थान',
      phoneWhatsappLabel: 'फ़ोन / व्हाट्सएप (24×07×365):',
      emailLabel: 'ईमेल:',
      headOfficeLabel: 'मुख्य कार्यालय (गुरुग्राम):',
      branchOfficeLabel: 'शाखा कार्यालय (हिमाचल प्रदेश):',
      websiteLabel: 'वेबसाइट:',
      proprietorPrefix: 'स्वामी:',
    },
    floating: {
      panelAria: 'त्वरित पूछताछ विकल्प',
      quickInquiry: 'त्वरित पूछताछ',
      closePanelAria: 'त्वरित पूछताछ विकल्प बंद करें',
      whatsapp: 'व्हाट्सएप',
      call: 'कॉल',
      toggleOpenAria: 'व्हाट्सएप और कॉल त्वरित पूछताछ खोलें',
      toggleCloseAria: 'व्हाट्सएप और कॉल मेनू बंद करें',
      buttonLabel: 'व्हाट्सएप / कॉल',
    },
    auth: {
      signInButton: 'साइन इन',
      accountMenuAria: (email) => `${email} के लिए खाता मेनू`,
      reminderAria: 'साइन इन अनुस्मारक',
      reminderMessage:
        'पूछताछ सहेजने और तेज़ 24×07×365 अपडेट पाने के लिए अपने ईमेल से साइन इन करें।',
      reminderCta: 'अभी साइन इन करें',
      reminderDismissAria: 'साइन इन अनुस्मारक बंद करें',
      dropdownAria: 'साइन इन करें या खाता बनाएं',
      tabListAria: 'खाता विकल्प',
      signInTab: 'साइन इन',
      createAccountTab: 'खाता बनाएं',
      usernameLabel: 'यूज़रनेम',
      usernamePlaceholder: 'अपना नाम या यूज़रनेम दर्ज करें',
      emailLabel: 'ईमेल',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'पासवर्ड',
      passwordPlaceholder: 'पासवर्ड दर्ज करें (न्यूनतम 6 अक्षर)',
      showPasswordAria: 'पासवर्ड दिखाएं',
      hidePasswordAria: 'पासवर्ड छिपाएं',
      submitButton: 'ईमेल के साथ जारी रखें',
      signedInLabel: 'साइन इन हैं',
      savedInquiriesHint:
        'आपका ईमेल तेज़ 24×07×365 पूछताछ अपडेट के लिए तैयार है।',
      viewProfileButton: 'मेरी प्रोफ़ाइल और अनुरोध',
      adminPortalButton: 'एडमिन डैशबोर्ड',
      signOutButton: 'साइन आउट',
      signedInToast: (email) => `${email} के रूप में साइन इन किया गया`,
      signedOutToast: 'सफलतापूर्वक साइन आउट हो गए',
      dismissToastAria: 'सूचना बंद करें',
      forgotPasswordLink: 'पासवर्ड भूल गए?',
      resetHeading: 'पासवर्ड रीसेट करें',
      resetSendIntro: '6-अंकों का कोड प्राप्त करने के लिए अपना पंजीकृत ईमेल दर्ज करें।',
      resetVerifyIntro: 'ईमेल पर भेजा गया 6-अंकों का कोड और नया पासवर्ड दर्ज करें।',
      sendResetCodeButton: 'रीसेट कोड भेजें',
      sendingResetCodeButton: 'कोड भेजा जा रहा है...',
      otpLabel: '6-अंकों का कोड',
      otpPlaceholder: '6-अंकों का कोड दर्ज करें',
      newPasswordLabel: 'नया पासवर्ड',
      newPasswordPlaceholder: 'नया पासवर्ड दर्ज करें (न्यूनतम 6 अक्षर)',
      resetPasswordButton: 'पासवर्ड रीसेट करें',
      resettingPasswordButton: 'रीसेट हो रहा है...',
      backToSignIn: 'साइन इन पर वापस जाएं',
      resendCodeButton: 'कोड फिर से भेजें',
      validation: {
        usernameRequired: 'कृपया अपना यूज़रनेम दर्ज करें।',
        usernameTooShort: 'यूज़रनेम कम से कम 2 अक्षरों का होना चाहिए।',
        emailRequired: 'कृपया अपना ईमेल पता दर्ज करें।',
        emailInvalid: 'कृपया एक वैध ईमेल पता दर्ज करें।',
        passwordRequired: 'कृपया अपना पासवर्ड दर्ज करें।',
        passwordTooShort: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      },
    },
    profile: {
      eyebrow: '06 · ग्राहक खाता',
      heading: 'मेरी प्रोफ़ाइल और सेवा अनुरोध',
      intro:
        'अपने खाते का विवरण, पसंदीदा OHS डेस्क प्रबंधित करें, और अपने खाते से भेजी गई हर सेवा पूछताछ की स्थिति देखें।',
      signedOutTitle: 'अपनी प्रोफ़ाइल देखने के लिए साइन इन करें',
      signedOutBody:
        'अपनी प्रोफ़ाइल जानकारी और 24×07×365 सेवा अनुरोध देखने के लिए खाता बनाएं या साइन इन करें।',
      signedOutCta: 'साइन इन / खाता बनाएं',
      memberSinceLabel: 'सदस्य बने',
      totalRequestsLabel: 'कुल अनुरोध',
      activeRequestsLabel: 'सक्रिय',
      resolvedRequestsLabel: 'पूर्ण',
      detailsHeading: 'व्यक्तिगत विवरण',
      detailsIntro: 'अपना नाम, व्हाट्सएप नंबर और पसंदीदा शाखा अपडेट रखें।',
      phoneLabel: 'फ़ोन / व्हाट्सएप नंबर',
      phonePlaceholder: '+91 98XXX XXXXX',
      preferredOfficeLabel: 'पसंदीदा कार्यालय',
      officeNoneOption: 'कोई प्राथमिकता नहीं',
      officeGurugramOption: 'मुख्य कार्यालय — गुरुग्राम',
      officeHimachalOption: 'शाखा — हिमाचल प्रदेश',
      saveProfileButton: 'बदलाव सहेजें',
      savingProfileButton: 'सहेजा जा रहा है...',
      profileSavedMessage: 'प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई।',
      securityHeading: 'खाता सुरक्षा',
      securityIntro: 'किसी भी समय अपना पासवर्ड बदलें।',
      currentPasswordLabel: 'वर्तमान पासवर्ड',
      newPasswordLabel: 'नया पासवर्ड (न्यूनतम 6 अक्षर)',
      updatePasswordButton: 'पासवर्ड अपडेट करें',
      updatingPasswordButton: 'अपडेट हो रहा है...',
      passwordUpdatedMessage: 'पासवर्ड सफलतापूर्वक अपडेट हो गया।',
      inquiriesHeading: 'मेरे सेवा अनुरोध',
      inquiriesIntro: 'ऑड आवर्स सॉल्यूशंस को भेजे गए अनुरोधों की लाइव स्थिति।',
      newInquiryButton: 'नया अनुरोध',
      filterAll: 'सभी',
      statusNew: 'नया',
      statusContacted: 'संपर्क किया गया',
      statusInProgress: 'प्रक्रिया में',
      statusResolved: 'पूर्ण',
      statusClosed: 'बंद',
      statusDescNew: 'अनुरोध प्राप्त हुआ',
      statusDescContacted: 'OHS टीम ने आपसे संपर्क किया है',
      statusDescInProgress: 'आपके अनुरोध पर कार्य चल रहा है',
      statusDescResolved: 'आपका अनुरोध पूरा हो गया है',
      statusDescClosed: 'अनुरोध बंद किया गया',
      inquiryIdLabel: 'अनुरोध ID',
      submittedLabel: 'भेजा गया',
      updatedLabel: 'अपडेट',
      assignedToTeamLabel: 'OHS विशेषज्ञ को सौंपा गया',
      loadingInquiries: 'आपके सेवा अनुरोध लोड हो रहे हैं...',
      emptyInquiriesTitle: 'अभी तक कोई सेवा अनुरोध नहीं',
      emptyInquiriesBody:
        'जब आप संपर्क या सेवाओं से पूछताछ भेजेंगे, तो वह लाइव स्थिति के साथ यहां दिखाई देगी।',
      emptyInquiriesCta: 'सेवा का अनुरोध करें',
      deskLabel: 'डेस्क',
      followUpWhatsapp: 'व्हाट्सएप पर फॉलो-अप करें',
    },
  },
};
